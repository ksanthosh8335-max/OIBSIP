# Retail Sales Exploratory Data Analysis (EDA) Report

**Organization:** Oasis Infobyte – Data Analytics Internship (Level 1, Task 1)  
**Notebook:** [Retail_Sales_EDAs.ipynb](../notebooks/Retail_Sales_EDAs.ipynb)  
**Dataset:** [retail_sales_custom_dataset.csv](../dataset/retail_sales_custom_dataset.csv)

---

## 1. Executive Summary

Exploratory Data Analysis was conducted on **5,000 retail transactions** spanning **January 1, 2024 to December 31, 2025** across **848 unique customers**. The dataset has **0 missing values** and **0 duplicate rows** across 16 source columns.

| Metric | Value |
| --- | --- |
| Total Transactions | 5,000 |
| Unique Customers | 848 |
| Total Units Sold | 9,768 |
| Total Revenue | \$8,272,286.75 |
| Average Order Value (Mean) | \$1,654.46 |
| Median Order Value | \$1,077.30 |
| Date Coverage | 2024-01-01 to 2025-12-31 |

---

## 2. Dataset Overview & Descriptive Statistics

### Numerical Summary

| Feature | Mean | Median | Mode | Std. Dev. |
| --- | --- | --- | --- | --- |
| Age | 43.61 | 44.00 | 18.0 | 15.16 |
| Quantity | 1.95 | 2.00 | 1.0 | 1.13 |
| Unit_Price | \$894.77 | \$799.00 | \$899.00 | \$666.02 |
| Discount_Rate | 0.0527 | 0.0500 | 0.0000 | 0.0596 |
| Discount_Amount | \$92.98 | \$14.90 | \$0.00 | \$181.47 |
| Total_Amount | \$1,654.46 | \$1,077.30 | \$899.00 | \$1,737.69 |

---

## 3. Time-Series Sales Analysis

### Monthly Sales Trend (2024)

In 2024, monthly sales peaked in **November (\$442,174.05)** followed by **December (\$403,851.85)**, while **February (\$281,968.70)** and **August (\$294,868.30)** recorded the lowest monthly revenues.

![Monthly Sales Trend](../visualizations/01_monthly_sales_trend.png)

### Quarterly Sales Performance (2024–2025)

| Quarter | Total Revenue |
| --- | --- |
| 2024 Q1 | \$888,769.95 |
| 2024 Q2 | \$1,032,652.80 |
| 2024 Q3 | \$1,008,993.25 |
| 2024 Q4 | \$1,210,237.80 |
| 2025 Q1 | \$848,643.25 |
| 2025 Q2 | \$1,081,075.75 |
| 2025 Q3 | \$1,010,660.50 |
| 2025 Q4 | \$1,191,253.45 |

Both years follow a consistent seasonal pattern: **Q1 is the softest quarter** (\$888.8K in 2024, \$848.6K in 2025), while **Q4 is the strongest** (\$1.21M in 2024, \$1.19M in 2025).

![Quarterly Sales Trend](../visualizations/02_quarterly_sales_trend.png)

---

## 4. Customer Demographics Analysis

### Age Group Distribution & Spending

| Age Group | Transactions | Avg. Order Value | Total Revenue |
| --- | --- | --- | --- |
| 18–25 | 749 | \$1,623.08 | \$1,215,683.95 |
| 26–35 | 994 | \$1,693.99 | \$1,683,826.10 |
| 36–45 | 863 | \$1,555.03 | \$1,341,988.70 |
| 46–55 | 1,009 | \$1,730.37 | \$1,745,945.60 |
| 56–65 | 964 | \$1,694.53 | \$1,633,527.35 |
| Above 65 | 421 | \$1,547.07 | \$651,315.05 |

- **46–55** is both the largest customer segment (**1,009 transactions**) and the highest-spending segment (**\$1,730.37 average order value**, **\$1,745,945.60 total revenue**).
- **26–35** (994 transactions) and **56–65** (964 transactions) also represent core purchasing groups.

![Customer Age Distribution](../visualizations/03_customer_age_distribution.png)

![Average Spending by Age Group](../visualizations/08_avg_spending_by_age_group.png)

