<template>
  <div class="table-render">
    <el-form-item :label="schema.props.label" :required="schema.props.required">
      <div class="table-container">
        <el-table
          :data="tableData"
          :border="schema.props.border"
          :stripe="schema.props.stripe"
          size="small"
          style="width: 100%"
        >
          <el-table-column
            v-if="schema.props.showIndex"
            type="index"
            label="#"
            width="50"
            align="center"
          />
          <el-table-column
            v-for="col in tableColumns"
            :key="col.id"
            :label="col.props?.label || '列'"
            min-width="120"
          >
            <template #default="scope">
              <FormRender
                :schema="col"
                :mode="mode"
                :form-model="scope.row"
                @select="$emit('select', $event)"
                @add-component="handleAddComponent"
              />
            </template>
          </el-table-column>
          <el-table-column
            v-if="schema.props.canDelete"
            label="操作"
            width="80"
            align="center"
          >
            <template #default="scope">
              <el-button
                type="danger"
                size="small"
                text
                @click="removeRow(scope.$index)"
              >
                删除
              </el-button>
            </template>
          </el-table-column>
        </el-table>
        <div v-if="schema.props.canAdd" class="table-add-btn">
          <el-button
            type="primary"
            plain
            size="small"
            :icon="Plus"
            @click="addRow"
          >
            添加一行
          </el-button>
        </div>
      </div>
    </el-form-item>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Plus } from '@element-plus/icons-vue'
import FormRender from '../FormRender.vue'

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

const tableData = ref([{}])

const tableColumns = computed(() => {
  return props.schema.columns || []
})

function addRow() {
  tableData.value.push({})
}

function removeRow(index) {
  if (tableData.value.length <= 1) return
  tableData.value.splice(index, 1)
}

function handleAddComponent(config, parentId, index) {
  emit('add-component', config, parentId, index)
}
</script>

<style lang="scss" scoped>
.table-render {
  width: 100%;

  .table-container {
    width: 100%;
  }

  .table-add-btn {
    margin-top: 8px;
    text-align: left;
  }
}
</style>
