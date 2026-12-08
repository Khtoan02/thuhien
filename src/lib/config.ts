import { createClient, parseConnectionString } from '@vercel/global-config';
import { DEFAULT_PAGES, SitePageConfig } from '@/data/site';

export async function getPagesConfig(): Promise<{
  pages: SitePageConfig[];
  source: 'global-config' | 'default';
  updatedAt: number;
}> {
  const connStr = process.env.GLOBAL_CONFIG || process.env.EDGE_CONFIG;
  if (!connStr) {
    return { pages: DEFAULT_PAGES, source: 'default', updatedAt: 0 };
  }

  try {
    const client = createClient(connStr);
    const raw = await client.get<{ pages?: SitePageConfig[]; updated_at?: number } | SitePageConfig[]>('pages_config');
    if (Array.isArray(raw)) {
      return { pages: mergeWithDefaultPages(raw), source: 'global-config', updatedAt: 0 };
    }
    if (raw && Array.isArray(raw.pages)) {
      return {
        pages: mergeWithDefaultPages(raw.pages),
        source: 'global-config',
        updatedAt: raw.updated_at || 0,
      };
    }
  } catch (err) {
    console.warn('Global config read failed, using defaults:', err);
  }

  return { pages: DEFAULT_PAGES, source: 'default', updatedAt: 0 };
}

function mergeWithDefaultPages(saved: SitePageConfig[]): SitePageConfig[] {
  const map = new Map(saved.map((p) => [p.id, p]));
  return DEFAULT_PAGES.map((def) => {
    const existing = map.get(def.id);
    if (!existing) return def;
    return {
      ...def,
      enabled: existing.enabled !== false,
    };
  });
}

export async function savePagesConfig(pages: SitePageConfig[]): Promise<{ ok: boolean; error?: string }> {
  const token = process.env.VERCEL_API_TOKEN;
  const connStr = process.env.GLOBAL_CONFIG || process.env.EDGE_CONFIG;
  if (!token || !connStr) {
    return {
      ok: false,
      error: 'Thiếu VERCEL_API_TOKEN hoặc GLOBAL_CONFIG trong Environment Variables trên Vercel.',
    };
  }

  let storeId = '';
  try {
    const parsed = parseConnectionString(connStr);
    storeId = parsed?.id || '';
  } catch {
    storeId = '';
  }

  if (!storeId) {
    return { ok: false, error: 'Không đọc được Store ID từ GLOBAL_CONFIG.' };
  }

  const res = await fetch(`https://api.vercel.com/v1/global-config/${storeId}/items`, {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      items: [
        {
          operation: 'upsert',
          key: 'pages_config',
          value: { pages, updated_at: Date.now() },
        },
      ],
    }),
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    return { ok: false, error: body?.error?.message || `Vercel API HTTP ${res.status}` };
  }

  return { ok: true };
}
