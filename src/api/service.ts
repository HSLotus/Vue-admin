import { authApi } from './auth'
import { userApi } from './user'
import { dashboardApi } from './dashboard'
import { routeApi } from './route'
import { authMock } from '@/mock/auth'
import { userMock } from '@/mock/user'
import { dashboardMock } from '@/mock/dashboard'
import { routeMock } from '@/mock/route'

// 判断是否使用Mock数据
const useMock = import.meta.env.VITE_USE_MOCK === 'true' || import.meta.env.DEV

// 统一API服务
export const apiService = {
    // 认证相关
    auth: useMock ? authMock : authApi,

    // 用户管理
    user: useMock ? userMock : userApi,

    // 仪表板
    dashboard: useMock ? dashboardMock : dashboardApi,

    // 动态路由
    route: useMock ? routeMock : routeApi
}

// 导出类型
export type { LoginParams, LoginResponse } from './auth'
export type { UserListParams, UserListResponse, CreateUserParams, UpdateUserParams } from './user'
export type { StatData, ActivityData, ChartData, DashboardData } from './dashboard'
// 动态路由类型已移除
