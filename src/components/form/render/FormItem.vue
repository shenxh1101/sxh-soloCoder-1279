<template>
  <div class="form-item-wrapper">
    <el-form-item
      v-if="showLabel"
      :label="schema.props.label"
      :required="schema.props.required"
      :prop="schema.props.field"
    >
      <component :is="componentType" v-bind="componentProps" />
    </el-form-item>
    <component
      v-else
      :is="componentType"
      v-bind="componentProps"
    />
  </div>
</template>

<script setup>
import { computed } from 'vue'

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

const showLabel = computed(() => {
  return props.schema.props && props.schema.props.label
})

const componentMap = {
  input: 'el-input',
  textarea: 'el-input',
  number: 'el-input-number',
  password: 'el-input',
  select: 'el-select',
  radio: 'el-radio-group',
  checkbox: 'el-checkbox-group',
  switch: 'el-switch',
  slider: 'el-slider',
  rate: 'el-rate',
  datePicker: 'el-date-picker',
  timePicker: 'el-time-picker',
  dateRange: 'el-date-picker',
  cascader: 'el-cascader',
  upload: 'el-upload',
  colorPicker: 'el-color-picker',
  treeSelect: 'el-tree-select',
  richText: 'div'
}

const componentType = computed(() => {
  return componentMap[props.schema.type] || 'el-input'
})

const componentProps = computed(() => {
  const p = props.schema.props || {}
  const baseProps = {
    size: p.size || 'default',
    disabled: p.disabled || false,
    clearable: p.clearable !== false,
    placeholder: p.placeholder || ''
  }

  switch (props.schema.type) {
    case 'input':
      return {
        ...baseProps,
        modelValue: p.defaultValue || '',
        maxlength: p.maxlength,
        'show-word-limit': p.showWordLimit,
        readonly: p.readonly
      }
    case 'textarea':
      return {
        ...baseProps,
        type: 'textarea',
        modelValue: p.defaultValue || '',
        rows: p.rows || 4,
        maxlength: p.maxlength,
        'show-word-limit': p.showWordLimit,
        autosize: p.autosize
      }
    case 'password':
      return {
        ...baseProps,
        type: 'password',
        modelValue: p.defaultValue || '',
        'show-password': p.showPassword,
        maxlength: p.maxlength
      }
    case 'number':
      return {
        ...baseProps,
        modelValue: p.defaultValue || 0,
        min: p.min,
        max: p.max,
        step: p.step || 1,
        precision: p.precision,
        controls: p.controls !== false
      }
    case 'select':
      return {
        ...baseProps,
        modelValue: p.defaultValue || '',
        multiple: p.multiple,
        filterable: p.filterable
      }
    case 'radio':
      return {
        ...baseProps,
        modelValue: p.defaultValue || ''
      }
    case 'checkbox':
      return {
        ...baseProps,
        modelValue: p.defaultValue || []
      }
    case 'switch':
      return {
        modelValue: p.defaultValue || false,
        'active-text': p.activeText,
        'inactive-text': p.inactiveText,
        disabled: p.disabled,
        size: p.size || 'default'
      }
    case 'slider':
      return {
        modelValue: p.defaultValue || 0,
        min: p.min || 0,
        max: p.max || 100,
        step: p.step || 1,
        'show-input': p.showInput,
        'show-stops': p.showStops,
        range: p.range,
        disabled: p.disabled
      }
    case 'rate':
      return {
        modelValue: p.defaultValue || 0,
        max: p.max || 5,
        'allow-half': p.allowHalf,
        'show-text': p.showText,
        'show-score': p.showScore,
        disabled: p.disabled
      }
    case 'datePicker':
      return {
        ...baseProps,
        type: p.dateType || 'date',
        modelValue: p.defaultValue || '',
        format: p.format || 'YYYY-MM-DD',
        'value-format': p.valueFormat || 'YYYY-MM-DD'
      }
    case 'timePicker':
      return {
        ...baseProps,
        modelValue: p.defaultValue || '',
        format: p.format || 'HH:mm:ss',
        'value-format': p.valueFormat || 'HH:mm:ss'
      }
    case 'dateRange':
      return {
        ...baseProps,
        type: p.dateType || 'daterange',
        modelValue: p.defaultValue || [],
        format: p.format || 'YYYY-MM-DD',
        'value-format': p.valueFormat || 'YYYY-MM-DD',
        'start-placeholder': p.placeholder,
        'end-placeholder': p.endPlaceholder
      }
    case 'cascader':
      return {
        ...baseProps,
        modelValue: p.defaultValue || [],
        options: p.options || [],
        filterable: p.filterable,
        props: {
          value: 'value',
          label: 'label',
          children: 'children'
        }
      }
    case 'upload':
      return {
        action: p.action || '/api/upload',
        multiple: p.multiple,
        'list-type': p.listType || 'text',
        drag: p.drag,
        'file-list': p.defaultValue || [],
        limit: p.limit
      }
    case 'colorPicker':
      return {
        modelValue: p.defaultValue || '#409EFF',
        'show-alpha': p.showAlpha,
        disabled: p.disabled,
        size: p.size || 'default'
      }
    case 'treeSelect':
      return {
        ...baseProps,
        modelValue: p.defaultValue || '',
        data: p.data || [],
        multiple: p.multiple,
        filterable: p.filterable
      }
    case 'richText':
      return {}
    default:
      return baseProps
  }
})
</script>

<style lang="scss" scoped>
.form-item-wrapper {
  width: 100%;
}
</style>
