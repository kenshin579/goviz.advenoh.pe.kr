'use client';

import { LANG_KEY } from '@/lib/lang-key';
import type { Lang } from '@/lib/site-config';

export function LangLink({ to, children }: { to: Lang; children: React.ReactNode }) {
  function remember() {
    try {
      localStorage.setItem(LANG_KEY, to);
    } catch {
      // Without storage the browser's language decides again next time.
    }
  }
  return (
    <a className="lang" href={to === 'ko' ? '/ko/' : '/'} lang={to} hrefLang={to} onClick={remember}>
      {children}
    </a>
  );
}
