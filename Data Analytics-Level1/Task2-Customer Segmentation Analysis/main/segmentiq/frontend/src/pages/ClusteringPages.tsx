import React, { useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Cpu, GitBranch, Sparkles } from 'lucide-react';
import { AnalysisResponse, PageId } from '../types/analytics';
import { CLUSTER_COLORS, DARK_TOOLTIP_STYLE, formatCurrency, formatNumber, SEGMENT_BADGE_COLORS } from '../lib/utils';
import { Badge, Button, Card, CardContent, CardHeader, KpiCard } from '../components/ui';

export function ElbowPage({
  data,
  loading,
  onSelectK,
}: {
  data: AnalysisResponse;
  loading: boolean;
  onSelectK: (k: number) => void;
}) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white">Elbow Method &amp; Optimal K</h2>
          <p className="text-sm text-slate-400">
            Scikit-learn KMeans evaluated from K=1 to K=10 (random_state=42, n_init=10).
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="blue">Recommended K = {data.recommended_k}</Badge>
          <Badge variant="purple">Active K = {data.selected_k}</Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader title="WCSS (Inertia) Curve" subtitle="Identify the elbow point where inertia reduction flattens" />
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={data.elbow_results}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="k" tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} />
                <Tooltip contentStyle={DARK_TOOLTIP_STYLE} />
                <ReferenceLine x={data.selected_k} stroke="#8b5cf6" strokeDasharray="4 4" />
                <Line type="monotone" dataKey="inertia" stroke="#3b82f6" strokeWidth={2.5} dot={{ r: 4 }} name="WCSS Inertia" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader title="Silhouette Score Comparison" subtitle="Higher silhouette indicates tighter, better-separated clusters" />
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={data.elbow_results.filter((e) => e.silhouette !== null)}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="k" tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} />
                <Tooltip contentStyle={DARK_TOOLTIP_STYLE} />
                <Bar dataKey="silhouette" radius={[8, 8, 0, 0]} name="Silhouette Score">
                  {data.elbow_results
                    .filter((e) => e.silhouette !== null)
                    .map((entry) => (
                      <Cell
                        key={entry.k}
                        fill={entry.k === data.selected_k ? '#8b5cf6' : '#3b82f6'}
                      />
                    ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader
          title="Select K & Compare Metrics"
          subtitle="Click any K (2–10) to dynamically re-run K-Means clustering on the backend"
        />
        <CardContent className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-800/70 text-slate-300">
              <tr>
                <th className="px-4 py-2.5 font-semibold">K</th>
                <th className="px-4 py-2.5 font-semibold">WCSS (Inertia)</th>
                <th className="px-4 py-2.5 font-semibold">Silhouette Score</th>
                <th className="px-4 py-2.5 font-semibold">Calinski-Harabasz</th>
                <th className="px-4 py-2.5 font-semibold">Davies-Bouldin</th>
                <th className="px-4 py-2.5 font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {data.elbow_results.map((e) => (
                <tr key={e.k} className={e.k === data.selected_k ? 'bg-blue-500/10' : 'hover:bg-slate-800/40'}>
                  <td className="px-4 py-2.5 font-bold text-white">
                    K = {e.k}{' '}
                    {e.k === data.recommended_k && (
                      <Badge variant="emerald" className="ml-1.5">
                        Recommended
                      </Badge>
                    )}
                  </td>
                  <td className="px-4 py-2.5 text-slate-300">{formatNumber(e.inertia)}</td>
                  <td className="px-4 py-2.5 text-slate-300">{e.silhouette ?? '—'}</td>
                  <td className="px-4 py-2.5 text-slate-300">{e.calinski_harabasz ?? '—'}</td>
                  <td className="px-4 py-2.5 text-slate-300">{e.davies_bouldin ?? '—'}</td>
                  <td className="px-4 py-2.5">
                    {e.k >= 2 ? (
                      <Button
                        size="sm"
                        variant={e.k === data.selected_k ? 'primary' : 'outline'}
                        disabled={loading || e.k === data.selected_k}
                        onClick={() => onSelectK(e.k)}
                      >
                        {e.k === data.selected_k ? 'Active' : `Use K=${e.k}`}
                      </Button>
                    ) : (
                      <span className="text-slate-500">Baseline</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}

export function ClusteringPage({
  data,
  loading,
  onSelectK,
  onNavigate,
}: {
  data: AnalysisResponse;
  loading: boolean;
  onSelectK: (k: number) => void;
  onNavigate: (p: PageId) => void;
}) {
  const [kInput, setKInput] = useState<number>(data.selected_k);
  const maxK = Math.min(10, data.elbow_results.length);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white">K-Means Clustering</h2>
          <p className="text-sm text-slate-400">
            Real Scikit-learn KMeans (random_state=42, n_init=10) trained on StandardScaler RFM features.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={kInput}
            onChange={(e) => setKInput(Number(e.target.value))}
            className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm font-medium text-slate-100"
          >
            {Array.from({ length: maxK - 1 }, (_, i) => i + 2).map((k) => (
              <option key={k} value={k}>
                K = {k} {k === data.recommended_k ? '(Recommended)' : ''}
              </option>
            ))}
          </select>
          <Button disabled={loading} onClick={() => onSelectK(kInput)}>
            <Cpu className="h-4 w-4" />
            {loading ? 'Clustering...' : 'Run K-Means'}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <KpiCard
          label="Active Clusters (K)"
          value={String(data.selected_k)}
          subtext={`Recommended: K=${data.recommended_k}`}
          icon={<GitBranch className="h-5 w-5" />}
          accent="blue"
        />
        <KpiCard
          label="Silhouette Score"
          value={String(data.evaluation.silhouette_score)}
          subtext="Cluster cohesion & separation"
          icon={<Sparkles className="h-5 w-5" />}
          accent="purple"
        />
        <KpiCard
          label="Customers Segmented"
          value={formatNumber(data.evaluation.total_customers)}
          subtext="100% assigned to clusters"
          icon={<Cpu className="h-5 w-5" />}
          accent="emerald"
        />
      </div>

      <Card>
        <CardHeader
          title="Cluster Summary & Dynamic Segment Mapping"
          subtitle="Segments are assigned algorithmically from each cluster's RFM profile"
          action={
            <Button variant="outline" size="sm" onClick={() => onNavigate('visualisation')}>
              View Scatter Plots
            </Button>
          }
        />
        <CardContent className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-800/70 text-slate-300">
              <tr>
                <th className="px-4 py-2.5 font-semibold">Cluster</th>
                <th className="px-4 py-2.5 font-semibold">Assigned Segment</th>
                <th className="px-4 py-2.5 font-semibold">Customers</th>
                <th className="px-4 py-2.5 font-semibold">Share %</th>
                <th className="px-4 py-2.5 font-semibold">Avg Recency</th>
                <th className="px-4 py-2.5 font-semibold">Avg Frequency</th>
                <th className="px-4 py-2.5 font-semibold">Avg Monetary</th>
                <th className="px-4 py-2.5 font-semibold">Revenue Share</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {data.cluster_profile.map((c) => (
                <tr key={c.Cluster} className="hover:bg-slate-800/40">
                  <td className="px-4 py-3 font-bold text-white">Cluster {c.Cluster}</td>
                  <td className="px-4 py-3">
                    <Badge className={SEGMENT_BADGE_COLORS[c.Customer_Segment]}>{c.Customer_Segment}</Badge>
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-200">{c.Customer_Count}</td>
                  <td className="px-4 py-3 text-slate-300">{c.Customer_Percentage}%</td>
                  <td className="px-4 py-3 text-slate-300">{c.Average_Recency} d</td>
                  <td className="px-4 py-3 text-slate-300">{c.Average_Frequency}</td>
                  <td className="px-4 py-3 text-slate-300">{formatCurrency(c.Average_Monetary)}</td>
                  <td className="px-4 py-3 font-semibold text-blue-400">{c.Revenue_Percentage}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}

export function VisualisationPage({ data }: { data: AnalysisResponse }) {
  const [selectedCluster, setSelectedCluster] = useState<number | 'all'>('all');

  const clusters = data.cluster_profile.map((c, idx) => ({
    cluster: c.Cluster,
    segment: c.Customer_Segment,
    count: c.Customer_Count,
    color: CLUSTER_COLORS[idx % CLUSTER_COLORS.length],
    points: data.rfm_table
      .filter((r) => r.Cluster === c.Cluster)
      .map((r) => ({
        Customer_ID: r.Customer_ID,
        Customer_Segment: r.Customer_Segment,
        Cluster: r.Cluster,
        Recency: Number(r.Recency),
        Frequency: Number(r.Frequency),
        Monetary: Number(r.Monetary),
      })),
  }));

  const visibleClusters =
    selectedCluster === 'all' ? clusters : clusters.filter((c) => c.cluster === selectedCluster);

  const scatterConfigs = [
    {
      title: '1. Recency vs Frequency',
      subtitle: 'Lower recency (left) + higher frequency (top) identifies top active buyers',
      xKey: 'Recency',
      yKey: 'Frequency',
      xName: 'Recency (Days)',
      yName: 'Frequency (Orders)',
    },
    {
      title: '2. Frequency vs Monetary',
      subtitle: 'Purchase frequency plotted against total customer spend',
      xKey: 'Frequency',
      yKey: 'Monetary',
      xName: 'Frequency (Orders)',
      yName: 'Monetary Spend',
    },
    {
      title: '3. Recency vs Monetary',
      subtitle: 'Identify high-value customers at risk of churning (top-right)',
      xKey: 'Recency',
      yKey: 'Monetary',
      xName: 'Recency (Days)',
      yName: 'Monetary Spend',
    },
  ] as const;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white">Cluster Visualisation</h2>
          <p className="text-sm text-slate-400">
            Interactive RFM scatter plots across {data.rfm_table.length} segmented customers (K={data.selected_k}).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            size="sm"
            variant={selectedCluster === 'all' ? 'primary' : 'outline'}
            onClick={() => setSelectedCluster('all')}
          >
            All Clusters ({data.rfm_table.length})
          </Button>
          {clusters.map((c) => (
            <Button
              key={c.cluster}
              size="sm"
              variant={selectedCluster === c.cluster ? 'primary' : 'outline'}
              onClick={() => setSelectedCluster(c.cluster)}
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: c.color }}
              />
              {c.segment} ({c.count})
            </Button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {scatterConfigs.map((cfg) => (
          <Card key={cfg.title}>
            <CardHeader title={cfg.title} subtitle={cfg.subtitle} />
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <ScatterChart margin={{ top: 12, right: 28, bottom: 36, left: 28 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis
                    type="number"
                    dataKey={cfg.xKey}
                    name={cfg.xName}
                    tick={{ fontSize: 11, fill: '#94a3b8' }}
                    label={{
                      value: cfg.xName,
                      position: 'insideBottom',
                      offset: -18,
                      fill: '#cbd5e1',
                      fontSize: 12,
                      fontWeight: 500,
                    }}
                  />
                  <YAxis
                    type="number"
                    dataKey={cfg.yKey}
                    name={cfg.yName}
                    width={64}
                    tick={{ fontSize: 11, fill: '#94a3b8' }}
                    label={{
                      value: cfg.yName,
                      angle: -90,
                      position: 'insideLeft',
                      offset: -12,
                      fill: '#cbd5e1',
                      fontSize: 12,
                      fontWeight: 500,
                      style: { textAnchor: 'middle' },
                    }}
                  />
                  <Tooltip
                    cursor={{ strokeDasharray: '3 3', stroke: '#475569' }}
                    content={({ active, payload }) => {
                      if (!active || !payload || payload.length === 0) return null;
                      const pt = payload[0].payload;
                      return (
                        <div className="rounded-xl border border-slate-700 bg-slate-900 p-3 text-xs shadow-xl">
                          <p className="font-bold text-white">{pt.Customer_ID}</p>
                          <p className="font-medium text-blue-400">
                            {pt.Customer_Segment} (Cluster {pt.Cluster})
                          </p>
                          <p className="mt-1 text-slate-300">Recency: {pt.Recency} days</p>
                          <p className="text-slate-300">Frequency: {pt.Frequency} orders</p>
                          <p className="text-slate-300">Monetary: {formatCurrency(pt.Monetary)}</p>
                        </div>
                      );
                    }}
                  />
                  <Legend
                    verticalAlign="top"
                    align="right"
                    height={36}
                    wrapperStyle={{ paddingBottom: '12px', fontSize: '12px', color: '#cbd5e1' }}
                  />
                  {visibleClusters.map((c) => (
                    <Scatter
                      key={c.cluster}
                      name={`${c.segment} (C${c.cluster})`}
                      data={c.points}
                      fill={c.color}
                      fillOpacity={0.82}
                      isAnimationActive={false}
                    />
                  ))}
                </ScatterChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
