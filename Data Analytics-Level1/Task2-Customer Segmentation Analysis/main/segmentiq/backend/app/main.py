from __future__ import annotations

import io
import os
from pathlib import Path
from typing import Any, Dict, Optional

import pandas as pd
from fastapi import FastAPI, File, Form, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import Response
from pydantic import BaseModel

from .analytics import AnalyticsSession, process_dataset, run_clustering_on_rfm
from .reports import (
    AVAILABLE_CHARTS,
    generate_chart_png,
    generate_pdf_report,
    generate_zip_bundle,
)

app = FastAPI(
    title="SEGMENTIQ API",
    description="Smart Customer Segmentation & RFM Analytics Platform",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

_CURRENT_SESSION: Optional[AnalyticsSession] = None

SAMPLE_DATASET_PATH = (
<<<<<<< HEAD
    Path(__file__).resolve().parents[3] / "Dataset" / "retail_sales_custom_dataset.csv"
=======
    Path(__file__).resolve().parents[4] / "Dataset" / "retail_sales_custom_dataset.csv"
>>>>>>> 3db78d48 (Initial commit)
)

if SAMPLE_DATASET_PATH.exists():
    _initial_df = pd.read_csv(SAMPLE_DATASET_PATH, low_memory=False)
    _CURRENT_SESSION = process_dataset(_initial_df, filename=SAMPLE_DATASET_PATH.name)


class ReclusterRequest(BaseModel):
    k: int


def _serialize_session(session: AnalyticsSession) -> Dict[str, Any]:
    cleaned_preview = session.cleaned_df.head(50).copy()
    if "Date" in cleaned_preview.columns:
        cleaned_preview["Date"] = cleaned_preview["Date"].dt.strftime("%Y-%m-%d")
    cleaned_preview = cleaned_preview.where(pd.notnull(cleaned_preview), None)

    rfm_reset = session.rfm_df.reset_index()
    rfm_records = rfm_reset.to_dict(orient="records")

    scaled_reset = session.scaled_df.reset_index()
    scaled_records = scaled_reset.head(100).to_dict(orient="records")

    profile_reset = session.cluster_profile.reset_index()
    profile_records = profile_reset.to_dict(orient="records")

    return {
        "has_data": True,
        "filename": session.filename,
        "quality_summary": session.quality_summary,
        "cleaned_preview": cleaned_preview.to_dict(orient="records"),
        "eda": session.eda,
        "rfm_stats": session.rfm_stats,
        "rfm_distributions": session.rfm_distributions,
        "rfm_table": rfm_records,
        "scaling_comparison": session.scaling_comparison,
        "scaled_preview": scaled_records,
        "elbow_results": session.elbow_results,
        "recommended_k": session.recommended_k,
        "selected_k": session.selected_k,
        "evaluation": {
            "silhouette_score": session.silhouette,
            "calinski_harabasz_score": session.calinski_harabasz,
            "davies_bouldin_score": session.davies_bouldin,
            "total_customers": len(session.rfm_df),
            "selected_k": session.selected_k,
            "recommended_k": session.recommended_k,
        },
        "cluster_profile": profile_records,
        "segment_mapping": {str(k): v for k, v in session.segment_mapping.items()},
        "insights": session.insights,
        "available_charts": [
            {"key": k, "filename": fname} for k, fname in AVAILABLE_CHARTS
        ],
    }


def _require_session() -> AnalyticsSession:
    if _CURRENT_SESSION is None:
        raise HTTPException(
            status_code=404,
            detail="No dataset loaded. Please upload a CSV file first.",
        )
    return _CURRENT_SESSION


@app.get("/api/health")
def health_check() -> Dict[str, Any]:
    return {
        "status": "ok",
        "has_data": _CURRENT_SESSION is not None,
        "sample_available": SAMPLE_DATASET_PATH.exists(),
    }


@app.get("/api/analysis")
def get_analysis() -> Dict[str, Any]:
    if _CURRENT_SESSION is None:
        return {"has_data": False}
    return _serialize_session(_CURRENT_SESSION)


@app.post("/api/upload")
async def upload_csv(
    file: UploadFile = File(...),
    k: Optional[int] = Form(None),
) -> Dict[str, Any]:
    global _CURRENT_SESSION
    if not file.filename or not file.filename.lower().endswith(".csv"):
        raise HTTPException(status_code=400, detail="Only .csv files are supported.")

    raw_bytes = await file.read()
    if not raw_bytes:
        raise HTTPException(status_code=400, detail="Uploaded CSV file is empty.")

    try:
        raw_df = pd.read_csv(io.BytesIO(raw_bytes), low_memory=False)
    except Exception as exc:
        raise HTTPException(status_code=400, detail=f"Failed to parse CSV: {exc}") from exc

    try:
        session = process_dataset(raw_df, filename=file.filename, requested_k=k)
    except ValueError as exc:
        raise HTTPException(status_code=422, detail=str(exc)) from exc

    _CURRENT_SESSION = session
    return _serialize_session(session)


@app.post("/api/load-sample")
def load_sample_dataset(k: Optional[int] = None) -> Dict[str, Any]:
    global _CURRENT_SESSION
    if not SAMPLE_DATASET_PATH.exists():
        raise HTTPException(
            status_code=404,
            detail=f"Sample dataset not found at {SAMPLE_DATASET_PATH}",
        )
    raw_df = pd.read_csv(SAMPLE_DATASET_PATH, low_memory=False)
    session = process_dataset(raw_df, filename=SAMPLE_DATASET_PATH.name, requested_k=k)
    _CURRENT_SESSION = session
    return _serialize_session(session)


@app.post("/api/recluster")
def recluster(req: ReclusterRequest) -> Dict[str, Any]:
    global _CURRENT_SESSION
    session = _require_session()
    max_k = min(10, len(session.rfm_df) - 1)
    if req.k < 2 or req.k > max_k:
        raise HTTPException(
            status_code=400,
            detail=f"K must be between 2 and {max_k}.",
        )

    rfm_base = session.rfm_df[["Recency", "Frequency", "Monetary"]].copy()
    rfm_clustered, profile, seg_map, sil, ch, db, insights = run_clustering_on_rfm(
        session.cleaned_df, rfm_base, session.scaled_df, req.k
    )
    session.rfm_df = rfm_clustered
    session.cluster_profile = profile
    session.segment_mapping = seg_map
    session.selected_k = req.k
    session.silhouette = sil
    session.calinski_harabasz = ch
    session.davies_bouldin = db
    session.insights = insights

    return _serialize_session(session)


@app.post("/api/reset")
def reset_session() -> Dict[str, Any]:
    global _CURRENT_SESSION
    _CURRENT_SESSION = None
    return {"has_data": False, "message": "Session reset successfully."}


@app.get("/api/export/csv/{dataset_type}")
def export_csv(dataset_type: str) -> Response:
    session = _require_session()
    if dataset_type == "cleaned":
        content = session.cleaned_df.to_csv(index=False)
        fname = "SEGMENTIQ_Cleaned_Dataset.csv"
    elif dataset_type == "rfm":
        content = session.rfm_df.to_csv(index=True)
        fname = "SEGMENTIQ_RFM_Segments.csv"
    elif dataset_type == "cluster_profile":
        content = session.cluster_profile.to_csv(index=True)
        fname = "SEGMENTIQ_Cluster_Profile.csv"
    elif dataset_type == "elbow":
        content = pd.DataFrame(session.elbow_results).to_csv(index=False)
        fname = "SEGMENTIQ_Elbow_Metrics.csv"
    else:
        raise HTTPException(status_code=404, detail="Unknown CSV export type.")

    return Response(
        content=content.encode("utf-8"),
        media_type="text/csv",
        headers={"Content-Disposition": f'attachment; filename="{fname}"'},
    )


@app.get("/api/export/chart/{chart_name}")
def export_chart(chart_name: str) -> Response:
    session = _require_session()
    try:
        png_bytes = generate_chart_png(session, chart_name)
    except ValueError as exc:
        raise HTTPException(status_code=404, detail=str(exc)) from exc

    return Response(
        content=png_bytes,
        media_type="image/png",
        headers={"Content-Disposition": f'attachment; filename="SEGMENTIQ_{chart_name}.png"'},
    )


@app.get("/api/export/pdf")
def export_pdf() -> Response:
    session = _require_session()
    pdf_bytes = generate_pdf_report(session)
    return Response(
        content=pdf_bytes,
        media_type="application/pdf",
        headers={"Content-Disposition": 'attachment; filename="SEGMENTIQ_Analytics_Report.pdf"'},
    )


@app.get("/api/export/zip")
def export_zip() -> Response:
    session = _require_session()
    zip_bytes = generate_zip_bundle(session)
    return Response(
        content=zip_bytes,
        media_type="application/zip",
        headers={"Content-Disposition": 'attachment; filename="SEGMENTIQ_Complete_Package.zip"'},
    )
