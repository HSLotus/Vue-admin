<template>
    <div class="space-y-6">
        <!-- 页面标题 -->
        <div class="flex items-center justify-between">
            <h1 class="text-2xl font-bold text-gray-800">系统设置</h1>
            <el-button type="primary" @click="saveSettings">
                <el-icon class="mr-1">
                    <Check />
                </el-icon>
                保存设置
            </el-button>
        </div>

        <!-- 设置选项卡 -->
        <el-card>
            <el-tabs v-model="activeTab" type="border-card">
                <!-- 基本设置 -->
                <el-tab-pane label="基本设置" name="basic">
                    <div class="space-y-6">
                        <el-form :model="basicSettings" label-width="120px">
                            <el-form-item label="系统名称">
                                <el-input v-model="basicSettings.systemName" placeholder="请输入系统名称" />
                            </el-form-item>

                            <el-form-item label="系统描述">
                                <el-input v-model="basicSettings.description" type="textarea" :rows="3"
                                    placeholder="请输入系统描述" />
                            </el-form-item>

                            <el-form-item label="系统Logo">
                                <el-upload class="avatar-uploader" action="#" :show-file-list="false"
                                    :on-success="handleLogoSuccess" :before-upload="beforeLogoUpload">
                                    <img v-if="basicSettings.logo" :src="basicSettings.logo" class="avatar" />
                                    <el-icon v-else class="avatar-uploader-icon">
                                        <Plus />
                                    </el-icon>
                                </el-upload>
                            </el-form-item>

                            <el-form-item label="系统版本">
                                <el-input v-model="basicSettings.version" disabled />
                            </el-form-item>
                        </el-form>
                    </div>
                </el-tab-pane>

                <!-- 安全设置 -->
                <el-tab-pane label="安全设置" name="security">
                    <div class="space-y-6">
                        <el-form :model="securitySettings" label-width="120px">
                            <el-form-item label="密码最小长度">
                                <el-input-number v-model="securitySettings.minPasswordLength" :min="6" :max="20" />
                            </el-form-item>

                            <el-form-item label="密码复杂度">
                                <el-checkbox-group v-model="securitySettings.passwordRules">
                                    <el-checkbox label="uppercase">必须包含大写字母</el-checkbox>
                                    <el-checkbox label="lowercase">必须包含小写字母</el-checkbox>
                                    <el-checkbox label="numbers">必须包含数字</el-checkbox>
                                    <el-checkbox label="symbols">必须包含特殊字符</el-checkbox>
                                </el-checkbox-group>
                            </el-form-item>

                            <el-form-item label="登录失败锁定">
                                <el-switch v-model="securitySettings.loginLock" />
                                <span class="ml-2 text-gray-500">启用后，连续失败5次将锁定账户</span>
                            </el-form-item>

                            <el-form-item label="会话超时时间">
                                <el-input-number v-model="securitySettings.sessionTimeout" :min="5" :max="480" />
                                <span class="ml-2 text-gray-500">分钟</span>
                            </el-form-item>
                        </el-form>
                    </div>
                </el-tab-pane>

                <!-- 通知设置 -->
                <el-tab-pane label="通知设置" name="notification">
                    <div class="space-y-6">
                        <el-form :model="notificationSettings" label-width="120px">
                            <el-form-item label="邮件通知">
                                <el-switch v-model="notificationSettings.emailNotification" />
                            </el-form-item>

                            <el-form-item label="SMTP服务器" v-if="notificationSettings.emailNotification">
                                <el-input v-model="notificationSettings.smtpServer" placeholder="smtp.example.com" />
                            </el-form-item>

                            <el-form-item label="SMTP端口" v-if="notificationSettings.emailNotification">
                                <el-input-number v-model="notificationSettings.smtpPort" :min="1" :max="65535" />
                            </el-form-item>

                            <el-form-item label="发件人邮箱" v-if="notificationSettings.emailNotification">
                                <el-input v-model="notificationSettings.senderEmail"
                                    placeholder="noreply@example.com" />
                            </el-form-item>

                            <el-form-item label="系统通知">
                                <el-checkbox-group v-model="notificationSettings.systemNotifications">
                                    <el-checkbox label="user_register">新用户注册</el-checkbox>
                                    <el-checkbox label="login_failed">登录失败</el-checkbox>
                                    <el-checkbox label="system_error">系统错误</el-checkbox>
                                    <el-checkbox label="backup_complete">备份完成</el-checkbox>
                                </el-checkbox-group>
                            </el-form-item>
                        </el-form>
                    </div>
                </el-tab-pane>

                <!-- 界面设置 -->
                <el-tab-pane label="界面设置" name="ui">
                    <div class="space-y-6">
                        <el-form :model="uiSettings" label-width="120px">
                            <el-form-item label="主题色">
                                <el-color-picker v-model="uiSettings.primaryColor" />
                            </el-form-item>

                            <el-form-item label="侧边栏模式">
                                <el-radio-group v-model="uiSettings.sidebarMode">
                                    <el-radio label="fixed">固定模式</el-radio>
                                    <el-radio label="collapsible">可折叠模式</el-radio>
                                    <el-radio label="hidden">隐藏模式</el-radio>
                                </el-radio-group>
                            </el-form-item>

                            <el-form-item label="表格密度">
                                <el-radio-group v-model="uiSettings.tableDensity">
                                    <el-radio label="default">默认</el-radio>
                                    <el-radio label="compact">紧凑</el-radio>
                                    <el-radio label="comfortable">舒适</el-radio>
                                </el-radio-group>
                            </el-form-item>

                            <el-form-item label="动画效果">
                                <el-switch v-model="uiSettings.animations" />
                            </el-form-item>
                        </el-form>
                    </div>
                </el-tab-pane>
            </el-tabs>
        </el-card>
    </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import { Check, Plus } from '@element-plus/icons-vue'

