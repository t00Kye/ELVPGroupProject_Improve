import type { MockMethod } from 'vite-plugin-mock';
import ordersMock from './orders';

/**
 * Mock API 统一入口
 * vite-plugin-mock 会自动加载此文件
 */
export default [
  ...ordersMock,
  // 可以在这里添加其他 mock 文件
] as MockMethod[];

