import { defineConfig } from 'vite';

export default defineConfig({
  // 生产构建时的基础路径，用于 GitHub Pages 部署
  // 如果部署到 username.github.io/repo-name/，需要设置为 '/repo-name/'
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    // 确保资源路径为相对路径
    assetsInlineLimit: 4096,
  },
  server: {
    port: 3000,
    open: true,
  },
});
