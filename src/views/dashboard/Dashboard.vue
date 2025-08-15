<template>
    <div class="space-y-6">
        <!-- 页面标题 -->
        <div class="flex items-center justify-between">
            <h1 class="text-2xl font-bold text-gray-800">仪表板</h1>
            <el-button type="primary" @click="refreshData">
                <el-icon class="mr-1">
                    <Refresh />
                </el-icon>
                刷新数据
            </el-button>
        </div>

        <!-- 统计卡片 -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <el-card v-for="stat in stats" :key="stat.title" class="stat-card">
                <div class="flex items-center">
                    <div class="flex-1">
                        <p class="text-sm text-gray-600">{{ stat.title }}</p>
                        <p class="text-2xl font-bold text-gray-800 mt-1">{{ stat.value }}</p>
                        <p class="text-xs text-gray-500 mt-1">
                            <span :class="stat.trend > 0 ? 'text-green-500' : 'text-red-500'">
                                {{ stat.trend > 0 ? '+' : '' }}{{ stat.trend }}%
                            </span>
                            较上月
                        </p>
                    </div>
                    <div class="w-12 h-12 rounded-lg flex items-center justify-center" :class="stat.bgColor">
                        <el-icon :size="24" class="text-white">
                            <component :is="stat.icon" />
                        </el-icon>
                    </div>
                </div>
            </el-card>
        </div>

        <!-- 图表和活动区域 -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <!-- 访问趋势图表 -->
            <div class="lg:col-span-2">
                <el-card>
                    <template #header>
                        <div class="flex items-center justify-between">
                            <span class="font-medium">访问趋势</span>
                            <el-select v-model="chartPeriod" size="small" style="width: 120px">
                                <el-option label="最近7天" value="7" />
                                <el-option label="最近30天" value="30" />
                                <el-option label="最近90天" value="90" />
                            </el-select>
                        </div>
                    </template>

                    <div class="h-64 flex items-center justify-center text-gray-500">
                        <div class="text-center">
                            <el-icon :size="48" class="mb-4">
                                <TrendCharts />
                            </el-icon>
                            <p>图表区域</p>
                            <p class="text-sm">这里可以集成 ECharts 或其他图表库</p>
                        </div>
                    </div>
                </el-card>
            </div>

            <!-- 最近活动 -->
            <div>
                <el-card>
                    <template #header>
                        <span class="font-medium">最近活动</span>
                    </template>

                    <div class="space-y-4">
                        <div v-for="activity in recentActivities" :key="activity.id" class="flex items-start space-x-3">
                            <div class="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs"
                                :class="activity.bgColor">
                                <el-icon>
                                    <component :is="activity.icon" />
                                </el-icon>
                            </div>
                            <div class="flex-1 min-w-0">
                                <p class="text-sm text-gray-800 truncate">{{ activity.title }}</p>
                                <p class="text-xs text-gray-500 mt-1">{{ activity.time }}</p>
                            </div>
                        </div>
                    </div>

                    <div class="mt-4 pt-4 border-t border-gray-100">
                        <el-button type="text" size="small" class="w-full">
                            查看全部活动
                        </el-button>
                    </div>
                </el-card>
            </div>
        </div>

        <!-- 快速操作 -->
        <el-card>
            <template #header>
                <span class="font-medium">快速操作</span>
            </template>

            <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                <el-button v-for="action in quickActions" :key="action.title" :type="action.type"
                    class="h-20 flex flex-col items-center justify-center" @click="handleQuickAction(action)">
                    <el-icon :size="24" class="mb-2">
                        <component :is="action.icon" />
                    </el-icon>
                    <span class="text-sm">{{ action.title }}</span>
                </el-button>
            </div>
        </el-card>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted, markRaw } from 'vue'
import { ElMessage } from 'element-plus'
import {
    Refresh,
    TrendCharts,
    User,
    View,
    ShoppingCart,
    Money,
    Plus,
    Edit,
    Delete,
    Download
} from '@element-plus/icons-vue'
import { apiService } from '@/api/service'

// 图表周期
const chartPeriod = ref('7')

// 统计数据
const stats = ref([
    {
        title: '总用户数',
        value: '12,345',
        trend: 12.5,
        icon: markRaw(User),
        bgColor: 'bg-blue-500'
    },
    {
        title: '今日访问',
        value: '1,234',
        trend: 8.2,
        icon: markRaw(View),
        bgColor: 'bg-green-500'
    },
    {
        title: '订单数量',
        value: '567',
        trend: -3.1,
        icon: markRaw(ShoppingCart),
        bgColor: 'bg-orange-500'
    },
    {
        title: '总收入',
        value: '¥89,123',
        trend: 15.7,
        icon: markRaw(Money),
        bgColor: 'bg-purple-500'
    }
])

// 最近活动
const recentActivities = ref([
    {
        id: 1,
        title: '新用户注册',
        time: '2分钟前',
        icon: markRaw(User),
        bgColor: 'bg-blue-500'
    },
    {
        id: 2,
        title: '订单创建成功',
        time: '5分钟前',
        icon: markRaw(ShoppingCart),
        bgColor: 'bg-green-500'
    },
    {
        id: 3,
        title: '系统更新完成',
        time: '10分钟前',
        icon: markRaw(Edit),
        bgColor: 'bg-orange-500'
    },
    {
        id: 4,
        title: '数据备份完成',
        time: '30分钟前',
        icon: markRaw(Download),
        bgColor: 'bg-purple-500'
    }
])

// 快速操作
const quickActions = ref([
    {
        title: '添加用户',
        icon: markRaw(Plus),
        type: 'primary',
        action: 'addUser'
    },
    {
        title: '创建订单',
        icon: markRaw(ShoppingCart),
        type: 'success',
        action: 'createOrder'
    },
    {
        title: '系统设置',
        icon: markRaw(Edit),
        type: 'warning',
        action: 'settings'
    },
    {
        title: '数据导出',
        icon: markRaw(Download),
        type: 'info',
        action: 'export'
    }
])



// 处理快速操作
const handleQuickAction = (action: any) => {
    ElMessage.info(`执行操作: ${action.title}`)
}

// 加载仪表板数据
const loadDashboardData = async () => {
    try {
        const data = await apiService.dashboard.getDashboardData()
        stats.value = data.stats
        recentActivities.value = data.activities
    } catch {
        ElMessage.error('加载仪表板数据失败')
    }
}

// 刷新数据
const refreshData = async () => {
    await loadDashboardData()
    ElMessage.success('数据已刷新')
}

// 组件挂载时初始化数据
onMounted(() => {
    loadDashboardData()
})
</script>

<style scoped>
.stat-card {
    transition: transform 0.2s;
}

.stat-card:hover {
    transform: translateY(-2px);
}
</style>
