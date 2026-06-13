<template>
  <el-dialog
    :model-value="modelValue"
    title="权限配置"
    width="700px"
    @update:model-value="handleClose"
  >
    <div class="permission-dialog">
      <el-tabs v-model="activeTab">
        <el-tab-pane label="角色管理" name="roles">
          <div class="role-list">
            <el-table :data="roles" style="width: 100%" size="small">
              <el-table-column prop="name" label="角色名称" width="120" />
              <el-table-column prop="code" label="角色编码" width="120" />
              <el-table-column prop="description" label="描述" />
              <el-table-column label="操作" width="120" fixed="right">
                <template #default="{ row }">
                  <el-button type="primary" size="small" text @click="editRole(row)">
                    编辑
                  </el-button>
                  <el-button type="danger" size="small" text @click="deleteRole(row)">
                    删除
                  </el-button>
                </template>
              </el-table-column>
            </el-table>
          </div>
        </el-tab-pane>

        <el-tab-pane label="表单权限" name="form-perms">
          <div class="form-perms">
            <h4>表单访问权限</h4>
            <el-checkbox-group v-model="formPerms">
              <el-checkbox value="form:create">创建表单</el-checkbox>
              <el-checkbox value="form:edit">编辑表单</el-checkbox>
              <el-checkbox value="form:delete">删除表单</el-checkbox>
              <el-checkbox value="form:preview">预览表单</el-checkbox>
              <el-checkbox value="form:publish">发布表单</el-checkbox>
              <el-checkbox value="form:fill">填写表单</el-checkbox>
              <el-checkbox value="form:view">查看数据</el-checkbox>
              <el-checkbox value="form:export">导出数据</el-checkbox>
            </el-checkbox-group>

            <el-divider />

            <h4>角色权限分配</h4>
            <el-table :data="rolePerms" style="width: 100%" size="small">
              <el-table-column prop="roleName" label="角色" width="120" />
              <el-table-column label="可读">
                <template #default>
                  <el-checkbox />
                </template>
              </el-table-column>
              <el-table-column label="可写">
                <template #default>
                  <el-checkbox />
                </template>
              </el-table-column>
              <el-table-column label="可删除">
                <template #default>
                  <el-checkbox />
                </template>
              </el-table-column>
              <el-table-column label="可发布">
                <template #default>
                  <el-checkbox />
                </template>
              </el-table-column>
            </el-table>
          </div>
        </el-tab-pane>

        <el-tab-pane label="字段权限" name="field-perms">
          <div class="field-perms">
            <el-alert
              title="字段级权限控制"
              type="info"
              description="可对每个字段设置不同角色的读写权限"
              :closable="false"
              show-icon
              style="margin-bottom: 16px"
            />
            <el-table :data="fieldPermsList" style="width: 100%" size="small">
              <el-table-column prop="fieldLabel" label="字段名称" width="150" />
              <el-table-column prop="fieldName" label="字段编码" width="150" />
              <el-table-column label="可见性">
                <template #default="{ row }">
                  <el-select v-model="row.visibility" size="small" style="width: 100px">
                    <el-option label="可见" value="visible" />
                    <el-option label="隐藏" value="hidden" />
                    <el-option label="脱敏" value="masked" />
                  </el-select>
                </template>
              </el-table-column>
              <el-table-column label="可编辑">
                <template #default="{ row }">
                  <el-switch v-model="row.editable" size="small" />
                </template>
              </el-table-column>
              <el-table-column label="可导出">
                <template #default="{ row }">
                  <el-switch v-model="row.exportable" size="small" />
                </template>
              </el-table-column>
            </el-table>
          </div>
        </el-tab-pane>

        <el-tab-pane label="数据权限" name="data-perms">
          <div class="data-perms">
            <h4>数据范围权限</h4>
            <el-radio-group v-model="dataScope">
              <el-radio value="all">全部数据</el-radio>
              <el-radio value="dept">本部门数据</el-radio>
              <el-radio value="deptAndChild">本部门及下级</el-radio>
              <el-radio value="self">仅本人数据</el-radio>
              <el-radio value="custom">自定义</el-radio>
            </el-radio-group>

            <el-divider />

            <h4>数据脱敏规则</h4>
            <el-form label-width="120px" size="small">
              <el-form-item label="手机号脱敏">
                <el-switch v-model="masking.phone" />
              </el-form-item>
              <el-form-item label="身份证脱敏">
                <el-switch v-model="masking.idCard" />
              </el-form-item>
              <el-form-item label="邮箱脱敏">
                <el-switch v-model="masking.email" />
              </el-form-item>
              <el-form-item label="姓名脱敏">
                <el-switch v-model="masking.name" />
              </el-form-item>
            </el-form>
          </div>
        </el-tab-pane>
      </el-tabs>
    </div>

    <template #footer>
      <el-button @click="handleClose(false)">取消</el-button>
      <el-button type="primary" @click="handleSave">保存</el-button>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { usePermissionStore } from '@/stores/permission'

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:modelValue'])

const permissionStore = usePermissionStore()

const activeTab = ref('roles')
const formPerms = ref(['form:create', 'form:edit', 'form:preview'])
const dataScope = ref('all')
const masking = ref({
  phone: true,
  idCard: true,
  email: false,
  name: false
})

const roles = computed(() => permissionStore.roles)

const rolePerms = ref([
  { roleName: '管理员', read: true, write: true, delete: true, publish: true },
  { roleName: '表单设计者', read: true, write: true, delete: false, publish: false },
  { roleName: '数据填报员', read: true, write: true, delete: false, publish: false },
  { roleName: '审批人', read: true, write: false, delete: false, publish: false },
  { roleName: '只读用户', read: true, write: false, delete: false, publish: false }
])

const fieldPermsList = ref([
  { fieldLabel: '姓名', fieldName: 'name', visibility: 'visible', editable: true, exportable: true },
  { fieldLabel: '手机号', fieldName: 'phone', visibility: 'masked', editable: true, exportable: false },
  { fieldLabel: '邮箱', fieldName: 'email', visibility: 'visible', editable: true, exportable: true },
  { fieldLabel: '身份证', fieldName: 'idCard', visibility: 'masked', editable: true, exportable: false },
  { fieldLabel: '部门', fieldName: 'dept', visibility: 'visible', editable: false, exportable: true }
])

function handleClose(val) {
  emit('update:modelValue', val)
}

function editRole(role) {
  ElMessage.info('编辑角色功能开发中...')
}

function deleteRole(role) {
  ElMessageBox.confirm(`确定删除角色「${role.name}」吗？`, '提示', {
    type: 'warning'
  }).then(() => {
    ElMessage.success('删除成功')
  }).catch(() => {})
}

function handleSave() {
  ElMessage.success('权限配置保存成功')
  handleClose(false)
}
</script>

<style lang="scss" scoped>
.permission-dialog {
  h4 {
    margin-bottom: 12px;
    font-size: 14px;
    font-weight: 600;
    color: #303133;
  }

  .role-list,
  .form-perms,
  .field-perms,
  .data-perms {
    min-height: 300px;
  }

  .form-perms {
    :deep(.el-checkbox-group) {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
    }
  }
}
</style>
