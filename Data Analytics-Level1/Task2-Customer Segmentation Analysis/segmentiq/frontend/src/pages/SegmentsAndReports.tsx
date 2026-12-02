import React from 'react';
import {
  Award,
  CheckCircle2,
  Download,
  FileArchive,
  FileSpreadsheet,
  FileText,
  Image as ImageIcon,
  Lightbulb,
  Target,
  Users,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { AnalysisResponse } from '../types/analytics';
import { api } from '../lib/api';
import { CLUSTER_COLORS, DARK_TOOLTIP_STYLE, formatCurrency, formatNumber, SEGMENT_BADGE_COLORS } from '../lib/utils';
import { Badge, Button, Card, CardContent, CardHeader, KpiCard } from '../components/ui';

export function SegmentsPage({ data }: { data: AnalysisResponse }) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-white">Customer Segments</h2>
        <p className="text-sm text-slate-400">
          Dynamic customer personas generated from actual RFM cluster centroids — never hardcoded.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {data.insights.segments.map((seg) => (
          <Card key={seg.cluster} className="flex flex-col justify-between p-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <Badge className={SEGMENT_BADGE_COLORS[seg.segment]}>{seg.segment}</Badge>
                <span className="text-xs font-semibold text-slate-500">Cluster #{seg.cluster}</span>
              </div>
              <div className="mt-4 flex items-baseline justify-between">
                <div>
                  <p className="text-2xl font-bold text-white">{seg.customer_count}</p>
                  <p className="text-xs text-slate-400">{seg.customer_pct}% of customer base</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-blue-400">{seg.revenue_pct}%</p>
                  <p className="text-xs text-slate-400">of total revenue</p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl border border-slate-800 bg-slate-950/70 p-3 text-center">
                <div>
                  <p className="text-[11px] text-slate-400">Recency</p>
                  <p className="text-sm font-bold text-white">{seg.avg_recency}d</p>
                </div>
                <div>
                  <p className="text-[11px] text-slate-400">Frequency</p>
                  <p className="text-sm font-bold text-white">{seg.avg_frequency}</p>
                </div>
                <div>
                  <p className="text-[11px] text-slate-400">Monetary</p>
                  <p className="text-sm font-bold text-white">{formatCurrency(seg.avg_monetary)}</p>
                </div>
              </div>
            </div>

            <div className="mt-4 space-y-1 border-t border-slate-800 pt-3 text-xs text-slate-400">
              {seg.top_category && (
                <p>
                  Top Category: <span className="font-semibold text-slate-200">{seg.top_category.label}</span> ({seg.top_category.share_pct}%)
                </p>
              )}
              {seg.top_region && (
                <p>
                  Top Region: <span className="font-semibold text-slate-200">{seg.top_region.label}</span> ({seg.top_region.share_pct}%)
                </p>
              )}
              {seg.top_channel && (
                <p>
                  Preferred Channel: <span className="font-semibold text-slate-200">{seg.top_channel.label}</span> ({seg.top_channel.share_pct}%)
                </p>
              )}
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader title="Customers per Segment" subtitle="Headcount distribution across segments" />
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={data.insights.segments}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="segment" tick={{ fontSize: 11, fill: '#94a3b8' }} />
                <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} />
                <Tooltip contentStyle={DARK_TOOLTIP_STYLE} />
                <Bar dataKey="customer_count" radius={[8, 8, 0, 0]} name="Customers">
                  {data.insights.segments.map((_, i) => (
                    <Cell key={i} fill={CLUSTER_COLORS[i % CLUSTER_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader title="Revenue Contribution by Segment" subtitle="Total monetary value generated per segment" />
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={data.insights.segments}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="segment" tick={{ fontSize: 11, fill: '#94a3b8' }} />
                <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} />
                <Tooltip
                  formatter={(v: number) => [formatCurrency(v), 'Total Revenue']}
                  contentStyle={DARK_TOOLTIP_STYLE}
                />
                <Bar dataKey="total_revenue" radius={[8, 8, 0, 0]} name="Total Revenue">
                  {data.insights.segments.map((_, i) => (
                    <Cell key={i} fill={CLUSTER_COLORS[i % CLUSTER_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export function InsightsPage({ data }: { data: AnalysisResponse }) {
  const { insights } = data;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-white">Business Insights &amp; Strategy</h2>
        <p className="text-sm text-slate-400">
          Actionable marketing recommendations paired with regional, demographic, category, channel, and payment analysis.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {insights.segments.map((seg) => (
          <Card key={seg.cluster} className="p-5">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-blue-400" />
                <h3 className="text-base font-bold text-white">{seg.segment}</h3>
              </div>
              <Badge variant="purple">{seg.revenue_pct}% Revenue</Badge>
            </div>
            <p className="mt-2.5 text-sm text-slate-300">{seg.insight}</p>
            <div className="mt-3 rounded-xl border border-blue-500/20 bg-blue-500/10 p-3 text-xs text-blue-200">
              <span className="font-semibold text-blue-300">Recommended Action: </span>
              {seg.recommendation}
            </div>
            <div className="mt-3 flex flex-wrap gap-2 text-xs">
              {seg.avg_age !== null && <Badge>Avg Age: {seg.avg_age}</Badge>}
              {seg.top_gender && <Badge>Gender: {seg.top_gender.label} ({seg.top_gender.share_pct}%)</Badge>}
              {seg.top_payment && <Badge>Payment: {seg.top_payment.label}</Badge>}
              {seg.avg_discount_pct !== null && <Badge>Avg Discount: {seg.avg_discount_pct}%</Badge>}
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {[
          { title: 'Age Group Performance', items: insights.by_age_group, color: '#3b82f6' },
          { title: 'Gender Breakdown', items: insights.by_gender, color: '#8b5cf6' },
          { title: 'Payment Method Revenue', items: insights.by_payment, color: '#0ea5e9' },
        ].map((block) => (
          <Card key={block.title}>
            <CardHeader title={block.title} />
            <CardContent>
              {block.items.length > 0 ? (
                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={block.items}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#94a3b8' }} />
                    <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} />
                    <Tooltip
                      formatter={(v: number) => [formatCurrency(v), 'Revenue']}
                      contentStyle={DARK_TOOLTIP_STYLE}
                    />
                    <Bar dataKey="revenue" fill={block.color} radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <p className="text-sm text-slate-400">Column not present in dataset.</p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function EvaluationPage({ data }: { data: AnalysisResponse }) {
  const ev = data.evaluation;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-white">Model Evaluation</h2>
        <p className="text-sm text-slate-400">
          Quantitative clustering quality metrics computed on StandardScaler-normalized RFM features.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          label="Silhouette Score"
          value={String(ev.silhouette_score)}
          subtext="Range [-1, 1] — higher is better"
          icon={<Award className="h-5 w-5" />}
          accent="blue"
        />
        <KpiCard
          label="Calinski-Harabasz"
          value={formatNumber(ev.calinski_harabasz_score)}
          subtext="Variance ratio — higher is better"
          icon={<Target className="h-5 w-5" />}
          accent="purple"
        />
        <KpiCard
          label="Davies-Bouldin Index"
          value={String(ev.davies_bouldin_score)}
          subtext="Cluster similarity — lower is better"
          icon={<CheckCircle2 className="h-5 w-5" />}
          accent="emerald"
        />
        <KpiCard
          label="Selected vs Recommended K"
          value={`K=${ev.selected_k} / ${ev.recommended_k}`}
          subtext={`${ev.total_customers} customers evaluated`}
          icon={<Users className="h-5 w-5" />}
          accent="sky"
        />
      </div>

      <Card>
        <CardHeader title="Per-Cluster Cohesion (Mean Silhouette)" subtitle="Average silhouette score within each cluster" />
        <CardContent>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={data.cluster_profile}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="Customer_Segment" tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <Tooltip contentStyle={DARK_TOOLTIP_STYLE} />
              <Bar dataKey="Avg_Silhouette" fill="#3b82f6" radius={[8, 8, 0, 0]} name="Mean Silhouette" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}

export function ReportsPage({ data }: { data: AnalysisResponse }) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-white">Reports &amp; Downloads</h2>
        <p className="text-sm text-slate-400">
          Download production-ready CSV exports, high-DPI PNG charts, a complete PDF executive report, or an all-in-one ZIP archive.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Card className="border-blue-500/30 bg-gradient-to-br from-blue-950/60 to-violet-950/50 p-6">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 text-white shadow-md">
              <FileText className="h-6 w-6" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-white">Executive PDF Analytics Report</h3>
              <p className="mt-1 text-sm text-slate-300">
                Includes KPI summary, segment profile table, strategic recommendations, and embedded high-DPI charts.
              </p>
              <a href={api.exportPdfUrl()} download className="mt-4 inline-block">
                <Button>
                  <Download className="h-4 w-4" />
                  Download PDF Report
                </Button>
              </a>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-800 text-slate-100 border border-slate-700">
              <FileArchive className="h-6 w-6" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-white">Complete Analysis ZIP Bundle</h3>
              <p className="mt-1 text-sm text-slate-400">
                Contains all 4 CSV datasets, all 7 PNG visualisations, and the executive PDF report in one archive.
              </p>
              <a href={api.exportZipUrl()} download className="mt-4 inline-block">
                <Button variant="secondary">
                  <Download className="h-4 w-4" />
                  Download Complete ZIP
                </Button>
              </a>
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <CardHeader title="CSV Data Exports" subtitle="Download cleaned transactions, customer RFM labels, and cluster metrics" />
        <CardContent className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { type: 'cleaned' as const, label: 'Cleaned Dataset CSV', desc: `${data.quality_summary.cleaned_rows} rows` },
            { type: 'rfm' as const, label: 'RFM Customer Segments CSV', desc: `${data.rfm_table.length} customers` },
            { type: 'cluster_profile' as const, label: 'Cluster Profile CSV', desc: `${data.selected_k} clusters` },
            { type: 'elbow' as const, label: 'Elbow & Silhouette CSV', desc: 'K=1 to 10 metrics' },
          ].map((item) => (
            <a
              key={item.type}
              href={api.exportCsvUrl(item.type)}
              download
              className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/60 p-4 transition-colors hover:border-blue-500/50 hover:bg-blue-950/30"
            >
              <div>
                <p className="text-sm font-semibold text-white">{item.label}</p>
                <p className="text-xs text-slate-400">{item.desc}</p>
              </div>
              <FileSpreadsheet className="h-5 w-5 text-blue-400" />
            </a>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader title="PNG Chart Downloads" subtitle="High-resolution (200 DPI) Matplotlib charts" />
        <CardContent className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {data.available_charts.map((ch) => (
            <a
              key={ch.key}
              href={api.exportChartUrl(ch.key)}
              download
              className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/60 p-3.5 transition-colors hover:border-violet-500/50 hover:bg-violet-950/30"
            >
              <div className="flex items-center gap-2.5">
                <ImageIcon className="h-4 w-4 text-violet-400" />
                <span className="text-xs font-semibold text-slate-200">{ch.filename}</span>
              </div>
              <Download className="h-4 w-4 text-slate-500" />
            </a>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
