<template>
    <div id="app" class="h-full">
        <router-view />
    </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'

// 认证store
const authStore = useAuthStore()

// 组件挂载时检查认证状态
onMounted(async () => {
    // 如果有token但没有用户信息，尝试获取用户信息
    const token = localStorage.getItem('token')
    if (token && !authStore.user) {
        await authStore.checkAuth()
    }
})
</script>

<style scoped>
/* 组件特定样式 */
</style>
