import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://zero-iron-j.github.io',
  integrations: [mdx()],
  trailingSlash: 'always',
  devToolbar: { enabled: false },
});
