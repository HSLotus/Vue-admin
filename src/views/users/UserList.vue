<template>
    <div class="space-y-6">
        <!-- 页面标题和操作按钮 -->
        <div class="flex items-center justify-between">
            <h1 class="text-2xl font-bold text-gray-800">用户管理</h1>
            <el-button type="primary" @click="handleAddUser">
                <el-icon class="mr-1">
                    <Plus />
                </el-icon>
                添加用户
            </el-button>
        </div>

        <!-- 搜索和筛选区域 -->
        <el-card class="mb-6">
            <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
                <el-input v-model="searchForm.keyword" placeholder="搜索用户名或邮箱" clearable @keyup.enter="handleSearch">
                    <template #prefix>
                        <el-icon>
                            <Search />
                        </el-icon>
                    </template>
                </el-input>

                <el-select v-model="searchForm.role" placeholder="选择角色" clearable>
                    <el-option label="管理员" value="admin" />
                    <el-option label="普通用户" value="user" />
                    <el-option label="访客" value="guest" />
                </el-select>

                <el-select v-model="searchForm.status" placeholder="选择状态" clearable>
                    <el-option label="活跃" value="active" />
                    <el-option label="非活跃" value="inactive" />
                </el-select>

                <el-button type="primary" @click="handleSearch">
                    <el-icon class="mr-1">
                        <Search />
                    </el-icon>
                    搜索
                </el-button>
            </div>
        </el-card>

        <!-- 用户列表表格 -->
        <el-card class="shadow-sm">
            <el-table v-loading="isLoading" :data="userList" stripe style="width: 100%">
                <el-table-column prop="id" label="ID" width="80" />

                <el-table-column label="用户信息" min-width="200">
                    <template #default="{ row }">
                        <div class="flex items-center">
                            <el-avatar :size="40" :src="row.avatar" class="mr-3" />
                            <div>
                                <p class="font-medium text-gray-800">{{ row.username }}</p>
                                <p class="text-sm text-gray-500">{{ row.email }}</p>
                            </div>
                        </div>
                    </template>
                </el-table-column>

                <el-table-column prop="role" label="角色" width="120">
                    <template #default="{ row }">
                        <el-tag :type="getRoleTagType(row.role)">
                            {{ getRoleLabel(row.role) }}
                        </el-tag>
                    </template>
                </el-table-column>

                <el-table-column prop="createdAt" label="创建时间" width="180">
                    <template #default="{ row }">
                        {{ formatDate(row.createdAt) }}
                    </template>
                </el-table-column>

                <el-table-column prop="status" label="状态" width="100">
                    <template #default="{ row }">
                        <el-tag :type="row.status === 'active' ? 'success' : 'danger'">
                            {{ row.status === 'active' ? '活跃' : '非活跃' }}
                        </el-tag>
                    </template>
                </el-table-column>

                <el-table-column label="操作" width="200" fixed="right">
                    <template #default="{ row }">
                        <el-button type="text" size="small" @click="handleEditUser(row)">
                            <el-icon>
                                <Edit />
                            </el-icon>
                            编辑
                        </el-button>
                        <el-button type="text" size="small" @click="handleViewUser(row)">
                            <el-icon>
                                <View />
                            </el-icon>
                            查看
                        </el-button>
                        <el-button type="text" size="small" class="text-red-500" @click="handleDeleteUser(row)">
                            <el-icon>
                                <Delete />
                            </el-icon>
                            删除
                        </el-button>
                    </template>
                </el-table-column>
            </el-table>

            <!-- 分页 -->
            <div class="flex justify-end mt-4">
                <el-pagination v-model:current-page="pagination.page" v-model:page-size="pagination.pageSize"
                    :total="pagination.total" :page-sizes="[10, 20, 50, 100]"
                    layout="total, sizes, prev, pager, next, jumper" @size-change="handleSizeChange"
                    @current-change="handleCurrentChange" />
            </div>
        </el-card>
    </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
    Plus,
    Search,
    Edit,
    View,
    Delete
} from '@element-plus/icons-vue'
import type { User } from '@/types/user'

// 加载状态
const isLoading = ref(false)

// 搜索表单
const searchForm = reactive({
    keyword: '',
    role: '',
    status: ''
})

// 分页信息
const pagination = reactive({
    page: 1,
    pageSize: 10,
    total: 0
})

// 用户列表
const userList = ref<User[]>([])

// 获取角色标签类型
const getRoleTagType = (role: string) => {
    const types = {
        admin: 'danger',
        user: 'primary',
        guest: 'info'
    }
    return types[role as keyof typeof types] || 'info'
}

// 获取角色标签文本
const getRoleLabel = (role: string) => {
    const labels = {
        admin: '管理员',
        user: '普通用户',
        guest: '访客'
    }
    return labels[role as keyof typeof labels] || role
}

// 格式化日期
const formatDate = (date: string) => {
    return new Date(date).toLocaleString('zh-CN')
}

// 搜索用户
const handleSearch = () => {
    pagination.page = 1
    loadUserList()
}

import { apiService } from '@/api/service'

// 加载用户列表
const loadUserList = async () => {
    isLoading.value = true
    try {
        const params = {
            page: pagination.page,
            pageSize: pagination.pageSize,
            keyword: searchForm.keyword,
            role: searchForm.role,
            status: searchForm.status
        }

        const result = await apiService.user.getUserList(params)
        userList.value = result.list
        pagination.total = result.total
    } catch (error) {
        ElMessage.error('加载用户列表失败')
    } finally {
        isLoading.value = false
    }
}

// 分页大小改变
const handleSizeChange = (size: number) => {
    pagination.pageSize = size
    loadUserList()
}

// 当前页改变
const handleCurrentChange = (page: number) => {
    pagination.page = page
    loadUserList()
}

// 添加用户
const handleAddUser = () => {
    ElMessage.info('添加用户功能')
}

// 编辑用户
const handleEditUser = (user: User) => {
    ElMessage.info(`编辑用户: ${user.username}`)
}

// 查看用户
const handleViewUser = (user: User) => {
    ElMessage.info(`查看用户: ${user.username}`)
}

// 删除用户
const handleDeleteUser = async (user: User) => {
    try {
        await ElMessageBox.confirm(
            `确定要删除用户 "${user.username}" 吗？`,
            '确认删除',
            {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }
        )

        await apiService.user.deleteUser(user.id)
        ElMessage.success('删除成功')
        loadUserList()
    } catch (error: any) {
        if (error !== 'cancel') {
            ElMessage.error(error.message || '删除失败')
        }
    }
}

// 组件挂载时加载数据
onMounted(() => {
    loadUserList()
})
</script>

<style scoped>
/* 组件特定样式 */
</style>
