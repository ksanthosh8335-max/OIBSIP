import React, { useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Search } from 'lucide-react';
import { AnalysisResponse } from '../types/analytics';
import { DARK_TOOLTIP_STYLE, formatCurrency, formatNumber, SEGMENT_BADGE_COLORS } from '../lib/utils';
import { Badge, Card, CardContent, CardHeader } from '../components/ui';

export function EdaPage({ data }: { data: AnalysisResponse }) {
  const { eda } = data;
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-white">Exploratory Data Analysis</h2>
        <p className="text-sm text-slate-400">
          Monthly trends, category &amp; channel performance, and customer spending distributions.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader title="Monthly Transactions & Active Customers" subtitle="Volume & reach over time" />
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={eda.monthly_sales}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} />
                <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} />
                <Tooltip contentStyle={DARK_TOOLTIP_STYLE} />
                <Line type="monotone" dataKey="transactions" stroke="#3b82f6" strokeWidth={2} name="Transactions" />
                <Line type="monotone" dataKey="customers" stroke="#8b5cf6" strokeWidth={2} name="Active Customers" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader title="Customer Lifetime Revenue Distribution" subtitle="Histogram of total spend per customer" />
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={eda.customer_revenue_hist}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="bin" tick={{ fontSize: 10, fill: '#94a3b8' }} angle={-25} textAnchor="end" height={55} />
                <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} />
                <Tooltip contentStyle={DARK_TOOLTIP_STYLE} />
                <Bar dataKey="count" fill="#0ea5e9" radius={[6, 6, 0, 0]} name="Customers" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader title="Sales Channel Breakdown" subtitle="Revenue across Online vs In-store" />
          <CardContent>
            {eda.channel_analysis.length > 0 ? (
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={eda.channel_analysis}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#94a3b8' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} />
                  <Tooltip
                    formatter={(v: number) => [formatCurrency(v), 'Revenue']}
                    contentStyle={DARK_TOOLTIP_STYLE}
                  />
                  <Bar dataKey="revenue" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-sm text-slate-400">Sales_Channel column not present.</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader title="Payment Method Revenue" subtitle="Customer payment preferences" />
          <CardContent>
            {eda.payment_analysis.length > 0 ? (
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={eda.payment_analysis}>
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
              <p className="text-sm text-slate-400">Payment_Method column not present.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export function RfmPage({ data }: { data: AnalysisResponse }) {
  const [search, setSearch] = useState('');
  const filtered = data.rfm_table.filter(
    (r) =>
      r.Customer_ID.toLowerCase().includes(search.toLowerCase()) ||
      r.Customer_Segment.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-white">RFM Feature Engineering</h2>
        <p className="text-sm text-slate-400">
          Recency (days since last purchase), Frequency (unique transactions), and Monetary (total spend).
        </p>
      </div>

      <Card>
        <CardHeader title="RFM Descriptive Statistics" subtitle="Computed across all unique customers" />
        <CardContent className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-800/70 text-slate-300">
              <tr>
                <th className="px-4 py-2.5 font-semibold">Feature</th>
                <th className="px-4 py-2.5 font-semibold">Count</th>
                <th className="px-4 py-2.5 font-semibold">Mean</th>
                <th className="px-4 py-2.5 font-semibold">Std Dev</th>
                <th className="px-4 py-2.5 font-semibold">Min</th>
                <th className="px-4 py-2.5 font-semibold">25%</th>
                <th className="px-4 py-2.5 font-semibold">Median</th>
                <th className="px-4 py-2.5 font-semibold">75%</th>
                <th className="px-4 py-2.5 font-semibold">Max</th>
                <th className="px-4 py-2.5 font-semibold">Skew</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {(['Recency', 'Frequency', 'Monetary'] as const).map((feat) => {
                const s = data.rfm_stats[feat];
                return (
                  <tr key={feat} className="hover:bg-slate-800/40">
                    <td className="px-4 py-2.5 font-semibold text-white">{feat}</td>
                    <td className="px-4 py-2.5 text-slate-300">{s.count}</td>
                    <td className="px-4 py-2.5 text-slate-300">{formatNumber(s.mean)}</td>
                    <td className="px-4 py-2.5 text-slate-300">{formatNumber(s.std)}</td>
                    <td className="px-4 py-2.5 text-slate-300">{formatNumber(s.min)}</td>
                    <td className="px-4 py-2.5 text-slate-300">{formatNumber(s.p25)}</td>
                    <td className="px-4 py-2.5 text-slate-300">{formatNumber(s.median)}</td>
                    <td className="px-4 py-2.5 text-slate-300">{formatNumber(s.p75)}</td>
                    <td className="px-4 py-2.5 text-slate-300">{formatNumber(s.max)}</td>
                    <td className="px-4 py-2.5 text-slate-300">{s.skew}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {(
          [
            { key: 'Recency', title: 'Recency Distribution (Days)', color: '#3b82f6' },
            { key: 'Frequency', title: 'Frequency Distribution (Orders)', color: '#8b5cf6' },
            { key: 'Monetary', title: 'Monetary Distribution (Spend)', color: '#10b981' },
          ] as const
        ).map((item) => (
          <Card key={item.key}>
            <CardHeader title={item.title} />
            <CardContent>
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={data.rfm_distributions[item.key]}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="bin" tick={{ fontSize: 9, fill: '#94a3b8' }} angle={-25} textAnchor="end" height={50} />
                  <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} />
                  <Tooltip contentStyle={DARK_TOOLTIP_STYLE} />
                  <Bar dataKey="count" fill={item.color} radius={[6, 6, 0, 0]} name="Customers" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader
          title="Customer RFM Table"
          subtitle={`Showing ${Math.min(filtered.length, 100)} of ${filtered.length} customers`}
          action={
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search Customer ID or Segment..."
                className="rounded-xl border border-slate-700 bg-slate-950 py-1.5 pl-9 pr-3 text-xs text-slate-100 placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
              />
            </div>
          }
        />
        <CardContent className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-800/70 text-slate-300">
              <tr>
                <th className="px-4 py-2.5 font-semibold">Customer_ID</th>
                <th className="px-4 py-2.5 font-semibold">Recency (Days)</th>
                <th className="px-4 py-2.5 font-semibold">Frequency</th>
                <th className="px-4 py-2.5 font-semibold">Monetary</th>
                <th className="px-4 py-2.5 font-semibold">Cluster</th>
                <th className="px-4 py-2.5 font-semibold">Segment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filtered.slice(0, 100).map((r) => (
                <tr key={r.Customer_ID} className="hover:bg-slate-800/40">
                  <td className="px-4 py-2 font-medium text-white">{r.Customer_ID}</td>
                  <td className="px-4 py-2 text-slate-300">{r.Recency}</td>
                  <td className="px-4 py-2 text-slate-300">{r.Frequency}</td>
                  <td className="px-4 py-2 text-slate-300">{formatCurrency(r.Monetary)}</td>
                  <td className="px-4 py-2 text-slate-300">#{r.Cluster}</td>
                  <td className="px-4 py-2">
                    <Badge className={SEGMENT_BADGE_COLORS[r.Customer_Segment]}>{r.Customer_Segment}</Badge>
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

export function StandardisationPage({ data }: { data: AnalysisResponse }) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-white">Feature Standardisation (StandardScaler)</h2>
        <p className="text-sm text-slate-400">
          Z-score normalization (mean = 0, unit variance) so Recency, Frequency, and Monetary contribute equally to Euclidean distance.
        </p>
      </div>

      <Card>
        <CardHeader title="Original vs Standardised RFM Summary" subtitle="Scikit-learn StandardScaler transformation" />
        <CardContent className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-800/70 text-xs uppercase text-slate-300">
              <tr>
                <th className="px-4 py-3 font-semibold">Feature</th>
                <th className="px-4 py-3 font-semibold">Original Mean</th>
                <th className="px-4 py-3 font-semibold">Original Std</th>
                <th className="px-4 py-3 font-semibold">Scaled Mean</th>
                <th className="px-4 py-3 font-semibold">Scaled Std</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {data.scaling_comparison.map((row) => (
                <tr key={row.feature} className="hover:bg-slate-800/40">
                  <td className="px-4 py-3 font-semibold text-white">{row.feature}</td>
                  <td className="px-4 py-3 text-slate-300">{formatNumber(row.original_mean)}</td>
                  <td className="px-4 py-3 text-slate-300">{formatNumber(row.original_std)}</td>
                  <td className="px-4 py-3 font-mono text-blue-400">{row.scaled_mean}</td>
                  <td className="px-4 py-3 font-mono text-violet-400">{row.scaled_std}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader title="Standardised RFM Matrix Preview" subtitle="First 25 customer Z-score vectors" />
        <CardContent className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-800/70 text-slate-300">
              <tr>
                <th className="px-4 py-2.5 font-semibold">Customer_ID</th>
                <th className="px-4 py-2.5 font-semibold">Recency (Scaled)</th>
                <th className="px-4 py-2.5 font-semibold">Frequency (Scaled)</th>
                <th className="px-4 py-2.5 font-semibold">Monetary (Scaled)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 font-mono text-slate-300">
              {data.scaled_preview.slice(0, 25).map((r) => (
                <tr key={r.Customer_ID} className="hover:bg-slate-800/40">
                  <td className="px-4 py-2 font-sans font-medium text-white">{r.Customer_ID}</td>
                  <td className="px-4 py-2">{r.Recency}</td>
                  <td className="px-4 py-2">{r.Frequency}</td>
                  <td className="px-4 py-2">{r.Monetary}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
