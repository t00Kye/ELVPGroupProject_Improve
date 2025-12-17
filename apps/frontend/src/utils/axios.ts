import axios, { type AxiosInstance, type AxiosRequestConfig } from 'axios';
import { message } from 'antd';
import { useUserStore } from '../store/userStore';
import { BASE_SERVER_URL, USE_MOCK } from '@/config';

// 公共配置
// 当启用 Mock 时，使用相对路径，让请求发送到 Vite 开发服务器（vite-plugin-mock 才能拦截）
// 当不启用 Mock 时，使用完整的服务器地址
const BASE_URL = USE_MOCK 
  ? '/api'  // 相对路径，发送到当前域名（Vite 开发服务器）
  : `${BASE_SERVER_URL}/api`;  // 完整地址，发送到后端服务器

// 创建 axios 实例的工厂函数
const createAxiosInstance = (baseURL: string, config?: AxiosRequestConfig): AxiosInstance => {
  const instance = axios.create({
    baseURL,
    timeout: 10000, // 10秒超时
    ...config,
  });

  // 请求拦截器：自动添加 token
  instance.interceptors.request.use(
    (config) => {
      const { token } = useUserStore.getState();
      if (token) {
        config.headers = config.headers || {};
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  // 响应拦截器：处理 token 过期等错误
  instance.interceptors.response.use(
    (response) => {
      try {
        const payload = response.data as unknown as {
          title?: string;
          status?: number;
          code?: number;
          message?: string;
        };
        const msg = payload?.message;
        // 兼容不同的响应格式：status 或 code
        const statusCode = payload?.status ?? payload?.code;

        // 只在有消息且状态码在成功范围内时显示
        if (msg && statusCode && statusCode >= 200 && statusCode < 300) {
          message.success(msg);
        } else if (msg && statusCode && statusCode >= 300) {
          message.info(msg);
        }
      } catch (error) {
        // 静默处理，避免拦截器错误导致页面崩溃
        console.warn('Response interceptor error:', error);
      }
      return response;
    },
    (error) => {
      // 统一错误处理
      if (error.response) {
        const { status, data } = error.response;
        console.error('响应错误:', status, data);
        const msg = data?.message || error.message || '请求失败';
        if (status === 400) {
          message.error(msg);
        }

        // 401: 未授权，token 过期或无效
        if (status === 401) {
          message.error(msg);
          sessionStorage.clear();
          // 清除 token
          useUserStore.getState().logout();
          // 可以在这里跳转到登录页
          if (window.location.pathname !== '/') {
            window.location.href = '/';
          }
        }

        // 403: 禁止访问
        if (status === 403) {
          console.error('无权限访问');
          message.error(msg);
        }

        // 404: 资源不存在
        if (status === 404) {
          console.error('资源不存在');
          message.error(msg);
        }

        // 500: 服务器错误
        if (status >= 500) {
          console.error('服务器错误:', data?.message || '服务器异常');
          message.error(msg);
        }
      } else if (error.request) {
        // 请求已发出但没有收到响应
        console.error('网络错误: 无法连接到服务器');
        message.error('无法连接到服务器');
      } else {
        // 其他错误
        console.error('请求错误:', error.message);
        message.error(error.message);
      }

      return Promise.reject(error);
    }
  );

  return instance;
};

// 商家端 axios 实例
export const merchantAxiosInstance = createAxiosInstance(`${BASE_URL}/merchant`);

// 通用接口 axios 实例
export const commonAxiosInstance = createAxiosInstance(BASE_URL);

// 如果需要客户端实例，可以这样添加：
export const clientAxiosInstance = createAxiosInstance(`${BASE_URL}/client`);
