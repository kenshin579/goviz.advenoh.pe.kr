import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/site-config';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const en = `${siteConfig.url}/`;
  const ko = `${siteConfig.url}/ko/`;
  return [en, ko].map((url) => ({ url, alternates: { languages: { en, ko } } }));
}
