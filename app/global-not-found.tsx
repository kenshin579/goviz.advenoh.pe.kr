import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Page not found · GoViz', robots: { index: false } };

export default function NotFound() {
  return (
    <html lang="en">
      <body>
        <main className="wrap missing">
          <h1>This page does not exist</h1>
          <p>찾는 페이지가 없습니다.</p>
          <p>
            <a href="/">GoViz</a> · <a href="/ko/">GoViz (한국어)</a>
          </p>
        </main>
      </body>
    </html>
  );
}
