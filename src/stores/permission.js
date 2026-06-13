import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const usePermissionStore = defineStore('permission', () => {
  const currentUser = ref({
    id: 1,
    name: '管理员',
    role: 'admin',
    permissions: ['form:create', 'form:edit', 'form:delete', 'form:publish', 'form:preview']
  })

  const roles = ref([
    { id: 1, name: '管理员', code: 'admin', description: '拥有所有权限' },
    { id: 2, name: '表单设计者', code: 'designer', description: '可以设计和编辑表单' },
    { id: 3, name: '数据填报员', code: 'filler', description: '只能填写和提交表单' },
    { id: 4, name: '审批人', code: 'approver', description: '可以审批表单数据' },
    { id: 5, name: '只读用户', code: 'viewer', description: '只能查看表单数据' }
  ])

  const fieldPermissions = ref({
    read: ['*'],
    write: ['*'],
    hidden: []
  })

  function hasPermission(permission) {
    if (currentUser.value.role === 'admin') return true
    return currentUser.value.permissions.includes(permission)
  }

  function hasFieldPermission(fieldName, action = 'read') {
    if (currentUser.value.role === 'admin') return true
    const perms = fieldPermissions.value[action] || []
    if (perms.includes('*')) return true
    return perms.includes(fieldName)
  }

  function setFieldPermission(action, fields) {
    if (fieldPermissions.value[action]) {
      fieldPermissions.value[action] = fields
    }
  }

  function checkRolePermission(roleCode, permission) {
    const rolePermsMap = {
      admin: ['*'],
      designer: ['form:create', 'form:edit', 'form:preview'],
      filler: ['form:fill', 'form:submit'],
      approver: ['form:approve', 'form:view'],
      viewer: ['form:view']
    }
    const perms = rolePermsMap[roleCode] || []
    if (perms.includes('*')) return true
    return perms.includes(permission)
  }

  function setCurrentUser(user) {
    currentUser.value = { ...currentUser.value, ...user }
  }

  return {
    currentUser,
    roles,
    fieldPermissions,
    hasPermission,
    hasFieldPermission,
    setFieldPermission,
    checkRolePermission,
    setCurrentUser
  }
})
