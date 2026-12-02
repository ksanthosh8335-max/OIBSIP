# Customer Segmentation Analysis

**Oasis Infobyte – Data Analytics Internship (Level 1 – Task 2)**

## Project Overview

This project performs **RFM (Recency, Frequency, Monetary) analysis** and **K-Means clustering** on retail sales transaction data to segment customers into distinct behavioral groups and generate actionable marketing recommendations. It also includes **SEGMENTIQ**, a full-stack web dashboard (`FastAPI` + `React`) for interactive customer segmentation, visualization, and report export.

## Project Structure

```text
Task2-Customer Segmentation Analysis/
├── Dataset/
│   └── retail_sales_custom_dataset.csv
├── main/
│   └── Customer_Segmentation_Analysis.ipynb
├── Output/
│   ├── 01_Monthly_Sales_Trend.png
│   ├── 02_RFM_Distribution.png
│   ├── 03_Elbow_Method.png
│   ├── 04_Recency_Frequency_Clusters.png
│   ├── 05_Frequency_Monetary_Clusters.png
│   ├── 06_Recency_Monetary_Clusters.png
│   ├── 07_Cluster_Distribution.png
│   ├── 08_Segment_Revenue_Contribution.png
│   ├── 09_EDA_Summary.csv
│   ├── 10_RFM_Analysis.csv
│   ├── 11_KMeans_Clustering_Results.csv
│   ├── 12_Customer_Cluster_Profile.csv
│   └── 13_Business_Insights.csv
├── segmentiq/
│   ├── backend/          # FastAPI REST API, analytics pipeline & report generator
│   ├── frontend/         # React + TypeScript + Tailwind CSS + Recharts dashboard
│   └── README.md
├── README.md
└── requirements.txt
```

## Dataset

- **File:** `Dataset/retail_sales_custom_dataset.csv`
- **Scope:** 5,000 transactions across 848 unique customers
- **Columns:** `Transaction_ID`, `Date`, `Customer_ID`, `Gender`, `Age`, `Region`, `Sales_Channel`, `Product_ID`, `Product_Name`, `Product_Category`, `Quantity`, `Unit_Price`, `Discount_Rate`, `Discount_Amount`, `Total_Amount`, `Payment_Method`

## Methodology

1. **Data Loading & Cleaning:** Inspect transaction records, handle formatting/types, and validate key fields.
2. **Exploratory Data Analysis (EDA):** Summarize overall sales KPIs and plot monthly revenue trends (`01_Monthly_Sales_Trend.png`, `09_EDA_Summary.csv`).
3. **RFM Feature Engineering:** Compute customer-level **Recency** (days since last purchase), **Frequency** (transaction count), and **Monetary** (total spend) (`10_RFM_Analysis.csv`, `02_RFM_Distribution.png`).
4. **Feature Scaling & Optimal K Selection:** Standardize RFM features using `StandardScaler` and evaluate cluster counts using the **Elbow Method** (`03_Elbow_Method.png`), selecting `K = 4` (Silhouette Score: `0.3004`).
5. **K-Means Clustering & Profiling:** Fit K-Means (`K = 4`), visualize cluster separations (`04`–`06`), and profile each segment's size and revenue contribution (`07`–`08`, `11`–`13`).

## Key Results

### Overall EDA Summary
| Metric | Value |
| :--- | ---: |
| Total Customers | 848 |
| Total Transactions | 5,000 |
| Total Revenue | ₹8,272,286.75 |
| Average Purchase Value | ₹1,654.46 |
| Average Purchase Frequency | 5.90 |
| Average Customer Lifetime Revenue | ₹9,755.06 |
| Average Quantity per Transaction | 1.95 |

### Customer Segments (`K = 2`)
| Cluster | Segment | Customers | Share (%) | Avg Recency (days) | Avg Frequency | Avg Monetary (₹) | Recommended Action |
| :---: | :--- | ---: | ---: | ---: | ---: | ---: | :--- |
| **3** | **Champions** | 148 | 17.45% | 69.28 | 9.05 | ₹19,106.36 | VIP rewards, exclusive offers, loyalty points, and premium memberships |
| **0** | **Loyal Customers** | 327 | 38.56% | 77.63 | 6.73 | ₹10,614.39 | Membership programs, personalized offers, and cross-selling campaigns |
| **1** | **Regular Customers** | 226 | 26.65% | 77.00 | 4.10 | ₹5,185.24 | Discount coupons, product bundles, and personalized recommendations |
| **2** | **Hibernating Customers** | 147 | 17.33% | 334.82 | 3.63 | ₹5,454.25 | Reactivation campaigns, special discounts, and win-back emails |

## Setup & Usage

### 1. Run the Jupyter Notebook
Install Python dependencies and execute `main/Customer_Segmentation_Analysis.ipynb`:

```bash
pip install -r requirements.txt
jupyter notebook main/Customer_Segmentation_Analysis.ipynb
```

All generated charts (`01`–`08` `.png`) and tables (`09`–`13` `.csv`) are saved to `Output/`.

### 2. Run the SEGMENTIQ Web Platform (Optional)
See [segmentiq/README.md](segmentiq/README.md) for full details.

```powershell
# Terminal 1 — FastAPI Backend (Port 8000)
cd segmentiq/backend
.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload

# Terminal 2 — React Frontend (Port 5173)
cd segmentiq/frontend
npm run dev
```

Open `http://localhost:5173` in your browser to upload a CSV or load the sample 5,000-row retail sales dataset interactively.
