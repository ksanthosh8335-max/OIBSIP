from __future__ import annotations

import re
from dataclasses import dataclass, field
from typing import Any, Dict, List, Optional, Tuple

import numpy as np
import pandas as pd
from sklearn.cluster import KMeans
from sklearn.metrics import (
    calinski_harabasz_score,
    davies_bouldin_score,
    silhouette_samples,
    silhouette_score,
)
from sklearn.preprocessing import StandardScaler


STANDARD_COLUMNS = [
    "Transaction_ID",
    "Date",
    "Customer_ID",
    "Gender",
    "Age",
    "Region",
    "Sales_Channel",
    "Product_ID",
    "Product_Name",
    "Product_Category",
    "Quantity",
    "Unit_Price",
    "Discount_Rate",
    "Discount_Amount",
    "Total_Amount",
    "Payment_Method",
]

REQUIRED_COLUMNS = ["Customer_ID", "Date", "Transaction_ID", "Total_Amount"]

COLUMN_SYNONYMS: Dict[str, List[str]] = {
    "Transaction_ID": [
        "transaction_id", "transactionid", "txn_id", "txnid", "invoice_no",
        "invoiceno", "invoice_id", "order_id", "orderid", "receipt_id", "bill_no",
    ],
    "Date": [
        "date", "order_date", "orderdate", "transaction_date", "transactiondate",
        "invoice_date", "invoicedate", "purchase_date", "purchasedate", "timestamp",
    ],
    "Customer_ID": [
        "customer_id", "customerid", "cust_id", "custid", "user_id", "userid",
        "client_id", "clientid", "member_id", "buyer_id",
    ],
    "Gender": ["gender", "sex", "customer_gender"],
    "Age": ["age", "customer_age", "years"],
    "Region": ["region", "area", "zone", "territory", "location", "state", "city"],
    "Sales_Channel": ["sales_channel", "saleschannel", "channel", "platform", "source"],
    "Product_ID": ["product_id", "productid", "sku", "item_id", "itemid", "prod_id"],
    "Product_Name": ["product_name", "productname", "item_name", "description", "product"],
    "Product_Category": ["product_category", "productcategory", "category", "dept", "department"],
    "Quantity": ["quantity", "qty", "units", "count", "item_quantity"],
    "Unit_Price": ["unit_price", "unitprice", "price", "rate", "item_price"],
    "Discount_Rate": ["discount_rate", "discountrate", "discount_pct", "discount_percent"],
    "Discount_Amount": ["discount_amount", "discountamount", "discount", "disc_amt"],
    "Total_Amount": [
        "total_amount", "totalamount", "amount", "sales", "revenue", "total",
        "net_amount", "total_price", "order_total", "spend", "monetary",
    ],
    "Payment_Method": ["payment_method", "paymentmethod", "payment", "pay_method", "payment_type"],
}


def _normalize_col(name: str) -> str:
    return re.sub(r"[^a-z0-9]+", "_", str(name).strip().lower()).strip("_")


def map_columns(df: pd.DataFrame) -> Tuple[pd.DataFrame, Dict[str, str], List[str]]:
    """Map incoming CSV columns to standard SEGMENTIQ schema names."""
    mapping: Dict[str, str] = {}
    used_targets = set()

    norm_to_orig = {_normalize_col(c): c for c in df.columns}
    for target in STANDARD_COLUMNS:
        target_norm = _normalize_col(target)
        candidates = [target_norm] + COLUMN_SYNONYMS.get(target, [])
        for cand in candidates:
            if cand in norm_to_orig and target not in used_targets:
                orig = norm_to_orig[cand]
                if orig not in mapping:
                    mapping[orig] = target
                    used_targets.add(target)
                    break

    mapped_df = df.rename(columns=mapping).copy()
    missing_required = [col for col in REQUIRED_COLUMNS if col not in mapped_df.columns]
    return mapped_df, mapping, missing_required


