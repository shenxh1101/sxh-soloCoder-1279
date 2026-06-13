<template>
  <div class="subform-render">
    <el-form-item :label="schema.props.label" :required="schema.props.required">
      <div class="subform-container">
        <div
          v-for="(item, index) in subFormData"
          :key="index"
          class="subform-item"
        >
          <div class="subform-item-header">
            <span class="item-index">{{ index + 1 }}</span>
            <span class="item-title">条目 {{ index + 1 }}</span>
            <div class="item-actions" v-if="schema.props.canDelete">
              <el-button
                type="danger"
                size="small"
                text
                :icon="Delete"
                @click="removeItem(index)"
              >
                删除
              </el-button>
            </div>
          </div>
          <div
            class="subform-item-content"
            @dragover.prevent="handleDragOver"
            @drop="handleDrop($event, index)"
          >
            <div v-if="mode === 'design' && (!schema.children || schema.children.length === 0)" class="empty-item">
              <span>拖拽组件到此处</span>
            </div>
            <FormRender
              v-for="child in schema.children"
              :key="child.id"
              :schema="child"
              :mode="mode"
              :form-model="item"
              @select="$emit('select', $event)"
              @add-component="handleAddComponent"
            />
          </div>
        </div>
        <div v-if="schema.props.canAdd" class="subform-add-btn">
          <el-button
            type="primary"
            plain
            size="small"
            :icon="Plus"
            @click="addItem"
          >
            添加条目
          </el-button>
        </div>
      </div>
    </el-form-item>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Plus, Delete } from '@element-plus/icons-vue'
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

const subFormData = ref([{}])

function addItem() {
  const max = props.schema.props.maxItems || 10
  if (subFormData.value.length >= max) {
    return
  }
  subFormData.value.push({})
}

function removeItem(index) {
  const min = props.schema.props.minItems || 0
  if (subFormData.value.length <= min) {
    return
  }
  subFormData.value.splice(index, 1)
}

function handleDragOver(e) {
  e.dataTransfer.dropEffect = 'copy'
}

function handleDrop(e, itemIndex) {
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
.subform-render {
  width: 100%;

  .subform-container {
    width: 100%;
  }

  .subform-item {
    margin-bottom: 12px;
    border: 1px solid #e4e7ed;
    border-radius: 6px;
    background: #fafafa;

    &-header {
      display: flex;
      align-items: center;
      padding: 8px 12px;
      background: #f5f7fa;
      border-bottom: 1px solid #e4e7ed;
      border-radius: 6px 6px 0 0;

      .item-index {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 24px;
        height: 24px;
        border-radius: 50%;
        background: #409eff;
        color: #fff;
        font-size: 12px;
        margin-right: 8px;
      }

      .item-title {
        flex: 1;
        font-weight: 500;
        color: #303133;
      }
    }

    &-content {
      padding: 12px;
      min-height: 60px;
    }
  }

  .empty-item {
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #c0c4cc;
    font-size: 12px;
    background: #fff;
    border: 1px dashed #dcdfe6;
    border-radius: 4px;
  }

  .subform-add-btn {
    margin-top: 8px;
    text-align: center;
  }
}
</style>
