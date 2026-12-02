export type PageId =
  | 'dashboard'
  | 'cleaning'
  | 'eda'
  | 'rfm'
  | 'standardisation'
  | 'elbow'
  | 'clustering'
  | 'visualisation'
  | 'segments'
  | 'evaluation'
  | 'reports';

export interface QualitySummary {
  filename: string;
  original_rows: number;
  cleaned_rows: number;
  duplicates_removed: number;
  invalid_removed: number;
  missing_before_total: number;
  missing_before_by_col: Record<string, number>;
  missing_after_total: number;
  unique_customers: number;
  unique_transactions: number;
  date_min: string;
  date_max: string;
  columns_detected: string[];
  column_mapping: Record<string, string>;
}

export interface EdaGroupItem {
  name: string;
  revenue: number;
  transactions: number;
  customers: number;
}

export interface HistBin {
  bin: string;
  start: number;
  end: number;
  count: number;
}

export interface EdaData {
  kpis: {
    total_customers: number;
    total_transactions: number;
    total_revenue: number;
    avg_purchase_value: number;
    avg_purchase_frequency: number;
    avg_customer_revenue: number;
    avg_quantity: number | null;
  };
  monthly_sales: {
    month: string;
    revenue: number;
    transactions: number;
    customers: number;
  }[];
  category_analysis: EdaGroupItem[];
  regional_performance: EdaGroupItem[];
  channel_analysis: EdaGroupItem[];
  payment_analysis: EdaGroupItem[];
  customer_revenue_hist: HistBin[];
  customer_frequency_hist: HistBin[];
}

export interface RfmStat {
  count: number;
  mean: number;
  std: number;
  min: number;
  p25: number;
  median: number;
  p75: number;
  max: number;
  skew: number;
}

export interface RfmRecord {
  Customer_ID: string;
  Recency: number;
  Frequency: number;
  Monetary: number;
  Cluster: number;
  Silhouette: number;
  Customer_Segment: string;
}

export interface ScalingComparisonItem {
  feature: string;
  original_mean: number;
  original_std: number;
  scaled_mean: number;
  scaled_std: number;
}

export interface ElbowPoint {
  k: number;
  inertia: number;
  silhouette: number | null;
  calinski_harabasz: number | null;
  davies_bouldin: number | null;
}

export interface ClusterProfileItem {
  Cluster: number;
  Customer_Count: number;
  Average_Recency: number;
  Average_Frequency: number;
  Average_Monetary: number;
  Total_Revenue: number;
  Avg_Silhouette: number;
  Customer_Percentage: number;
  Revenue_Percentage: number;
  Customer_Segment: string;
  Marketing_Recommendation: string;
  Business_Insight: string;
}

export interface TopShare {
  label: string;
  share_pct: number;
  count: number;
}

export interface SegmentDetail {
  cluster: number;
  segment: string;
  customer_count: number;
  customer_pct: number;
  total_revenue: number;
  revenue_pct: number;
  avg_recency: number;
  avg_frequency: number;
  avg_monetary: number;
  insight: string;
  recommendation: string;
  top_region: TopShare | null;
  top_category: TopShare | null;
  top_channel: TopShare | null;
  top_payment: TopShare | null;
  top_gender: TopShare | null;
  avg_age: number | null;
  avg_discount_pct: number | null;
}

export interface AnalysisResponse {
  has_data: boolean;
  filename: string;
  quality_summary: QualitySummary;
  cleaned_preview: Record<string, string | number | null>[];
  eda: EdaData;
  rfm_stats: Record<'Recency' | 'Frequency' | 'Monetary', RfmStat>;
  rfm_distributions: Record<'Recency' | 'Frequency' | 'Monetary', HistBin[]>;
  rfm_table: RfmRecord[];
  scaling_comparison: ScalingComparisonItem[];
  scaled_preview: {
    Customer_ID: string;
    Recency: number;
    Frequency: number;
    Monetary: number;
  }[];
  elbow_results: ElbowPoint[];
  recommended_k: number;
  selected_k: number;
  evaluation: {
    silhouette_score: number;
    calinski_harabasz_score: number;
    davies_bouldin_score: number;
    total_customers: number;
    selected_k: number;
    recommended_k: number;
  };
  cluster_profile: ClusterProfileItem[];
  segment_mapping: Record<string, string>;
  insights: {
    segments: SegmentDetail[];
    by_region: EdaGroupItem[];
    by_category: EdaGroupItem[];
    by_channel: EdaGroupItem[];
    by_payment: EdaGroupItem[];
    by_gender: EdaGroupItem[];
    by_age_group: EdaGroupItem[];
  };
  available_charts: { key: string; filename: string }[];
}
