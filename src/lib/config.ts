import { createClient, parseConnectionString } from '@vercel/global-config';
import { DEFAULT_PAGES, SitePageConfig } from '@/data/site';
import { getDocument, saveDocument } from './firestore';

export async function getPagesConfig(): Promise<{
  pages: SitePageConfig[];
  source: 'firestore' | 'global-config' | 'default';
  updatedAt: number;
}> {
  // 1. Check Firestore site_config/pages_config first
  const fsDoc = await getDocument<{ pages?: SitePageConfig[]; updated_at?: number }>('site_config', 'pages_config');
  if (fsDoc && Array.isArray(fsDoc.pages)) {
    return {
      pages: mergeWithDefaultPages(fsDoc.pages),
      source: 'firestore',
      updatedAt: fsDoc.updated_at || 0,
    };
  }

  // 2. Fallback to Vercel Global/Edge Config
  const connStr = process.env.GLOBAL_CONFIG || process.env.EDGE_CONFIG;
  if (connStr) {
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
  const updatedAt = Date.now();

  // Save directly to Firestore site_config/pages_config (works without extra Vercel token scopes)
  const fsSaved = await saveDocument('site_config', 'pages_config', {
    pages,
    updated_at: updatedAt,
  });

  // Also attempt Edge Config sync if both VERCEL_API_TOKEN and GLOBAL_CONFIG are configured
  const token = process.env.VERCEL_API_TOKEN;
  const connStr = process.env.GLOBAL_CONFIG || process.env.EDGE_CONFIG;
  if (token && connStr) {
    try {
      const parsed = parseConnectionString(connStr);
      const storeId = parsed?.id || '';
      if (storeId) {
        const qs = process.env.VERCEL_TEAM_ID ? `?teamId=${encodeURIComponent(process.env.VERCEL_TEAM_ID)}` : '';
        await fetch(`https://api.vercel.com/v1/edge-config/${storeId}/items${qs}`, {
          method: 'PATCH',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            items: [{ operation: 'upsert', key: 'pages_config', value: { pages, updated_at: updatedAt } }],
          }),
        });
      }
    } catch {
      // Ignore Edge Config sync failure when Firestore already saved
    }
  }

  if (!fsSaved) {
    return { ok: false, error: 'Không thể lưu cấu hình vào Firestore.' };
  }

  return { ok: true };
}
