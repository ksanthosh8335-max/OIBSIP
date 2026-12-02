import React from 'react';
import {
  Database,
  DollarSign,
  FileCheck2,
  FileSpreadsheet,
  RefreshCw,
  ShoppingBag,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { AnalysisResponse, PageId } from '../types/analytics';
import { CLUSTER_COLORS, DARK_TOOLTIP_STYLE, formatCurrency, formatNumber } from '../lib/utils';
import { Badge, Button, Card, CardContent, CardHeader, KpiCard } from '../components/ui';

export function DashboardPage({
  data,
  onNavigate,
}: {
  data: AnalysisResponse;
  onNavigate: (page: PageId) => void;
}) {
  const { kpis, monthly_sales, category_analysis, regional_performance } = data.eda;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white">Executive Dashboard</h2>
          <p className="text-sm text-slate-400">
            Live analytics from <span className="font-medium text-slate-200">{data.filename}</span> (
            {data.quality_summary.date_min} to {data.quality_summary.date_max})
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="blue">K = {data.selected_k} Clusters</Badge>
          <Badge variant="purple">Silhouette: {data.evaluation.silhouette_score}</Badge>
          <Button variant="outline" size="sm" onClick={() => onNavigate('visualisation')}>
            Cluster Visualisation
          </Button>
          <Button size="sm" onClick={() => onNavigate('reports')}>
            Export Report
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <KpiCard
          label="Total Customers"
          value={formatNumber(kpis.total_customers)}
          subtext={`${data.cluster_profile.length} behavioral segments`}
          icon={<Users className="h-5 w-5" />}
          accent="blue"
        />
        <KpiCard
          label="Total Transactions"
          value={formatNumber(kpis.total_transactions)}
          subtext={`Cleaned from ${formatNumber(data.quality_summary.original_rows)} raw rows`}
          icon={<ShoppingBag className="h-5 w-5" />}
          accent="purple"
        />
        <KpiCard
          label="Total Revenue"
          value={formatCurrency(kpis.total_revenue)}
          subtext="Net sales across all channels"
          icon={<DollarSign className="h-5 w-5" />}
          accent="emerald"
        />
        <KpiCard
          label="Average Purchase Value"
          value={formatCurrency(kpis.avg_purchase_value)}
          subtext="Revenue per transaction"
          icon={<TrendingUp className="h-5 w-5" />}
          accent="sky"
        />
        <KpiCard
          label="Average Purchase Frequency"
          value={formatNumber(kpis.avg_purchase_frequency)}
          subtext="Orders per unique customer"
          icon={<RefreshCw className="h-5 w-5" />}
          accent="indigo"
        />
        <KpiCard
          label="Average Customer Revenue"
          value={formatCurrency(kpis.avg_customer_revenue)}
          subtext="Lifetime spend per customer"
          icon={<Database className="h-5 w-5" />}
          accent="amber"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader
            title="Monthly Sales Revenue Trend"
            subtitle="Aggregated revenue across all cleaned transactions"
          />
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={monthly_sales}>
                <defs>
                  <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} />
                <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} />
                <Tooltip
                  formatter={(v: number) => [formatCurrency(v), 'Revenue']}
                  contentStyle={DARK_TOOLTIP_STYLE}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#3b82f6"
                  strokeWidth={2.5}
                  fill="url(#revGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader title="Customer Segment Share" subtitle="Distribution across K-Means clusters" />
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={data.cluster_profile}
                  dataKey="Customer_Count"
                  nameKey="Customer_Segment"
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={90}
                  paddingAngle={3}
                  stroke="#0f172a"
                >
                  {data.cluster_profile.map((_, i) => (
                    <Cell key={i} fill={CLUSTER_COLORS[i % CLUSTER_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(v: number, name: string) => [`${v} customers`, name]}
                  contentStyle={DARK_TOOLTIP_STYLE}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader title="Category Revenue Performance" subtitle="Top product categories by total sales" />
          <CardContent>
            {category_analysis.length > 0 ? (
              <ResponsiveContainer width="100%" height={270}>
                <BarChart data={category_analysis}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#94a3b8' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} />
                  <Tooltip
                    formatter={(v: number) => [formatCurrency(v), 'Revenue']}
                    contentStyle={DARK_TOOLTIP_STYLE}
                  />
                  <Bar dataKey="revenue" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-sm text-slate-400">No Product_Category column in dataset.</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader title="Regional Performance" subtitle="Revenue contribution by region" />
          <CardContent>
            {regional_performance.length > 0 ? (
              <ResponsiveContainer width="100%" height={270}>
                <BarChart data={regional_performance} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis type="number" tick={{ fontSize: 11, fill: '#94a3b8' }} />
                  <YAxis dataKey="name" type="category" width={90} tick={{ fontSize: 11, fill: '#94a3b8' }} />
                  <Tooltip
                    formatter={(v: number) => [formatCurrency(v), 'Revenue']}
                    contentStyle={DARK_TOOLTIP_STYLE}
                  />
                  <Bar dataKey="revenue" fill="#3b82f6" radius={[0, 8, 8, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-sm text-slate-400">No Region column in dataset.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export function CleaningPage({ data }: { data: AnalysisResponse }) {
  const q = data.quality_summary;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-white">Data Cleaning &amp; Quality</h2>
        <p className="text-sm text-slate-400">
          Automated missing-value detection, deduplication, type casting, and invalid record filtering.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          label="Original Rows"
          value={formatNumber(q.original_rows)}
          icon={<FileSpreadsheet className="h-5 w-5" />}
          accent="blue"
        />
        <KpiCard
          label="Cleaned Rows"
          value={formatNumber(q.cleaned_rows)}
          subtext={`${((q.cleaned_rows / q.original_rows) * 100).toFixed(1)}% retained`}
          icon={<FileCheck2 className="h-5 w-5" />}
          accent="emerald"
        />
        <KpiCard
          label="Duplicates Removed"
          value={formatNumber(q.duplicates_removed)}
          icon={<RefreshCw className="h-5 w-5" />}
          accent="purple"
        />
        <KpiCard
          label="Invalid / Null Removed"
          value={formatNumber(q.invalid_removed)}
          subtext={`Missing before: ${q.missing_before_total} → after: ${q.missing_after_total}`}
          icon={<Sparkles className="h-5 w-5" />}
          accent="amber"
        />
      </div>

      <Card>
        <CardHeader title="Missing Values Audit (Before Cleaning)" subtitle="Per-column null count detected" />
        <CardContent>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
            {Object.entries(q.missing_before_by_col).map(([col, cnt]) => (
              <div key={col} className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
                <p className="truncate text-xs font-medium text-slate-400">{col}</p>
                <p className="mt-1 text-lg font-bold text-white">{cnt}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader title="Cleaned Dataset Preview" subtitle="First 20 validated & standardized records" />
        <CardContent className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-800/70 text-slate-300">
              <tr>
                {data.cleaned_preview[0] &&
                  Object.keys(data.cleaned_preview[0]).map((col) => (
                    <th key={col} className="whitespace-nowrap px-3 py-2.5 font-semibold">
                      {col}
                    </th>
                  ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {data.cleaned_preview.slice(0, 20).map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-800/40">
                  {Object.values(row).map((val, cIdx) => (
                    <td key={cIdx} className="whitespace-nowrap px-3 py-2 text-slate-300">
                      {val === null ? '—' : String(val)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
