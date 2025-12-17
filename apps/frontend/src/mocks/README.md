# Mock 数据使用说明

## 问题说明

**为什么请求会发送到生产服务器？**

1. `src/config/index.ts` 中硬编码了生产地址 `http://8.134.211.162:3000`
2. 即使配置了 `vite-plugin-mock`，如果请求发送到外部服务器，mock 无法拦截

## 解决方案

### 1. 启用 Mock 模式

在 `.env.development` 中设置：

```bash
VITE_USE_MOCK=true
VITE_BASE_SERVER_URL=http://localhost:3000
```

### 2. Mock 文件位置

Mock 文件位于 `src/mocks/` 目录：

```
src/mocks/
├── index.ts      # 统一导出入口
└── orders.ts     # 订单相关 mock
```

### 3. Mock 文件格式

Mock 文件需要导出 `MockMethod[]` 格式：

```typescript
import { MockMethod } from 'vite-plugin-mock';

export default [
  {
    url: '/api/merchant/orders/list',
    method: 'post',
    response: () => {
      return {
        code: 200,
        message: 'success',
        data: { /* mock 数据 */ },
      };
    },
  },
] as MockMethod[];
```

### 4. 工作原理

1. 当 `VITE_USE_MOCK=true` 时：
   - `vite.config.ts` 会加载 `vite-plugin-mock` 插件
   - `src/config/index.ts` 会自动使用本地地址 `http://localhost:3000`
   - 所有请求发送到本地开发服务器
   - `vite-plugin-mock` 拦截匹配的请求并返回 mock 数据

2. 当 `VITE_USE_MOCK=false` 时：
   - 请求发送到真实服务器（生产或开发环境）
   - Mock 插件不加载

## 使用步骤

### 启用 Mock

1. 修改 `.env.development`：
   ```bash
   VITE_USE_MOCK=true
   ```

2. 重启开发服务器：
   ```bash
   pnpm dev
   ```

3. 查看控制台，应该看到 mock 请求日志

### 禁用 Mock（使用真实 API）

1. 修改 `.env.development`：
   ```bash
   VITE_USE_MOCK=false
   VITE_BASE_SERVER_URL=http://localhost:3000  # 或生产地址
   ```

2. 重启开发服务器

## 添加新的 Mock 接口

1. 在 `src/mocks/` 目录下创建新的 mock 文件，例如 `products.ts`
2. 在 `src/mocks/index.ts` 中导入并导出：

```typescript
import productsMock from './products';

export default [
  ...ordersMock,
  ...productsMock, // 添加新的 mock
] as MockMethod[];
```

## 注意事项

1. ⚠️ **Mock 只在开发环境生效**（`command === 'serve'`）
2. ⚠️ **必须设置 `VITE_USE_MOCK=true` 才能启用**
3. ⚠️ **启用 Mock 时，`BASE_SERVER_URL` 会自动使用本地地址**
4. ⚠️ **修改 mock 文件后需要重启开发服务器**
5. ⚠️ **Mock 文件支持正则表达式匹配 URL**

## 调试技巧

1. 查看控制台日志：`vite-plugin-mock` 会输出拦截的请求
2. 检查网络请求：在浏览器 DevTools 中查看请求是否发送到 `localhost:3000`
3. 验证 mock 文件：确保 mock 文件的 URL 和 method 匹配实际请求