// 当前激活的选项卡
const activeTab = ref('basic')

// 基本设置
const basicSettings = reactive({
    systemName: 'Vue Admin',
    description: '基于 Vue 3 + TypeScript + Element Plus 的现代化管理后台系统',
    logo: '',
    version: '1.0.0'
})

// 安全设置
const securitySettings = reactive({
    minPasswordLength: 8,
    passwordRules: ['uppercase', 'lowercase', 'numbers'],
    loginLock: true,
    sessionTimeout: 30
})

// 通知设置
const notificationSettings = reactive({
    emailNotification: false,
    smtpServer: '',
    smtpPort: 587,
    senderEmail: '',
    systemNotifications: ['user_register', 'login_failed']
})

// 界面设置
const uiSettings = reactive({
    primaryColor: '#409EFF',
    sidebarMode: 'fixed',
    tableDensity: 'default',
    animations: true
})

// 处理Logo上传成功
const handleLogoSuccess = (response: any, file: any) => {
    basicSettings.logo = URL.createObjectURL(file.raw)
}

// Logo上传前的验证
const beforeLogoUpload = (file: File) => {
    const isJPG = file.type === 'image/jpeg'
    const isPNG = file.type === 'image/png'
    const isLt2M = file.size / 1024 / 1024 < 2

    if (!isJPG && !isPNG) {
        ElMessage.error('Logo只能是 JPG 或 PNG 格式!')
        return false
    }
    if (!isLt2M) {
        ElMessage.error('Logo大小不能超过 2MB!')
        return false
    }
    return true
}

// 保存设置
const saveSettings = () => {
    ElMessage.success('设置保存成功')
}
</script>

<style scoped>
.avatar-uploader .avatar {
    width: 100px;
    height: 100px;
    display: block;
}

.avatar-uploader .el-upload {
    border: 1px dashed #d9d9d9;
    border-radius: 6px;
    cursor: pointer;
    position: relative;
    overflow: hidden;
    transition: var(--el-transition-duration-fast);
}

.avatar-uploader .el-upload:hover {
    border-color: var(--el-color-primary);
}

.avatar-uploader-icon {
    font-size: 28px;
    color: #8c939d;
    width: 100px;
    height: 100px;
    text-align: center;
    line-height: 100px;
}
</style>
