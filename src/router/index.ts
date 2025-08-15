import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import { setupPermissionGuard } from './permission'
import { useRouteStore } from '@/stores/route'

// 路由配置（仅保留静态基础路由，其余通过动态注入）
const routes: RouteRecordRaw[] = [
    {
        path: '/login',
        name: 'Login',
        component: () => import('@/views/auth/Login.vue'),
        meta: { title: '登录', requireAuth: false }
    },
    {
        path: '/',
        name: 'Layout',
        component: () => import('@/layouts/MainLayout.vue'),
        redirect: '/dashboard',
        meta: { requireAuth: true },
        children: [] // 动态路由会注入到此处
    },
    {
        path: '/logout',
        name: 'Logout',
        beforeEnter: () => {
            // 清除所有认证状态
            localStorage.removeItem('token')
            localStorage.removeItem('user')
            // 重置动态路由加载状态
            try { useRouteStore().reset() } catch { }
            window.location.href = '/login'
        },
        meta: { requireAuth: false }
    },
    {
        path: '/:pathMatch(.*)*',
        name: 'NotFound',
        component: () => import('@/views/error/404.vue'),
        meta: { title: '页面未找到', requireAuth: false }
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

// 设置权限守卫
setupPermissionGuard(router)

export default router
