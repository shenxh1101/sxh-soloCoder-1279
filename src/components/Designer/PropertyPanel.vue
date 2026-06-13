<template>
  <div class="property-panel">
    <div class="panel-header">
      <span class="title">属性配置</span>
    </div>

    <div class="panel-content" v-if="selectedComponent">
      <el-tabs v-model="activeTab" class="property-tabs">
        <el-tab-pane label="基础属性" name="basic">
          <BasicProps :schema="selectedComponent" @update="handleUpdateProps" />
        </el-tab-pane>
        <el-tab-pane label="数据属性" name="data">
          <DataProps :schema="selectedComponent" @update="handleUpdateProps" />
        </el-tab-pane>
        <el-tab-pane label="校验规则" name="validate">
          <ValidateProps :schema="selectedComponent" @update="handleUpdateProps" />
        </el-tab-pane>
        <el-tab-pane label="逻辑配置" name="logic">
          <LogicProps :schema="selectedComponent" @update="handleUpdateProps" />
        </el-tab-pane>
        <el-tab-pane label="样式属性" name="style">
          <StyleProps :schema="selectedComponent" @update="handleUpdateProps" />
        </el-tab-pane>
        <el-tab-pane label="权限控制" name="permission">
          <PermissionProps :schema="selectedComponent" @update="handleUpdateProps" />
        </el-tab-pane>
      </el-tabs>
    </div>

    <div v-else class="empty-panel">
      <el-empty description="请选择组件进行配置" :image-size="80">
        <el-button type="primary" size="small">从左侧拖拽组件</el-button>
      </el-empty>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useFormDesignerStore } from '@/stores/formDesigner'
import BasicProps from './PropertyTabs/BasicProps.vue'
import DataProps from './PropertyTabs/DataProps.vue'
import ValidateProps from './PropertyTabs/ValidateProps.vue'
import LogicProps from './PropertyTabs/LogicProps.vue'
import StyleProps from './PropertyTabs/StyleProps.vue'
import PermissionProps from './PropertyTabs/PermissionProps.vue'

const formDesignerStore = useFormDesignerStore()
const activeTab = ref('basic')

const selectedComponent = computed(() => formDesignerStore.selectedComponent)

function handleUpdateProps(updates) {
  if (selectedComponent.value) {
    formDesignerStore.updateComponentProps(selectedComponent.value.id, updates)
  }
}
</script>

<style lang="scss" scoped>
.property-panel {
  width: 320px;
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #fff;
  border-left: 1px solid #e4e7ed;

  .panel-header {
    height: 50px;
    display: flex;
    align-items: center;
    padding: 0 16px;
    border-bottom: 1px solid #e4e7ed;
    background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);

    .title {
      font-size: 16px;
      font-weight: 600;
      color: #fff;
    }
  }

  .panel-content {
    flex: 1;
    overflow-y: auto;

    :deep(.property-tabs) {
      .el-tabs__header {
        margin: 0;
        padding: 0 8px;
      }

      .el-tabs__item {
        height: 36px;
        line-height: 36px;
        font-size: 13px;
        padding: 0 8px;
      }

      .el-tabs__content {
        padding: 12px;
      }
    }
  }

  .empty-panel {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
  }
}
</style>
