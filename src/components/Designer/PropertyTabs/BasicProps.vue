<template>
  <div class="basic-props">
    <el-form label-width="80px" size="small">
      <el-form-item label="组件ID">
        <el-input :value="schema.id" disabled />
      </el-form-item>

      <el-form-item label="组件类型">
        <el-tag :type="getComponentTypeTag()">{{ getComponentTypeName() }}</el-tag>
      </el-form-item>

      <el-form-item v-if="schema.props?.label !== undefined" label="标签名称">
        <el-input
          :value="schema.props.label"
          @input="updateProp('label', $event)"
        />
      </el-form-item>

      <el-form-item v-if="schema.props?.field !== undefined" label="字段名">
        <el-input
          :value="schema.props.field"
          @input="updateProp('field', $event)"
        />
      </el-form-item>

      <el-form-item v-if="schema.props?.placeholder !== undefined" label="占位符">
        <el-input
          :value="schema.props.placeholder"
          placeholder="请输入占位符"
          @input="updateProp('placeholder', $event)"
        />
      </el-form-item>

      <el-form-item v-if="schema.props?.defaultValue !== undefined" label="默认值">
        <el-input
          v-if="isStringDefault"
          :value="schema.props.defaultValue"
          placeholder="默认值"
          @input="updateProp('defaultValue', $event)"
        />
        <el-input-number
          v-else-if="isNumberDefault"
          :model-value="schema.props.defaultValue"
          placeholder="默认值"
          @change="val => updateProp('defaultValue', val)"
        />
        <el-switch
          v-else-if="isBooleanDefault"
          :model-value="schema.props.defaultValue"
          @change="val => updateProp('defaultValue', val)"
        />
      </el-form-item>

      <el-form-item v-if="schema.props?.size !== undefined" label="组件大小">
        <el-select
          :model-value="schema.props.size"
          @change="val => updateProp('size', val)"
          style="width: 100%"
        >
          <el-option label="大" value="large" />
          <el-option label="默认" value="default" />
          <el-option label="小" value="small" />
        </el-select>
      </el-form-item>

      <el-form-item v-if="schema.props?.required !== undefined" label="是否必填">
        <el-switch
          :model-value="schema.props.required"
          @change="val => updateProp('required', val)"
        />
      </el-form-item>

      <el-form-item v-if="schema.props?.disabled !== undefined" label="是否禁用">
        <el-switch
          :model-value="schema.props.disabled"
          @change="val => updateProp('disabled', val)"
        />
      </el-form-item>

      <el-form-item v-if="schema.props?.readonly !== undefined" label="是否只读">
        <el-switch
          :model-value="schema.props.readonly"
          @change="val => updateProp('readonly', val)"
        />
      </el-form-item>

      <el-form-item v-if="schema.props?.clearable !== undefined" label="可清空">
        <el-switch
          :model-value="schema.props.clearable"
          @change="val => updateProp('clearable', val)"
        />
      </el-form-item>

      <el-divider v-if="schema.type === 'input' || schema.type === 'textarea'" />

      <template v-if="schema.type === 'input' || schema.type === 'textarea' || schema.type === 'password'">
        <el-form-item label="最大长度">
          <el-input-number
            :model-value="schema.props.maxlength"
            :min="0"
            placeholder="不限制"
            @change="val => updateProp('maxlength', val)"
          />
        </el-form-item>
        <el-form-item label="显示字数">
          <el-switch
            :model-value="schema.props.showWordLimit"
            @change="val => updateProp('showWordLimit', val)"
          />
        </el-form-item>
      </template>

      <el-divider v-if="schema.type === 'textarea'" />

      <el-form-item v-if="schema.type === 'textarea'" label="行数">
        <el-input-number
          :model-value="schema.props.rows"
          :min="1"
          :max="20"
          @change="val => updateProp('rows', val)"
        />
      </el-form-item>

      <el-form-item v-if="schema.type === 'textarea'" label="自适应">
        <el-switch
          :model-value="schema.props.autosize"
          @change="val => updateProp('autosize', val)"
        />
      </el-form-item>

      <el-divider v-if="schema.type === 'number'" />

      <template v-if="schema.type === 'number'">
        <el-form-item label="最小值">
          <el-input-number
            :model-value="schema.props.min"
            placeholder="不限制"
            @change="val => updateProp('min', val)"
          />
        </el-form-item>
        <el-form-item label="最大值">
          <el-input-number
            :model-value="schema.props.max"
            placeholder="不限制"
            @change="val => updateProp('max', val)"
          />
        </el-form-item>
        <el-form-item label="步长">
          <el-input-number
            :model-value="schema.props.step"
            :min="1"
            @change="val => updateProp('step', val)"
          />
        </el-form-item>
        <el-form-item label="精度">
          <el-input-number
            :model-value="schema.props.precision"
            :min="0"
            :max="10"
            placeholder="不限制"
            @change="val => updateProp('precision', val)"
          />
        </el-form-item>
        <el-form-item label="控制按钮">
          <el-switch
            :model-value="schema.props.controls"
            @change="val => updateProp('controls', val)"
          />
        </el-form-item>
      </template>

      <el-divider v-if="schema.type === 'select' || schema.type === 'radio' || schema.type === 'checkbox'" />

      <el-form-item v-if="schema.type === 'select'" label="可多选">
        <el-switch
          :model-value="schema.props.multiple"
          @change="val => updateProp('multiple', val)"
        />
      </el-form-item>

      <el-form-item v-if="schema.type === 'select'" label="可搜索">
        <el-switch
          :model-value="schema.props.filterable"
          @change="val => updateProp('filterable', val)"
        />
      </el-form-item>

      <el-form-item v-if="schema.type === 'radio' || schema.type === 'checkbox'" label="排列方向">
        <el-radio-group
          :model-value="schema.props.direction"
          @change="val => updateProp('direction', val)"
        >
          <el-radio value="horizontal">水平</el-radio>
          <el-radio value="vertical">垂直</el-radio>
        </el-radio-group>
      </el-form-item>

      <el-form-item v-if="schema.type === 'radio' || schema.type === 'checkbox'" label="按钮样式">
        <el-switch
          :model-value="schema.props.buttonStyle"
          @change="val => updateProp('buttonStyle', val)"
        />
      </el-form-item>

      <el-divider v-if="schema.type === 'slider' || schema.type === 'rate'" />

      <template v-if="schema.type === 'slider'">
        <el-form-item label="最小值">
          <el-input-number
            :model-value="schema.props.min"
            @change="val => updateProp('min', val)"
          />
        </el-form-item>
        <el-form-item label="最大值">
          <el-input-number
            :model-value="schema.props.max"
            @change="val => updateProp('max', val)"
          />
        </el-form-item>
        <el-form-item label="显示输入框">
          <el-switch
            :model-value="schema.props.showInput"
            @change="val => updateProp('showInput', val)"
          />
        </el-form-item>
        <el-form-item label="显示间断点">
          <el-switch
            :model-value="schema.props.showStops"
            @change="val => updateProp('showStops', val)"
          />
        </el-form-item>
        <el-form-item label="范围选择">
          <el-switch
            :model-value="schema.props.range"
            @change="val => updateProp('range', val)"
          />
        </el-form-item>
      </template>

      <template v-if="schema.type === 'rate'">
        <el-form-item label="最大分值">
          <el-input-number
            :model-value="schema.props.max"
            :min="1"
            @change="val => updateProp('max', val)"
          />
        </el-form-item>
        <el-form-item label="允许半选">
          <el-switch
            :model-value="schema.props.allowHalf"
            @change="val => updateProp('allowHalf', val)"
          />
        </el-form-item>
        <el-form-item label="显示文本">
          <el-switch
            :model-value="schema.props.showText"
            @change="val => updateProp('showText', val)"
          />
        </el-form-item>
        <el-form-item label="显示分数">
          <el-switch
            :model-value="schema.props.showScore"
            @change="val => updateProp('showScore', val)"
          />
        </el-form-item>
      </template>
    </el-form>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { componentConfig } from '@/components/form/config'

