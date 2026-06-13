<template>
  <div class="style-props">
    <el-form label-width="80px" size="small">
      <el-divider content-position="left">布局样式</el-divider>

      <el-form-item label="宽度">
        <el-select
          :model-value="schema.props.widthType || 'full'"
          @change="handleWidthTypeChange"
          style="width: 100%"
        >
          <el-option label="铺满" value="full" />
          <el-option label="固定宽度" value="fixed" />
          <el-option label="百分比" value="percent" />
        </el-select>
      </el-form-item>

      <el-form-item v-if="schema.props.widthType === 'fixed'" label="宽度值(px)">
        <el-input-number
          :model-value="schema.props.width"
          :min="50"
          :max="1000"
          @change="val => updateProp('width', val)"
        />
      </el-form-item>

      <el-form-item v-if="schema.props.widthType === 'percent'" label="宽度(%)">
        <el-input-number
          :model-value="schema.props.widthPercent"
          :min="10"
          :max="100"
          @change="val => updateProp('widthPercent', val)"
        />
      </el-form-item>

      <el-form-item label="外边距">
        <el-input
          :value="schema.props.margin || ''"
          placeholder="如: 10px 0"
          @input="val => updateProp('margin', val)"
        />
      </el-form-item>

      <el-form-item label="内边距">
        <el-input
          :value="schema.props.padding || ''"
          placeholder="如: 10px"
          @input="val => updateProp('padding', val)"
        />
      </el-form-item>

      <el-divider content-position="left">文字样式</el-divider>

      <el-form-item label="字体大小">
        <el-input-number
          :model-value="schema.props.fontSize"
          :min="12"
          :max="36"
          placeholder="默认"
          @change="val => updateProp('fontSize', val)"
        />
      </el-form-item>

      <el-form-item label="字体粗细">
        <el-select
          :model-value="schema.props.fontWeight || 'normal'"
          @change="val => updateProp('fontWeight', val)"
          style="width: 100%"
        >
          <el-option label="正常" value="normal" />
          <el-option label="加粗" value="bold" />
          <el-option label="更细" value="lighter" />
        </el-select>
      </el-form-item>

      <el-form-item label="文字颜色">
        <el-color-picker
          :model-value="schema.props.color || '#303133'"
          @change="val => updateProp('color', val)"
        />
      </el-form-item>

      <el-form-item label="文字对齐">
        <el-radio-group
          :model-value="schema.props.textAlign || 'left'"
          @change="val => updateProp('textAlign', val)"
        >
          <el-radio value="left">左</el-radio>
          <el-radio value="center">中</el-radio>
          <el-radio value="right">右</el-radio>
        </el-radio-group>
      </el-form-item>

      <el-divider content-position="left">背景边框</el-divider>

      <el-form-item label="背景颜色">
        <el-color-picker
          :model-value="schema.props.backgroundColor"
          @change="val => updateProp('backgroundColor', val)"
          show-alpha
        />
      </el-form-item>

      <el-form-item label="边框样式">
        <el-select
          :model-value="schema.props.borderStyle || 'none'"
          @change="val => updateProp('borderStyle', val)"
          style="width: 100%"
        >
          <el-option label="无" value="none" />
          <el-option label="实线" value="solid" />
          <el-option label="虚线" value="dashed" />
          <el-option label="点线" value="dotted" />
        </el-select>
      </el-form-item>

      <el-form-item v-if="schema.props.borderStyle !== 'none'" label="边框宽度">
        <el-input-number
          :model-value="schema.props.borderWidth || 1"
          :min="1"
          :max="10"
          @change="val => updateProp('borderWidth', val)"
        />
      </el-form-item>

      <el-form-item v-if="schema.props.borderStyle !== 'none'" label="边框颜色">
        <el-color-picker
          :model-value="schema.props.borderColor || '#dcdfe6'"
          @change="val => updateProp('borderColor', val)"
        />
      </el-form-item>

      <el-form-item label="圆角">
        <el-input-number
          :model-value="schema.props.borderRadius || 0"
          :min="0"
          :max="50"
          @change="val => updateProp('borderRadius', val)"
        />
      </el-form-item>

      <el-divider content-position="left">标签样式</el-divider>

      <el-form-item label="标签宽度">
        <el-input-number
          :model-value="schema.props.labelWidth || 100"
          :min="50"
          :max="300"
          @change="val => updateProp('labelWidth', val)"
        />
      </el-form-item>

      <el-form-item label="标签位置">
        <el-radio-group
          :model-value="schema.props.labelPosition || 'right'"
          @change="val => updateProp('labelPosition', val)"
        >
          <el-radio value="left">左对齐</el-radio>
          <el-radio value="right">右对齐</el-radio>
          <el-radio value="top">顶部</el-radio>
        </el-radio-group>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup>
const props = defineProps({
  schema: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['update'])

function handleWidthTypeChange(val) {
  emit('update', { widthType: val })
}

function updateProp(key, value) {
  emit('update', { [key]: value })
}
</script>

<style lang="scss" scoped>
.style-props {
  :deep(.el-divider) {
    margin: 12px 0;
  }

  :deep(.el-form-item) {
    margin-bottom: 16px;
  }
}
</style>
