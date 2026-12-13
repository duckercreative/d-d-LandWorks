// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://ddlandworksllc.com',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/land-clearing-services-eugene-oregon-v2') &&
        !page.includes('/services/'),
      serialize(item) {
        item.lastmod = new Date().toISOString().split('T')[0];
        return item;
      },
    }),
  ],
  redirects: {
    '/services/utility-excavation': '/utility-trenching-eugene-oregon',
    '/services/brush-clearing': '/brush-clearing-eugene-oregon',
    '/services/site-preparation': '/site-preparation-contractor-eugene-oregon',
    '/services/slope-stabilization': '/slope-stabilization-eugene-oregon',
    '/blog/deq-certification-septic-install': '/blog/',
    '/blog/land-clearing-vs-brush-clearing': '/blog/',
    '/blog/signs-your-yard-needs-drainage-work': '/blog/',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