def _compute_histogram(series: pd.Series, bins: int = 14) -> List[Dict[str, Any]]:
    clean = series.dropna().astype(float)
    if clean.empty:
        return []
    counts, edges = np.histogram(clean, bins=min(bins, max(5, clean.nunique())))
    result = []
    for i in range(len(counts)):
        lo, hi = float(edges[i]), float(edges[i + 1])
        label = f"{lo:,.0f}-{hi:,.0f}" if hi - lo >= 1 else f"{lo:.2f}-{hi:.2f}"
        result.append({
            "bin": label,
            "start": round(lo, 2),
            "end": round(hi, 2),
            "count": int(counts[i]),
        })
    return result


def _assign_dynamic_segments(cluster_summary: pd.DataFrame) -> Dict[int, str]:
    """
    Dynamically assign segment names to cluster IDs based on actual RFM centroids
    relative to overall cluster medians/ranges. Never hardcodes cluster IDs.
    """
    if cluster_summary.empty:
        return {}

    df_c = cluster_summary.copy()
    r_min, r_max = df_c["Average_Recency"].min(), df_c["Average_Recency"].max()
    f_min, f_max = df_c["Average_Frequency"].min(), df_c["Average_Frequency"].max()
    m_min, m_max = df_c["Average_Monetary"].min(), df_c["Average_Monetary"].max()

    def _norm(s: pd.Series, lo: float, hi: float, invert: bool = False) -> pd.Series:
        if hi == lo:
            return pd.Series(0.5, index=s.index)
        v = (s - lo) / (hi - lo)
        return (1.0 - v) if invert else v

    df_c["r_score"] = _norm(df_c["Average_Recency"], r_min, r_max, invert=True)
    df_c["f_score"] = _norm(df_c["Average_Frequency"], f_min, f_max, invert=False)
    df_c["m_score"] = _norm(df_c["Average_Monetary"], m_min, m_max, invert=False)
    df_c["rfm_score"] = 0.35 * df_c["r_score"] + 0.30 * df_c["f_score"] + 0.35 * df_c["m_score"]

    r_med = df_c["Average_Recency"].median()
    f_med = df_c["Average_Frequency"].median()
    m_med = df_c["Average_Monetary"].median()

    # Sort clusters from highest composite RFM score to lowest
    ordered = df_c.sort_values("rfm_score", ascending=False)
    assigned: Dict[int, str] = {}
    used_names = set()

    # First pass: identify clear Champions (top RFM) and Hibernating (worst RFM & high recency)
    top_idx = int(ordered.index[0])
    assigned[top_idx] = "Champions"
    used_names.add("Champions")

    if len(ordered) >= 2:
        bot_idx = int(ordered.index[-1])
        bot_row = ordered.loc[bot_idx]
        if bot_row["Average_Recency"] >= r_med:
            assigned[bot_idx] = "Hibernating Customers"
            used_names.add("Hibernating Customers")

    # Remaining clusters classified by their actual RFM profile
    for cid, row in ordered.iterrows():
        cid_int = int(cid)
        if cid_int in assigned:
            continue

        is_recent = row["Average_Recency"] <= r_med
        is_freq = row["Average_Frequency"] >= f_med
        is_high_val = row["Average_Monetary"] >= m_med

        if is_recent and (is_freq or is_high_val) and "Loyal Customers" not in used_names:
            name = "Loyal Customers"
        elif is_recent and not is_freq and "Potential Loyalists" not in used_names:
            name = "Potential Loyalists"
        elif not is_recent and (is_freq or is_high_val) and "At-Risk Customers" not in used_names:
            name = "At-Risk Customers"
        elif not is_recent and not is_freq and not is_high_val and "Hibernating Customers" not in used_names:
            name = "Hibernating Customers"
        elif "Regular Customers" not in used_names:
            name = "Regular Customers"
        elif "Potential Loyalists" not in used_names:
            name = "Potential Loyalists"
        elif "Loyal Customers" not in used_names:
            name = "Loyal Customers"
        elif "At-Risk Customers" not in used_names:
            name = "At-Risk Customers"
        else:
            tier = int((ordered.index.get_loc(cid)) + 1)
            name = f"Segment Tier {tier}"

        assigned[cid_int] = name
        used_names.add(name)

    return assigned


