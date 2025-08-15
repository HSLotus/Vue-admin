import request from '@/api/request'

// 动态路由的服务端数据结构
export type ApiRoute = {
    path: string
    name: string
    component: string
    meta?: Record<string, any>
    children?: ApiRoute[]
}

export const routeApi = {
    // 从后端获取当前用户可访问的路由树
    getRoutes: async (role?: string): Promise<ApiRoute[]> => {
        const res = await request.get<ApiRoute[]>('/routes', { params: { role } })
        return res.data
    }
}

export type { ApiRoute as RouteItem }


