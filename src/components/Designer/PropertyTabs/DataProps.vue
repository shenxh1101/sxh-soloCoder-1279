<template>
  <div class="data-props">
    <el-form label-width="80px" size="small">
      <template v-if="hasOptions">
        <el-form-item label="数据来源">
          <el-radio-group
            :model-value="schema.props.dataSourceType || 'static'"
            @change="val => updateProp('dataSourceType', val)"
          >
            <el-radio value="static">静态数据</el-radio>
            <el-radio value="dynamic">动态数据</el-radio>
          </el-radio-group>
        </el-form-item>

        <template v-if="(schema.props.dataSourceType || 'static') === 'static'">
          <el-divider content-position="left">选项配置</el-divider>
          <div class="options-config">
            <div
              v-for="(option, index) in options"
              :key="index"
              class="option-item"
            >
              <el-input
                v-model="option.label"
                size="small"
                placeholder="显示文字"
                style="width: 45%"
                @change="updateOptions"
              />
              <el-input
                v-model="option.value"
                size="small"
                placeholder="值"
                style="width: 45%"
                @change="updateOptions"
              />
              <el-button
                type="danger"
                size="small"
                text
                :icon="Delete"
                @click="removeOption(index)"
              />
            </div>
            <el-button
              type="primary"
              size="small"
              plain
              :icon="Plus"
              @click="addOption"
              style="width: 100%; margin-top: 8px"
            >
              添加选项
            </el-button>
          </div>
        </template>

        <template v-else>
          <el-divider content-position="left">数据源配置</el-divider>
          <el-form-item label="数据源">
            <el-select
              :model-value="schema.props.dataSourceId"
              placeholder="请选择数据源"
              @change="val => updateProp('dataSourceId', val)"
              style="width: 100%"
            >
              <el-option
                v-for="ds in dataSources"
                :key="ds.id"
                :label="ds.name"
                :value="ds.id"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="请求路径">
            <el-input
              :value="schema.props.dataPath"
              placeholder="例如: /api/options"
              @input="val => updateProp('dataPath', val)"
            />
          </el-form-item>
          <el-form-item label="值字段">
            <el-input
              :value="schema.props.valueField || 'value'"
              placeholder="value"
              @input="val => updateProp('valueField', val)"
            />
          </el-form-item>
          <el-form-item label="标签字段">
            <el-input
              :value="schema.props.labelField || 'label'"
              placeholder="label"
              @input="val => updateProp('labelField', val)"
            />
          </el-form-item>
        </template>
      </template>

      <template v-if="schema.type === 'datePicker' || schema.type === 'dateRange'">
        <el-form-item label="日期类型">
          <el-select
            :model-value="schema.props.dateType || 'date'"
            @change="val => updateProp('dateType', val)"
            style="width: 100%"
          >
            <el-option label="日期" value="date" />
            <el-option label="日期时间" value="datetime" />
            <el-option label="周" value="week" />
            <el-option label="月" value="month" />
            <el-option label="年" value="year" />
            <el-option v-if="schema.type === 'dateRange'" label="日期范围" value="daterange" />
            <el-option v-if="schema.type === 'dateRange'" label="日期时间范围" value="datetimerange" />
          </el-select>
        </el-form-item>
        <el-form-item label="显示格式">
          <el-input
            :value="schema.props.format"
            placeholder="YYYY-MM-DD"
            @input="val => updateProp('format', val)"
          />
        </el-form-item>
        <el-form-item label="值格式">
          <el-input
            :value="schema.props.valueFormat"
            placeholder="YYYY-MM-DD"
            @input="val => updateProp('valueFormat', val)"
          />
        </el-form-item>
      </template>

      <template v-if="schema.type === 'upload'">
        <el-form-item label="上传地址">
          <el-input
            :value="schema.props.action"
            placeholder="/api/upload"
            @input="val => updateProp('action', val)"
          />
        </el-form-item>
        <el-form-item label="文件类型">
          <el-input
            :value="schema.props.accept"
            placeholder="如: .jpg,.png"
            @input="val => updateProp('accept', val)"
          />
        </el-form-item>
        <el-form-item label="最大数量">
          <el-input-number
            :model-value="schema.props.limit"
            :min="1"
            @change="val => updateProp('limit', val)"
          />
        </el-form-item>
        <el-form-item label="文件大小(MB)">
          <el-input-number
            :model-value="schema.props.fileSize"
            :min="1"
            @change="val => updateProp('fileSize', val)"
          />
        </el-form-item>
        <el-form-item label="支持多选">
          <el-switch
            :model-value="schema.props.multiple"
            @change="val => updateProp('multiple', val)"
          />
        </el-form-item>
        <el-form-item label="拖拽上传">
          <el-switch
            :model-value="schema.props.drag"
            @change="val => updateProp('drag', val)"
          />
        </el-form-item>
      </template>

      <template v-if="schema.type === 'subForm'">
        <el-form-item label="最小数量">
          <el-input-number
            :model-value="schema.props.minItems"
            :min="0"
            @change="val => updateProp('minItems', val)"
          />
        </el-form-item>
        <el-form-item label="最大数量">
          <el-input-number
            :model-value="schema.props.maxItems"
            :min="1"
            @change="val => updateProp('maxItems', val)"
          />
        </el-form-item>
        <el-form-item label="可添加">
          <el-switch
            :model-value="schema.props.canAdd"
            @change="val => updateProp('canAdd', val)"
          />
        </el-form-item>
        <el-form-item label="可删除">
          <el-switch
            :model-value="schema.props.canDelete"
            @change="val => updateProp('canDelete', val)"
          />
        </el-form-item>
      </template>

      <template v-if="schema.type === 'table'">
        <el-form-item label="显示序号">
          <el-switch
            :model-value="schema.props.showIndex"
            @change="val => updateProp('showIndex', val)"
          />
        </el-form-item>
        <el-form-item label="显示边框">
          <el-switch
            :model-value="schema.props.border"
            @change="val => updateProp('border', val)"
          />
        </el-form-item>
        <el-form-item label="斑马纹">
          <el-switch
            :model-value="schema.props.stripe"
            @change="val => updateProp('stripe', val)"
          />
        </el-form-item>
      </template>
    </el-form>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { Plus, Delete } from '@element-plus/icons-vue'
import { useDataSourceStore } from '@/stores/dataSource'

const props = defineProps({
  schema: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['update'])

const dataSourceStore = useDataSourceStore()

const dataSources = computed(() => dataSourceStore.dataSources)

const hasOptions = computed(() => {
  const typesWithOptions = ['select', 'radio', 'checkbox', 'cascader', 'treeSelect']
  return typesWithOptions.includes(props.schema.type)
})

const options = computed({
  get: () => props.schema.props?.options || [],
  set: () => {}
})

function addOption() {
  const newOptions = [...(props.schema.props?.options || []), { label: '新选项', value: 'new_value' }]
  emit('update', { options: newOptions })
}

function removeOption(index) {
  const newOptions = [...(props.schema.props?.options || [])]
  newOptions.splice(index, 1)
  emit('update', { options: newOptions })
}

function updateOptions() {
  emit('update', { options: [...(props.schema.props?.options || [])] })
}

function updateProp(key, value) {
  emit('update', { [key]: value })
}
</script>

<style lang="scss" scoped>
.data-props {
  .options-config {
    .option-item {
      display: flex;
      gap: 6px;
      margin-bottom: 8px;
      align-items: center;
    }
  }

  :deep(.el-divider) {
    margin: 12px 0;
  }

  :deep(.el-form-item) {
    margin-bottom: 16px;
  }
}
</style>