SEGMENT_STRATEGIES: Dict[str, str] = {
    "Champions": (
        "Reward with VIP tiers, early access to new launches, exclusive loyalty perks, "
        "and referral incentives to maximize advocacy and retention."
    ),
    "Loyal Customers": (
        "Strengthen retention via personalized cross-sell bundles, tiered membership upgrades, "
        "and targeted category recommendations."
    ),
    "Potential Loyalists": (
        "Nurture repeat purchase habits with second-order incentives, onboarding sequences, "
        "and curated product discovery."
    ),
    "At-Risk Customers": (
        "Trigger urgent win-back campaigns with time-bound personalized offers, feedback surveys, "
        "and reminders of previously purchased categories."
    ),
    "Hibernating Customers": (
        "Deploy low-cost automated reactivation emails, deep-discount comeback vouchers, "
        "and seasonal clearance highlights."
    ),
    "Regular Customers": (
        "Increase basket size and frequency using volume bundles, free-shipping thresholds, "
        "and periodic promotional reminders."
    ),
}


@dataclass
class AnalyticsSession:
    filename: str
    raw_df: pd.DataFrame
    cleaned_df: pd.DataFrame
    column_mapping: Dict[str, str]
    quality_summary: Dict[str, Any]
    eda: Dict[str, Any]
    rfm_df: pd.DataFrame
    rfm_stats: Dict[str, Any]
    rfm_distributions: Dict[str, List[Dict[str, Any]]]
    scaled_df: pd.DataFrame
    scaling_comparison: List[Dict[str, Any]]
    elbow_results: List[Dict[str, Any]]
    recommended_k: int
    selected_k: int
    silhouette: float
    calinski_harabasz: float
    davies_bouldin: float
    cluster_profile: pd.DataFrame
    segment_mapping: Dict[int, str]
    insights: Dict[str, Any]
    charts_b64: Dict[str, str] = field(default_factory=dict)


def run_clustering_on_rfm(
    cleaned_df: pd.DataFrame,
    rfm_df: pd.DataFrame,
    scaled_df: pd.DataFrame,
    k: int,
) -> Tuple[pd.DataFrame, pd.DataFrame, Dict[int, str], float, float, float, Dict[str, Any]]:
    """Fit KMeans(n_clusters=k, random_state=42, n_init=10) and build profiles & insights."""
    k = max(2, min(int(k), min(10, len(rfm_df) - 1)))
    kmeans = KMeans(n_clusters=k, random_state=42, n_init=10)
    labels = kmeans.fit_predict(scaled_df)

    rfm_out = rfm_df.copy()
    rfm_out["Cluster"] = labels

    sil = float(silhouette_score(scaled_df, labels))
    ch = float(calinski_harabasz_score(scaled_df, labels))
    db = float(davies_bouldin_score(scaled_df, labels))
    sample_sils = silhouette_samples(scaled_df, labels)
    rfm_out["Silhouette"] = np.round(sample_sils, 4)

    total_customers = len(rfm_out)
    total_revenue = float(rfm_out["Monetary"].sum())

    profile = (
        rfm_out.groupby("Cluster")
        .agg(
            Customer_Count=("Recency", "count"),
            Average_Recency=("Recency", "mean"),
            Average_Frequency=("Frequency", "mean"),
            Average_Monetary=("Monetary", "mean"),
            Total_Revenue=("Monetary", "sum"),
            Avg_Silhouette=("Silhouette", "mean"),
        )
        .round(2)
    )
    profile["Customer_Percentage"] = (profile["Customer_Count"] / total_customers * 100).round(2)
    profile["Revenue_Percentage"] = (
        (profile["Total_Revenue"] / total_revenue * 100).round(2) if total_revenue > 0 else 0.0
    )

    seg_map = _assign_dynamic_segments(profile)
    rfm_out["Customer_Segment"] = rfm_out["Cluster"].map(seg_map)
    profile["Customer_Segment"] = profile.index.map(seg_map)
    profile["Marketing_Recommendation"] = profile["Customer_Segment"].map(
        lambda s: SEGMENT_STRATEGIES.get(
            s,
            "Deliver tailored lifecycle messaging and monitor repeat engagement.",
        )
    )
    profile["Business_Insight"] = profile.apply(
        lambda row: (
            f"{row['Customer_Segment']} account for {row['Customer_Percentage']}% of customers "
            f"and {row['Revenue_Percentage']}% of total revenue, averaging {row['Average_Frequency']} "
            f"orders and {row['Average_Monetary']:,.2f} in spend (avg recency {row['Average_Recency']} days)."
        ),
        axis=1,
    )

    insights = _build_business_insights(cleaned_df, rfm_out, profile)
    return rfm_out, profile, seg_map, round(sil, 4), round(ch, 2), round(db, 4), insights


