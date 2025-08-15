// 用户类型定义
export type User = {
    id: number
    username: string
    email: string
    avatar: string
    role: 'admin' | 'user' | 'guest'
    permissions: string[]
    createdAt?: string
    updatedAt?: string
}

// 登录凭据类型
export type LoginCredentials = {
    username: string
    password: string
    remember?: boolean
}

// 用户列表查询参数
export type UserQueryParams = {
    page?: number
    pageSize?: number
    keyword?: string
    role?: string
    status?: 'active' | 'inactive'
}

// 用户列表响应
export type UserListResponse = {
    list: User[]
    total: number
    page: number
    pageSize: number
}
