import type { Metadata } from 'next';
import type { Dict } from './i18n/en';
import { siteConfig, type Lang } from './site-config';

const image = { url: '/images/social-preview.png', width: 1280, height: 640, alt: siteConfig.name };

export function pageMetadata(t: Dict, lang: Lang): Metadata {
  const path = lang === 'ko' ? '/ko/' : '/';
  return {
    metadataBase: new URL(siteConfig.url),
    title: t.title,
    description: t.description,
    icons: { icon: '/favicon.svg' },
    alternates: { canonical: path, languages: { en: '/', ko: '/ko/', 'x-default': '/' } },
    openGraph: {
      type: 'website',
      locale: lang === 'ko' ? 'ko_KR' : 'en_US',
      url: path,
      siteName: siteConfig.name,
      title: t.title,
      description: t.description,
      images: [image],
    },
    twitter: { card: 'summary_large_image', title: t.title, description: t.description, images: [image.url] },
  };
}