def _safe_top_share(series: pd.Series) -> Optional[Dict[str, Any]]:
    s = series.dropna()
    if s.empty:
        return None
    vc = s.value_counts()
    top_val = str(vc.index[0])
    pct = round(float(vc.iloc[0] / len(s) * 100), 1)
    return {"label": top_val, "share_pct": pct, "count": int(vc.iloc[0])}


def _build_business_insights(
    cleaned_df: pd.DataFrame,
    rfm_out: pd.DataFrame,
    profile: pd.DataFrame,
) -> Dict[str, Any]:
    merged = cleaned_df.merge(
        rfm_out[["Cluster", "Customer_Segment"]],
        on="Customer_ID",
        how="left",
    )

    segment_details: List[Dict[str, Any]] = []
    for cid, row in profile.sort_values("Total_Revenue", ascending=False).iterrows():
        seg_name = row["Customer_Segment"]
        seg_txns = merged[merged["Customer_Segment"] == seg_name]

        top_region = _safe_top_share(seg_txns["Region"]) if "Region" in seg_txns else None
        top_cat = _safe_top_share(seg_txns["Product_Category"]) if "Product_Category" in seg_txns else None
        top_channel = _safe_top_share(seg_txns["Sales_Channel"]) if "Sales_Channel" in seg_txns else None
        top_payment = _safe_top_share(seg_txns["Payment_Method"]) if "Payment_Method" in seg_txns else None
        top_gender = _safe_top_share(seg_txns["Gender"]) if "Gender" in seg_txns else None
        avg_age = round(float(seg_txns["Age"].mean()), 1) if "Age" in seg_txns and seg_txns["Age"].notna().any() else None
        avg_disc = (
            round(float(seg_txns["Discount_Rate"].mean() * 100), 1)
            if "Discount_Rate" in seg_txns and seg_txns["Discount_Rate"].notna().any()
            else None
        )

        segment_details.append({
            "cluster": int(cid),
            "segment": seg_name,
            "customer_count": int(row["Customer_Count"]),
            "customer_pct": float(row["Customer_Percentage"]),
            "total_revenue": float(row["Total_Revenue"]),
            "revenue_pct": float(row["Revenue_Percentage"]),
            "avg_recency": float(row["Average_Recency"]),
            "avg_frequency": float(row["Average_Frequency"]),
            "avg_monetary": float(row["Average_Monetary"]),
            "insight": row["Business_Insight"],
            "recommendation": row["Marketing_Recommendation"],
            "top_region": top_region,
            "top_category": top_cat,
            "top_channel": top_channel,
            "top_payment": top_payment,
            "top_gender": top_gender,
            "avg_age": avg_age,
            "avg_discount_pct": avg_disc,
        })

    # Dimension breakdowns across segments
    def _dim_breakdown(col: str) -> List[Dict[str, Any]]:
        if col not in merged.columns:
            return []
        grp = (
            merged.groupby(col)
            .agg(
                transactions=("Transaction_ID", "nunique"),
                customers=("Customer_ID", "nunique"),
                revenue=("Total_Amount", "sum"),
            )
            .sort_values("revenue", ascending=False)
        )
        return [
            {
                "name": str(idx),
                "transactions": int(r["transactions"]),
                "customers": int(r["customers"]),
                "revenue": round(float(r["revenue"]), 2),
            }
            for idx, r in grp.iterrows()
        ]

    age_groups: List[Dict[str, Any]] = []
    if "Age" in merged.columns and merged["Age"].notna().any():
        bins = [0, 25, 35, 45, 55, 120]
        labels = ["18-25", "26-35", "36-45", "46-55", "56+"]
        merged_age = merged.copy()
        merged_age["Age_Group"] = pd.cut(merged_age["Age"], bins=bins, labels=labels, right=True)
        agrp = (
            merged_age.groupby("Age_Group", observed=False)
            .agg(
                transactions=("Transaction_ID", "nunique"),
                customers=("Customer_ID", "nunique"),
                revenue=("Total_Amount", "sum"),
            )
        )
        age_groups = [
            {
                "name": str(idx),
                "transactions": int(r["transactions"]),
                "customers": int(r["customers"]),
                "revenue": round(float(r["revenue"]), 2),
            }
            for idx, r in agrp.iterrows()
        ]

    return {
        "segments": segment_details,
        "by_region": _dim_breakdown("Region"),
        "by_category": _dim_breakdown("Product_Category"),
        "by_channel": _dim_breakdown("Sales_Channel"),
        "by_payment": _dim_breakdown("Payment_Method"),
        "by_gender": _dim_breakdown("Gender"),
        "by_age_group": age_groups,
    }


