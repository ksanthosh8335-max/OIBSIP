import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  Loader2,
  Menu,
  Sparkles,
} from 'lucide-react';
import { Analytics } from '@vercel/analytics/react';
import { AnalysisResponse, PageId } from './types/analytics';
import { api } from './lib/api';
import { Sidebar, NAV_ITEMS } from './components/Sidebar';
import { Badge, Button, EmptyState } from './components/ui';
import { CleaningPage, DashboardPage } from './pages/OverviewAndUpload';
import { EdaPage, RfmPage, StandardisationPage } from './pages/EdaAndRfm';
import { ClusteringPage, ElbowPage, VisualisationPage } from './pages/ClusteringPages';
import {
  EvaluationPage,
  ReportsPage,
  SegmentsPage,
} from './pages/SegmentsAndReports';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('dashboard');
  const [data, setData] = useState<AnalysisResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [actionLoading, setActionLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);

  const loadTrainedDataset = async () => {
    setLoading(true);
    setError(null);
    try {
      const analysis = await api.getAnalysis();
      if (analysis.has_data) {
        setData(analysis);
      } else {
        const loaded = await api.loadSample();
        setData(loaded);
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? `Backend connection error: ${err.message}. Ensure FastAPI is running on port 8000.`
          : 'Unable to connect to FastAPI analytics backend.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTrainedDataset();
  }, []);

  const handleSelectK = async (k: number) => {
    setActionLoading(true);
    setError(null);
    try {
      const res = await api.recluster(k);
      setData(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to re-run clustering.');
    } finally {
      setActionLoading(false);
    }
  };

  const currentLabel = NAV_ITEMS.find((n) => n.id === activePage)?.label ?? 'Dashboard';

  const renderPage = () => {
    if (loading) {
      return (
        <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 text-slate-400">
          <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
          <p className="text-sm font-medium">Loading Trained SEGMENTIQ Analytics Engine...</p>
        </div>
      );
    }

    if (!data) {
      return (
        <EmptyState
          icon={<Sparkles className="h-7 w-7" />}
          title="Unable to Load Trained Dataset"
          description={error ?? 'Please ensure the FastAPI backend is running on port 8000.'}
          action={
            <Button onClick={loadTrainedDataset}>
              Retry Connection
            </Button>
          }
        />
      );
    }

    switch (activePage) {
      case 'dashboard':
        return <DashboardPage data={data} onNavigate={setActivePage} />;
      case 'cleaning':
        return <CleaningPage data={data} />;
      case 'eda':
        return <EdaPage data={data} />;
      case 'rfm':
        return <RfmPage data={data} />;
      case 'standardisation':
        return <StandardisationPage data={data} />;
      case 'elbow':
        return <ElbowPage data={data} loading={actionLoading} onSelectK={handleSelectK} />;
      case 'clustering':
        return (
          <ClusteringPage
            data={data}
            loading={actionLoading}
            onSelectK={handleSelectK}
            onNavigate={setActivePage}
          />
        );
      case 'visualisation':
        return <VisualisationPage data={data} />;
      case 'segments':
        return <SegmentsPage data={data} />;
      case 'evaluation':
        return <EvaluationPage data={data} />;
      case 'reports':
        return <ReportsPage data={data} />;
      default:
        return <DashboardPage data={data} onNavigate={setActivePage} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      <Sidebar
        activePage={activePage}
        onSelect={setActivePage}
        hasData={Boolean(data)}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-800/80 bg-slate-900/90 px-4 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <h1 className="text-sm font-semibold text-slate-100 sm:text-base">{currentLabel}</h1>
          </div>

          <div className="flex items-center gap-2">
            {actionLoading && (
              <div className="flex items-center gap-1.5 rounded-full bg-blue-500/15 px-3 py-1 text-xs font-medium text-blue-300 border border-blue-500/30">
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                Running ML...
              </div>
            )}
            {data && (
              <div className="hidden sm:flex items-center gap-2">
                <Badge variant="blue">K = {data.selected_k}</Badge>
                <Badge variant="purple">Silhouette: {data.evaluation.silhouette_score}</Badge>
              </div>
            )}
          </div>
        </header>

        {error && (
          <div className="mx-4 mt-4 flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-300 sm:mx-6">
            <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
            <span>{error}</span>
          </div>
        )}

        <main className="mx-auto w-full max-w-7xl flex-1 p-4 sm:p-6 lg:p-8">{renderPage()}</main>
      </div>
      <Analytics />
    </div>
  );
}
