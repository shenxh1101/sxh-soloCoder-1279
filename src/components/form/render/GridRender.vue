<template>
  <div class="grid-render">
    <el-row :gutter="schema.props.gutter || 20">
      <el-col
        v-for="(col, index) in columns"
        :key="index"
        :span="col.span || 12"
        class="grid-column"
        @dragover.prevent="handleDragOver"
        @drop="handleDrop($event, index)"
      >
        <div v-if="mode === 'design' && (!col.children || col.children.length === 0)" class="empty-col">
          <span>拖拽组件到此处</span>
        </div>
        <FormRender
          v-for="child in col.children"
          :key="child.id"
          :schema="child"
          :mode="mode"
          :form-model="formModel"
          @select="$emit('select', $event)"
          @add-component="handleAddComponent"
        />
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { computed } from 'vue'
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

const columns = computed(() => {
  if (props.schema.columns && props.schema.columns.length > 0) {
    return props.schema.columns
  }
  const count = props.schema.props?.columns || 2
  const span = Math.floor(24 / count)
  return Array.from({ length: count }, () => ({ span, children: [] }))
})

function handleDragOver(e) {
  e.dataTransfer.dropEffect = 'copy'
}

function handleDrop(e, colIndex) {
  if (props.mode !== 'design') return
  e.preventDefault()
  e.stopPropagation()

  const componentType = e.dataTransfer.getData('componentType')
  if (!componentType) return

  const config = getComponentConfig(componentType)
  if (config) {
    emit('add-component', config, props.schema.id, colIndex)
  }
}

function handleAddComponent(config, parentId, index) {
  emit('add-component', config, parentId, index)
}
</script>

<style lang="scss" scoped>
.grid-render {
  width: 100%;

  .grid-column {
    min-height: 60px;
    padding: 8px;
    border: 1px dashed transparent;
    border-radius: 4px;
    transition: border-color 0.2s;

    &:hover {
      border-color: #dcdfe6;
    }
  }

  .empty-col {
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
