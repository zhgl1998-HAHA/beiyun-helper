import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // 关键配置：指定入口HTML文件
  build: {
    rollupOptions: {
      input: {
        main: 'public.html', // 将入口指向公开页面
      },
    },
  },
  // 开发时也使用public.html作为入口
  server: {
    open: '/public.html',
  },
});
