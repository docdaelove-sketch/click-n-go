import { build } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';

const rootDir = process.cwd();
const BASE_URL = 'https://clickngoai.com';

const PAGES = [
  {
    route: '',
    title: "Click 'n GO | 24/7 WhatsApp AI Booking & Synced Websites for Local Businesses",
    desc: 'Turn every WhatsApp chat into a confirmed booking. Done-For-You 24/7 multilingual AI receptionist, DuitNow deposit verification, and Google-Sheets synced shop websites.',
    seoHeading: "Click 'n GO — Done-For-You 24/7 WhatsApp AI Booking for Local Businesses",
  },
  {
    route: 'solutions',
    title: "8 Target Industries & Live AI Demo | Click 'n GO",
    desc: 'Purpose-built WhatsApp AI automation for Hair Salons, Spas, Dental Clinics, Auto Detailing, Tuition Centers, Aircond Repair, Home Cleaning & Custom Catering.',
    seoHeading: '8 Service Industries Powered by Official Meta WhatsApp Cloud API',
  },
  {
    route: 'features',
    title: "9 Core Features & Google-Sheets Synced Website | Click 'n GO",
    desc: 'Edit one Google Sheet to update both your Google-SEO shop website and your 24/7 WhatsApp AI bot. Includes DuitNow receipt verification, auto lead sheets & nightly briefings.',
    seoHeading: '9 Core WhatsApp AI Automations + Google-Sheets Synced Website',
  },
  {
    route: 'compare',
    title: "Click 'n GO vs Similar WhatsApp Platforms (2026 Comparison)",
    desc: 'Transparent comparison of pricing, 24h Done-For-You setup, DuitNow deposit checks, and Google-Sheets websites vs other WhatsApp automation platforms in Malaysia.',
    seoHeading: "Click 'n GO vs Similar WhatsApp Platforms",
  },
  {
    route: 'pricing',
    title: "Transparent Pricing (RM 149 - RM 399) & FAQ | Click 'n GO",
    desc: 'Starts at RM 149/mo with 15-day free trial. Add a Google-Sheets synced shop website for +RM 100/mo (FREE in Scale). 0% markup on official Meta messaging fees.',
    seoHeading: 'Transparent Monthly Pricing in MYR — Built for Local Businesses',
  },
  {
    route: 'contact',
    title: "Start 15-Day Free Trial | Contact Click 'n GO",
    desc: 'Launch your custom 24/7 WhatsApp AI receptionist in 24 hours. Contact Click n GO operated by Jin Jin Digital Labs LLC via WhatsApp or info@clickngoai.com.',
    seoHeading: "Start Your 15-Day Free Trial — Click 'n GO",
  },
  {
    route: 'salon-demo',
    title: "Live Hair Salon Website Sample (Google Sheets Synced) | Click 'n GO",
    desc: 'Preview our +RM 100/mo Google-Sheets synced hair salon website featuring stylists, live style pricing gallery, and instant WhatsApp AI booking.',
    seoHeading: 'Lumi Hair Studio — Live Google-Sheets Synced Salon Website Demo',
  },
  {
    route: 'privacy',
    title: "Privacy Policy (PDPA & Meta Compliance) | Click 'n GO",
    desc: 'Official Privacy Policy for Click n GO operated by Jin Jin Digital Labs LLC (New Mexico, USA). Compliant with Malaysian PDPA and Meta WhatsApp Cloud API policies.',
    seoHeading: "Privacy Policy — Click 'n GO (Operated by Jin Jin Digital Labs LLC)",
  },
  {
    route: 'terms',
    title: "Terms of Service | Click 'n GO",
    desc: 'Official Terms of Service for Click n GO operated by Jin Jin Digital Labs LLC (New Mexico LLC, 1209 Mountain Road Pl NE, Ste R, Albuquerque, NM 87110, USA).',
    seoHeading: "Terms of Service — Click 'n GO (Operated by Jin Jin Digital Labs LLC)",
  },
];

function renderHtml(page, version) {
  const canonical = page.route ? `${BASE_URL}/${page.route}/` : `${BASE_URL}/`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${page.title}</title>
  <link rel="icon" type="image/png" href="/click_n_go_logo.png" />
  <meta name="description" content="${page.desc}" />
  <link rel="canonical" href="${canonical}" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content="${page.title}" />
  <meta property="og:description" content="${page.desc}" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:image" content="${BASE_URL}/click_n_go_logo.png" />
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      darkMode: ["class"],
      theme: {
        container: { center: true, padding: "2rem", screens: { "2xl": "1400px" } },
      },
    }
  </script>
  <style>
    html { scroll-behavior: smooth; }
  </style>
</head>
<body class="bg-slate-50">
  <div id="root">
    <main style="max-width:860px;margin:60px auto;padding:24px;font-family:sans-serif;color:#0f172a;">
      <h1>${page.seoHeading}</h1>
      <p>${page.desc}</p>
      <p>Operated by Jin Jin Digital Labs LLC (New Mexico, USA LLC · NM Entity ID: 0008148264 | 1209 Mountain Road Pl NE, Ste R, Albuquerque, NM 87110, USA). Contact: info@clickngoai.com</p>
    </main>
  </div>
  <script src="/app.bundle.js?v=${version}"></script>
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

  const version = Date.now();
  const bundleJs = fs.readFileSync(path.join(rootDir, 'dist', 'app.bundle.js'), 'utf-8');
  fs.writeFileSync(path.join(rootDir, 'app.bundle.js'), bundleJs, 'utf-8');
  fs.writeFileSync(path.join(rootDir, 'public', 'app.bundle.js'), bundleJs, 'utf-8');

  for (const page of PAGES) {
    const html = renderHtml(page, version);
    if (!page.route) {
      fs.writeFileSync(path.join(rootDir, 'index.html'), html, 'utf-8');
      fs.writeFileSync(path.join(rootDir, 'public', 'index.html'), html, 'utf-8');
      fs.writeFileSync(path.join(rootDir, '404.html'), html, 'utf-8');
    } else {
      const dir = path.join(rootDir, page.route);
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf-8');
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
