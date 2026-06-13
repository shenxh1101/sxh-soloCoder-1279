<template>
  <div class="card-render">
    <el-card :shadow="schema.props.shadow || 'hover'">
      <template #header>
        <div class="card-header">
          <span>{{ schema.props.label || '卡片' }}</span>
        </div>
      </template>
      <div
        class="card-body"
        @dragover.prevent="handleDragOver"
        @drop="handleDrop"
      >
        <div v-if="mode === 'design' && (!schema.children || schema.children.length === 0)" class="empty-body">
          <span>拖拽组件到此处</span>
        </div>
        <FormRender
          v-for="child in schema.children"
          :key="child.id"
          :schema="child"
          :mode="mode"
          :form-model="formModel"
          @select="$emit('select', $event)"
          @add-component="handleAddComponent"
        />
      </div>
    </el-card>
  </div>
</template>

<script setup>
import FormRender from '../FormRender.vue'
import { getComponentConfig } from '@/components/form/config'

const props = defineProps({
  schema: {
    type: Object,
    required: true
  },
  mode: {
    type: String,
    default: 'design'
  },
  formModel: {
    type: Object,
    default: () => ({})
  }
})

const emit = defineEmits(['select', 'add-component'])

function handleDragOver(e) {
  e.dataTransfer.dropEffect = 'copy'
}

function handleDrop(e) {
  if (props.mode !== 'design') return
  e.preventDefault()
  e.stopPropagation()

  const componentType = e.dataTransfer.getData('componentType')
  if (!componentType) return

  const config = getComponentConfig(componentType)
  if (config) {
    emit('add-component', config, props.schema.id, -1)
  }
}

function handleAddComponent(config, parentId, index) {
  emit('add-component', config, parentId, index)
}
</script>

<style lang="scss" scoped>
.card-render {
  width: 100%;

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .card-body {
    min-height: 60px;
  }

  .empty-body {
    height: 80px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #c0c4cc;
    font-size: 12px;
    background: #fafafa;
    border: 1px dashed #dcdfe6;
    border-radius: 4px;
  }
}
</style>
