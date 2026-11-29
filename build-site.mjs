import { build } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';

const rootDir = process.cwd();

async function run() {
  await build({
    configFile: false,
    root: rootDir,
    plugins: [react()],
    resolve: {
      alias: {
        '@': rootDir,
      },
    },
    define: {
      'process.env.NODE_ENV': JSON.stringify('production'),
    },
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

  const bundleJs = fs.readFileSync(path.join(rootDir, 'dist', 'app.bundle.js'), 'utf-8');
  fs.writeFileSync(path.join(rootDir, 'app.bundle.js'), bundleJs, 'utf-8');
  fs.writeFileSync(path.join(rootDir, 'public', 'app.bundle.js'), bundleJs, 'utf-8');

  const htmlShell = `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Click 'n GO (to bed) - 24/7 WhatsApp AI Automation</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      darkMode: ["class"],
      theme: {
        container: {
          center: true,
          padding: "2rem",
          screens: {
            "2xl": "1400px",
          },
        },
        extend: {
          colors: {
            border: "hsl(var(--border))",
            input: "hsl(var(--input))",
            ring: "hsl(var(--ring))",
            background: "hsl(var(--background))",
            foreground: "hsl(var(--foreground))",
            primary: {
              DEFAULT: "hsl(var(--primary))",
              foreground: "hsl(var(--primary-foreground))",
            },
            secondary: {
              DEFAULT: "hsl(var(--secondary))",
              foreground: "hsl(var(--secondary-foreground))",
            },
            destructive: {
              DEFAULT: "hsl(var(--destructive))",
              foreground: "hsl(var(--destructive-foreground))",
            },
            muted: {
              DEFAULT: "hsl(var(--muted))",
              foreground: "hsl(var(--muted-foreground))",
            },
            accent: {
              DEFAULT: "hsl(var(--accent))",
              foreground: "hsl(var(--accent-foreground))",
            },
            popover: {
              DEFAULT: "hsl(var(--popover))",
              foreground: "hsl(var(--popover-foreground))",
            },
            card: {
              DEFAULT: "hsl(var(--card))",
              foreground: "hsl(var(--card-foreground))",
            },
          },
          borderRadius: {
            lg: "var(--radius)",
            md: "calc(var(--radius) - 2px)",
            sm: "calc(var(--radius) - 4px)",
          },
        },
      },
    }
  </script>
  <style>
    html { scroll-behavior: smooth; }
    :root {
      --background: 0 0% 100%;
      --foreground: 222.2 84% 4.9%;
      --card: 0 0% 100%;
      --card-foreground: 222.2 84% 4.9%;
      --popover: 0 0% 100%;
      --popover-foreground: 222.2 84% 4.9%;
      --primary: 142.4 70.2% 48.6%;
      --primary-foreground: 0 0% 100%;
      --secondary: 210 40% 96.1%;
      --secondary-foreground: 222.2 47.4% 11.2%;
      --muted: 210 40% 96.1%;
      --muted-foreground: 215.4 16.3% 46.9%;
      --accent: 142.4 70.2% 95%;
      --accent-foreground: 142.4 76% 30%;
      --destructive: 0 84.2% 60.2%;
      --destructive-foreground: 210 40% 98%;
      --border: 214.3 31.8% 91.4%;
      --input: 214.3 31.8% 85%;
      --ring: 142.4 70.2% 48.6%;
      --radius: 0.75rem;
    }
  </style>
</head>
<body class="bg-slate-50">
  <div id="root"></div>
  <script src="./app.bundle.js?v=${Date.now()}"></script>
</body>
</html>
`;

  fs.writeFileSync(path.join(rootDir, 'index.html'), htmlShell, 'utf-8');
  fs.writeFileSync(path.join(rootDir, 'public', 'index.html'), htmlShell, 'utf-8');
  console.log('✅ Build complete! app.bundle.js size:', (bundleJs.length / 1024).toFixed(1), 'KB');
}

run().catch((err) => {
  console.error('❌ Build failed:', err);
  process.exit(1);
});
