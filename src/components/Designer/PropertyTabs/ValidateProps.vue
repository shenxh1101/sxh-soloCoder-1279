<template>
  <div class="validate-props">
    <el-form label-width="80px" size="small">
      <template v-if="isFieldComponent">
        <el-divider content-position="left">基础校验</el-divider>

        <el-form-item label="是否必填">
          <el-switch
            :model-value="schema.props.required"
            @change="val => updateProp('required', val)"
          />
        </el-form-item>

        <el-form-item label="错误提示">
          <el-input
            :value="schema.props.requiredMessage || '该字段为必填项'"
            placeholder="必填时的提示信息"
            @input="val => updateProp('requiredMessage', val)"
          />
        </el-form-item>

        <el-divider content-position="left">数据格式校验</el-divider>

        <el-form-item label="校验类型">
          <el-select
            :model-value="schema.props.validateType || ''"
            placeholder="选择校验类型"
            @change="handleValidateTypeChange"
            style="width: 100%"
            clearable
          >
            <el-option label="邮箱" value="email" />
            <el-option label="手机号" value="phone" />
            <el-option label="身份证号" value="idCard" />
            <el-option label="URL" value="url" />
            <el-option label="数字" value="number" />
            <el-option label="整数" value="integer" />
            <el-option label="正则表达式" value="regex" />
            <el-option label="自定义函数" value="custom" />
          </el-select>
        </el-form-item>

        <el-form-item v-if="schema.props.validateType === 'regex'" label="正则表达式">
          <el-input
            :value="schema.props.regexPattern"
            placeholder="如: ^[a-zA-Z]+$"
            @input="val => updateProp('regexPattern', val)"
          />
        </el-form-item>

        <el-form-item v-if="schema.props.validateType" label="错误提示">
          <el-input
            :value="schema.props.validateMessage"
            placeholder="校验不通过时的提示"
            @input="val => updateProp('validateMessage', val)"
          />
        </el-form-item>

        <el-divider content-position="left">长度校验</el-divider>

        <el-form-item label="最小长度">
          <el-input-number
            :model-value="schema.props.minLength"
            :min="0"
            placeholder="不限制"
            @change="val => updateProp('minLength', val)"
          />
        </el-form-item>

        <el-form-item label="最大长度">
          <el-input-number
            :model-value="schema.props.maxLength"
            :min="0"
            placeholder="不限制"
            @change="val => updateProp('maxLength', val)"
          />
        </el-form-item>

        <el-divider content-position="left">数值校验</el-divider>

        <el-form-item label="最小值">
          <el-input-number
            :model-value="schema.props.minValue"
            placeholder="不限制"
            @change="val => updateProp('minValue', val)"
          />
        </el-form-item>

        <el-form-item label="最大值">
          <el-input-number
            :model-value="schema.props.maxValue"
            placeholder="不限制"
            @change="val => updateProp('maxValue', val)"
          />
        </el-form-item>

        <el-divider content-position="left">自定义校验</el-divider>

        <el-form-item label="校验函数">
          <el-input
            type="textarea"
            :rows="6"
            :value="schema.props.validatorFunction"
            placeholder="function(value, formData) { return true }"
            @input="val => updateProp('validatorFunction', val)"
          />
          <div class="tip">返回 true 表示校验通过，返回字符串作为错误提示</div>
        </el-form-item>
      </template>

      <div v-else class="no-validate">
        <el-empty description="该组件不支持校验配置" :image-size="60" />
      </div>
    </el-form>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  schema: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['update'])

const isFieldComponent = computed(() => {
  const fieldTypes = [
    'input', 'textarea', 'number', 'password', 'select',
    'radio', 'checkbox', 'switch', 'slider', 'rate',
    'datePicker', 'timePicker', 'dateRange', 'cascader',
    'upload', 'richText', 'colorPicker', 'treeSelect',
    'subForm', 'table'
  ]
  return fieldTypes.includes(props.schema.type)
})

function handleValidateTypeChange(val) {
  emit('update', { validateType: val })
}

function updateProp(key, value) {
  emit('update', { [key]: value })
}
</script>

<style lang="scss" scoped>
.validate-props {
  .tip {
    font-size: 12px;
    color: #909399;
    margin-top: 4px;
  }

  .no-validate {
    padding: 40px 0;
  }

  :deep(.el-divider) {
    margin: 12px 0;
  }

  :deep(.el-form-item) {
    margin-bottom: 16px;
  }
}
</style>
