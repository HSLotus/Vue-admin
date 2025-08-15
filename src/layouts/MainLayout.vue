<template>
    <div class="h-screen flex">
        <!-- 侧边栏 -->
        <aside class="bg-gray-800 text-white w-64 flex-shrink-0 transition-all duration-300"
            :class="{ '-ml-64': !isSidebarOpen }">
            <!-- Logo区域 -->
            <div class="h-16 flex items-center justify-center border-b border-gray-700">
                <h1 class="text-xl font-bold">Vue Admin</h1>
            </div>

            <!-- 导航菜单 -->
            <nav class="mt-4">
                <ul class="space-y-2 px-4">
                    <li v-for="item in menuItems" :key="item.path">
                        <router-link :to="item.path"
                            class="flex items-center px-4 py-3 rounded-lg transition-colors hover:bg-gray-700"
                            :class="{ 'bg-blue-600': $route.path === item.path }">
                            <component :is="item.icon" class="w-5 h-5 mr-3" />
                            <span>{{ item.title }}</span>
                        </router-link>
                    </li>
                </ul>
            </nav>
        </aside>

        <!-- 主内容区域 -->
        <div class="flex-1 flex flex-col">
            <!-- 顶部导航栏 -->
            <header class="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-6">
                <!-- 左侧：菜单切换按钮 -->
                <div class="flex items-center">
                    <el-button type="text" @click="toggleSidebar" class="mr-4">
                        <el-icon size="20">
                            <Menu />
                        </el-icon>
                    </el-button>

                    <!-- 面包屑导航 -->
                    <el-breadcrumb separator="/">
                        <el-breadcrumb-item>首页</el-breadcrumb-item>
                        <el-breadcrumb-item>{{ currentPageTitle }}</el-breadcrumb-item>
                    </el-breadcrumb>
                </div>

                <!-- 右侧：用户信息和操作 -->
                <div class="flex items-center space-x-4">
                    <!-- 通知图标 -->
                    <el-badge :value="3" class="mr-4">
                        <el-button type="text">
                            <el-icon size="20">
                                <Bell />
                            </el-icon>
                        </el-button>
                    </el-badge>

                    <!-- 用户下拉菜单 -->
                    <el-dropdown @command="handleUserCommand">
                        <div class="flex items-center cursor-pointer">
                            <el-avatar :size="32" :src="randomAvatarUrl" class="mr-2" />
                            <span class="text-gray-700">{{ authStore.user?.username || '用户' }}</span>
                            <el-icon class="ml-1">
                                <ArrowDown />
                            </el-icon>
                        </div>

                        <template #dropdown>
                            <el-dropdown-menu>
                                <el-dropdown-item command="profile">
                                    <el-icon>
                                        <User />
                                    </el-icon>
                                    个人资料
                                </el-dropdown-item>
                                <!-- 只有管理员才能看到系统设置 -->
                                <el-dropdown-item v-if="authStore.user?.role === 'admin'" command="settings">
                                    <el-icon>
                                        <Setting />
                                    </el-icon>
                                    系统设置
                                </el-dropdown-item>
                                <el-dropdown-item divided command="logout">
                                    <el-icon>
                                        <SwitchButton />
                                    </el-icon>
                                    退出登录
                                </el-dropdown-item>
                            </el-dropdown-menu>
                        </template>
                    </el-dropdown>
                </div>
            </header>

            <!-- 页面内容区域 -->
            <main class="flex-1 bg-gray-50 p-6 overflow-auto">
                <router-view />
            </main>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElMessageBox } from 'element-plus'
import {
    Menu,
    Bell,
    ArrowDown,
    User,
    Setting,
    SwitchButton,
    House,
    UserFilled,
    Setting as SettingIcon
} from '@element-plus/icons-vue'
import { useAuthStore } from '@/stores/auth'

// 路由实例
const router = useRouter()
const route = useRoute()

// 认证store
const authStore = useAuthStore()

// 侧边栏状态
const isSidebarOpen = ref(window.innerWidth >= 1280)

// 响应式处理函数
const handleResize = () => {
    if (window.innerWidth < 720) {
        isSidebarOpen.value = false
    } else if (window.innerWidth >= 1280) {
        isSidebarOpen.value = true
    }
}

// 随机头像URL
const randomAvatarUrl = computed(() => {
    // 使用Picsum随机头像服务，基于用户ID生成固定的随机头像
    const userId = authStore.user?.id || 1
    return `https://picsum.photos/seed/${userId}/64/64`
})

// 组件挂载时添加监听器
onMounted(() => {
    window.addEventListener('resize', handleResize)
    handleResize() // 初始检查
})

// 组件卸载时移除监听器
onUnmounted(() => {
    window.removeEventListener('resize', handleResize)
})

// 动态菜单配置（根据用户角色）
const menuItems = computed(() => {
    const baseItems = [
        { path: '/dashboard', title: '仪表盘', icon: House }
    ]
    
    // 只有管理员可以看到用户管理和系统设置
    if (authStore.user?.role === 'admin') {
        baseItems.push(
            { path: '/users', title: '用户管理', icon: UserFilled },
            { path: '/settings', title: '系统设置', icon: SettingIcon }
        )
    }
    
    return baseItems
})

// 当前页面标题
const currentPageTitle = computed(() => {
    const currentRoute = menuItems.value.find(item => item.path === route.path)
    return currentRoute?.title || '页面'
})

// 切换侧边栏
const toggleSidebar = () => {
    isSidebarOpen.value = !isSidebarOpen.value
}

// 处理用户菜单命令
const handleUserCommand = async (command: string) => {
    switch (command) {
        case 'profile':
            // 跳转到个人资料页面
            break
        case 'settings':
            router.push('/settings')
            break
        case 'logout':
            try {
                await ElMessageBox.confirm(
                    '确定要退出登录吗？',
                    '提示',
                    {
                        confirmButtonText: '确定',
                        cancelButtonText: '取消',
                        type: 'warning'
                    }
                )
                await authStore.logout()
                router.replace('/login')
            } catch {
                // 用户取消
            }
            break
    }
}
</script>

<style scoped>
/* 组件特定样式 */
.el-dropdown-menu__item {
    display: flex;
    align-items: center;
}

.el-dropdown-menu__item .el-icon {
    margin-right: 8px;
}
</style>
