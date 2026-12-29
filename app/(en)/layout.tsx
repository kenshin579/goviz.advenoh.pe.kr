import '../globals.css';
import { en } from '@/lib/i18n/en';
import { pageMetadata } from '@/lib/metadata';
import { LANG_KEY } from '@/lib/lang-key';

export const metadata = pageMetadata(en, 'en');

// Before anything is drawn: a visitor with a Korean browser goes to the Korean page, unless
// they once chose English.
const goToKorean = `try{if(!localStorage.getItem('${LANG_KEY}')&&/^ko/i.test(navigator.language))location.replace('/ko/'+location.search+location.hash)}catch{}`;

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script dangerouslySetInnerHTML={{ __html: goToKorean }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
