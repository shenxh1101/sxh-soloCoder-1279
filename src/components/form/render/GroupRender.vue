<template>
  <div class="group-render" :class="{ 'with-border': schema.props.showBorder }">
    <div class="group-header" v-if="schema.props.label">
      <span class="group-title">{{ schema.props.label }}</span>
    </div>
    <div
      class="group-body"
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
.group-render {
  width: 100%;
  margin-bottom: 8px;

  &.with-border {
    border: 1px solid #e4e7ed;
    border-radius: 6px;
  }

  .group-header {
    padding: 10px 16px;
    background: #f5f7fa;
    border-bottom: 1px solid #e4e7ed;
    border-radius: 6px 6px 0 0;

    .group-title {
      font-weight: 600;
      color: #303133;
      font-size: 14px;
    }
  }

  .group-body {
    padding: 16px;
    min-height: 50px;
  }

  .empty-body {
    height: 60px;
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
