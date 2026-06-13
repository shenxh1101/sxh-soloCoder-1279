<template>
  <div class="designer-page">
    <div class="designer-header">
      <div class="header-left">
        <div class="logo">
          <el-icon class="logo-icon"><MagicStick /></el-icon>
          <span class="logo-text">低代码表单设计器</span>
        </div>
      </div>

      <div class="header-center">
        <div class="tabs-container">
          <div class="tabs-scroll">
            <div
              v-for="tab in tabsStore.tabs"
              :key="tab.id"
              :class="['tab-item', { active: tabsStore.activeTabId === tab.id }]"
              @click="tabsStore.setActiveTab(tab.id)"
            >
              <span class="tab-title">
                <el-icon v-if="tab.dirty" class="dirty-icon"><CircleCheckFilled /></el-icon>
                {{ tab.title }}
              </span>
              <el-icon
                class="close-icon"
                @click.stop="closeTab(tab.id)"
              >
                <Close />
              </el-icon>
            </div>
            <div
              v-if="tabsStore.canAddTab"
              class="tab-item add-tab"
              @click="addNewTab"
            >
              <el-icon><Plus /></el-icon>
            </div>
          </div>
        </div>
      </div>

      <div class="header-right">
        <el-button
          size="small"
          :icon="DataAnalysis"
          @click="showDataSource = true"
        >
          数据源
        </el-button>
        <el-button
          size="small"
          :icon="Histogram"
          @click="showVersion = true"
        >
          版本管理
        </el-button>
        <el-button
          size="small"
          :icon="Setting"
          @click="showPermission = true"
        >
          权限
        </el-button>
        <el-button
          size="small"
          :icon="Promotion"
          @click="showWorkflow = true"
        >
          工作流
        </el-button>
        <el-dropdown @command="handleDeviceChange">
          <el-button size="small">
            <el-icon><Monitor /></el-icon>
            <span>{{ deviceLabel }}</span>
            <el-icon class="el-icon--right"><ArrowDown /></el-icon>
          </el-button>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item command="pc">
                <el-icon><Monitor /></el-icon>PC端
              </el-dropdown-item>
              <el-dropdown-item command="tablet">
                <el-icon><Notebook /></el-icon>平板端
              </el-dropdown-item>
              <el-dropdown-item command="mobile">
                <el-icon><Iphone /></el-icon>手机端
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
        <el-button
          type="primary"
          size="small"
          :icon="View"
          @click="handlePreview"
        >
          预览
        </el-button>
        <el-button
          type="success"
          size="small"
          :icon="Upload"
          @click="handleSave"
        >
          保存
        </el-button>
      </div>
    </div>

    <div class="designer-body" :class="[`device-${deviceType}`]">
      <ComponentPanel v-if="showLeftPanel" />

      <div class="canvas-container">
        <DesignerCanvas />
      </div>

      <PropertyPanel v-if="showRightPanel" />
    </div>

    <div class="designer-footer">
      <div class="footer-left">
        <el-button
          size="small"
          text
          @click="showLeftPanel = !showLeftPanel"
        >
          <el-icon><Expand v-if="!showLeftPanel" /><Fold v-else /></el-icon>
          {{ showLeftPanel ? '隐藏左侧' : '显示左侧' }}
        </el-button>
      </div>
      <div class="footer-center">
        <span class="status-text">
          组件数量: {{ componentCount }} |
          表单名称: {{ formName }} |
          已打开: {{ tabsStore.tabCount }}/{{ tabsStore.maxTabs }} 个表单
        </span>
      </div>
      <div class="footer-right">
        <el-button
          size="small"
          text
          @click="showRightPanel = !showRightPanel"
        >
          {{ showRightPanel ? '隐藏右侧' : '显示右侧' }}
          <el-icon><Fold v-if="!showRightPanel" /><Expand v-else /></el-icon>
        </el-button>
      </div>
    </div>

    <DataSourceDialog v-model="showDataSource" />
    <VersionDialog v-model="showVersion" />
    <PermissionDialog v-model="showPermission" />
    <WorkflowDialog v-model="showWorkflow" />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  MagicStick, Plus, Close, DataAnalysis, Histogram,
  Setting, Promotion, Monitor, Notebook, Iphone, ArrowDown,
  View, Upload, Expand, Fold, CircleCheckFilled
} from '@element-plus/icons-vue'
import { useTabsStore } from '@/stores/tabs'
import { useFormDesignerStore } from '@/stores/formDesigner'
import { useRouter } from 'vue-router'
import { defaultFormSchema } from '@/components/form/config'
import ComponentPanel from '@/components/Designer/ComponentPanel.vue'
import DesignerCanvas from '@/components/Designer/DesignerCanvas.vue'
import PropertyPanel from '@/components/Designer/PropertyPanel.vue'
import DataSourceDialog from '@/components/Dialogs/DataSourceDialog.vue'
import VersionDialog from '@/components/Dialogs/VersionDialog.vue'
import PermissionDialog from '@/components/Dialogs/PermissionDialog.vue'
import WorkflowDialog from '@/components/Dialogs/WorkflowDialog.vue'

const tabsStore = useTabsStore()
const formDesignerStore = useFormDesignerStore()
const router = useRouter()

const showLeftPanel = ref(true)
const showRightPanel = ref(true)
const showDataSource = ref(false)
const showVersion = ref(false)
const showPermission = ref(false)
const showWorkflow = ref(false)
const deviceType = ref('pc')

