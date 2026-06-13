<template>
  <el-dialog
    :model-value="modelValue"
    title="工作流配置"
    width="800px"
    @update:model-value="handleClose"
  >
    <div class="workflow-dialog">
      <el-alert
        title="表单提交后可触发工作流"
        type="info"
        description="配置审批流程、通知方式和数据同步规则"
        :closable="false"
        show-icon
        style="margin-bottom: 16px"
      />

      <el-tabs v-model="activeTab">
        <el-tab-pane label="审批流程" name="approval">
          <div class="approval-flow">
            <div class="flow-header">
              <span class="flow-title">审批流程设计</span>
              <el-button size="small" type="primary" :icon="Plus" @click="addApprovalNode">
                添加节点
              </el-button>
            </div>

            <div class="flow-canvas">
              <div class="flow-node start">
                <el-icon><CircleCheck /></el-icon>
                <span>开始</span>
              </div>
              <div class="flow-arrow">
                <el-icon><ArrowDown /></el-icon>
              </div>
              <div
                v-for="(node, index) in approvalNodes"
                :key="node.id"
                class="flow-node-container"
              >
                <div :class="['flow-node', node.type]">
                  <el-icon>
                    <component :is="getNodeIcon(node.type)" />
                  </el-icon>
                  <span>{{ node.name }}</span>
                  <el-dropdown @command="cmd => handleNodeAction(cmd, index)">
                    <el-icon class="more-icon"><MoreFilled /></el-icon>
                    <template #dropdown>
                      <el-dropdown-menu>
                        <el-dropdown-item command="edit">编辑</el-dropdown-item>
                        <el-dropdown-item command="add-before">前面添加</el-dropdown-item>
                        <el-dropdown-item command="add-after">后面添加</el-dropdown-item>
                        <el-dropdown-item command="delete" divided>删除</el-dropdown-item>
                      </el-dropdown-menu>
                    </template>
                  </el-dropdown>
                </div>
                <div class="node-assignee">
                  <el-tag size="small" type="info">{{ node.assignee }}</el-tag>
                </div>
                <div v-if="index < approvalNodes.length - 1" class="flow-arrow">
                  <el-icon><ArrowDown /></el-icon>
                </div>
              </div>
              <div class="flow-arrow">
                <el-icon><ArrowDown /></el-icon>
              </div>
              <div class="flow-node end">
                <el-icon><CircleCheckFilled /></el-icon>
                <span>结束</span>
              </div>
            </div>
          </div>
        </el-tab-pane>

        <el-tab-pane label="通知设置" name="notification">
          <div class="notification-settings">
            <el-form label-width="120px" size="small">
              <el-form-item label="提交通知">
                <el-switch v-model="notify.submit" />
              </el-form-item>
              <el-form-item label="通知方式">
                <el-checkbox-group v-model="notify.channels">
                  <el-checkbox value="email">邮件</el-checkbox>
                  <el-checkbox value="sms">短信</el-checkbox>
                  <el-checkbox value="webhook">Webhook</el-checkbox>
                  <el-checkbox value="dingtalk">钉钉</el-checkbox>
                  <el-checkbox value="wechat">企业微信</el-checkbox>
                </el-checkbox-group>
              </el-form-item>
              <el-form-item label="审批通知">
                <el-switch v-model="notify.approval" />
              </el-form-item>
              <el-form-item label="通知模板">
                <el-select v-model="notify.template" style="width: 100%">
                  <el-option label="默认通知模板" value="default" />
                  <el-option label="审批通过模板" value="approved" />
                  <el-option label="审批驳回模板" value="rejected" />
                </el-select>
              </el-form-item>
              <el-form-item label="通知接收人">
                <el-input
                  v-model="notify.receivers"
                  type="textarea"
                  :rows="3"
                  placeholder="每行一个，支持邮箱、手机号、用户ID"
                />
              </el-form-item>
            </el-form>
          </div>
        </el-tab-pane>

        <el-tab-pane label="数据同步" name="sync">
          <div class="data-sync">
            <div class="sync-list">
              <div
                v-for="(sync, index) in syncRules"
                :key="index"
                class="sync-item"
              >
                <div class="sync-header">
                  <span class="sync-name">{{ sync.name }}</span>
                  <el-tag size="small" :type="sync.enabled ? 'success' : 'info'">
                    {{ sync.enabled ? '已启用' : '已禁用' }}
                  </el-tag>
                  <el-button size="small" text @click="editSync(sync)">
                    编辑
                  </el-button>
                </div>
                <div class="sync-desc">
                  <span>目标: {{ sync.target }}</span>
                  <span>方式: {{ sync.method }}</span>
                </div>
              </div>
            </div>
            <el-button type="primary" plain :icon="Plus" style="width: 100%">
              添加同步规则
            </el-button>
          </div>
        </el-tab-pane>

        <el-tab-pane label="触发条件" name="trigger">
          <div class="trigger-settings">
            <el-form label-width="120px" size="small">
              <el-form-item label="触发时机">
                <el-radio-group v-model="trigger.timing">
                  <el-radio value="submit">提交时触发</el-radio>
                  <el-radio value="approval">审批通过后触发</el-radio>
                  <el-radio value="custom">条件触发</el-radio>
                </el-radio-group>
              </el-form-item>
              <el-form-item v-if="trigger.timing === 'custom'" label="触发条件">
                <el-input
                  type="textarea"
                  :rows="4"
                  v-model="trigger.condition"
                  placeholder="填写触发条件表达式"
                />
              </el-form-item>
              <el-form-item label="失败重试">
                <el-switch v-model="trigger.retry" />
              </el-form-item>
              <el-form-item v-if="trigger.retry" label="重试次数">
                <el-input-number v-model="trigger.retryCount" :min="1" :max="10" />
              </el-form-item>
              <el-form-item label="超时时间(秒)">
                <el-input-number v-model="trigger.timeout" :min="10" :max="3600" />
              </el-form-item>
            </el-form>
          </div>
        </el-tab-pane>
      </el-tabs>
    </div>

    <template #footer>
      <el-button @click="handleClose(false)">取消</el-button>
      <el-button type="primary" @click="handleSave">保存</el-button>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import {
  Plus, ArrowDown, MoreFilled, CircleCheck, CircleCheckFilled,
  User, Avatar, OfficeBuilding, Connection
} from '@element-plus/icons-vue'

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:modelValue'])

