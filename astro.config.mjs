import { defineConfig } from 'astro/config';

// GitHub Pages 주소는 계정 확정 후 site 값만 바꿔주면 됩니다.
export default defineConfig({
  site: 'https://jaeseobchoi.github.io',
  output: 'static',
  build: {
    assets: 'assets',
  },
});
