import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { RouteRecordRaw, Router } from 'vue-router'
import { apiService } from '@/api/service'

// 使用 Vite 的动态导入收集组件模块（不使用别名，使用相对路径）
const viewModules = import.meta.glob('../views/**/*.vue')
const layoutModules = import.meta.glob('../layouts/**/*.vue')

const resolveComponent = (componentPath: string): (() => Promise<any>) => {
    // 将 '@/views/..' 或 '@/layouts/..' 转为相对路径键值
    const normalized = componentPath
        .replace(/^@\/views\//, '../views/')
        .replace(/^@\/layouts\//, '../layouts/')

    return (
        (viewModules[normalized] as any) ||
        (layoutModules[normalized] as any) ||
        (() => import('@/views/error/404.vue'))
    )
}

const transformToRouteRecord = (items: any[]): RouteRecordRaw[] => {
    return items.map(item => {
        const children = item.children ? transformToRouteRecord(item.children) : []
        const record: RouteRecordRaw = {
            path: item.path,
            name: item.name,
            component: resolveComponent(item.component),
            meta: item.meta || {},
            children
        }
        if (item.redirect) (record as any).redirect = item.redirect
        return record
    })
}

export const useRouteStore = defineStore('route', () => {
    const isLoaded = ref(false)
    const dynamicRoutes = ref<RouteRecordRaw[]>([])

    const reset = () => {
        isLoaded.value = false
        dynamicRoutes.value = []
    }

    const loadRoutes = async (router: Router, role?: string) => {
        if (isLoaded.value) return
        const data = await apiService.route.getRoutes(role)
        const records = transformToRouteRecord(data)
        dynamicRoutes.value = records

        // 将 children 注入到 Layout 的子路由
        records.forEach(route => {
            if (route.name === 'Layout' && route.children) {
                route.children.forEach(child => router.addRoute('Layout', child))
            }
        })

        isLoaded.value = true
    }

    return { isLoaded, dynamicRoutes, loadRoutes, reset }
})


