# SEGMENTIQ — Smart Customer Segmentation & RFM Analytics Platform

A full-stack SaaS customer analytics application powered by **React + TypeScript + Tailwind CSS + Recharts** on the frontend and **Python FastAPI + Pandas + NumPy + Scikit-learn + Matplotlib + ReportLab** on the backend.

## Architecture

- `backend/app/main.py` — FastAPI REST API (`/api/upload`, `/api/load-sample`, `/api/analysis`, `/api/recluster`, `/api/reset`, `/api/export/*`)
- `backend/app/analytics.py` — Automatic column mapping, validation, data cleaning, EDA, RFM feature engineering, `StandardScaler`, Elbow Method (`K=1..10`), Silhouette/Calinski-Harabasz/Davies-Bouldin evaluation, `KMeans(random_state=42, n_init=10)`, dynamic segment naming, and demographic/channel/category insights
- `backend/app/reports.py` — CSV exports, 200-DPI PNG chart rendering, ReportLab PDF executive report, and ZIP archive generator
- `frontend/src/` — 13-page responsive SaaS dashboard with navy sidebar, KPI cards, interactive Recharts visualisations, and full loading/error/empty states

## Running Locally

### 1. Start the FastAPI Backend (Port 8000)

```powershell
cd segmentiq/backend
.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

### 2. Start the React Frontend (Port 5173)

```powershell
cd segmentiq/frontend
npm run dev
```

Open `http://localhost:5173` in your browser. You can drag-and-drop any retail CSV or click **Load Retail Sales Dataset (5,000 rows)** to run the full pipeline immediately.
