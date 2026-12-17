/**
 * Demo entry, NOT part of sugarlabs/musicblocks-v4.
 *
 * The masonry playground (modules/masonry/src/playground) routes its pages with BrowserRouter,
 * which only works when the app is served from a domain root by a dev server. This file mounts
 * the playground's Workspace page on its own, with no router, so it can be built as static files
 * and hosted under any sub-path. Nothing in the repository is changed: this folder (index.html +
 * main.tsx) is the only addition, and every import below is the upstream file at the commit named
 * in SOURCE_COMMIT.
 *
 * What it renders:
 *   - the strip at the top (DemoStrip) is this file's own: it says the build is unofficial and
 *     links the source and the licence;
 *   - everything under the strip is the playground's Workspace page, inside the same two wrapper
 *     elements the playground's Layout.tsx puts around a page (Layout's TopBar, which holds the
 *     route links and the theme toggle, is left out because it needs the router).
 *
 * To reproduce the build (Node >= 24, npm >= 11, as the repository's package.json asks):
 *   git clone https://github.com/sugarlabs/musicblocks-v4 && cd musicblocks-v4
 *   git checkout abb82c96961058eef2083dccde99d2924acf4f4d
 *   npm ci
 *   copy this folder to modules/masonry/src/demo-entry/
 *   cd modules/masonry
 *   npx vite build src/demo-entry --config src/playground/vite.config.ts --base ./ \
 *       --outDir /absolute/path/of/an/empty/folder --emptyOutDir
 * The config is the playground's own (Tailwind + React plugins, the "@" alias); only the root,
 * the relative base and the output folder are given on the command line.
 *
 * The shipped build was made on 2026-11-19 with Node 26.13.0 and Vite 8.1.0 from an existing
 * node_modules rather than a fresh `npm ci`. Every runtime package that ends up in the bundle was
 * at the version the lockfile of this commit names (react 19.2.7, zustand 5.0.14, interactjs
 * 1.10.27, lucide-react 1.21.0, @base-ui/react 1.6.0, tailwindcss 4.3.1); the lockfile's Vite is
 * 8.3.4, so file hashes may differ from a build made the way described above.
 */
import React from 'react';
import ReactDOM from 'react-dom/client';

import '@/index.css';
import WorkspaceDemo from '@/playground/pages/Workspace';
import { useThemeStore } from '@/playground/stores/theme';

const SOURCE_COMMIT = 'abb82c96961058eef2083dccde99d2924acf4f4d';
const SOURCE_URL = `https://github.com/sugarlabs/musicblocks-v4/tree/${SOURCE_COMMIT}`;

// Same call the playground's index.tsx makes before it renders.
useThemeStore.getState().initTheme();

const stripStyle: React.CSSProperties = {
  flex: 'none',
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  columnGap: 16,
  rowGap: 2,
  padding: '6px 12px',
  background: '#060607',
  color: '#c4c4cc',
  font: "600 10.5px/1.5 ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace",
  letterSpacing: '.14em',
  textTransform: 'uppercase',
};
const linkStyle: React.CSSProperties = { color: '#c8ff2e', textDecoration: 'none' };

/** The one piece of UI that is not upstream's: says what this build is and where its source is. */
function DemoStrip() {
  return (
    <div style={stripStyle} data-demo-strip>
      <span>
        Unofficial demo build · sugarlabs/musicblocks-v4 @ {SOURCE_COMMIT.slice(0, 7)} · AGPL-3.0
      </span>
      <span>
        <a style={linkStyle} href={SOURCE_URL} target="_blank" rel="noopener noreferrer">
          Source ↗
        </a>
        {' · '}
        <a style={linkStyle} href="../demo-entry/main.tsx" target="_blank" rel="noopener">
          Entry file
        </a>
        {' · '}
        <a style={linkStyle} href="../LICENSE.txt" target="_blank" rel="noopener">
          Licence
        </a>
      </span>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root')!);
root.render(
  <React.StrictMode>
    {/* Same two wrappers as the playground's Layout.tsx, with the strip where its TopBar goes. */}
    <div className="flex h-screen flex-col overflow-hidden">
      <DemoStrip />
      <main className="flex flex-1 flex-col overflow-hidden">
        <WorkspaceDemo />
      </main>
    </div>
  </React.StrictMode>,
);
