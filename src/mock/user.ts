import type { User } from '@/types/user'
import type { UserListParams, UserListResponse, CreateUserParams, UpdateUserParams } from '@/api/user'

// 生成模拟用户数据
const generateMockUsers = (count: number): User[] => {
    return Array.from({ length: count }, (_, index) => ({
        id: index + 1,
        username: `user${index + 1}`,
        email: `user${index + 1}@example.com`,
        avatar: '',
        role: ['admin', 'user', 'guest'][Math.floor(Math.random() * 3)] as any,
        permissions: ['read', 'write'],
        createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
        status: Math.random() > 0.2 ? 'active' : 'inactive'
    }))
}

// 模拟用户数据
let mockUsers = generateMockUsers(100)

// 用户管理Mock数据
export const userMock = {
    // 获取用户列表
    getUserList: async (params: UserListParams): Promise<UserListResponse> => {
        await new Promise(resolve => setTimeout(resolve, 1000))

        const { page = 1, pageSize = 10, keyword = '', role = '', status = '' } = params

        // 过滤数据
        let filteredUsers = mockUsers.filter(user => {
            const matchKeyword = !keyword ||
                user.username.includes(keyword) ||
                user.email.includes(keyword)
            const matchRole = !role || user.role === role
            const matchStatus = !status || user.status === status

            return matchKeyword && matchRole && matchStatus
        })

        // 分页
        const start = (page - 1) * pageSize
        const end = start + pageSize
        const list = filteredUsers.slice(start, end)

        return {
            list,
            total: filteredUsers.length
        }
    },

    // 获取用户详情
    getUserById: async (id: number): Promise<User> => {
        await new Promise(resolve => setTimeout(resolve, 500))

        const user = mockUsers.find(u => u.id === id)
        if (!user) {
            throw new Error('用户不存在')
        }

        return user
    },

    // 创建用户
    createUser: async (params: CreateUserParams): Promise<User> => {
        await new Promise(resolve => setTimeout(resolve, 800))

        const newUser: User = {
            id: Math.max(...mockUsers.map(u => u.id)) + 1,
            username: params.username,
            email: params.email,
            avatar: '',
            role: params.role as any,
            permissions: ['read', 'write'],
            createdAt: new Date().toISOString(),
            status: params.status || 'active'
        }

        mockUsers.push(newUser)
        return newUser
    },

    // 更新用户
    updateUser: async (params: UpdateUserParams): Promise<User> => {
        await new Promise(resolve => setTimeout(resolve, 600))

        const index = mockUsers.findIndex(u => u.id === params.id)
        if (index === -1) {
            throw new Error('用户不存在')
        }

        const { id, ...updateData } = params
        mockUsers[index] = { ...mockUsers[index], ...updateData }

        return mockUsers[index]
    },

    // 删除用户
    deleteUser: async (id: number): Promise<void> => {
        await new Promise(resolve => setTimeout(resolve, 500))

        const index = mockUsers.findIndex(u => u.id === id)
        if (index === -1) {
            throw new Error('用户不存在')
        }

        mockUsers.splice(index, 1)
    },

    // 批量删除用户
    batchDeleteUsers: async (ids: number[]): Promise<void> => {
        await new Promise(resolve => setTimeout(resolve, 800))

        mockUsers = mockUsers.filter(user => !ids.includes(user.id))
    },

    // 更新用户状态
    updateUserStatus: async (id: number, status: string): Promise<User> => {
        await new Promise(resolve => setTimeout(resolve, 400))

        const user = mockUsers.find(u => u.id === id)
        if (!user) {
            throw new Error('用户不存在')
        }

        user.status = status
        return user
    },

    // 重置用户密码
    resetUserPassword: async (id: number): Promise<{ password: string }> => {
        await new Promise(resolve => setTimeout(resolve, 500))

        const user = mockUsers.find(u => u.id === id)
        if (!user) {
            throw new Error('用户不存在')
        }

        const newPassword = Math.random().toString(36).slice(-8)
        return { password: newPassword }
    }
}
