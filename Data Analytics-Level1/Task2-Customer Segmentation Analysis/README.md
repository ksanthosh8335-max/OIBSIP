# Customer Segmentation Analysis

**Oasis Infobyte -- Data Analytics Internship (Level 1 -- Task 2)**

[![Live
Demo](https://img.shields.io/badge/Live%20Demo-SEGMENTIQ-blue?style=for-the-badge)](https://customer-segment-analysis.lovable.app/)

## Project Overview

This project applies **RFM (Recency, Frequency, Monetary) analysis** and
**K-Means clustering** to retail sales transaction data to identify
customer groups based on purchasing behavior and generate actionable
marketing recommendations.

The project also includes **SEGMENTIQ**, a full-stack web dashboard
built with **FastAPI** and **React** for interactive customer
segmentation, data visualization, and report export.

## Live Application

**[Launch SEGMENTIQ -- Customer Segmentation
Dashboard](https://customer-segment-analysis.lovable.app/)**

## Project Structure

``` text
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

-   **File:** `Dataset/retail_sales_custom_dataset.csv`
-   **Scope:** 5,000 transactions across 848 unique customers
-   **Columns:** `Transaction_ID`, `Date`, `Customer_ID`, `Gender`,
    `Age`, `Region`, `Sales_Channel`, `Product_ID`, `Product_Name`,
    `Product_Category`, `Quantity`, `Unit_Price`, `Discount_Rate`,
    `Discount_Amount`, `Total_Amount`, `Payment_Method`

## Methodology

1.  **Data Loading & Cleaning:** Inspect transaction records, handle
    formatting and data types, and validate key fields.
2.  **Exploratory Data Analysis (EDA):** Summarize sales KPIs and
    examine monthly revenue trends. Outputs include
    `01_Monthly_Sales_Trend.png` and `09_EDA_Summary.csv`.
3.  **RFM Feature Engineering:** Calculate customer-level **Recency**
    (days since last purchase), **Frequency** (transaction count), and
    **Monetary** (total spend). Outputs include `10_RFM_Analysis.csv`
    and `02_RFM_Distribution.png`.
4.  **Feature Scaling & Optimal K Selection:** Standardize RFM features
    using `StandardScaler` and evaluate candidate cluster counts with
    the **Elbow Method**. The supplied analysis summary reports `K = 4`
    and a Silhouette Score of `0.3004`.
5.  **K-Means Clustering & Profiling:** Apply K-Means, visualize cluster
    separation, and profile segment size and revenue contribution.
    Outputs include charts `04`--`08` and CSV files `11`--`13`.

> **Please verify the final cluster count:** The supplied project
> details state `K = 4` in the methodology but provide a
> customer-segment table for `K = 3`. Check the executed notebook and
> output files, then update this README so the reported model and
> segment table use the same K value.

## Key Results

### Overall EDA Summary

  Metric                                        Value
  ----------------------------------- ---------------
  Total Customers                                 848
  Total Transactions                            5,000
  Total Revenue                         ₹8,272,286.75
  Average Purchase Value                    ₹1,654.46
  Average Purchase Frequency                     5.90
  Average Customer Lifetime Revenue         ₹9,755.06
  Average Quantity per Transaction               1.95

### Customer Segments (Supplied Summary: K = 3)

  ----------------------------------------------------------------------------------------------------
   Cluster   Segment           Customers    Share       Avg         Avg Avg Monetary Recommended
                                              (%)   Recency   Frequency          (₹) Action
                                                     (days)                          
  ---------- --------------- ----------- -------- --------- ----------- ------------ -----------------
    **0**    **Loyal                 327   38.56%     77.63        6.73   ₹10,614.39 Membership
             Customers**                                                             programs,
                                                                                     personalized
                                                                                     offers, and
                                                                                     cross-selling
                                                                                     campaigns

    **1**    **Regular               226   26.65%     77.00        4.10    ₹5,185.24 Discount coupons,
             Customers**                                                             product bundles,
                                                                                     and personalized
                                                                                     recommendations

    **2**    **Hibernating           147   17.33%    334.82        3.63    ₹5,454.25 Reactivation
             Customers**                                                             campaigns,
                                                                                     special
                                                                                     discounts, and
                                                                                     win-back emails
  ----------------------------------------------------------------------------------------------------

## Setup & Usage

### 1. Run the Jupyter Notebook

Install dependencies and launch the notebook:

``` bash
pip install -r requirements.txt
jupyter notebook main/Customer_Segmentation_Analysis.ipynb
```

Generated charts (`01`--`08`, `.png`) and tables (`09`--`13`, `.csv`)
are saved in the `Output/` directory.

### 2. Run the SEGMENTIQ Web Platform Locally

See [`segmentiq/README.md`](segmentiq/README.md) for complete platform
setup details.

**Terminal 1 -- FastAPI Backend (Port 8000)**

``` powershell
cd segmentiq/backend
.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

**Terminal 2 -- React Frontend (Port 5173)**

``` powershell
cd segmentiq/frontend
npm run dev
```

Open <http://localhost:5173> in your browser to upload a CSV or load the
sample retail sales dataset.

## Technologies Used

-   **Programming & Analysis:** Python, Pandas, NumPy, Scikit-learn
-   **Visualization:** Matplotlib, Seaborn, Recharts
-   **Machine Learning:** RFM Analysis, StandardScaler, K-Means
    Clustering
-   **Backend:** FastAPI
-   **Frontend:** React, TypeScript, Tailwind CSS
-   **Development:** Jupyter Notebook, VS Code

## Internship

**Organization:** Oasis Infobyte\
**Role:** Data Analytics Intern\
**Project:** Level 1 -- Task 2: Customer Segmentation Analysis
