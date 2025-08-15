import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { User } from '@/types/user'
import { apiService } from '@/api/service'

export const useAuthStore = defineStore('auth', () => {
    // 状态
    const token = ref<string>(localStorage.getItem('token') || '')
    const user = ref<User | null>((() => {
        // 读取本地存储中的用户信息，若解析失败则返回 null
        let savedUser: string | null = null
        try {
            savedUser = localStorage.getItem('user')
            return savedUser ? JSON.parse(savedUser) : null
        } catch {
            return null
        }
    })())
    const isLoading = ref(false)

    // 计算属性
    const isAuthenticated = computed(() => !!token.value)
    const hasUser = computed(() => !!user.value)

    // 方法
    const setToken = (newToken: string) => {
        token.value = newToken
        localStorage.setItem('token', newToken)
    }

    const setUser = (userData: User) => {
        user.value = userData
        localStorage.setItem('user', JSON.stringify(userData))
    }

    const login = async (credentials: { username: string; password: string; remember?: boolean }) => {
        isLoading.value = true
        try {
            const response = await apiService.auth.login(credentials)
            setToken(response.token)
            setUser(response.user)

            // 如果选择了"记住我"，设置更长的有效期标识
            if (credentials.remember) {
                localStorage.setItem('rememberMe', 'true')
            } else {
                localStorage.removeItem('rememberMe')
            }

            return { success: true }
        } catch (error: any) {
            return { success: false, error: error.message || '登录失败' }
        } finally {
            isLoading.value = false
        }
    }

    const logout = async () => {
        try {
            await apiService.auth.logout()
        } catch {
        } finally {
            // 清除认证信息
            token.value = ''
            user.value = null
            localStorage.removeItem('token')
            localStorage.removeItem('user') // 清除用户信息
            localStorage.removeItem('rememberMe') // 清除记住我标识
        }
    }

    const checkAuth = async () => {
        if (!token.value) return false

        try {
            const userData = await apiService.auth.getCurrentUser()
            setUser(userData)
            return true
        } catch (error) {
            logout()
            return false
        }
    }

    // 初始化认证状态
    const initializeAuth = async () => {
        if (!isAuthenticated.value) return false

        try {
            // 如果已经有用户信息，优先验证token有效性
            if (hasUser.value) {
                // 简单验证token有效性，避免不必要的用户信息请求
                try {
                    await apiService.auth.getCurrentUser()
                    return true
                } catch {
                    // Token无效，清除用户信息并重新获取
                    user.value = null
                    localStorage.removeItem('user')
                }
            }

            // 检查认证状态并获取用户信息
            const authValid = await checkAuth()
            if (!authValid) return false

            return true
        } catch {
            logout()
            return false
        }
    }

    return {
        // 状态
        token,
        user,
        isLoading,

        // 计算属性
        isAuthenticated,
        hasUser,

        // 方法
        setToken,
        setUser,
        login,
        logout,
        checkAuth,
        initializeAuth
    }
})
