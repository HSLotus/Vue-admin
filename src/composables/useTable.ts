import { ref, reactive, computed } from 'vue'
import type { Ref } from 'vue'

// 表格状态接口
export interface TableState<T = any> {
    data: Ref<T[]>
    loading: Ref<boolean>
    pagination: {
        page: number
        pageSize: number
        total: number
    }
    searchForm: Record<string, any>
}

// 表格配置接口
export interface TableConfig {
    defaultPageSize?: number
    pageSizes?: number[]
    showSelection?: boolean
    showIndex?: boolean
    stripe?: boolean
    border?: boolean
}

// 使用表格的可组合项
export function useTable<T = any>(
    fetchData: (params: any) => Promise<{ list: T[]; total: number }>,
    config: TableConfig = {}
) {
    const {
        defaultPageSize = 10,
        pageSizes = [10, 20, 50, 100],
        showSelection = false,
        showIndex = true,
        stripe = true,
        border = false
    } = config

    // 表格数据
    const data = ref<T[]>([])
    const loading = ref(false)

    // 分页信息
    const pagination = reactive({
        page: 1,
        pageSize: defaultPageSize,
        total: 0
    })

    // 搜索表单
    const searchForm = reactive<Record<string, any>>({})

    // 选中的行
    const selectedRows = ref<T[]>([])

    // 表格配置
    const tableConfig = reactive({
        showSelection,
        showIndex,
        stripe,
        border,
        pageSizes
    })

    // 计算属性：是否有选中项
    const hasSelection = computed(() => selectedRows.value.length > 0)

    // 计算属性：是否全选
    const isAllSelected = computed(() => {
        return data.value.length > 0 && selectedRows.value.length === data.value.length
    })

    // 计算属性：是否部分选中
    const isIndeterminate = computed(() => {
        return selectedRows.value.length > 0 && selectedRows.value.length < data.value.length
    })

    // 加载数据
    const loadData = async () => {
        loading.value = true
        try {
            const params = {
                page: pagination.page,
                pageSize: pagination.pageSize,
                ...searchForm
            }

            const result = await fetchData(params)
            data.value = result.list
            pagination.total = result.total
        } catch {
            data.value = []
            pagination.total = 0
        } finally {
            loading.value = false
        }
    }

    // 搜索
    const handleSearch = () => {
        pagination.page = 1
        loadData()
    }

    // 重置搜索
    const resetSearch = () => {
        Object.keys(searchForm).forEach(key => {
            searchForm[key] = ''
        })
        pagination.page = 1
        loadData()
    }

    // 分页大小改变
    const handleSizeChange = (size: number) => {
        pagination.pageSize = size
        pagination.page = 1
        loadData()
    }

    // 当前页改变
    const handleCurrentChange = (page: number) => {
        pagination.page = page
        loadData()
    }

    // 选择改变
    const handleSelectionChange = (selection: T[]) => {
        selectedRows.value = selection
    }

    // 全选/取消全选
    const handleSelectAll = (selection: T[]) => {
        selectedRows.value = selection
    }

    // 刷新数据
    const refresh = () => {
        loadData()
    }

    // 获取选中项
    const getSelectedRows = () => selectedRows.value

    // 清空选中项
    const clearSelection = () => {
        selectedRows.value = []
    }

    return {
        // 状态
        data,
        loading,
        pagination,
        searchForm,
        selectedRows,
        tableConfig,

        // 计算属性
        hasSelection,
        isAllSelected,
        isIndeterminate,

        // 方法
        loadData,
        handleSearch,
        resetSearch,
        handleSizeChange,
        handleCurrentChange,
        handleSelectionChange,
        handleSelectAll,
        refresh,
        getSelectedRows,
        clearSelection
    }
}
