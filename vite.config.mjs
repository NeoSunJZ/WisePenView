import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import veauryVitePlugins from 'veaury/vite/index.js';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  plugins: [
    veauryVitePlugins({
      type: 'custom',
      vueJsxInclude: [
        // 匹配 .vue 文件中的 <script lang="jsx/tsx">
        /vue&type=script&lang\.[tj]sx?$/,
        // 匹配 .vue 文件中的 <script setup lang="jsx/tsx">
        /vue&type=script&setup=true&lang\.[tj]sx?$/,
        // (可选) 如果你有独立的 .vue.jsx 文件，可以加这一行，否则不需要
        /\.vue\.[jt]sx$/,
      ],
      vueJsxExclude: [/\.react\.[jt]sx$/, /\.tsx$/],
      reactOptions: {
        include: /\.(mdx|js|jsx|ts|tsx|react\.jsx)$/,
        plugins: [react()],
      },
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    host: '127.0.0.1',
    port: 8082,
  },
});
