import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';

/** Renders one route to static HTML so search engines and slow phones see real content before JS loads. */
export function render(pathname: string): string {
  const g = globalThis as any;
  const prev = g.window;
  g.window = {
    location: { pathname, search: '' },
    localStorage: { getItem: () => null, setItem: () => {} },
    addEventListener: () => {},
    removeEventListener: () => {},
  };
  try {
    return renderToString(<App />);
  } finally {
    g.window = prev;
  }
}
