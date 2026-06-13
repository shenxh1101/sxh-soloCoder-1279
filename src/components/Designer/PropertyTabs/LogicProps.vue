<template>
  <div class="logic-props">
    <el-form label-width="80px" size="small">
      <el-divider content-position="left">条件显示</el-divider>

      <el-form-item label="显示条件">
        <el-switch
          :model-value="schema.props.conditionalShow"
          @change="val => updateProp('conditionalShow', val)"
        />
      </el-form-item>

      <div v-if="schema.props.conditionalShow" class="condition-config">
        <el-form-item label="控制字段">
          <el-select
            :model-value="schema.props.controllerField"
            placeholder="选择控制字段"
            filterable
            @change="val => updateProp('controllerField', val)"
            style="width: 100%"
          >
            <el-option
              v-for="field in fieldList"
              :key="field.field"
              :label="field.label"
              :value="field.field"
            />
          </el-select>
        </el-form-item>

        <el-form-item label="运算符">
          <el-select
            :model-value="schema.props.conditionOperator || '=='"
            @change="val => updateProp('conditionOperator', val)"
            style="width: 100%"
          >
            <el-option label="等于" value="==" />
            <el-option label="不等于" value="!=" />
            <el-option label="大于" value=">" />
            <el-option label="小于" value="<" />
            <el-option label="大于等于" value=">=" />
            <el-option label="小于等于" value="<=" />
            <el-option label="包含" value="includes" />
            <el-option label="不包含" value="notIncludes" />
            <el-option label="为空" value="empty" />
            <el-option label="不为空" value="notEmpty" />
          </el-select>
        </el-form-item>

        <el-form-item label="比较值">
          <el-input
            :value="schema.props.conditionValue"
            placeholder="条件值"
            @input="val => updateProp('conditionValue', val)"
          />
        </el-form-item>
      </div>

      <el-divider content-position="left">字段联动</el-divider>

      <el-form-item label="启用联动">
        <el-switch
          :model-value="schema.props.enableLinkage"
          @change="val => updateProp('enableLinkage', val)"
        />
      </el-form-item>

      <div v-if="schema.props.enableLinkage" class="linkage-config">
        <div
          v-for="(rule, index) in linkageRules"
          :key="index"
          class="linkage-rule"
        >
          <el-form-item :label="'规则 ' + (index + 1)">
            <el-button
              type="danger"
              size="small"
              text
              @click="removeLinkageRule(index)"
            >
              删除
            </el-button>
          </el-form-item>
          <el-form-item label="触发字段">
            <el-select
              :model-value="rule.triggerField"
              placeholder="选择触发字段"
              filterable
              @change="val => { rule.triggerField = val; updateLinkageRules() }"
              style="width: 100%"
            >
              <el-option
                v-for="field in fieldList"
                :key="field.field"
                :label="field.label"
                :value="field.field"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="联动动作">
            <el-select
              :model-value="rule.action"
              placeholder="选择动作"
              @change="val => { rule.action = val; updateLinkageRules() }"
              style="width: 100%"
            >
              <el-option label="设置值" value="setValue" />
              <el-option label="禁用/启用" value="setDisabled" />
              <el-option label="显示/隐藏" value="setVisible" />
              <el-option label="设置选项" value="setOptions" />
            </el-select>
          </el-form-item>
          <el-form-item label="联动值">
            <el-input
              :value="rule.value"
              placeholder="联动值或表达式"
              @input="val => { rule.value = val; updateLinkageRules() }"
            />
          </el-form-item>
        </div>
        <el-button
          type="primary"
          size="small"
          plain
          :icon="Plus"
          @click="addLinkageRule"
          style="width: 100%"
        >
          添加联动规则
        </el-button>
      </div>

      <el-divider content-position="left">计算公式</el-divider>

      <el-form-item label="启用计算">
        <el-switch
          :model-value="schema.props.enableCalculate"
          @change="val => updateProp('enableCalculate', val)"
        />
      </el-form-item>

      <el-form-item v-if="schema.props.enableCalculate" label="计算公式">
        <el-input
          type="textarea"
          :rows="3"
          :value="schema.props.calculateFormula"
          placeholder="如: field1 + field2 * 2"
          @input="val => updateProp('calculateFormula', val)"
        />
        <div class="tip">支持引用其他字段值，使用字段名引用</div>
      </el-form-item>

      <el-divider content-position="left">异步数据联动</el-divider>

      <el-form-item label="启用异步">
        <el-switch
          :model-value="schema.props.enableAsyncData"
          @change="val => updateProp('enableAsyncData', val)"
        />
      </el-form-item>

      <div v-if="schema.props.enableAsyncData" class="async-config">
        <el-form-item label="触发字段">
          <el-select
            :model-value="schema.props.asyncTriggerField"
            placeholder="选择触发字段"
            filterable
            @change="val => updateProp('asyncTriggerField', val)"
            style="width: 100%"
          >
            <el-option
              v-for="field in fieldList"
              :key="field.field"
              :label="field.label"
              :value="field.field"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="请求地址">
          <el-input
            :value="schema.props.asyncUrl"
            placeholder="/api/data"
            @input="val => updateProp('asyncUrl', val)"
          />
        </el-form-item>
        <el-form-item label="请求方式">
          <el-select
            :model-value="schema.props.asyncMethod || 'GET'"
            @change="val => updateProp('asyncMethod', val)"
            style="width: 100%"
          >
            <el-option label="GET" value="GET" />
            <el-option label="POST" value="POST" />
          </el-select>
        </el-form-item>
      </div>
    </el-form>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Plus } from '@element-plus/icons-vue'
