<template>
    <div class="min-h-screen flex items-center justify-center bg-gray-50">
        <div class="text-center">
            <!-- 404图标 -->
            <div class="mb-8">
                <el-icon :size="120" class="text-gray-300">
                    <Warning />
                </el-icon>
            </div>

            <!-- 错误信息 -->
            <h1 class="text-6xl font-bold text-gray-300 mb-4">404</h1>
            <h2 class="text-2xl font-semibold text-gray-700 mb-4">页面未找到</h2>
            <p class="text-gray-500 mb-8 max-w-md">
                抱歉，您访问的页面不存在或已被删除。请检查URL是否正确，或返回首页继续浏览。
            </p>

            <!-- 操作按钮 -->
            <div class="space-x-4">
                <el-button type="primary" @click="goHome">
                    <el-icon class="mr-1">
                        <House />
                    </el-icon>
                    返回首页
                </el-button>
                <el-button @click="goBack">
                    <el-icon class="mr-1">
                        <Back />
                    </el-icon>
                    返回上页
                </el-button>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { Warning, House, Back } from '@element-plus/icons-vue'

// 路由实例
const router = useRouter()

// 返回首页
const goHome = () => {
    router.push('/dashboard')
}

// 返回上页
const goBack = () => {
    router.go(-1)
}
</script>

<style scoped>
/* 组件特定样式 */
</style>
