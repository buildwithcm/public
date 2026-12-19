import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { SITE } from './src/config/site';

const envSite = (process.env.SITE_URL || process.env.APP_URL)?.trim();
const site =
  envSite && /^https?:\/\//i.test(envSite)
    ? envSite.replace(/\/+$/, '')
    : SITE.defaultUrl;

export default defineConfig({
  site,
  output: 'static',
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
    },
  },
  server: {
    port: 3000,
    host: '0.0.0.0',
  },
  vite: {
    plugins: [tailwindcss()],
    server: {
      allowedHosts: true,
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  },
});
