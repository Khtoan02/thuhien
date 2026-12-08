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

  const payload = JSON.stringify({
    items: [
      {
        operation: 'upsert',
        key: 'pages_config',
        value: { pages, updated_at: Date.now() },
      },
    ],
  });

  const patchItems = async (teamId?: string) => {
    const qs = teamId ? `?teamId=${encodeURIComponent(teamId)}` : '';
    return fetch(`https://api.vercel.com/v1/edge-config/${storeId}/items${qs}`, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: payload,
    });
  };

  let res = await patchItems(process.env.VERCEL_TEAM_ID);

  // If 404 and no VERCEL_TEAM_ID set, the Edge Config may belong to a Vercel Team
  if (res.status === 404 && !process.env.VERCEL_TEAM_ID) {
    try {
      const teamsRes = await fetch('https://api.vercel.com/v2/teams', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (teamsRes.ok) {
        const teamsJson = (await teamsRes.json()) as { teams?: Array<{ id: string }> };
        for (const team of teamsJson.teams || []) {
          const retryRes = await patchItems(team.id);
          if (retryRes.ok) {
            res = retryRes;
            break;
          }
          res = retryRes;
        }
      }
    } catch {
      // ignore team lookup error and surface original error
    }
  }

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    return { ok: false, error: body?.error?.message || `Vercel API HTTP ${res.status}` };
  }

  return { ok: true };
}
