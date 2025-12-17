/**
 * 前端配置
 * 
 * 注意：当启用 Mock 时，应该使用本地地址，这样 vite-plugin-mock 才能拦截请求
 * 在 .env.development 中设置 VITE_USE_MOCK=true 时，会自动使用本地地址
 */

// HTTP API 服务器地址
// 如果启用 Mock，使用本地地址；否则使用环境变量或默认生产地址
const useMock = import.meta.env.VITE_USE_MOCK === 'true';
export const BASE_SERVER_URL = useMock
  ? (import.meta.env.VITE_BASE_SERVER_URL || 'http://localhost:3000')
  : (import.meta.env.VITE_BASE_SERVER_URL || 'http://8.134.211.162:3000');

// WebSocket 服务器地址
export const BASE_WS_URL = useMock
  ? (import.meta.env.VITE_BASE_WS_URL || 'ws://localhost:3000/ws')
  : (import.meta.env.VITE_BASE_WS_URL || 'ws://8.134.211.162:3000/ws');

// 是否启用 Mock 数据
export const USE_MOCK = useMock;
