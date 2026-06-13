<template>
  <el-dialog
    :model-value="modelValue"
    title="版本管理"
    width="900px"
    @update:model-value="handleClose"
  >
    <div class="version-dialog">
      <div class="version-steps">
        <el-steps :active="currentStep" process-status="process" class="publish-steps">
          <el-step title="开发" description="开发环境" />
          <el-step title="测试" description="测试环境" />
          <el-step title="审批" description="审批流程" />
          <el-step title="生产" description="生产环境" />
        </el-steps>
      </div>

      <el-tabs v-model="activeTab" class="version-tabs">
        <el-tab-pane label="版本列表" name="list">
          <div class="version-list">
            <div
              v-for="version in versions"
              :key="version.id"
              :class="['version-item', { active: selectedVersionId === version.id }]"
              @click="selectVersion(version)"
            >
              <div class="version-header">
                <span class="version-name">v{{ version.version }}</span>
                <el-tag :type="getStatusType(version.status)" size="small">
                  {{ getStatusLabel(version.status) }}
                </el-tag>
                <el-tag type="info" size="small" effect="plain">
                  {{ version.environment }}
                </el-tag>
              </div>
              <div class="version-desc">{{ version.description }}</div>
              <div class="version-footer">
                <span class="version-meta">
                  <el-icon><User /></el-icon>
                  {{ version.creator }}
                </span>
                <span class="version-meta">
                  <el-icon><Clock /></el-icon>
                  {{ version.createdAt }}
                </span>
              </div>
            </div>
          </div>
        </el-tab-pane>

        <el-tab-pane label="发布流程" name="flow">
          <div class="publish-flow">
            <div
              v-for="(step, index) in publishSteps"
              :key="step.id"
              class="flow-step"
            >
              <div class="step-indicator">
                <div :class="['step-circle', step.status]">
                  <el-icon v-if="step.status === 'completed'"><Check /></el-icon>
                  <span v-else>{{ index + 1 }}</span>
                </div>
                <div v-if="index < publishSteps.length - 1" class="step-line" />
              </div>
              <div class="step-content">
                <div class="step-title">{{ step.name }}</div>
                <div class="step-assignee">负责人: {{ step.assignee }}</div>
                <el-tag :type="getStepStatusType(step.status)" size="small">
                  {{ getStepStatusLabel(step.status) }}
                </el-tag>
              </div>
            </div>
          </div>
        </el-tab-pane>
      </el-tabs>

      <div class="version-actions" v-if="selectedVersionId">
        <el-button size="small" :icon="View" @click="handlePreview">
          预览
        </el-button>
        <el-button
          size="small"
          type="warning"
          :icon="Upload"
          @click="handlePublishTest"
          v-if="canPublishTest"
        >
          提交测试
        </el-button>
        <el-button
          size="small"
          type="success"
          :icon="Check"
          @click="handleApprove"
          v-if="canApprove"
        >
          审批通过
        </el-button>
        <el-button
          size="small"
          type="primary"
          :icon="Promotion"
          @click="handlePublishProd"
          v-if="canPublishProd"
        >
          发布生产
        </el-button>
        <el-button
          size="small"
          :icon="Refresh"
          @click="handleRollback"
        >
          回滚到此版本
        </el-button>
        <el-button
          size="small"
          type="danger"
          :icon="Delete"
          @click="handleDelete"
        >
          删除
        </el-button>
      </div>
    </div>

    <template #footer>
      <el-button @click="handleClose(false)">关闭</el-button>
      <el-button type="primary" :icon="Plus" @click="handleCreateVersion">
        新建版本
      </el-button>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, computed } from 'vue'
import { ElMessage, ElMessageBox, ElInput } from 'element-plus'
import {
  View, Upload, Check, Promotion, Refresh, Delete,
  Plus, User, Clock
} from '@element-plus/icons-vue'
import { useVersionStore } from '@/stores/version'

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:modelValue'])

const versionStore = useVersionStore()

const activeTab = ref('list')
const selectedVersionId = ref('')

const versions = computed(() => versionStore.versions)

const publishSteps = computed(() => {
  return versionStore.publishFlows[0]?.steps || []
})

const currentStep = computed(() => {
  const completed = publishSteps.value.filter(s => s.status === 'completed').length
  return completed
})

const selectedVersion = computed(() =>
  versions.value.find(v => v.id === selectedVersionId.value)
)

const canPublishTest = computed(() =>
  selectedVersion.value?.status === 'draft'
)

const canApprove = computed(() =>
  selectedVersion.value?.status === 'testing'
)

const canPublishProd = computed(() =>
  selectedVersion.value?.status === 'approved'
)

function handleClose(val) {
  emit('update:modelValue', val)
}

function getStatusType(status) {
  return versionStore.statusMap[status]?.type || 'info'
}

function getStatusLabel(status) {
  return versionStore.statusMap[status]?.label || status
}

