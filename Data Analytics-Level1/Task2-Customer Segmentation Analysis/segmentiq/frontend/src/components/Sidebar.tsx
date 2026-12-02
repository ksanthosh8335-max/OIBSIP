import React from 'react';
import {
  Activity,
  Award,
  BarChart3,
  Cpu,
  Download,
  FileSpreadsheet,
  GitBranch,
  Layers,
  LayoutDashboard,
  Scale,
  ScatterChart,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { PageId } from '../types/analytics';
import { cn } from '../lib/utils';

export const NAV_ITEMS: { id: PageId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'cleaning', label: 'Data Cleaning', icon: Sparkles },
  { id: 'eda', label: 'Exploratory Data Analysis', icon: BarChart3 },
  { id: 'rfm', label: 'RFM Analysis', icon: Activity },
  { id: 'standardisation', label: 'Feature Standardisation', icon: Scale },
  { id: 'elbow', label: 'Elbow Method', icon: GitBranch },
  { id: 'clustering', label: 'K-Means Clustering', icon: Cpu },
  { id: 'visualisation', label: 'Cluster Visualisation', icon: ScatterChart },
  { id: 'segments', label: 'Customer Segments', icon: Users },
  { id: 'evaluation', label: 'Model Evaluation', icon: Award },
  { id: 'reports', label: 'Reports & Downloads', icon: Download },
];

export function Sidebar({
  activePage,
  onSelect,
  hasData,
  mobileOpen,
  onCloseMobile,
}: {
  activePage: PageId;
  onSelect: (id: PageId) => void;
  hasData: boolean;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}) {
  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
          onClick={onCloseMobile}
        />
      )}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-68 flex-col border-r border-slate-800/80 bg-[#070d1b] text-slate-300 transition-transform duration-200 lg:static lg:translate-x-0',
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-slate-800/80 px-5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 text-white shadow-lg shadow-blue-500/25">
              <Layers className="h-5 w-5" />
            </div>
            <div>
              <span className="text-base font-bold tracking-tight text-white">SEGMENTIQ</span>
              <p className="text-[10px] font-medium uppercase tracking-widest text-blue-400">
                RFM &amp; ML Analytics
              </p>
            </div>
          </div>
          <button
            onClick={onCloseMobile}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onSelect(item.id);
                  onCloseMobile();
                }}
                className={cn(
                  'group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-all',
                  active
                    ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-md shadow-blue-950/50'
                    : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-100'
                )}
              >
                <Icon
                  className={cn(
                    'h-4 w-4 shrink-0',
                    active ? 'text-white' : 'text-slate-500 group-hover:text-blue-400'
                  )}
                />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="border-t border-slate-800/80 p-4">
          <div className="flex items-center gap-2.5 rounded-xl border border-slate-800 bg-slate-900/90 px-3 py-2.5">
            <FileSpreadsheet className="h-4 w-4 text-emerald-400 shrink-0" />
            <div className="min-w-0">
              <p className="text-xs font-medium text-slate-100">
                {hasData ? 'Model Trained' : 'Loading Dataset...'}
              </p>
              <p className="truncate text-[11px] text-slate-400">
                retail_sales_custom_dataset.csv
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
