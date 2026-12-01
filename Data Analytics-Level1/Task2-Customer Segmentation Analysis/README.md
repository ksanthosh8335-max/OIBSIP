# Customer Segmentation Analysis (Amazon Sales)

## Oasis Infobyte – Data Analytics Internship

### Task 2: Customer / Product Segmentation Analysis

## Project Overview

This project performs RFM-based segmentation and K-Means clustering on Amazon sales data to group products/customers into distinct behavioral segments and support targeted business strategies.

## Project Structure

```text
Data Analytics-Task 2-Customer Segmentation Analysis/
├── Dataset/
│   └── Amazon_Sale_Report.csv
├── Notebook/
│   └── Amazon_Product_Segmentation.ipynb
├── Output/
│   ├── Product_Segmentation_Results.csv
│   └── Product_Cluster_Profile.csv
├── Visualizations/
│   ├── 01_Elbow_Method.png
│   ├── 02_Recency_vs_Frequency.png
│   ├── 03_Frequency_vs_Monetary.png
│   └── 04_Product_Cluster_Distribution.png
├── README.md
└── requirements.txt
```

## Setup

1. Place `Amazon_Sale_Report.csv` inside `Dataset/`.
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Run `Notebook/Amazon_Product_Segmentation.ipynb` to generate outputs in `Output/` and charts in `Visualizations/`.
