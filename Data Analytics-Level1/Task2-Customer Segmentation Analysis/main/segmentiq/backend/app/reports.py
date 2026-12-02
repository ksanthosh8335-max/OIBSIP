from __future__ import annotations

import io
import zipfile
from typing import Dict

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import pandas as pd
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import inch
from reportlab.platypus import (
    Image as RLImage,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)

from .analytics import AnalyticsSession

PALETTE = ["#2563eb", "#7c3aed", "#0ea5e9", "#10b981", "#f59e0b", "#ef4444", "#ec4899", "#6366f1"]


def _fig_to_bytes(fig: plt.Figure) -> bytes:
    buf = io.BytesIO()
    fig.savefig(buf, format="png", dpi=200, bbox_inches="tight", facecolor="white")
    plt.close(fig)
    buf.seek(0)
    return buf.getvalue()


def generate_chart_png(session: AnalyticsSession, chart_name: str) -> bytes:
    """Generate a high-resolution PNG chart for the given chart_name."""
    plt.rcParams.update({"axes.edgecolor": "#cbd5e1", "axes.linewidth": 0.8})

    if chart_name == "elbow_method":
        fig, ax1 = plt.subplots(figsize=(8, 4.5))
        ks = [e["k"] for e in session.elbow_results]
        inertias = [e["inertia"] for e in session.elbow_results]
        ax1.plot(ks, inertias, marker="o", color="#2563eb", linewidth=2.2, label="WCSS (Inertia)")
        ax1.axvline(session.selected_k, color="#7c3aed", linestyle="--", linewidth=1.5, label=f"Selected K={session.selected_k}")
        ax1.set_title("Elbow Method — Optimal Number of Clusters (K)", fontsize=13, fontweight="bold", color="#0f172a")
        ax1.set_xlabel("Number of Clusters (K)")
        ax1.set_ylabel("WCSS (Inertia)")
        ax1.set_xticks(ks)
        ax1.grid(alpha=0.25)
        ax1.legend()
        return _fig_to_bytes(fig)

    if chart_name == "monthly_sales":
        fig, ax = plt.subplots(figsize=(8.5, 4.5))
        months = [m["month"] for m in session.eda["monthly_sales"]]
        revs = [m["revenue"] for m in session.eda["monthly_sales"]]
        ax.plot(months, revs, marker="o", color="#2563eb", linewidth=2.2)
        ax.fill_between(range(len(months)), revs, color="#2563eb", alpha=0.1)
        ax.set_title("Monthly Sales Revenue Trend", fontsize=13, fontweight="bold", color="#0f172a")
        ax.set_xlabel("Month")
        ax.set_ylabel("Revenue")
        plt.xticks(rotation=45, ha="right", fontsize=8)
        ax.grid(axis="y", alpha=0.25)
        return _fig_to_bytes(fig)

    if chart_name == "recency_vs_frequency":
        return _scatter_png(session, "Recency", "Frequency", "Recency vs Frequency by Customer Segment", "Recency (Days)", "Frequency (Orders)")

    if chart_name == "frequency_vs_monetary":
        return _scatter_png(session, "Frequency", "Monetary", "Frequency vs Monetary by Customer Segment", "Frequency (Orders)", "Monetary Spend")

    if chart_name == "recency_vs_monetary":
        return _scatter_png(session, "Recency", "Monetary", "Recency vs Monetary by Customer Segment", "Recency (Days)", "Monetary Spend")

    if chart_name == "segment_distribution":
        fig, ax = plt.subplots(figsize=(8.5, 4.5))
        prof = session.cluster_profile.sort_values("Customer_Count", ascending=False)
        bars = ax.bar(prof["Customer_Segment"], prof["Customer_Count"], color=PALETTE[: len(prof)])
        ax.bar_label(bars, padding=3, fontsize=9)
        ax.set_title("Customer Distribution by Segment", fontsize=13, fontweight="bold", color="#0f172a")
        ax.set_ylabel("Number of Customers")
        plt.xticks(rotation=15, ha="right")
        ax.grid(axis="y", alpha=0.25)
        return _fig_to_bytes(fig)

    if chart_name == "segment_revenue":
        fig, ax = plt.subplots(figsize=(8.5, 4.5))
        prof = session.cluster_profile.sort_values("Total_Revenue", ascending=False)
        bars = ax.bar(prof["Customer_Segment"], prof["Total_Revenue"], color=PALETTE[: len(prof)])
        ax.bar_label(bars, fmt="%.0f", padding=3, fontsize=9)
        ax.set_title("Total Revenue Contribution by Segment", fontsize=13, fontweight="bold", color="#0f172a")
        ax.set_ylabel("Total Revenue")
        plt.xticks(rotation=15, ha="right")
        ax.grid(axis="y", alpha=0.25)
        return _fig_to_bytes(fig)

    raise ValueError(f"Unknown chart name: {chart_name}")