const props = defineProps({
  schema: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['update'])

const isStringDefault = computed(() => {
  const val = props.schema.props?.defaultValue
  return typeof val === 'string' || val === '' || val === null
})

const isNumberDefault = computed(() => {
  const val = props.schema.props?.defaultValue
  return typeof val === 'number'
})

const isBooleanDefault = computed(() => {
  const val = props.schema.props?.defaultValue
  return typeof val === 'boolean'
})

function getComponentTypeName() {
  const config = componentConfig[props.schema.type]
  return config ? config.label : props.schema.type
}

function getComponentTypeTag() {
  const type = props.schema.type
  const basicTypes = ['input', 'textarea', 'number', 'password', 'select', 'radio', 'checkbox', 'switch', 'slider', 'rate']
  if (basicTypes.includes(type)) return 'primary'
  if (['subForm', 'table', 'group'].includes(type)) return 'success'
  if (['grid', 'tabs', 'collapse', 'card'].includes(type)) return 'warning'
  return 'info'
}

function updateProp(key, value) {
  emit('update', { [key]: value })
}
</script>

<style lang="scss" scoped>
.basic-props {
  :deep(.el-form-item) {
    margin-bottom: 16px;
  }

  :deep(.el-divider) {
    margin: 12px 0;
  }
}
</style>
