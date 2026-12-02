import { AnalysisResponse } from '../types/analytics';

const BASE = '/api';

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    let detail = `Request failed (${res.status})`;
    try {
      const data = await res.json();
      if (data?.detail) detail = data.detail;
    } catch {
      // ignore json parse error
    }
    throw new Error(detail);
  }
  return res.json() as Promise<T>;
}

export const api = {
  async health(): Promise<{ status: string; has_data: boolean; sample_available: boolean }> {
    const res = await fetch(`${BASE}/health`);
    return handleResponse(res);
  },

  async getAnalysis(): Promise<AnalysisResponse | { has_data: false }> {
    const res = await fetch(`${BASE}/analysis`);
    return handleResponse(res);
  },

  async uploadCsv(file: File, k?: number): Promise<AnalysisResponse> {
    const form = new FormData();
    form.append('file', file);
    if (k !== undefined) form.append('k', String(k));
    const res = await fetch(`${BASE}/upload`, {
      method: 'POST',
      body: form,
    });
    return handleResponse(res);
  },

  async loadSample(k?: number): Promise<AnalysisResponse> {
    const url = k !== undefined ? `${BASE}/load-sample?k=${k}` : `${BASE}/load-sample`;
    const res = await fetch(url, { method: 'POST' });
    return handleResponse(res);
  },

  async recluster(k: number): Promise<AnalysisResponse> {
    const res = await fetch(`${BASE}/recluster`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ k }),
    });
    return handleResponse(res);
  },

  async reset(): Promise<void> {
    const res = await fetch(`${BASE}/reset`, { method: 'POST' });
    await handleResponse(res);
  },

  exportCsvUrl(type: 'cleaned' | 'rfm' | 'cluster_profile' | 'elbow'): string {
    return `${BASE}/export/csv/${type}`;
  },

  exportChartUrl(chartKey: string): string {
    return `${BASE}/export/chart/${chartKey}`;
  },

  exportPdfUrl(): string {
    return `${BASE}/export/pdf`;
  },

  exportZipUrl(): string {
    return `${BASE}/export/zip`;
  },
};
