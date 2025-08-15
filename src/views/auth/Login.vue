<template>
    <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div class="max-w-md w-full">
            <!-- 登录卡片 -->
            <el-card class="shadow-xl border-0">
                <template #header>
                    <div class="text-center">
                        <h1 class="text-2xl font-bold text-gray-800 mb-2">Vue Admin</h1>
                        <p class="text-gray-600">欢迎登录管理系统</p>
                    </div>
                </template>

                <el-form ref="loginFormRef" :model="loginForm" :rules="loginRules" @submit.prevent="handleLogin"
                    class="space-y-6">
                    <!-- 用户名输入框 -->
                    <el-form-item prop="username">
                        <el-input v-model="loginForm.username" placeholder="请输入用户名" size="large" :prefix-icon="User"
                            clearable />
                    </el-form-item>

                    <!-- 密码输入框 -->
                    <el-form-item prop="password">
                        <el-input v-model="loginForm.password" type="password" placeholder="请输入密码" size="large"
                            :prefix-icon="Lock" show-password clearable />
                    </el-form-item>

                    <!-- 记住我选项 -->
                    <el-form-item>
                        <el-checkbox v-model="loginForm.remember">
                            记住我
                        </el-checkbox>
                    </el-form-item>

                    <!-- 登录按钮 -->
                    <el-form-item>
                        <el-button type="primary" size="large" :loading="authStore.isLoading" class="w-full"
                            @click="handleLogin">
                            {{ authStore.isLoading ? '登录中...' : '登录' }}
                        </el-button>
                    </el-form-item>
                </el-form>

                <!-- 提示信息 -->
                <div class="text-center text-sm text-gray-500 mt-4">
                    <p>默认账号：admin / 123456</p>
                </div>
            </el-card>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import { User, Lock } from '@element-plus/icons-vue'
import { useAuthStore } from '@/stores/auth'
import type { LoginCredentials } from '@/types/user'

// 路由实例
const router = useRouter()

// 认证store
const authStore = useAuthStore()

// 表单引用
const loginFormRef = ref<FormInstance>()

// 登录表单数据
const loginForm = reactive<LoginCredentials>({
    username: 'admin',
    password: '123456',
    remember: false
})

// 表单验证规则
const loginRules: FormRules = {
    username: [
        { required: true, message: '请输入用户名', trigger: 'blur' },
        { min: 3, max: 20, message: '用户名长度在 3 到 20 个字符', trigger: 'blur' }
    ],
    password: [
        { required: true, message: '请输入密码', trigger: 'blur' },
        { min: 6, max: 20, message: '密码长度在 6 到 20 个字符', trigger: 'blur' }
    ]
}

// 处理登录
const handleLogin = async () => {
    if (!loginFormRef.value) return

    try {
        await loginFormRef.value.validate()

        const result = await authStore.login({
            username: loginForm.username,
            password: loginForm.password,
            remember: loginForm.remember
        })

        if (result.success) {
            ElMessage.success('登录成功')
            router.push('/dashboard')
        } else {
            ElMessage.error(result.error || '登录失败')
        }
    } catch {
        ElMessage.error('登录验证失败')
    }
}
</script>

<style scoped>
/* 组件特定样式 */
.el-card {
    border-radius: 12px;
}

.el-card__header {
    border-bottom: 1px solid #f0f0f0;
    padding: 24px 24px 0;
}

.el-card__body {
    padding: 24px;
}
</style>
