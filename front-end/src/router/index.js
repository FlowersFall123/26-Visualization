import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/',            name: 'home',         component: HomeView },
    { path: '/architecture',name: 'architecture',  component: () => import('@/views/ArchitectureView.vue') },
    { path: '/spatial',     name: 'spatial',       component: () => import('@/views/SpatialOrderView.vue') },
    { path: '/climate',     name: 'climate',       component: () => import('@/views/ClimateView.vue') },
    { path: '/family',      name: 'family',        component: () => import('@/views/FamilyLifeView.vue') },
    { path: '/aesthetics',  name: 'aesthetics',    component: () => import('@/views/AestheticsView.vue') },
    { path: '/summary',     name: 'summary',       component: () => import('@/views/SummaryView.vue') },
    { path: '/dashboard',   name: 'dashboard',     component: () => import('@/components/dashboard/DashboardScreen.vue') },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
