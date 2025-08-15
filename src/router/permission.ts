import type { Router, NavigationGuardNext, RouteLocationNormalized } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { ElMessage } from 'element-plus'
import { ensureDynamicRoutes } from './dynamic'

/**
 * 显示权限拒绝消息
 */
const showPermissionDeniedMessage = () => {
    ElMessage.error('没有访问权限')
}

/**
 * 路由权限守卫
 * @param to 目标路由
 * @param from 来源路由
 * @param next 路由导航方法
 */
export const setupPermissionGuard = (router: Router) => {
    router.beforeEach(async (to: RouteLocationNormalized, from: RouteLocationNormalized, next: NavigationGuardNext) => {


        const authStore = useAuthStore()



        // 检查是否需要认证
        const requireAuth = to.meta?.requireAuth === undefined ? true : to.meta.requireAuth

        // 首次访问时初始化认证状态
        if (authStore.isAuthenticated && !authStore.hasUser) {
            try {
                const initSuccess = await authStore.initializeAuth()
                if (!initSuccess) {
                    next('/login')
                    return
                }
                next()
                return
            } catch (error) {
                await authStore.logout()
                next('/login')
                return
            }
        }

        // 需要认证但未登录（放行登录页与无需认证的路由）
        if (requireAuth && !authStore.isAuthenticated) {
            next('/login')
            return
        }

        // 已登录用户访问登录页，重定向到首页
        if (to.path === '/login' && authStore.isAuthenticated) {
            next('/')
            return
        }

        // 检查角色权限
        if (authStore.isAuthenticated && authStore.user) {
            const userRoles = [authStore.user.role]
            const requiredRoles = to.meta?.roles as string[] | undefined
            const userPermissions = authStore.user.permissions || []
            const requiredPermissions = to.meta?.permissions as string[] | undefined



            // 检查角色权限
            if (requiredRoles && !checkUserPermission(userRoles, requiredRoles)) {
                // 显示无权限提示
                showPermissionDeniedMessage()
                // 跳转到首页
                next('/')
                return
            }

            // 检查细粒度权限
            if (requiredPermissions && !checkUserAuth(userPermissions, requiredPermissions)) {
                // 显示无权限提示
                showPermissionDeniedMessage()
                // 跳转到首页
                next('/')
                return
            }
        }

        // 注入动态路由（仅在首次需要时）。若刚刚注入过，则重试一次匹配，避免死循环
        const injected = await ensureDynamicRoutes(router)
        if (injected) {
            // 刚注入过动态路由，重试当前导航（仅一次），使用 replace 防止历史堆栈膨胀
            next({ path: to.fullPath, replace: true })
            return
        }

        // 若没有注入发生且依旧无法匹配，交由 404 处理，不再强制重定向
        if (to.matched.length === 0) {
            next()
            return
        }

        next()
    })
}

/**
 * 路由权限配置接口
 */
export interface RoutePermission {
    requireAuth?: boolean
    roles?: string[]
    permissions?: string[]
}

/**
 * 检查用户权限
 * @param userRoles 用户角色
 * @param requiredRoles 需要的角色
 * @returns 是否有权限
 */
export const checkUserPermission = (userRoles: string[], requiredRoles?: string[]): boolean => {
    if (!requiredRoles || requiredRoles.length === 0) {
        return true
    }
    return requiredRoles.some(role => userRoles.includes(role))
}

/**
 * 检查用户权限码
 * @param userPermissions 用户权限码
 * @param requiredPermissions 需要的权限码
 * @returns 是否有权限
 */
export const checkUserAuth = (userPermissions: string[], requiredPermissions?: string[]): boolean => {
    if (!requiredPermissions || requiredPermissions.length === 0) {
        return true
    }
    return requiredPermissions.some(permission => userPermissions.includes(permission))
}
