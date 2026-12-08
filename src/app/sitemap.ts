import type { MetadataRoute } from 'next';
import { DEFAULT_PAGES, SITE_INFO } from '@/data/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return DEFAULT_PAGES.filter((p) => p.enabled).map((p) => ({
    url: `${SITE_INFO.domain}${p.path === '/' ? '' : p.path}`,
    lastModified: new Date(),
    changeFrequency: p.path === '/' ? 'daily' : 'weekly',
    priority: p.path === '/' ? 1.0 : 0.8,
  }));
}
