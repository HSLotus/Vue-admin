import { get } from './request'

// 统计数据
export type StatData = {
    title: string
    value: string
    trend: number
    icon: string
    bgColor: string
}

// 活动数据
export type ActivityData = {
    id: number
    title: string
    time: string
    icon: string
    bgColor: string
}

// 图表数据
export type ChartData = {
    date: string
    value: number
}

// 仪表板数据响应
export type DashboardData = {
    stats: StatData[]
    activities: ActivityData[]
    chartData: ChartData[]
}

// 仪表板API
export const dashboardApi = {
    // 获取仪表板数据
    getDashboardData: (): Promise<DashboardData> => {
        return get<DashboardData>('/dashboard')
    },

    // 获取统计数据
    getStats: (): Promise<StatData[]> => {
        return get<StatData[]>('/dashboard/stats')
    },

    // 获取最近活动
    getRecentActivities: (): Promise<ActivityData[]> => {
        return get<ActivityData[]>('/dashboard/activities')
    },

    // 获取图表数据
    getChartData: (period: string): Promise<ChartData[]> => {
        return get<ChartData[]>('/dashboard/chart', { period })
    }
}