function getStepStatusType(status) {
  const map = {
    completed: 'success',
    pending: 'info',
    processing: 'warning',
    failed: 'danger'
  }
  return map[status] || 'info'
}

function getStepStatusLabel(status) {
  const map = {
    completed: '已完成',
    pending: '待处理',
    processing: '处理中',
    failed: '失败'
  }
  return map[status] || status
}

function selectVersion(version) {
  selectedVersionId.value = version.id
}

function handlePreview() {
  ElMessage.info('正在打开预览...')
}

function handlePublishTest() {
  ElMessageBox.confirm('确定将此版本提交到测试环境吗？', '提交测试', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    versionStore.publishToTest(selectedVersionId.value)
    ElMessage.success('已提交测试')
  }).catch(() => {})
}

function handleApprove() {
  ElMessageBox.confirm('确定审批通过此版本吗？', '审批', {
    confirmButtonText: '通过',
    cancelButtonText: '取消',
    type: 'success'
  }).then(() => {
    versionStore.approveVersion(selectedVersionId.value)
    ElMessage.success('审批通过')
  }).catch(() => {})
}

function handlePublishProd() {
  ElMessageBox.confirm('确定将此版本发布到生产环境吗？', '发布生产', {
    confirmButtonText: '确定发布',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    versionStore.publishToProd(selectedVersionId.value)
    ElMessage.success('已发布到生产环境')
  }).catch(() => {})
}

function handleRollback() {
  ElMessageBox.confirm('确定回滚到此版本吗？', '回滚', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    ElMessage.success('回滚成功')
  }).catch(() => {})
}

function handleDelete() {
  ElMessageBox.confirm('确定删除此版本吗？', '删除', {
    confirmButtonText: '删除',
    cancelButtonText: '取消',
    type: 'danger'
  }).then(() => {
    versionStore.removeVersion(selectedVersionId.value)
    selectedVersionId.value = ''
    ElMessage.success('删除成功')
  }).catch(() => {})
}

function handleCreateVersion() {
  ElMessageBox.prompt('请输入版本号', '新建版本', {
    confirmButtonText: '创建',
    cancelButtonText: '取消',
    inputPattern: /^\d+\.\d+\.\d+$/,
    inputErrorMessage: '版本号格式不正确，如 1.0.0'
  }).then(({ value }) => {
    ElMessageBox.prompt('请输入版本描述', '版本描述', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      inputType: 'textarea'
    }).then(({ value: desc }) => {
      versionStore.addVersion({
        version: value,
        description: desc
      })
      ElMessage.success('版本创建成功')
    }).catch(() => {})
  }).catch(() => {})
}
</script>

<style lang="scss" scoped>
.version-dialog {
  .version-steps {
    margin-bottom: 20px;
    padding: 20px;
    background: #f5f7fa;
    border-radius: 8px;
  }

  .version-tabs {
    :deep(.el-tabs__content) {
      height: 350px;
      overflow-y: auto;
    }
  }

  .version-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .version-item {
    padding: 16px;
    border: 1px solid #e4e7ed;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.2s;

    &:hover {
      border-color: #409eff;
      box-shadow: 0 2px 8px rgba(64, 158, 255, 0.1);
    }

    &.active {
      border-color: #409eff;
      background: #ecf5ff;
    }

    .version-header {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 8px;

      .version-name {
        font-size: 16px;
        font-weight: 600;
        color: #303133;
      }
    }

    .version-desc {
      color: #606266;
      margin-bottom: 10px;
      font-size: 13px;
    }

    .version-footer {
      display: flex;
      gap: 20px;

      .version-meta {
        display: flex;
        align-items: center;
        gap: 4px;
        font-size: 12px;
        color: #909399;

        .el-icon {
          font-size: 14px;
        }
      }
    }
  }

  .publish-flow {
    display: flex;
    flex-direction: column;
    gap: 20px;
    padding: 20px;

    .flow-step {
      display: flex;
      gap: 16px;

      .step-indicator {
        display: flex;
        flex-direction: column;
        align-items: center;

        .step-circle {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #f0f0f0;
          color: #909399;
          font-weight: 600;

          &.completed {
            background: #67c23a;
            color: #fff;
          }

          &.processing {
            background: #e6a23c;
            color: #fff;
          }
        }

        .step-line {
          width: 2px;
          flex: 1;
          min-height: 30px;
          background: #e4e7ed;
          margin: 8px 0;
        }
      }

      .step-content {
        flex: 1;
        padding-top: 6px;

        .step-title {
          font-size: 14px;
          font-weight: 600;
          color: #303133;
          margin-bottom: 4px;
        }

        .step-assignee {
          font-size: 12px;
          color: #909399;
          margin-bottom: 6px;
        }
      }
    }
  }

  .version-actions {
    display: flex;
    gap: 8px;
    margin-top: 16px;
    padding-top: 16px;
    border-top: 1px solid #e4e7ed;
  }
}
</style>