import { useFormDesignerStore } from '@/stores/formDesigner'

const props = defineProps({
  schema: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['update'])

const formDesignerStore = useFormDesignerStore()

const fieldList = computed(() => {
  const fields = []
  collectFields(formDesignerStore.formSchema, fields)
  return fields.filter(f => f.field !== props.schema.props?.field)
})

function collectFields(schema, result) {
  if (schema.props && schema.props.field) {
    result.push({
      field: schema.props.field,
      label: schema.props.label || schema.props.field
    })
  }
  if (schema.children) {
    schema.children.forEach(child => collectFields(child, result))
  }
  if (schema.columns) {
    schema.columns.forEach(col => {
      if (col.children) {
        col.children.forEach(child => collectFields(child, result))
      }
    })
  }
  if (schema.tabs) {
    schema.tabs.forEach(tab => {
      if (tab.children) {
        tab.children.forEach(child => collectFields(child, result))
      }
    })
  }
  if (schema.panels) {
    schema.panels.forEach(panel => {
      if (panel.children) {
        panel.children.forEach(child => collectFields(child, result))
      }
    })
  }
}

const linkageRules = computed({
  get: () => props.schema.props?.linkageRules || [],
  set: () => {}
})

function addLinkageRule() {
  const rules = [...(props.schema.props?.linkageRules || []), {
    triggerField: '',
    action: 'setValue',
    value: ''
  }]
  emit('update', { linkageRules: rules })
}

function removeLinkageRule(index) {
  const rules = [...(props.schema.props?.linkageRules || [])]
  rules.splice(index, 1)
  emit('update', { linkageRules: rules })
}

function updateLinkageRules() {
  emit('update', { linkageRules: [...linkageRules.value] })
}

function updateProp(key, value) {
  emit('update', { [key]: value })
}
</script>

<style lang="scss" scoped>
.logic-props {
  .tip {
    font-size: 12px;
    color: #909399;
    margin-top: 4px;
  }

  .condition-config,
  .linkage-config,
  .async-config {
    padding: 8px;
    background: #f5f7fa;
    border-radius: 4px;
    margin-bottom: 8px;
  }

  .linkage-rule {
    padding: 8px;
    margin-bottom: 8px;
    background: #fff;
    border: 1px solid #e4e7ed;
    border-radius: 4px;
  }

  :deep(.el-divider) {
    margin: 12px 0;
  }

  :deep(.el-form-item) {
    margin-bottom: 12px;
  }
}
</style>
