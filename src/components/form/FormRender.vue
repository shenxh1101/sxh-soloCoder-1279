<template>
  <div
    :class="[
      'form-render',
      { 'is-design': mode === 'design' },
      { 'is-selected': isSelected }
    ]"
    @click.stop="handleClick"
    @dragover.prevent="handleDragOver"
    @drop="handleDrop"
  >
    <template v-if="mode === 'design' && isSelected">
      <div class="component-toolbar">
        <el-button
          size="small"
          :icon="CopyDocument"
          circle
          @click.stop="handleCopy"
          title="复制"
        />
        <el-button
          size="small"
          :icon="Delete"
          type="danger"
          circle
          @click.stop="handleDelete"
          title="删除"
        />
      </div>
    </template>

    <component
      :is="renderComponent"
      :schema="schema"
      :mode="mode"
      :form-model="formModel"
      @select="$emit('select', schema.id)"
      @add-component="handleAddComponent"
    />

    <div
      v-if="mode === 'design' && (schema.isContainer || schema.children)"
      class="drop-indicator"
    >
      <el-icon class="add-icon" @click.stop="handleAddClick">
        <Plus />
      </el-icon>
    </div>
  </div>
</template>

<script setup>
import { computed, inject } from 'vue'
import { CopyDocument, Delete, Plus } from '@element-plus/icons-vue'
import { useFormDesignerStore } from '@/stores/formDesigner'
import FormItem from './render/FormItem.vue'
import GridRender from './render/GridRender.vue'
import TabsRender from './render/TabsRender.vue'
import CollapseRender from './render/CollapseRender.vue'
import CardRender from './render/CardRender.vue'
import SubFormRender from './render/SubFormRender.vue'
import TableRender from './render/TableRender.vue'
import GroupRender from './render/GroupRender.vue'
import DividerRender from './render/DividerRender.vue'
import TextRender from './render/TextRender.vue'
import HtmlRender from './render/HtmlRender.vue'
import AlertRender from './render/AlertRender.vue'
import ImageRender from './render/ImageRender.vue'
import LinkRender from './render/LinkRender.vue'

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

const formDesignerStore = useFormDesignerStore()

const isSelected = computed(() =>
  props.mode === 'design' && formDesignerStore.selectedId === props.schema.id
)

const renderComponent = computed(() => {
  const type = props.schema.type
  const containerMap = {
    grid: GridRender,
    tabs: TabsRender,
    collapse: CollapseRender,
    card: CardRender,
    subForm: SubFormRender,
    table: TableRender,
    group: GroupRender,
    divider: DividerRender,
    text: TextRender,
    html: HtmlRender,
    alert: AlertRender,
    image: ImageRender,
    link: LinkRender
  }

  if (containerMap[type]) {
    return containerMap[type]
  }

  return FormItem
})

function handleClick() {
  if (props.mode === 'design') {
    emit('select', props.schema.id)
  }
}

function handleDragOver(e) {
  e.dataTransfer.dropEffect = 'copy'
}

function handleDrop(e) {
  if (props.mode !== 'design') return
  e.preventDefault()
  e.stopPropagation()

  const componentType = e.dataTransfer.getData('componentType')
  if (!componentType) return

  emit('add-component', componentType, props.schema.id, -1)
}

function handleCopy() {
  formDesignerStore.copyComponent(props.schema.id)
}

function handleDelete() {
  formDesignerStore.removeComponent(props.schema.id)
}

function handleAddClick() {
}

function handleAddComponent(config, parentId, index) {
  emit('add-component', config, parentId, index)
}
</script>

<style lang="scss" scoped>
.form-render {
  position: relative;
  padding: 4px 0;

  &.is-design {
    &:hover {
      outline: 1px dashed #409eff;
      outline-offset: 2px;
    }
  }

  &.is-selected {
    outline: 2px solid #409eff;
    outline-offset: 2px;

    .component-toolbar {
      display: flex;
    }
  }

  .component-toolbar {
    display: none;
    position: absolute;
    top: -18px;
    right: 0;
    z-index: 100;
    gap: 4px;
    background: #409eff;
    padding: 2px;
    border-radius: 4px 4px 0 0;

    :deep(.el-button) {
      padding: 2px 4px;
      font-size: 12px;
    }
  }

  .drop-indicator {
    display: none;
    align-items: center;
    justify-content: center;
    height: 30px;
    margin-top: 4px;
    border: 1px dashed #dcdfe6;
    border-radius: 4px;
    background: #fafafa;
    cursor: pointer;
    transition: all 0.2s;

    &:hover {
      border-color: #409eff;
      background: #ecf5ff;

      .add-icon {
        color: #409eff;
      }
    }

    .add-icon {
      font-size: 18px;
      color: #c0c4cc;
    }
  }

  &.is-selected .drop-indicator,
  &:hover .drop-indicator {
    display: flex;
  }
}
</style>
