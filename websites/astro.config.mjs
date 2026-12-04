import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://one-tech-website-six.vercel.app',
  integrations: [tailwind()],
  output: 'static',
});
