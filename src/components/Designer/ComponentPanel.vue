<template>
  <div class="component-panel">
    <div class="panel-header">
      <span class="title">组件库</span>
    </div>
    <div class="panel-search">
      <el-input
        v-model="searchKeyword"
        placeholder="搜索组件"
        size="small"
        clearable
      >
        <template #prefix>
          <el-icon><Search /></el-icon>
        </template>
      </el-input>
    </div>
    <div class="panel-content">
      <el-collapse v-model="activeCategories" accordion>
        <el-collapse-item
          v-for="category in filteredCategories"
          :key="category.name"
          :name="category.name"
        >
          <template #title>
            <span class="category-title">
              <el-icon class="category-icon">
                <component :is="getCategoryIcon(category.name)" />
              </el-icon>
              {{ category.label }}
            </span>
          </template>
          <div class="component-list">
            <div
              v-for="comp in getComponentsByCategory(category.name)"
              :key="comp.type"
              class="component-item"
              draggable="true"
              @dragstart="handleDragStart($event, comp)"
              @dragend="handleDragEnd"
            >
              <el-icon class="comp-icon">
                <component :is="comp.icon" />
              </el-icon>
              <span class="comp-label">{{ comp.label }}</span>
            </div>
          </div>
        </el-collapse-item>
      </el-collapse>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { componentCategories, getComponentsByCategory } from '@/components/form/config'

const searchKeyword = ref('')
const activeCategories = ref(['basic'])

const filteredCategories = computed(() => {
  if (!searchKeyword.value) return componentCategories
  return componentCategories.filter(cat => {
    return getComponentsByCategory(cat.name).some(comp =>
      comp.label.includes(searchKeyword.value)
    )
  })
})

function getCategoryIcon(categoryName) {
  const iconMap = {
    basic: 'Edit',
    advanced: 'Setting',
    layout: 'Grid',
    container: 'FolderOpened',
    display: 'View'
  }
  return iconMap[categoryName] || 'Menu'
}

function handleDragStart(e, comp) {
  e.dataTransfer.setData('componentType', comp.type)
  e.dataTransfer.effectAllowed = 'copy'
  e.target.classList.add('dragging')
}

function handleDragEnd(e) {
  e.target.classList.remove('dragging')
}
</script>

<style lang="scss" scoped>
.component-panel {
  width: 260px;
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #fff;
  border-right: 1px solid #e4e7ed;

  .panel-header {
    height: 50px;
    display: flex;
    align-items: center;
    padding: 0 16px;
    border-bottom: 1px solid #e4e7ed;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

    .title {
      font-size: 16px;
      font-weight: 600;
      color: #fff;
    }
  }

  .panel-search {
    padding: 12px;
    border-bottom: 1px solid #f0f0f0;
  }

  .panel-content {
    flex: 1;
    overflow-y: auto;

    :deep(.el-collapse) {
      border: none;
    }

    :deep(.el-collapse-item) {
      border: none;
      border-bottom: 1px solid #f0f0f0;
    }

    :deep(.el-collapse-item__header) {
      height: 44px;
      line-height: 44px;
      font-weight: 600;
      color: #303133;
      background: #fafafa;
      padding: 0 16px;

      &.is-active {
        border-bottom: 1px solid #f0f0f0;
      }
    }

    .category-title {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .category-icon {
      font-size: 16px;
      color: #409eff;
    }
  }

  .component-list {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 8px;
    padding: 12px;
  }

  .component-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 12px 8px;
    border: 1px solid #e4e7ed;
    border-radius: 6px;
    cursor: grab;
    background: #fff;
    transition: all 0.2s;
    user-select: none;

    &:hover {
      border-color: #409eff;
      background: #ecf5ff;
      transform: translateY(-2px);
      box-shadow: 0 2px 8px rgba(64, 158, 255, 0.15);
    }

    &:active {
      cursor: grabbing;
    }

    &.dragging {
      opacity: 0.5;
    }

    .comp-icon {
      font-size: 24px;
      color: #409eff;
      margin-bottom: 6px;
    }

    .comp-label {
      font-size: 12px;
      color: #606266;
      text-align: center;
      line-height: 1.2;
    }
  }
}
</style>
