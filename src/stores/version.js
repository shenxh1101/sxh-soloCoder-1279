import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { cloneDeep } from 'lodash-es'

export const useVersionStore = defineStore('version', () => {
  const formId = ref('')
  const versions = ref([
    {
      id: 'v1',
      version: '1.0.0',
      status: 'published',
      environment: 'production',
      description: '初始版本',
      creator: '管理员',
      createdAt: '2024-01-01 10:00:00',
      schema: null
    },
    {
      id: 'v2',
      version: '1.1.0',
      status: 'testing',
      environment: 'test',
      description: '添加了新字段',
      creator: '管理员',
      createdAt: '2024-01-15 14:30:00',
      schema: null
    },
    {
      id: 'v3',
      version: '2.0.0-beta',
      status: 'draft',
      environment: 'development',
      description: '重构表单结构',
      creator: '管理员',
      createdAt: '2024-02-01 09:00:00',
      schema: null
    }
  ])

  const currentVersionId = ref('')
  const publishFlows = ref([
    {
      id: 'pf1',
      name: '标准发布流程',
      steps: [
        { id: 'dev', name: '开发环境', status: 'completed', assignee: '开发人员' },
        { id: 'test', name: '测试环境', status: 'pending', assignee: '测试人员' },
        { id: 'approval', name: '审批', status: 'pending', assignee: '项目经理' },
        { id: 'prod', name: '生产环境', status: 'pending', assignee: '运维人员' }
      ]
    }
  ])

  const statusMap = {
    draft: { label: '草稿', type: 'info' },
    testing: { label: '测试中', type: 'warning' },
    approved: { label: '已审批', type: 'success' },
    published: { label: '已发布', type: 'success' },
    archived: { label: '已归档', type: 'info' }
  }

  const currentVersion = computed(() =>
    versions.value.find(v => v.id === currentVersionId.value)
  )

  const publishedVersions = computed(() =>
    versions.value.filter(v => v.status === 'published')
  )

  function addVersion(versionData) {
    const newVersion = {
      id: 'v' + Date.now(),
      ...versionData,
      status: 'draft',
      environment: 'development',
      creator: '当前用户',
      createdAt: new Date().toLocaleString()
    }
    versions.value.unshift(newVersion)
    return newVersion
  }

  function updateVersion(id, updates) {
    const version = versions.value.find(v => v.id === id)
    if (version) {
      Object.assign(version, updates)
    }
  }

  function removeVersion(id) {
    const index = versions.value.findIndex(v => v.id === id)
    if (index !== -1) {
      versions.value.splice(index, 1)
    }
  }

  function publishToTest(versionId) {
    const version = versions.value.find(v => v.id === versionId)
    if (version) {
      version.status = 'testing'
      version.environment = 'test'
    }
  }

  function approveVersion(versionId) {
    const version = versions.value.find(v => v.id === versionId)
    if (version) {
      version.status = 'approved'
    }
  }

  function publishToProd(versionId) {
    const version = versions.value.find(v => v.id === versionId)
    if (version) {
      version.status = 'published'
      version.environment = 'production'
      version.publishedAt = new Date().toLocaleString()
    }
  }

  function rollbackVersion(versionId) {
    return cloneDeep(versions.value.find(v => v.id === versionId))
  }

  function getStatusInfo(status) {
    return statusMap[status] || { label: status, type: 'info' }
  }

  function setCurrentVersion(id) {
    currentVersionId.value = id
  }

  return {
    formId,
    versions,
    currentVersionId,
    currentVersion,
    publishedVersions,
    publishFlows,
    statusMap,
    addVersion,
    updateVersion,
    removeVersion,
    publishToTest,
    approveVersion,
    publishToProd,
    rollbackVersion,
    getStatusInfo,
    setCurrentVersion
  }
})
