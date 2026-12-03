import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import prerender from '@prerenderer/rollup-plugin';
import Sitemap from 'vite-plugin-sitemap';
import { parseMarkdown } from './src/utils/postParser.ts';

const postsDir = path.join(import.meta.dirname, 'public', 'posts');
const postRoutes = fs.readdirSync(postsDir)
  .filter(fileName => fileName.endsWith('.md'))
  .map(fileName => parseMarkdown(fileName, fs.readFileSync(path.join(postsDir, fileName), 'utf8')))
  .filter(post => post.status === '정리 완료')
  .map(post => `/posts/${post.slug}`);

const prerenderOptions = {
  routes: postRoutes,
  renderer: '@prerenderer/renderer-puppeteer',
  server: { host: '127.0.0.1', listenHost: '127.0.0.1' },
  rendererOptions: {
    maxConcurrentRoutes: 1,
    renderAfterElementExists: '.markdown-body',
    skipThirdPartyRequests: true,
    launchOptions: {
      headless: 'shell',
      pipe: true,
      args: ['--disable-dev-shm-usage', '--no-sandbox', '--disable-setuid-sandbox'],
    },
  },
};

export default defineConfig({
  plugins: [
    react(),
    prerender(prerenderOptions),
    Sitemap({
      hostname: 'https://gkaxowns-blog.netlify.app',
      dynamicRoutes: postRoutes,
    }),
  ],
});
