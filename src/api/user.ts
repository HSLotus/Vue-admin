import { get, post, put, del } from './request'
import type { User } from '@/types/user'

// 用户列表查询参数
export type UserListParams = {
    page?: number
    pageSize?: number
    keyword?: string
    role?: string
    status?: string
}

// 用户列表响应
export type UserListResponse = {
    list: User[]
    total: number
}

// 创建用户参数
export type CreateUserParams = {
    username: string
    email: string
    password: string
    role: string
    status?: string
}

// 更新用户参数
export type UpdateUserParams = Partial<CreateUserParams> & {
    id: number
}

// 用户管理API
export const userApi = {
    // 获取用户列表
    getUserList: (params: UserListParams): Promise<UserListResponse> => {
        return get<UserListResponse>('/users', params)
    },

    // 获取用户详情
    getUserById: (id: number): Promise<User> => {
        return get<User>(`/users/${id}`)
    },

    // 创建用户
    createUser: (params: CreateUserParams): Promise<User> => {
        return post<User>('/users', params)
    },

    // 更新用户
    updateUser: (params: UpdateUserParams): Promise<User> => {
        const { id, ...data } = params
        return put<User>(`/users/${id}`, data)
    },

    // 删除用户
    deleteUser: (id: number): Promise<void> => {
        return del<void>(`/users/${id}`)
    },

    // 批量删除用户
    batchDeleteUsers: (ids: number[]): Promise<void> => {
        return post<void>('/users/batch-delete', { ids })
    },

    // 更新用户状态
    updateUserStatus: (id: number, status: string): Promise<User> => {
        return put<User>(`/users/${id}/status`, { status })
    },

    // 重置用户密码
    resetUserPassword: (id: number): Promise<{ password: string }> => {
        return post<{ password: string }>(`/users/${id}/reset-password`)
    }
}
