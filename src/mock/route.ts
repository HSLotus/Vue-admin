import type { ApiRoute } from '@/api/route'

// 根据角色返回不同的路由配置
const commonChildren: ApiRoute[] = [
    {
        path: '/dashboard',
        name: 'Dashboard',
        component: '@/views/dashboard/Dashboard.vue',
        meta: { title: '仪表盘', requireAuth: true }
    }
]

const adminOnlyChildren: ApiRoute[] = [
    {
        path: '/users',
        name: 'UserList',
        component: '@/views/users/UserList.vue',
        meta: { title: '用户管理', requireAuth: true, roles: ['admin'] }
    },
    {
        path: '/settings',
        name: 'Settings',
        component: '@/views/settings/Settings.vue',
        meta: { title: '系统设置', requireAuth: true, roles: ['admin'] }
    }
]

export const routeMock = {
    getRoutes: async (role?: string): Promise<ApiRoute[]> => {
        await new Promise(resolve => setTimeout(resolve, 400))
        return [
            {
                path: '/',
                name: 'Layout',
                component: '@/layouts/MainLayout.vue',
                redirect: '/dashboard',
                meta: { requireAuth: true },
                children: role === 'admin' ? [...commonChildren, ...adminOnlyChildren] : [...commonChildren]
            }
        ]
    }
}


