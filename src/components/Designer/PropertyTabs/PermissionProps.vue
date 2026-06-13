<template>
  <div class="permission-props">
    <el-form label-width="80px" size="small">
      <el-divider content-position="left">字段权限</el-divider>

      <el-form-item label="可见性">
        <el-radio-group
          :model-value="schema.props.visibility || 'visible'"
          @change="val => updateProp('visibility', val)"
        >
          <el-radio value="visible">可见</el-radio>
          <el-radio value="hidden">隐藏</el-radio>
          <el-radio value="conditional">条件可见</el-radio>
        </el-radio-group>
      </el-form-item>

      <el-form-item v-if="schema.props.visibility === 'conditional'" label="可见条件">
        <el-input
          type="textarea"
          :rows="2"
          :value="schema.props.visibleCondition"
          placeholder="如: role == 'admin'"
          @input="val => updateProp('visibleCondition', val)"
        />
      </el-form-item>

      <el-form-item label="可编辑">
        <el-radio-group
          :model-value="schema.props.editable || 'editable'"
          @change="val => updateProp('editable', val)"
        >
          <el-radio value="editable">可编辑</el-radio>
          <el-radio value="readonly">只读</el-radio>
          <el-radio value="disabled">禁用</el-radio>
        </el-radio-group>
      </el-form-item>

      <el-divider content-position="left">角色权限</el-divider>

      <el-form-item label="可读角色">
        <el-select
          :model-value="schema.props.readRoles || []"
          multiple
          placeholder="选择可读角色"
          @change="val => updateProp('readRoles', val)"
          style="width: 100%"
        >
          <el-option
            v-for="role in roles"
            :key="role.id"
            :label="role.name"
            :value="role.code"
          />
        </el-select>
        <div class="tip">留空表示所有角色可读</div>
      </el-form-item>

      <el-form-item label="可写角色">
        <el-select
          :model-value="schema.props.writeRoles || []"
          multiple
          placeholder="选择可写角色"
          @change="val => updateProp('writeRoles', val)"
          style="width: 100%"
        >
          <el-option
            v-for="role in roles"
            :key="role.id"
            :label="role.name"
            :value="role.code"
          />
        </el-select>
        <div class="tip">留空表示所有角色可写</div>
      </el-form-item>

      <el-divider content-position="left">数据权限</el-divider>

      <el-form-item label="数据脱敏">
        <el-switch
          :model-value="schema.props.dataMasking"
          @change="val => updateProp('dataMasking', val)"
        />
      </el-form-item>

      <el-form-item v-if="schema.props.dataMasking" label="脱敏类型">
        <el-select
          :model-value="schema.props.maskingType || 'middle'"
          @change="val => updateProp('maskingType', val)"
          style="width: 100%"
        >
          <el-option label="全部脱敏" value="all" />
          <el-option label="中间脱敏" value="middle" />
          <el-option label="前脱敏" value="left" />
          <el-option label="后脱敏" value="right" />
        </el-select>
      </el-form-item>

      <el-form-item label="导出权限">
        <el-switch
          :model-value="schema.props.exportable !== false"
          @change="val => updateProp('exportable', val)"
        />
      </el-form-item>

      <el-divider content-position="left">水印设置</el-divider>

      <el-form-item label="启用水印">
        <el-switch
          :model-value="schema.props.watermark"
          @change="val => updateProp('watermark', val)"
        />
      </el-form-item>

      <el-form-item v-if="schema.props.watermark" label="水印文字">
        <el-input
          :value="schema.props.watermarkText"
          placeholder="水印文字"
          @input="val => updateProp('watermarkText', val)"
        />
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { usePermissionStore } from '@/stores/permission'

const props = defineProps({
  schema: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['update'])

const permissionStore = usePermissionStore()

const roles = computed(() => permissionStore.roles)

function updateProp(key, value) {
  emit('update', { [key]: value })
}
</script>

<style lang="scss" scoped>
.permission-props {
  .tip {
    font-size: 12px;
    color: #909399;
    margin-top: 4px;
  }

  :deep(.el-divider) {
    margin: 12px 0;
  }

  :deep(.el-form-item) {
    margin-bottom: 16px;
  }
}
</style>
