<template>
  <div class="preview-page">
    <div class="preview-header">
      <div class="header-left">
        <el-button :icon="ArrowLeft" @click="goBack">
          返回设计
        </el-button>
        <span class="title">表单预览</span>
      </div>
      <div class="header-right">
        <el-radio-group v-model="deviceType" size="small" @change="handleDeviceChange">
          <el-radio-button value="pc">
            <el-icon><Monitor /></el-icon>
          </el-radio-button>
          <el-radio-button value="tablet">
            <el-icon><Notebook /></el-icon>
          </el-radio-button>
          <el-radio-button value="mobile">
            <el-icon><Iphone /></el-icon>
          </el-radio-button>
        </el-radio-group>
        <el-button :icon="RefreshRight" @click="handleReset">
          重置
        </el-button>
        <el-button type="primary" :icon="Check" @click="handleSubmit">
          提交
        </el-button>
      </div>
    </div>

    <div class="preview-body">
      <div class="preview-container" :class="[`device-${deviceType}`]">
        <div class="preview-device">
          <el-form
            ref="formRef"
            :model="formData"
            :label-width="formSchema.props.labelWidth || '100px'"
            :label-position="formSchema.props.labelPosition || 'right'"
            :size="formSchema.props.size || 'default'"
          >
            <FormRender
              :schema="formSchema"
              mode="preview"
              :form-model="formData"
            />
            <el-form-item v-if="hasSubmit">
              <el-button type="primary" @click="handleSubmit">提交</el-button>
              <el-button @click="handleReset">重置</el-button>
            </el-form-item>
          </el-form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { ElMessage } from 'element-plus'
import {
  ArrowLeft, Monitor, Notebook, Iphone,
  RefreshRight, Check
} from '@element-plus/icons-vue'
import { useRouter } from 'vue-router'
import { useFormDesignerStore } from '@/stores/formDesigner'
import FormRender from '@/components/form/FormRender.vue'

const router = useRouter()
const formDesignerStore = useFormDesignerStore()

const formRef = ref(null)
const deviceType = ref('pc')

const formSchema = computed(() => formDesignerStore.formSchema)

const formData = reactive({})

const hasSubmit = computed(() => true)

function initFormData() {
  function collectData(schema) {
    if (schema.props && schema.props.field) {
      formData[schema.props.field] = schema.props.defaultValue || ''
    }
    if (schema.children) {
      schema.children.forEach(child => collectData(child))
    }
    if (schema.columns) {
      schema.columns.forEach(col => {
        if (col.children) {
          col.children.forEach(child => collectData(child))
        }
      })
    }
    if (schema.tabs) {
      schema.tabs.forEach(tab => {
        if (tab.children) {
          tab.children.forEach(child => collectData(child))
        }
      })
    }
    if (schema.panels) {
      schema.panels.forEach(panel => {
        if (panel.children) {
          panel.children.forEach(child => collectData(child))
        }
      })
    }
  }
  collectData(formDesignerStore.formSchema)
}

function goBack() {
  router.push('/designer')
}

function handleDeviceChange() {
}

function handleReset() {
  initFormData()
  ElMessage.success('表单已重置')
}

function handleSubmit() {
  formRef.value?.validate((valid) => {
    if (valid) {
      console.log('表单数据:', formData)
      ElMessage.success('提交成功')
    } else {
      ElMessage.error('请填写必填项')
    }
  })
}

initFormData()
</script>

<style lang="scss" scoped>
.preview-page {
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f5f7fa;

  .preview-header {
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 20px;
    background: #fff;
    border-bottom: 1px solid #e4e7ed;

    .header-left {
      display: flex;
      align-items: center;
      gap: 16px;

      .title {
        font-size: 18px;
        font-weight: 600;
        color: #303133;
      }
    }

    .header-right {
      display: flex;
      align-items: center;
      gap: 12px;
    }
  }

  .preview-body {
    flex: 1;
    overflow: auto;
    padding: 24px;
    display: flex;
    justify-content: center;

    .preview-container {
      width: 100%;
      display: flex;
      justify-content: center;

      .preview-device {
        background: #fff;
        border-radius: 12px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
        padding: 32px;
        transition: all 0.3s;
      }

      &.device-pc .preview-device {
        width: 100%;
        max-width: 900px;
      }

      &.device-tablet .preview-device {
        width: 768px;
      }

      &.device-mobile .preview-device {
        width: 375px;
        border-radius: 30px;
        padding: 20px;
      }
    }
  }
}
</style>
