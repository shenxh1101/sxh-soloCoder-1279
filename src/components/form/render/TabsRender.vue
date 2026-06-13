<template>
  <div class="tabs-render">
    <el-tabs :type="schema.props.type || 'default'" v-model="activeTab">
      <el-tab-pane
        v-for="(tab, index) in tabs"
        :key="tab.name || index"
        :label="tab.label"
        :name="tab.name"
      >
        <div
          class="tab-content"
          @dragover.prevent="handleDragOver"
          @drop="handleDrop($event, index)"
        >
          <div v-if="mode === 'design' && (!tab.children || tab.children.length === 0)" class="empty-tab">
            <span>拖拽组件到此处</span>
          </div>
          <FormRender
            v-for="child in tab.children"
            :key="child.id"
            :schema="child"
            :mode="mode"
            :form-model="formModel"
            @select="$emit('select', $event)"
            @add-component="handleAddComponent"
          />
        </div>
      </el-tab-pane>
    </el-tabs>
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

const tabs = computed(() => {
  return props.schema.tabs || []
})

const activeTab = ref(tabs.value[0]?.name || 'tab1')

function handleDragOver(e) {
  e.dataTransfer.dropEffect = 'copy'
}

function handleDrop(e, tabIndex) {
  if (props.mode !== 'design') return
  e.preventDefault()
  e.stopPropagation()

  const componentType = e.dataTransfer.getData('componentType')
  if (!componentType) return

  const config = getComponentConfig(componentType)
  if (config) {
    emit('add-component', config, props.schema.id, tabIndex)
  }
}

function handleAddComponent(config, parentId, index) {
  emit('add-component', config, parentId, index)
}
</script>

<style lang="scss" scoped>
.tabs-render {
  width: 100%;

  .tab-content {
    min-height: 100px;
    padding: 8px;
  }

  .empty-tab {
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
