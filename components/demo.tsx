'use client';

import { createContext, useContext, useRef, useState } from 'react';
import type { Lang } from '@/lib/site-config';

// What the demo shows for each question. scripts/demo/connect.js reads it from the address.
const SCENES = {
  leak: 'leak,sequence',
  sequence: 'pool,sequence',
  metro: 'mutex,metro',
  critical: 'pipeline,critical',
  ring: 'sieve,ring',
} as const;
export type Scene = keyof typeof SCENES;

const Show = createContext<(scene: Scene) => void>(() => {});

// Next's own server does not look for index.html in public/.
const PAGE = process.env.NODE_ENV === 'development' ? '/demo/index.html' : '/demo/';

// Demo is the app itself in a frame, and children are the parts of the page that can change
// what it shows.
export function Demo(props: {
  lang: Lang;
  title: string;
  hint: string;
  hintSmall: string;
  children: React.ReactNode;
}) {
  const [shown, setShown] = useState<{ scene: Scene; times: number }>({ scene: 'leak', times: 0 });
  const box = useRef<HTMLDivElement>(null);
  function show(scene: Scene) {
    setShown(({ times }) => ({ scene, times: times + 1 }));
    box.current?.scrollIntoView();
  }
  return (
    <Show value={show}>
      <div className="wrap demo" id="demo" ref={box}>
        {/* A new frame every time: changing its address would fill the browser's history. */}
        <iframe key={shown.times} src={`${PAGE}#${SCENES[shown.scene]},${props.lang}`} title={props.title} />
        <p className="fine big-only">{props.hint}</p>
        <p className="fine small-only">{props.hintSmall}</p>
      </div>
      {props.children}
    </Show>
  );
}

export function ShowButton({ scene, children }: { scene: Scene; children: React.ReactNode }) {
  const show = useContext(Show);
  return (
    <button type="button" className="show" onClick={() => show(scene)}>
      {children}
    </button>
  );
}
