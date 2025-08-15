import type { User } from '@/types/user'
import type { LoginParams, LoginResponse } from '@/api/auth'

// 模拟用户数据
const mockUsers: User[] = [
    {
        id: 1,
        username: 'admin',
        email: 'admin@example.com',
        avatar: '',
        role: 'admin',
        permissions: ['dashboard:view', 'users:view', 'users:create', 'users:edit', 'users:delete', 'settings:view', 'settings:edit']
    },
    {
        id: 2,
        username: 'user',
        email: 'user@example.com',
        avatar: '',
        role: 'user',
        permissions: ['dashboard:view', 'users:view']
    }
]

// 当前登录用户信息（用于模拟会话状态）
let currentLoginUser: User | null = null

// 认证Mock数据
export const authMock = {
    // 模拟登录
    login: async (params: LoginParams): Promise<LoginResponse> => {
        // 模拟网络延迟
        await new Promise(resolve => setTimeout(resolve, 1000))

        const user = mockUsers.find(u => u.username === params.username)

        // 支持多种密码：admin/123456, user/123456
        const validPassword = params.password === '123456'

        if (user && validPassword) {
            // 设置当前登录用户
            currentLoginUser = user
            return {
                token: `mock-jwt-token-${Date.now()}`,
                user
            }
        } else {
            throw new Error('用户名或密码错误')
        }
    },

    // 模拟获取当前用户信息
    getCurrentUser: async (): Promise<User> => {
        await new Promise(resolve => setTimeout(resolve, 500))

        // 如果没有当前登录用户，抛出错误
        if (!currentLoginUser) {
            throw new Error('用户未登录')
        }

        return currentLoginUser
    },

    // 模拟登出
    logout: async (): Promise<void> => {
        await new Promise(resolve => setTimeout(resolve, 300))
        // 清除当前登录用户
        currentLoginUser = null
        // 模拟登出成功
    },

    // 模拟刷新token
    refreshToken: async (): Promise<{ token: string }> => {
        await new Promise(resolve => setTimeout(resolve, 500))

        return {
            token: `mock-jwt-token-refresh-${Date.now()}`
        }
    }
}
