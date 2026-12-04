import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://one-tech-website.vercel.app',
  integrations: [tailwind()],
  output: 'static',
});
