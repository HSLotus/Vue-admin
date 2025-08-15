import type { StatData, ActivityData, ChartData, DashboardData } from '@/api/dashboard'

// 生成图表数据
const generateChartData = (days: number): ChartData[] => {
    const data: ChartData[] = []
    const now = new Date()

    for (let i = days - 1; i >= 0; i--) {
        const date = new Date(now)
        date.setDate(date.getDate() - i)

        data.push({
            date: date.toISOString().split('T')[0],
            value: Math.floor(Math.random() * 1000) + 100
        })
    }

    return data
}

// 仪表板Mock数据
export const dashboardMock = {
    // 获取仪表板数据
    getDashboardData: async (): Promise<DashboardData> => {
        await new Promise(resolve => setTimeout(resolve, 800))

        return {
            stats: [
                {
                    title: '总用户数',
                    value: '12,345',
                    trend: 12.5,
                    icon: 'User',
                    bgColor: 'bg-blue-500'
                },
                {
                    title: '今日访问',
                    value: '1,234',
                    trend: 8.2,
                    icon: 'View',
                    bgColor: 'bg-green-500'
                },
                {
                    title: '订单数量',
                    value: '567',
                    trend: -3.1,
                    icon: 'ShoppingCart',
                    bgColor: 'bg-orange-500'
                },
                {
                    title: '总收入',
                    value: '¥89,123',
                    trend: 15.7,
                    icon: 'Money',
                    bgColor: 'bg-purple-500'
                }
            ],
            activities: [
                {
                    id: 1,
                    title: '新用户注册',
                    time: '2分钟前',
                    icon: 'User',
                    bgColor: 'bg-blue-500'
                },
                {
                    id: 2,
                    title: '订单创建成功',
                    time: '5分钟前',
                    icon: 'ShoppingCart',
                    bgColor: 'bg-green-500'
                },
                {
                    id: 3,
                    title: '系统更新完成',
                    time: '10分钟前',
                    icon: 'Edit',
                    bgColor: 'bg-orange-500'
                },
                {
                    id: 4,
                    title: '数据备份完成',
                    time: '30分钟前',
                    icon: 'Download',
                    bgColor: 'bg-purple-500'
                }
            ],
            chartData: generateChartData(7)
        }
    },

    // 获取统计数据
    getStats: async (): Promise<StatData[]> => {
        await new Promise(resolve => setTimeout(resolve, 500))

        return [
            {
                title: '总用户数',
                value: '12,345',
                trend: 12.5,
                icon: 'User',
                bgColor: 'bg-blue-500'
            },
            {
                title: '今日访问',
                value: '1,234',
                trend: 8.2,
                icon: 'View',
                bgColor: 'bg-green-500'
            },
            {
                title: '订单数量',
                value: '567',
                trend: -3.1,
                icon: 'ShoppingCart',
                bgColor: 'bg-orange-500'
            },
            {
                title: '总收入',
                value: '¥89,123',
                trend: 15.7,
                icon: 'Money',
                bgColor: 'bg-purple-500'
            }
        ]
    },

    // 获取最近活动
    getRecentActivities: async (): Promise<ActivityData[]> => {
        await new Promise(resolve => setTimeout(resolve, 400))

        return [
            {
                id: 1,
                title: '新用户注册',
                time: '2分钟前',
                icon: 'User',
                bgColor: 'bg-blue-500'
            },
            {
                id: 2,
                title: '订单创建成功',
                time: '5分钟前',
                icon: 'ShoppingCart',
                bgColor: 'bg-green-500'
            },
            {
                id: 3,
                title: '系统更新完成',
                time: '10分钟前',
                icon: 'Edit',
                bgColor: 'bg-orange-500'
            },
            {
                id: 4,
                title: '数据备份完成',
                time: '30分钟前',
                icon: 'Download',
                bgColor: 'bg-purple-500'
            }
        ]
    },

    // 获取图表数据
    getChartData: async (period: string): Promise<ChartData[]> => {
        await new Promise(resolve => setTimeout(resolve, 600))

        const days = parseInt(period) || 7
        return generateChartData(days)
    }
}