### Gender Distribution

| Gender | Transactions | Share |
| --- | --- | --- |
| Male | 2,504 | 50.1% |
| Female | 2,312 | 46.2% |
| Non-binary | 184 | 3.7% |

![Customer Gender Distribution](../visualizations/04_customer_gender_distribution.png)

---

## 5. Product & Category Performance

### Revenue by Product Category

| Product Category | Transactions | Quantity Sold | Total Revenue | Avg. Order Value |
| --- | --- | --- | --- | --- |
| Electronics | 1,240 | 2,423 | \$3,687,963.05 | \$2,974.16 |
| Clothing | 1,234 | 2,403 | \$2,124,722.15 | \$1,721.82 |
| Sports | 600 | 1,163 | \$1,126,225.15 | \$1,877.04 |
| Beauty | 952 | 1,872 | \$687,847.95 | \$722.53 |
| Home & Kitchen | 366 | 705 | \$391,332.80 | \$1,069.22 |
| Stationery | 608 | 1,202 | \$254,195.65 | \$418.08 |

- **Electronics** dominates revenue at **\$3,687,963.05** (44.6% of total revenue) with the highest average order value (\$2,974.16).
- **Clothing** ranks second in revenue (**\$2,124,722.15**) and nearly matches Electronics in transaction volume (1,234 vs. 1,240).

![Revenue by Product Category](../visualizations/05_revenue_by_product_category.png)

### Top 10 Best-Selling Products (by Quantity Sold)

| Rank | Product Name | Quantity Sold | Total Revenue |
| --- | --- | --- | --- |
| 1 | Casual Shirt | 524 | \$446,668.15 |
| 2 | Smart Watch | 466 | \$1,103,433.45 |
| 3 | Cotton T-Shirt | 459 | \$216,615.90 |
| 4 | Sketch Book | 430 | \$60,486.55 |
| 5 | Lip Balm | 428 | \$60,941.00 |
| 6 | Bluetooth Headphones | 407 | \$575,765.90 |
| 7 | Shampoo | 378 | \$106,698.15 |
| 8 | Sports Cap | 378 | \$141,425.55 |
| 9 | Ball Pen Pack | 359 | \$33,486.75 |
| 10 | Mechanical Keyboard | 346 | \$716,544.15 |

![Top 10 Best-Selling Products](../visualizations/06_top_10_best_selling_products.png)

---

## 6. Correlation Analysis

Correlation coefficients with `Total_Amount`:

| Variable | Correlation with Total_Amount |
| --- | --- |
| Unit_Price | 0.7179 |
| Quantity | 0.5536 |
| Discount_Amount | 0.4836 |
| Age | 0.0034 |
| Discount_Rate | -0.0511 |

`Unit_Price` (`r = 0.72`) and `Quantity` (`r = 0.55`) are the primary drivers of transaction total, while `Age` (`r = 0.003`) has virtually no linear relationship with spending.

![Correlation Heatmap](../visualizations/07_correlation_heatmap.png)

---

## 7. Combined Retail Sales Dashboard

![Retail Sales Analysis Dashboard](../visualizations/09_retail_sales_dashboard.png)

---

## 8. Business Recommendations

1. **Capitalize on Electronics & High-Ticket Tech:** Electronics generates \$3.69M (44.6% of total revenue), led by items such as Smart Watches (\$1.10M) and Mechanical Keyboards (\$716.5K). Expand tech bundles, cross-sell accessories, and offer checkout protection plans.
2. **Focus Premium Campaigns on Ages 46–55 & 26–35:** The 46–55 bracket leads in both volume (1,009 orders) and average spend (\$1,730.37). Target premium offerings and loyalty perks to 46–55, while using entry-level bundles to grow the 18–25 segment.
3. **Plan Around Q4 Surges and Q1/February Dips:** Allocate peak inventory and ad spend for Q4 (specifically November–December) and run targeted promotions or clearance campaigns in February/Q1 to smooth seasonal revenue dips.
4. **Maintain Inclusive, Balanced Messaging:** With Male (50.1%) and Female (46.2%) shoppers nearly evenly split, keep product positioning and creative campaigns broadly appealing.