def process_dataset(raw_df: pd.DataFrame, filename: str, requested_k: Optional[int] = None) -> AnalyticsSession:
    """Run the complete end-to-end cleaning, EDA, RFM, StandardScaler, Elbow, KMeans, and Insights pipeline."""
    mapped_df, col_mapping, missing_req = map_columns(raw_df)
    if missing_req:
        raise ValueError(
            f"Missing required columns: {', '.join(missing_req)}. "
            f"Detected columns: {', '.join(raw_df.columns.tolist())}"
        )

    initial_rows = len(mapped_df)
    missing_before_by_col = {str(k): int(v) for k, v in mapped_df.isnull().sum().items()}
    total_missing_before = int(mapped_df.isnull().sum().sum())

    df = mapped_df.copy()
    df.drop_duplicates(inplace=True)
    duplicates_removed = initial_rows - len(df)

    df.dropna(subset=REQUIRED_COLUMNS, inplace=True)

    df["Date"] = pd.to_datetime(df["Date"], errors="coerce")
    df["Total_Amount"] = pd.to_numeric(df["Total_Amount"], errors="coerce")
    if "Quantity" in df.columns:
        df["Quantity"] = pd.to_numeric(df["Quantity"], errors="coerce")
    for num_col in ["Age", "Unit_Price", "Discount_Rate", "Discount_Amount"]:
        if num_col in df.columns:
            df[num_col] = pd.to_numeric(df[num_col], errors="coerce")

    df.dropna(subset=["Date", "Total_Amount"], inplace=True)
    if "Quantity" in df.columns:
        df.dropna(subset=["Quantity"], inplace=True)
        df = df[(df["Quantity"] > 0) & (df["Total_Amount"] > 0)].copy()
    else:
        df = df[df["Total_Amount"] > 0].copy()

    if len(df) < 10 or df["Customer_ID"].nunique() < 3:
        raise ValueError(
            "Dataset has too few valid records or unique customers (< 3) after cleaning to perform clustering."
        )

    df["Customer_ID"] = df["Customer_ID"].astype(str).str.strip()
    df["Transaction_ID"] = df["Transaction_ID"].astype(str).str.strip()

    cleaned_rows = len(df)
    invalid_removed = initial_rows - duplicates_removed - cleaned_rows

    quality_summary = {
        "filename": filename,
        "original_rows": int(initial_rows),
        "cleaned_rows": int(cleaned_rows),
        "duplicates_removed": int(duplicates_removed),
        "invalid_removed": int(invalid_removed),
        "missing_before_total": total_missing_before,
        "missing_before_by_col": missing_before_by_col,
        "missing_after_total": int(df.isnull().sum().sum()),
        "unique_customers": int(df["Customer_ID"].nunique()),
        "unique_transactions": int(df["Transaction_ID"].nunique()),
        "date_min": df["Date"].min().strftime("%Y-%m-%d"),
        "date_max": df["Date"].max().strftime("%Y-%m-%d"),
        "columns_detected": list(df.columns),
        "column_mapping": col_mapping,
    }

    # EDA
    total_customers = int(df["Customer_ID"].nunique())
    total_transactions = int(df["Transaction_ID"].nunique())
    total_revenue = float(df["Total_Amount"].sum())
    avg_purchase_value = total_revenue / total_transactions
    cust_summary = df.groupby("Customer_ID").agg(
        Purchase_Frequency=("Transaction_ID", "nunique"),
        Customer_Revenue=("Total_Amount", "sum"),
    )
    avg_purchase_freq = float(cust_summary["Purchase_Frequency"].mean())
    avg_customer_rev = float(cust_summary["Customer_Revenue"].mean())
    avg_quantity = float(df["Quantity"].mean()) if "Quantity" in df.columns else None

    monthly = (
        df.groupby(df["Date"].dt.to_period("M"))
        .agg(
            revenue=("Total_Amount", "sum"),
            transactions=("Transaction_ID", "nunique"),
            customers=("Customer_ID", "nunique"),
        )
        .sort_index()
    )
    monthly_sales = [
        {
            "month": str(idx),
            "revenue": round(float(r["revenue"]), 2),
            "transactions": int(r["transactions"]),
            "customers": int(r["customers"]),
        }
        for idx, r in monthly.iterrows()
    ]

    def _group_eda(col: str) -> List[Dict[str, Any]]:
        if col not in df.columns:
            return []
        g = (
            df.groupby(col)
            .agg(
                revenue=("Total_Amount", "sum"),
                transactions=("Transaction_ID", "nunique"),
                customers=("Customer_ID", "nunique"),
            )
            .sort_values("revenue", ascending=False)
        )
        return [
            {
                "name": str(idx),
                "revenue": round(float(r["revenue"]), 2),
                "transactions": int(r["transactions"]),
                "customers": int(r["customers"]),
            }
            for idx, r in g.iterrows()
        ]

    eda = {
        "kpis": {
            "total_customers": total_customers,
            "total_transactions": total_transactions,
            "total_revenue": round(total_revenue, 2),
            "avg_purchase_value": round(avg_purchase_value, 2),
            "avg_purchase_frequency": round(avg_purchase_freq, 2),
            "avg_customer_revenue": round(avg_customer_rev, 2),
            "avg_quantity": round(avg_quantity, 2) if avg_quantity is not None else None,
        },
        "monthly_sales": monthly_sales,
        "category_analysis": _group_eda("Product_Category"),
        "regional_performance": _group_eda("Region"),
        "channel_analysis": _group_eda("Sales_Channel"),
        "payment_analysis": _group_eda("Payment_Method"),
        "customer_revenue_hist": _compute_histogram(cust_summary["Customer_Revenue"], bins=12),
        "customer_frequency_hist": _compute_histogram(cust_summary["Purchase_Frequency"], bins=10),
    }

    # RFM
    reference_date = df["Date"].max() + pd.Timedelta(days=1)
    rfm = df.groupby("Customer_ID").agg(
        Recency=("Date", lambda x: int((reference_date - x.max()).days)),
        Frequency=("Transaction_ID", "nunique"),
        Monetary=("Total_Amount", "sum"),
    )
    rfm["Monetary"] = rfm["Monetary"].round(2)

    desc = rfm.describe().T
    rfm_stats = {}
    for feat in ["Recency", "Frequency", "Monetary"]:
        row = desc.loc[feat]
        rfm_stats[feat] = {
            "count": int(row["count"]),
            "mean": round(float(row["mean"]), 2),
            "std": round(float(row["std"]), 2),
            "min": round(float(row["min"]), 2),
            "p25": round(float(row["25%"]), 2),
            "median": round(float(row["50%"]), 2),
            "p75": round(float(row["75%"]), 2),
            "max": round(float(row["max"]), 2),
            "skew": round(float(rfm[feat].skew()), 3),
        }

    rfm_distributions = {
        "Recency": _compute_histogram(rfm["Recency"], bins=14),
        "Frequency": _compute_histogram(rfm["Frequency"], bins=12),
        "Monetary": _compute_histogram(rfm["Monetary"], bins=14),
    }

    # StandardScaler
    features = ["Recency", "Frequency", "Monetary"]
    scaler = StandardScaler()
    scaled_arr = scaler.fit_transform(rfm[features])
    scaled_df = pd.DataFrame(scaled_arr, columns=features, index=rfm.index).round(4)

    scaling_comparison = [
        {
            "feature": f,
            "original_mean": round(float(rfm[f].mean()), 3),
            "original_std": round(float(rfm[f].std()), 3),
            "scaled_mean": round(float(scaled_df[f].mean()), 4),
            "scaled_std": round(float(scaled_df[f].std()), 4),
        }
        for f in features
    ]

    # Elbow & Silhouette K=1..10
    max_k = min(10, len(rfm) - 1)
    elbow_results: List[Dict[str, Any]] = []
    for k in range(1, max_k + 1):
        km = KMeans(n_clusters=k, random_state=42, n_init=10)
        lbls = km.fit_predict(scaled_df)
        sil = float(silhouette_score(scaled_df, lbls)) if k >= 2 else None
        ch = float(calinski_harabasz_score(scaled_df, lbls)) if k >= 2 else None
        db = float(davies_bouldin_score(scaled_df, lbls)) if k >= 2 else None
        elbow_results.append({
            "k": k,
            "inertia": round(float(km.inertia_), 2),
            "silhouette": round(sil, 4) if sil is not None else None,
            "calinski_harabasz": round(ch, 2) if ch is not None else None,
            "davies_bouldin": round(db, 4) if db is not None else None,
        })

    # Recommend optimal K: best silhouette in practical range [3..6] (fallback [2..max_k])
    candidates = [e for e in elbow_results if e["k"] >= 3 and e["k"] <= 6 and e["silhouette"] is not None]
    if not candidates:
        candidates = [e for e in elbow_results if e["silhouette"] is not None]
    recommended_k = max(candidates, key=lambda x: x["silhouette"])["k"] if candidates else 4
    selected_k = requested_k if requested_k is not None else recommended_k

    rfm_clustered, profile, seg_map, sil_score, ch_score, db_score, insights = run_clustering_on_rfm(
        df, rfm, scaled_df, selected_k
    )

    return AnalyticsSession(
        filename=filename,
        raw_df=raw_df,
        cleaned_df=df,
        column_mapping=col_mapping,
        quality_summary=quality_summary,
        eda=eda,
        rfm_df=rfm_clustered,
        rfm_stats=rfm_stats,
        rfm_distributions=rfm_distributions,
        scaled_df=scaled_df,
        scaling_comparison=scaling_comparison,
        elbow_results=elbow_results,
        recommended_k=recommended_k,
        selected_k=selected_k,
        silhouette=sil_score,
        calinski_harabasz=ch_score,
        davies_bouldin=db_score,
        cluster_profile=profile,
        segment_mapping=seg_map,
        insights=insights,
    )
