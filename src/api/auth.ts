import { post, get } from './request'
import type { User } from '@/types/user'

// 登录参数类型
export type LoginParams = {
    username: string
    password: string
}

// 登录响应类型
export type LoginResponse = {
    token: string
    user: User
}

// 认证相关API
export const authApi = {
    // 用户登录
    login: (params: LoginParams): Promise<LoginResponse> => {
        return post<LoginResponse>('/auth/login', params)
    },

    // 用户登出
    logout: (): Promise<void> => {
        return post<void>('/auth/logout')
    },

    // 获取当前用户信息
    getCurrentUser: (): Promise<User> => {
        return get<User>('/auth/me')
    },

    // 刷新token
    refreshToken: (): Promise<{ token: string }> => {
        return post<{ token: string }>('/auth/refresh')
    }
}
