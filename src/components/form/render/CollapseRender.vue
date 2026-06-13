<template>
  <div class="collapse-render">
    <el-collapse :accordion="schema.props.accordion" v-model="activePanels">
      <el-collapse-item
        v-for="(panel, index) in panels"
        :key="panel.name || index"
        :title="panel.title"
        :name="panel.name"
      >
        <div
          class="panel-content"
          @dragover.prevent="handleDragOver"
          @drop="handleDrop($event, index)"
        >
          <div v-if="mode === 'design' && (!panel.children || panel.children.length === 0)" class="empty-panel">
            <span>拖拽组件到此处</span>
          </div>
          <FormRender
            v-for="child in panel.children"
            :key="child.id"
            :schema="child"
            :mode="mode"
            :form-model="formModel"
            @select="$emit('select', $event)"
            @add-component="handleAddComponent"
          />
        </div>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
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

const panels = computed(() => {
  return props.schema.panels || []
})

const activePanels = ref(panels.value.map(p => p.name))

function handleDragOver(e) {
  e.dataTransfer.dropEffect = 'copy'
}

function handleDrop(e, panelIndex) {
  if (props.mode !== 'design') return
  e.preventDefault()
  e.stopPropagation()

  const componentType = e.dataTransfer.getData('componentType')
  if (!componentType) return

  const config = getComponentConfig(componentType)
  if (config) {
    emit('add-component', config, props.schema.id, panelIndex)
  }
}

function handleAddComponent(config, parentId, index) {
  emit('add-component', config, parentId, index)
}
</script>

<style lang="scss" scoped>
.collapse-render {
  width: 100%;

  .panel-content {
    min-height: 60px;
  }

  .empty-panel {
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
