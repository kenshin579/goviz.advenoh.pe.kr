const github = 'https://github.com/kenshin579/goviz';

export const siteConfig = {
  name: 'GoViz',
  url: 'https://goviz.advenoh.pe.kr',
  github,
  download: `${github}/releases/latest`,
  issues: `${github}/issues`,
  license: `${github}/blob/main/LICENSE`,
  // How Apple describes opening an app like this one.
  openAnyway: {
    en: 'https://support.apple.com/guide/mac-help/open-a-mac-app-from-an-unknown-developer-mh40616/mac',
    ko: 'https://support.apple.com/ko-kr/guide/mac-help/mh40616/mac',
  },
} as const;

export type Lang = 'en' | 'ko';
