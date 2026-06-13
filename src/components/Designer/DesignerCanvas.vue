<template>
  <div class="designer-canvas">
    <div class="canvas-header">
      <div class="form-title">
        <el-input
          :model-value="formName"
          size="small"
          class="title-input"
          @update:model-value="handleNameChange"
          @blur="updateFormName"
        />
      </div>
      <div class="canvas-toolbar">
        <el-button
          size="small"
          :icon="RefreshLeft"
          :disabled="!formDesignerStore.canUndo"
          @click="handleUndo"
          title="撤销"
        >
          撤销
        </el-button>
        <el-button
          size="small"
          :icon="RefreshRight"
          :disabled="!formDesignerStore.canRedo"
          @click="handleRedo"
          title="重做"
        >
          重做
        </el-button>
        <el-button size="small" :icon="View" @click="handlePreview" title="预览">
          预览
        </el-button>
        <el-button size="small" :icon="Download" @click="handleExport" title="导出">
          导出
        </el-button>
      </div>
    </div>

    <div
      class="canvas-content"
      @click="handleCanvasClick"
      @dragover.prevent="handleDragOver"
      @drop="handleDrop"
    >
      <div class="form-wrapper">
        <FormRender
          v-if="formDesignerStore.formSchema"
          :schema="formDesignerStore.formSchema"
          mode="design"
          @select="handleSelectComponent"
          @add-component="handleAddComponent"
        />
        <div v-else class="empty-tip">
          <el-empty description="从左侧拖拽组件到此处开始设计" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { ElMessage } from 'element-plus'
import { RefreshLeft, RefreshRight, View, Download } from '@element-plus/icons-vue'
import { useFormDesignerStore } from '@/stores/formDesigner'
import { getComponentConfig } from '@/components/form/config'
import FormRender from '@/components/form/FormRender.vue'

const formDesignerStore = useFormDesigner()

const formName = computed(() => formDesignerStore.formSchema.props.name)
const localName = ref('')

function handleNameChange(val) {
  localName.value = val
}

function updateFormName() {
  if (localName.value && localName.value !== formName.value) {
    formDesignerStore.updateComponentProps(
      formDesignerStore.formSchema.id,
      { name: localName.value }
    )
  }
}

function handleCanvasClick(e) {
  if (
    e.target.classList.contains('canvas-content') ||
    e.target.classList.contains('form-wrapper')
  ) {
    formDesignerStore.selectComponent('')
  }
}

function handleDragOver(e) {
  e.dataTransfer.dropEffect = 'copy'
}

function handleDrop(e) {
  e.preventDefault()
  const componentType = e.dataTransfer.getData('componentType')
  if (!componentType) return

  const config = getComponentConfig(componentType)
  if (config) {
    formDesignerStore.addComponent(config, formDesignerStore.formSchema.id)
  }
}

function handleSelectComponent(id) {
  formDesignerStore.selectComponent(id)
}

function handleAddComponent(config, parentId, index) {
  formDesignerStore.addComponent(config, parentId, index)
}

function handleUndo() {
  formDesignerStore.undo()
}

function handleRedo() {
  formDesignerStore.redo()
}

function handlePreview() {
  window.open('/preview', '_blank')
}

function handleExport() {
  const schema = formDesignerStore.formSchema
  const dataStr = JSON.stringify(schema, null, 2)
  const blob = new Blob([dataStr], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${schema.props.name || 'form'}.json`
  a.click()
  URL.revokeObjectURL(url)
  ElMessage.success('导出成功')
}
</script>

<style lang="scss" scoped>
.designer-canvas {
  flex: 1;
  display: flex;
  flex-direction: column;
  background: #f5f7fa;
  overflow: hidden;

  .canvas-header {
    height: 50px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 16px;
    background: #fff;
    border-bottom: 1px solid #e4e7ed;

    .form-title {
      flex: 1;

      .title-input {
        width: 300px;
        font-weight: 600;
      }
    }

    .canvas-toolbar {
      display: flex;
      gap: 8px;
    }
  }

  .canvas-content {
    flex: 1;
    overflow: auto;
    padding: 24px;
    background: #f5f7fa;

    .form-wrapper {
      max-width: 900px;
      margin: 0 auto;
      min-height: 600px;
      background: #fff;
      border-radius: 8px;
      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
      padding: 24px;
      transition: box-shadow 0.3s;

      &:hover {
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.12);
      }

      .empty-tip {
        height: 400px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    }
  }
}
</style>
