'use client';

import { useState } from 'react';

export function Command({ text, copy, copied }: { text: string; copy: string; copied: string }) {
  const [done, setDone] = useState(false);
  async function onCopy() {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      return; // not allowed: the text is there to select
    }
    setDone(true);
    setTimeout(() => setDone(false), 1500);
  }
  return (
    <div className="command">
      <code>{text}</code>
      <button type="button" onClick={onCopy} aria-label={`${copy}: ${text}`}>
        <span aria-live="polite">{done ? copied : copy}</span>
      </button>
    </div>
  );
}