const deviceLabel = computed(() => {
  const map = { pc: 'PC端', tablet: '平板端', mobile: '手机端' }
  return map[deviceType.value]
})

const formName = computed(() => formDesignerStore.formSchema.props.name || '未命名')

const componentCount = computed(() => {
  let count = 0
  function countComponents(schema) {
    if (schema.type !== 'form') count++
    if (schema.children) {
      schema.children.forEach(child => countComponents(child))
    }
    if (schema.columns) {
      schema.columns.forEach(col => {
        if (col.children) col.children.forEach(child => countComponents(child))
      })
    }
    if (schema.tabs) {
      schema.tabs.forEach(tab => {
        if (tab.children) tab.children.forEach(child => countComponents(child))
      })
    }
    if (schema.panels) {
      schema.panels.forEach(panel => {
        if (panel.children) panel.children.forEach(child => countComponents(child))
      })
    }
  }
  countComponents(formDesignerStore.formSchema)
  return count
})

function addNewTab() {
  if (!tabsStore.canAddTab) {
    ElMessage.warning(`最多只能打开 ${tabsStore.maxTabs} 个表单标签页`)
    return
  }

  const newTab = {
    id: 'form_' + Date.now(),
    title: '未命名表单',
    formSchema: JSON.parse(JSON.stringify(defaultFormSchema))
  }

  tabsStore.addTab(newTab)
  formDesignerStore.setFormSchema(newTab.formSchema)
  ElMessage.success('已新建表单')
}

function closeTab(id) {
  const tab = tabsStore.getTab(id)
  if (tab && tab.dirty) {
    ElMessageBox.confirm('表单有未保存的更改，确定要关闭吗？', '提示', {
      confirmButtonText: '确定关闭',
      cancelButtonText: '取消',
      type: 'warning'
    }).then(() => {
      tabsStore.closeTab(id)
      if (tabsStore.tabs.length === 0) {
        formDesignerStore.resetForm()
      }
    }).catch(() => {})
  } else {
    tabsStore.closeTab(id)
    if (tabsStore.tabs.length === 0) {
      formDesignerStore.resetForm()
    }
  }
}

function handleDeviceChange(device) {
  deviceType.value = device
}

function handlePreview() {
  router.push('/preview')
}

function handleSave() {
  const tab = tabsStore.getTab(tabsStore.activeTabId)
  if (tab) {
    tabsStore.markDirty(tabsStore.activeTabId, false)
    tabsStore.updateTab(tabsStore.activeTabId, {
      formSchema: formDesignerStore.formSchema,
      title: formDesignerStore.formSchema.props.name
    })
    ElMessage.success('保存成功')
  }
}

onMounted(() => {
  if (tabsStore.tabs.length === 0) {
    addNewTab()
  }
})
</script>

<style lang="scss" scoped>
.designer-page {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100vh;
  overflow: hidden;
  background: #f5f7fa;

  .designer-header {
    height: 60px;
    display: flex;
    align-items: center;
    background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
    color: #fff;
    padding: 0 16px;
    flex-shrink: 0;

    .header-left {
      display: flex;
      align-items: center;
      width: 260px;

      .logo {
        display: flex;
        align-items: center;
        gap: 8px;

        .logo-icon {
          font-size: 24px;
          color: #409eff;
        }

        .logo-text {
          font-size: 18px;
          font-weight: 600;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
      }
    }

    .header-center {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;

      .tabs-container {
        width: 100%;
        max-width: 800px;
        overflow: hidden;

        .tabs-scroll {
          display: flex;
          gap: 4px;
          overflow-x: auto;
          padding-bottom: 4px;
        }

        .tab-item {
          display: flex;
          align-items: center;
          padding: 8px 12px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 6px 6px 0 0;
          cursor: pointer;
          white-space: nowrap;
          transition: all 0.2s;
          min-width: 120px;
          justify-content: space-between;

          &:hover {
            background: rgba(255, 255, 255, 0.2);
          }

          &.active {
            background: #f5f7fa;
            color: #303133;

            .close-icon {
              color: #909399;
            }
          }

          .tab-title {
            display: flex;
            align-items: center;
            gap: 4px;
            font-size: 13px;
          }

          .dirty-icon {
            font-size: 6px;
            color: #f56c6c;
          }

          .close-icon {
            font-size: 14px;
            color: rgba(255, 255, 255, 0.5);
            margin-left: 8px;

            &:hover {
              color: #f56c6c;
            }
          }

          &.add-tab {
            min-width: auto;
            padding: 8px 12px;
            justify-content: center;

            .el-icon {
              font-size: 16px;
            }
          }
        }
      }
    }

    .header-right {
      display: flex;
      align-items: center;
      gap: 8px;
    }
  }

  .designer-body {
    flex: 1;
    display: flex;
    overflow: hidden;

    .canvas-container {
      flex: 1;
      overflow: hidden;
    }

    &.device-tablet .canvas-container {
      padding: 0 10%;
    }

    &.device-mobile .canvas-container {
      padding: 0 25%;
    }
  }

  .designer-footer {
    height: 30px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 16px;
    background: #fff;
    border-top: 1px solid #e4e7ed;
    flex-shrink: 0;

    .status-text {
      font-size: 12px;
      color: #909399;
    }
  }
}
</style>