def _scatter_png(
    session: AnalyticsSession,
    x_col: str,
    y_col: str,
    title: str,
    xlabel: str,
    ylabel: str,
) -> bytes:
    fig, ax = plt.subplots(figsize=(8, 4.8))
    rfm = session.rfm_df
    segments = list(session.cluster_profile["Customer_Segment"].values)
    for idx, seg in enumerate(segments):
        sub = rfm[rfm["Customer_Segment"] == seg]
        ax.scatter(
            sub[x_col],
            sub[y_col],
            label=seg,
            color=PALETTE[idx % len(PALETTE)],
            alpha=0.72,
            s=38,
            edgecolors="white",
            linewidth=0.4,
        )
    ax.set_title(title, fontsize=13, fontweight="bold", color="#0f172a")
    ax.set_xlabel(xlabel)
    ax.set_ylabel(ylabel)
    ax.grid(alpha=0.25)
    ax.legend(title="Segment", fontsize=8, loc="best")
    return _fig_to_bytes(fig)


AVAILABLE_CHARTS = [
    ("monthly_sales", "01_Monthly_Sales_Trend.png"),
    ("elbow_method", "02_Elbow_Method.png"),
    ("recency_vs_frequency", "03_Recency_vs_Frequency.png"),
    ("frequency_vs_monetary", "04_Frequency_vs_Monetary.png"),
    ("recency_vs_monetary", "05_Recency_vs_Monetary.png"),
    ("segment_distribution", "06_Segment_Distribution.png"),
    ("segment_revenue", "07_Segment_Revenue.png"),
]


