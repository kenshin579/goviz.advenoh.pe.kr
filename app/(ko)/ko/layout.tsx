import '@fontsource-variable/noto-sans-kr';
import '../../globals.css';
import { ko } from '@/lib/i18n/ko';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata(ko, 'ko');

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
