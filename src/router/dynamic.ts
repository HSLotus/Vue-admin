import type { Router } from 'vue-router'
import { useRouteStore } from '@/stores/route'
import { useAuthStore } from '@/stores/auth'

// 在首个需要鉴权的路由导航时，拉取并注入动态路由
export const ensureDynamicRoutes = async (router: Router): Promise<boolean> => {
    const routeStore = useRouteStore()
    const authStore = useAuthStore()
    if (!routeStore.isLoaded && authStore.isAuthenticated) {
        const role = authStore.user?.role
        await routeStore.loadRoutes(router, role)
        return true
    }
    return false
}


