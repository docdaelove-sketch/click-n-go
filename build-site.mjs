import { build } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import { execFileSync } from 'child_process';
import { pathToFileURL } from 'url';
import path from 'path';

const rootDir = process.cwd();
const BASE_URL = 'https://clickngoai.com';

const PAGES = [
  {
    route: '',
    title: "Click 'n GO | WhatsApp booking assistant for Malaysian shops",
    desc: 'Answers your customers on WhatsApp in English, BM, Chinese and Korean, books them into your calendar and asks for a DuitNow deposit. Set up for you. From RM 149/month with a 15-day free trial.',
  },
  {
    route: 'solutions',
    title: "Industries: salons, spas, clinics and more | Click 'n GO",
    desc: 'How the Click n GO WhatsApp assistant works for hair salons, spas, dental clinics, car detailing, tuition centres, aircond repair, home cleaning and custom cakes. Try three sample shops.',
  },
  {
    route: 'features',
    title: "What it does | Click 'n GO",
    desc: 'Replies in four languages, books by staff and service length, DuitNow deposits, reminders, customer list in your own Google Sheet, and an optional shop website.',
  },
  {
    route: 'compare',
    title: "Compare WhatsApp tools in Malaysia | Click 'n GO",
    desc: 'Listed monthly prices and who does the setup: Click n GO, SleekFlow, Wati and Hiiiilo, with sources, checked December 2026.',
  },
  {
    route: 'pricing',
    title: "Pricing: RM 149 to RM 399 a month | Click 'n GO",
    desc: 'Starter RM 149, Pro RM 249, Scale RM 399 per month. Setup included, 15-day free trial, no contract. Meta message fees billed to you directly with no markup.',
  },
  {
    route: 'about',
    title: "About us | Click 'n GO",
    desc: 'Who runs Click n GO, company registration details and how to reach us on WhatsApp or email.',
  },
  {
    route: 'contact',
    title: "Start a 15-day free trial | Click 'n GO",
    desc: 'Tell us about your shop and continue on WhatsApp. We set up your assistant and you test it before customers see it.',
  },
  {
    route: 'salon-demo',
    title: "Sample shop website (Google Sheets) | Click 'n GO",
    desc: 'A sample hair salon website that updates from a Google Sheet, available for RM 100/month or included in the Scale plan.',
  },
  {
    route: 'privacy',
    title: "Privacy policy | Click 'n GO",
    desc: 'Privacy policy for Click n GO, operated by Jin Jin Digital Labs LLC (New Mexico, USA). How customer data is handled under the Malaysian PDPA.',
  },
  {
    route: 'terms',
    title: "Terms of service | Click 'n GO",
    desc: 'Terms of service for Click n GO, operated by Jin Jin Digital Labs LLC, 1209 Mountain Road Pl NE, Ste R, Albuquerque, NM 87110, USA.',
  },
];

function esc(s) {
  return s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}

function renderHtml(page, version, body) {
  const canonical = page.route ? `${BASE_URL}/${page.route}/` : `${BASE_URL}/`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(page.title)}</title>
  <meta name="description" content="${esc(page.desc)}" />
  <link rel="canonical" href="${canonical}" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <meta name="theme-color" content="#15233f" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Click 'n GO" />
  <meta property="og:title" content="${esc(page.title)}" />
  <meta property="og:description" content="${esc(page.desc)}" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:image" content="${BASE_URL}/click_n_go_logo.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" />
  <link rel="stylesheet" href="/app.css?v=${version}" />
</head>
<body>
  <div id="root">${body}</div>
  <script src="/app.bundle.js?v=${version}" defer></script>
</body>
</html>
`;
}

async function run() {
  await build({
    configFile: false,
    root: rootDir,
    plugins: [react()],
    resolve: { alias: { '@': rootDir } },
    define: { 'process.env.NODE_ENV': JSON.stringify('production') },
    build: {
      outDir: 'dist',
      emptyOutDir: true,
      lib: {
        entry: path.join(rootDir, 'entry.tsx'),
        name: 'ClickNGoApp',
        formats: ['iife'],
        fileName: () => 'app.bundle.js',
      },
    },
  });

  // Server bundle used only at build time to pre-render each route's HTML.
  await build({
    configFile: false,
    root: rootDir,
    plugins: [react()],
    resolve: { alias: { '@': rootDir } },
    logLevel: 'warn',
    build: {
      outDir: 'dist-ssr',
      emptyOutDir: true,
      ssr: path.join(rootDir, 'ssr-entry.tsx'),
      rollupOptions: { output: { entryFileNames: 'ssr-entry.mjs', format: 'es' } },
    },
  });
  const { render } = await import(pathToFileURL(path.join(rootDir, 'dist-ssr', 'ssr-entry.mjs')).href);

  // Compiled Tailwind CSS (replaces the Tailwind CDN script).
  execFileSync(
    path.join(rootDir, 'node_modules', '.bin', 'tailwindcss'),
    ['-i', path.join(rootDir, 'styles', 'site.css'), '-o', path.join(rootDir, 'app.css'), '--minify'],
    { stdio: 'inherit' }
  );
  fs.copyFileSync(path.join(rootDir, 'app.css'), path.join(rootDir, 'public', 'app.css'));
  fs.copyFileSync(path.join(rootDir, 'favicon.svg'), path.join(rootDir, 'public', 'favicon.svg'));

  const version = Date.now();
  const bundleJs = fs.readFileSync(path.join(rootDir, 'dist', 'app.bundle.js'), 'utf-8');
  fs.writeFileSync(path.join(rootDir, 'app.bundle.js'), bundleJs, 'utf-8');
  fs.writeFileSync(path.join(rootDir, 'public', 'app.bundle.js'), bundleJs, 'utf-8');

  for (const page of PAGES) {
    const html = renderHtml(page, version, render(page.route ? `/${page.route}/` : '/'));
    if (!page.route) {
      fs.writeFileSync(path.join(rootDir, 'index.html'), html, 'utf-8');
      fs.writeFileSync(path.join(rootDir, 'public', 'index.html'), html, 'utf-8');
      fs.writeFileSync(path.join(rootDir, '404.html'), html, 'utf-8');
      fs.writeFileSync(path.join(rootDir, 'public', '404.html'), html, 'utf-8');
    } else {
      for (const base of [rootDir, path.join(rootDir, 'public')]) {
        const dir = path.join(base, page.route);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf-8');
      }
    }
  }

  // Generate sitemap.xml & robots.txt for Google Search Console
  const today = new Date().toISOString().split('T')[0];
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PAGES.map(
  (p) => `  <url>
    <loc>${p.route ? `${BASE_URL}/${p.route}/` : `${BASE_URL}/`}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${p.route ? 'weekly' : 'daily'}</changefreq>
    <priority>${p.route ? '0.8' : '1.0'}</priority>
  </url>`
).join('\n')}
</urlset>
`;
  const robots = `User-agent: *\nAllow: /\nSitemap: ${BASE_URL}/sitemap.xml\n`;

  fs.writeFileSync(path.join(rootDir, 'sitemap.xml'), sitemap, 'utf-8');
  fs.writeFileSync(path.join(rootDir, 'robots.txt'), robots, 'utf-8');

  console.log(`✅ Multi-page build complete! Generated ${PAGES.length} SEO routes + sitemap.xml + robots.txt (${(bundleJs.length / 1024).toFixed(1)} KB)`);
}

run().catch((err) => {
  console.error('❌ Build failed:', err);
  process.exit(1);
});