const activeTab = ref('approval')

const approvalNodes = ref([
  { id: 1, name: '部门主管审批', type: 'approval', assignee: '部门主管' },
  { id: 2, name: '人事审核', type: 'approval', assignee: '人事部' },
  { id: 3, name: '总经理审批', type: 'approval', assignee: '总经理' }
])

const notify = ref({
  submit: true,
  approval: true,
  channels: ['email', 'dingtalk'],
  template: 'default',
  receivers: 'admin@example.com\nmanager@example.com'
})

const syncRules = ref([
  { name: '同步到 ERP 系统', target: 'ERP', method: 'REST API', enabled: true },
  { name: '同步到 CRM 系统', target: 'CRM', method: 'Webhook', enabled: false },
  { name: '数据备份', target: '数据库', method: 'SQL', enabled: true }
])

const trigger = ref({
  timing: 'approval',
  condition: '',
  retry: true,
  retryCount: 3,
  timeout: 30
})

function handleClose(val) {
  emit('update:modelValue', val)
}

function getNodeIcon(type) {
  const iconMap = {
    approval: User,
    condition: Connection,
    parallel: Avatar,
    start: CircleCheck
  }
  return iconMap[type] || User
}

function addApprovalNode() {
  approvalNodes.value.push({
    id: Date.now(),
    name: '新审批节点',
    type: 'approval',
    assignee: '待指定'
  })
}

function handleNodeAction(cmd, index) {
  if (cmd === 'delete') {
    approvalNodes.value.splice(index, 1)
  } else if (cmd === 'edit') {
    ElMessage.info('编辑节点功能开发中...')
  } else if (cmd === 'add-before') {
    approvalNodes.value.splice(index, 0, {
      id: Date.now(),
      name: '新节点',
      type: 'approval',
      assignee: '待指定'
    })
  } else if (cmd === 'add-after') {
    approvalNodes.value.splice(index + 1, 0, {
      id: Date.now(),
      name: '新节点',
      type: 'approval',
      assignee: '待指定'
    })
  }
}

function editSync(sync) {
  ElMessage.info('编辑同步规则功能开发中...')
}

function handleSave() {
  ElMessage.success('工作流配置保存成功')
  handleClose(false)
}
</script>

<style lang="scss" scoped>
.workflow-dialog {
  .approval-flow {
    .flow-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;

      .flow-title {
        font-weight: 600;
        font-size: 14px;
      }
    }

    .flow-canvas {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 20px;
      background: #f5f7fa;
      border-radius: 8px;
      min-height: 400px;
    }

    .flow-node {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 12px 24px;
      background: #fff;
      border: 2px solid #dcdfe6;
      border-radius: 8px;
      min-width: 160px;
      justify-content: center;
      position: relative;

      &.start, &.end {
        background: #67c23a;
        border-color: #67c23a;
        color: #fff;
      }

      &.approval {
        border-color: #409eff;
      }

      &.condition {
        border-color: #e6a23c;
      }

      .more-icon {
        position: absolute;
        right: 8px;
        cursor: pointer;
      }
    }

    .flow-node-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
    }

    .node-assignee {
      font-size: 12px;
    }

    .flow-arrow {
      color: #c0c4cc;
      margin: 8px 0;
    }
  }

  .notification-settings,
  .data-sync,
  .trigger-settings {
    min-height: 300px;
  }

  .sync-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-bottom: 16px;
  }

  .sync-item {
    padding: 12px 16px;
    border: 1px solid #e4e7ed;
    border-radius: 8px;

    .sync-header {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 8px;

      .sync-name {
        flex: 1;
        font-weight: 600;
      }
    }

    .sync-desc {
      display: flex;
      gap: 20px;
      font-size: 12px;
      color: #909399;
    }
  }
}
</style>
