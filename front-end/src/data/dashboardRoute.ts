// 大屏页面路由配置
export const dashboardRoute = {
  path: '/dashboard',
  name: 'Dashboard',
  component: () => import('@/views/DashboardView.vue'),
  meta: {
    title: '可视化大屏',
    description: '四合院数据可视化总览',
  },
}
