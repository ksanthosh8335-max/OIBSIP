import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(value: number | null | undefined): string {
  if (value === null || value === undefined || Number.isNaN(value)) return '—';
  return new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 2,
    minimumFractionDigits: 0,
  }).format(value);
}

export function formatNumber(value: number | null | undefined): string {
  if (value === null || value === undefined || Number.isNaN(value)) return '—';
  return new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 2,
  }).format(value);
}

export const CLUSTER_COLORS = [
  '#3b82f6', // blue-500
  '#8b5cf6', // violet-500
  '#0ea5e9', // sky-500
  '#10b981', // emerald-500
  '#f59e0b', // amber-500
  '#ef4444', // red-500
  '#ec4899', // pink-500
  '#6366f1', // indigo-500
  '#14b8a6', // teal-500
  '#a855f7', // purple-500
];

export const SEGMENT_BADGE_COLORS: Record<string, string> = {
  Champions: 'bg-blue-500/15 text-blue-300 border-blue-500/30',
  'Loyal Customers': 'bg-violet-500/15 text-violet-300 border-violet-500/30',
  'Potential Loyalists': 'bg-sky-500/15 text-sky-300 border-sky-500/30',
  'Regular Customers': 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  'At-Risk Customers': 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  'Hibernating Customers': 'bg-rose-500/15 text-rose-300 border-rose-500/30',
};

export const DARK_TOOLTIP_STYLE = {
  backgroundColor: '#0f172a',
  borderColor: '#334155',
  borderRadius: '12px',
  color: '#f8fafc',
  fontSize: '12px',
};
