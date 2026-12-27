import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // GitHub Pages 프로젝트 사이트 주소: https://sunwoo7448.github.io/what-to-eat-web/
  base: '/what-to-eat-web/',
  plugins: [react(), tailwindcss()],
});
