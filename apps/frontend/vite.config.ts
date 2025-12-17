import { defineConfig, loadEnv } from 'vite';
import { viteMockServe } from 'vite-plugin-mock';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';



// https://vite.dev/config/
export default defineConfig(({ mode, command }) => {
  const env = loadEnv(mode, process.cwd(), '');
  // 开发环境且启用 mock 时才加载 mock 插件
  const isDev = command === 'serve';
  const enableMock = env.VITE_USE_MOCK === 'true';

  return {
    plugins: [
      react(),
      tailwindcss(),
      // 只在开发环境且启用 mock 时加载
      isDev && enableMock && viteMockServe({
        mockPath: 'src/mocks', // mock 文件目录
        logger: true, // 是否在控制台显示请求日志
        enable: true, // 是否启用 mock
      }),
    ].filter(Boolean),
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    // server: {
    //   proxy: {
    //     '/baseUrl': {
    //       target: 'http://8.134.211.162:3000',
    //       changeOrigin: true,
    //       rewrite: (path) => path.replace(/^\/baseUrl/, ''),
    //     },
    //   },
    // },
  };
});
