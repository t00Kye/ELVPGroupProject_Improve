import type { MockMethod } from 'vite-plugin-mock';

/**
 * 订单相关 Mock API
 * 拦截 /api/merchant/orders/list 等订单接口
 */

console.log('orders mock loaded');

export default [
  // 商家端订单列表
  {
    url: '/api/merchant/orders/list',
    method: 'post',
    response: () => {
      return {
        title: 'success',
        status: 200,
        message: 'success',
        // 注意：data 应该是 OrderItem[] 数组，不是对象
        data: [
          {
            orderId: 'ORD-1001',
            merchantId: 'merchant-1',
            userId: 'user-1',
            userName: '张三',
            status: '待发货',
            amount: 2,
            totalPrice: 299.99,
            createdAt: new Date().toISOString(),
            location: [114.305539, 30.593175] as [number, number],
          },
          {
            orderId: 'ORD-1002',
            merchantId: 'merchant-1',
            userId: 'user-2',
            userName: '李四',
            status: '运输中',
            amount: 1,
            totalPrice: 199.99,
            createdAt: new Date().toISOString(),
            location: [114.355539, 30.573175] as [number, number],
          },
        ],
        total: 2,
      };
    },
  },
  // 订单详情
  {
    url: /^\/api\/(merchant|client)\/orders\/detail\/(.+)$/,
    method: 'get',
    response: ({ url }: { url: string }) => {
      const orderId = url.match(/\/(\w+)$/)?.[1] || 'ORD-1001';
      return {
        title: 'success',
        status: 200,
        message: 'success',
        data: {
          orderId: orderId,
          merchantId: 'merchant-1',
          userId: 'user-1',
          userName: '张三',
          status: '待发货',
          amount: 2, // 商品总数量
          totalPrice: 299.99,
          createdAt: new Date().toISOString(),
          shippingStatus: '待发货',
          products: [
            {
              productId: 'prod-1',
              name: '示例商品',
              description: '这是一个示例商品',
              quantity: 2,
              price: 149.99,
              imageUrl: '/images/product1.jpg',
            },
          ],
          shippingFrom: {
            addressInfoId: 'addr-from-1',
            name: '商家',
            phone: '13800000000',
            address: '湖北省武汉市洪山区商家地址',
            location: [114.305539, 30.593175] as [number, number],
          },
          shippingTo: {
            addressInfoId: 'addr-to-1',
            name: '张三',
            phone: '13800138000',
            address: '湖北省武汉市洪山区光谷大道xxx号',
            location: [114.355539, 30.573175] as [number, number],
          },
          timeline: [
            {
              shippingStatus: '待发货',
              time: new Date().toISOString(),
              description: '订单已创建，等待商家发货',
            },
          ],
        },
      };
    },
  },
  // 客户端订单列表
  {
    url: '/api/client/orders/list',
    method: 'post',
    response: () => {
      return {
        title: 'success',
        status: 200,
        message: 'success',
        // data 应该是 OrderItem[] 数组
        data: [],
        total: 0,
      };
    },
  },
] as MockMethod[];

