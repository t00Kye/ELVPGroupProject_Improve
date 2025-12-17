# 白屏问题排查指南

## 快速排查步骤

### 1. 检查浏览器控制台（最重要！）

打开浏览器 DevTools（F12），查看以下标签：

#### Console 标签
- **红色错误信息**：通常是最直接的原因
- 常见错误类型：
  - `Uncaught Error`：未捕获的错误
  - `TypeError`：类型错误
  - `ReferenceError`：引用错误
  - `SyntaxError`：语法错误
  - `Cannot read property 'xxx' of undefined`：属性访问错误

#### Network 标签
- 检查是否有资源加载失败（红色）
- 检查 JavaScript 文件是否正常加载
- 检查 API 请求是否正常

### 2. 检查 React 错误边界

如果使用了错误边界，检查是否有错误被捕获。

### 3. 检查常见问题

#### 问题 1：Mock 响应格式错误
**症状**：控制台显示 mock 相关错误

**排查**：
```javascript
// 在浏览器控制台执行
console.log('Mock enabled:', import.meta.env.VITE_USE_MOCK);
```

**解决**：检查 `src/mocks/orders.ts` 中的响应格式是否正确

#### 问题 2：响应拦截器错误
**症状**：请求成功但页面白屏

**排查**：检查 `src/utils/axios.ts` 中的响应拦截器

**可能的问题**：
- `res.data.data` 可能为 undefined
- 响应格式与预期不符

#### 问题 3：组件导入错误
**症状**：控制台显示模块加载错误

**排查**：检查 `main.tsx` 中的 lazy import 是否正确

#### 问题 4：路由配置错误
**症状**：URL 正确但页面空白

**排查**：检查路由路径是否匹配

### 4. 逐步排查方法

#### 方法 1：禁用 Mock
```bash
# 在 .env.development 中设置
VITE_USE_MOCK=false
```
重启服务器，看是否恢复正常

#### 方法 2：检查特定页面
访问不同路由，看是否所有页面都白屏：
- `/` - 首页
- `/merchant` - 商家端
- `/client` - 用户端

#### 方法 3：简化组件
临时注释掉可能有问题的组件，逐步定位

### 5. 常见错误及解决方案

#### 错误 1：`Cannot read property 'data' of undefined`
**原因**：Mock 响应格式不正确

**解决**：确保 mock 返回格式为：
```typescript
{
  code: 200,
  message: 'success',
  data: { /* 数据 */ }
}
```

#### 错误 2：`Failed to fetch`
**原因**：请求发送到错误的地址

**解决**：检查 `BASE_URL` 配置

#### 错误 3：`Element type is invalid`
**原因**：组件导入/导出错误

**解决**：检查组件的 default export

### 6. 调试技巧

#### 添加调试日志
在 `main.tsx` 中添加：
```typescript
console.log('App rendering...');
```

在组件中添加：
```typescript
useEffect(() => {
  console.log('Component mounted');
}, []);
```

#### 使用 React DevTools
安装 React DevTools 浏览器扩展，查看组件树

#### 检查网络请求
在 Network 标签中：
1. 查看请求是否发送
2. 查看响应内容
3. 检查响应状态码

### 7. 快速修复尝试

#### 尝试 1：清除缓存
```bash
# 清除 node_modules 和重新安装
rm -rf node_modules
pnpm install

# 清除 Vite 缓存
rm -rf node_modules/.vite
```

#### 尝试 2：重启开发服务器
```bash
# 完全停止服务器（Ctrl+C）
# 然后重新启动
pnpm dev
```

#### 尝试 3：检查环境变量
```bash
# 确认 .env.development 文件存在且配置正确
cat .env.development
```

### 8. 获取详细错误信息

在 `main.tsx` 中添加错误处理：

```typescript
// 在 createRoot 之前添加
window.addEventListener('error', (event) => {
  console.error('Global error:', event.error);
});

window.addEventListener('unhandledrejection', (event) => {
  console.error('Unhandled promise rejection:', event.reason);
});
```

## 如果以上都不行

1. **提供错误信息**：复制控制台的完整错误信息
2. **提供网络请求**：截图 Network 标签中的请求
3. **提供环境信息**：
   - Node.js 版本
   - 浏览器版本
   - 操作系统