def generate_pdf_report(session: AnalyticsSession) -> bytes:
    """Generate a professional commercial-grade PDF Business Analytics Report."""
    buf = io.BytesIO()
    doc = SimpleDocTemplate(buf, pagesize=A4, rightMargin=40, leftMargin=40, topMargin=40, bottomMargin=40)
    styles = getSampleStyleSheet()

    title_style = ParagraphStyle(
        "SegTitle", parent=styles["Title"], fontSize=20, textColor=colors.HexColor("#0f172a"), spaceAfter=6
    )
    subtitle_style = ParagraphStyle(
        "SegSub", parent=styles["Normal"], fontSize=10, textColor=colors.HexColor("#475569"), spaceAfter=14
    )
    h2_style = ParagraphStyle(
        "SegH2", parent=styles["Heading2"], fontSize=13, textColor=colors.HexColor("#1e3a8a"), spaceBefore=12, spaceAfter=6
    )
    body_style = ParagraphStyle(
        "SegBody", parent=styles["Normal"], fontSize=9.5, leading=13, textColor=colors.HexColor("#1e293b"), spaceAfter=6
    )

    story = []
    story.append(Paragraph("SEGMENTIQ — Customer Segmentation & RFM Analytics Report", title_style))
    story.append(
        Paragraph(
            f"Dataset: <b>{session.filename}</b> &nbsp;|&nbsp; "
            f"Period: {session.quality_summary['date_min']} to {session.quality_summary['date_max']} &nbsp;|&nbsp; "
            f"K-Means Clusters: <b>{session.selected_k}</b> (Silhouette: <b>{session.silhouette}</b>)",
            subtitle_style,
        )
    )

    # KPI Summary Table
    story.append(Paragraph("1. Executive KPI Summary", h2_style))
    kpis = session.eda["kpis"]
    kpi_data = [
        ["Metric", "Value", "Metric", "Value"],
        ["Total Customers", f"{kpis['total_customers']:,}", "Total Transactions", f"{kpis['total_transactions']:,}"],
        ["Total Revenue", f"{kpis['total_revenue']:,.2f}", "Avg Purchase Value", f"{kpis['avg_purchase_value']:,.2f}"],
        ["Avg Purchase Frequency", f"{kpis['avg_purchase_frequency']:.2f}", "Avg Customer Revenue", f"{kpis['avg_customer_revenue']:,.2f}"],
        ["Cleaned Rows", f"{session.quality_summary['cleaned_rows']:,}", "Duplicates Removed", f"{session.quality_summary['duplicates_removed']:,}"],
    ]
    kpi_table = Table(kpi_data, colWidths=[1.6 * inch, 1.5 * inch, 1.7 * inch, 1.5 * inch])
    kpi_table.setStyle(
        TableStyle([
            ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#1e3a8a")),
            ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
            ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
            ("FONTSIZE", (0, 0), (-1, -1), 9),
            ("BACKGROUND", (0, 1), (-1, -1), colors.HexColor("#f8fafc")),
            ("GRID", (0, 0), (-1, -1), 0.5, colors.HexColor("#cbd5e1")),
            ("PADDING", (0, 0), (-1, -1), 6),
        ])
    )
    story.append(kpi_table)
    story.append(Spacer(1, 10))

    # Segment Profile Table
    story.append(Paragraph("2. Customer Segment Profiles", h2_style))
    seg_rows = [["Segment", "Customers", "Share %", "Avg Recency", "Avg Freq", "Avg Monetary", "Rev Share %"]]
    for seg in session.insights["segments"]:
        seg_rows.append([
            seg["segment"],
            str(seg["customer_count"]),
            f"{seg['customer_pct']}%",
            f"{seg['avg_recency']} d",
            f"{seg['avg_frequency']}",
            f"{seg['avg_monetary']:,.2f}",
            f"{seg['revenue_pct']}%",
        ])
    seg_table = Table(seg_rows, colWidths=[1.5 * inch, 0.75 * inch, 0.7 * inch, 0.85 * inch, 0.75 * inch, 1.0 * inch, 0.8 * inch])
    seg_table.setStyle(
        TableStyle([
            ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#2563eb")),
            ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
            ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
            ("FONTSIZE", (0, 0), (-1, -1), 8.5),
            ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, colors.HexColor("#f1f5f9")]),
            ("GRID", (0, 0), (-1, -1), 0.5, colors.HexColor("#cbd5e1")),
            ("PADDING", (0, 0), (-1, -1), 5),
        ])
    )
    story.append(seg_table)
    story.append(Spacer(1, 10))

    # Business Insights & Recommendations
    story.append(Paragraph("3. Segment Insights & Marketing Recommendations", h2_style))
    for seg in session.insights["segments"]:
        story.append(Paragraph(f"<b>{seg['segment']}</b> ({seg['customer_count']} customers, {seg['revenue_pct']}% of revenue)", body_style))
        story.append(Paragraph(f"• <i>Insight:</i> {seg['insight']}", body_style))
        story.append(Paragraph(f"• <i>Action Plan:</i> {seg['recommendation']}", body_style))

    # Embedded Charts
    story.append(Paragraph("4. Key Visualisations", h2_style))
    for chart_key in ["elbow_method", "recency_vs_frequency", "segment_revenue"]:
        png_bytes = generate_chart_png(session, chart_key)
        img = RLImage(io.BytesIO(png_bytes), width=6.2 * inch, height=3.4 * inch)
        story.append(img)
        story.append(Spacer(1, 8))

    doc.build(story)
    buf.seek(0)
    return buf.getvalue()


def generate_zip_bundle(session: AnalyticsSession) -> bytes:
    """Create a ZIP package containing all CSVs, PNG charts, and the PDF report."""
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED) as zf:
        zf.writestr("01_Cleaned_Dataset.csv", session.cleaned_df.to_csv(index=False))
        zf.writestr("02_RFM_Customer_Segments.csv", session.rfm_df.to_csv(index=True))
        zf.writestr("03_Cluster_Profile_Summary.csv", session.cluster_profile.to_csv(index=True))
        zf.writestr("04_Elbow_Method_Metrics.csv", pd.DataFrame(session.elbow_results).to_csv(index=False))

        for chart_key, fname in AVAILABLE_CHARTS:
            zf.writestr(f"charts/{fname}", generate_chart_png(session, chart_key))

        zf.writestr("SEGMENTIQ_Analytics_Report.pdf", generate_pdf_report(session))

    buf.seek(0)
    return buf.getvalue()
