import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useDataSourceStore = defineStore('dataSource', () => {
  const dataSources = ref([
    {
      id: 'ds_mock_1',
      name: 'Mock 示例数据',
      type: 'mock',
      config: {
        data: {
          users: [
            { id: 1, name: '张三', dept: '技术部' },
            { id: 2, name: '李四', dept: '产品部' },
            { id: 3, name: '王五', dept: '设计部' }
          ],
          departments: [
            { value: 'tech', label: '技术部' },
            { value: 'product', label: '产品部' },
            { value: 'design', label: '设计部' },
            { value: 'market', label: '市场部' }
          ]
        }
      },
      createdAt: '2024-01-01'
    },
    {
      id: 'ds_rest_1',
      name: 'REST API 示例',
      type: 'rest',
      config: {
        baseUrl: 'https://api.example.com',
        headers: {
          'Content-Type': 'application/json'
        },
        timeout: 10000
      },
      createdAt: '2024-01-02'
    }
  ])

  const activeDataSourceId = ref('')

  const activeDataSource = computed(() =>
    dataSources.value.find(ds => ds.id === activeDataSourceId.value)
  )

  function addDataSource(dataSource) {
    const newDs = {
      ...dataSource,
      id: 'ds_' + Date.now(),
      createdAt: new Date().toISOString().split('T')[0]
    }
    dataSources.value.push(newDs)
    return newDs
  }

  function updateDataSource(id, updates) {
    const ds = dataSources.value.find(d => d.id === id)
    if (ds) {
      Object.assign(ds, updates)
    }
  }

  function removeDataSource(id) {
    const index = dataSources.value.findIndex(d => d.id === id)
    if (index !== -1) {
      dataSources.value.splice(index, 1)
    }
  }

  function getDataSource(id) {
    return dataSources.value.find(d => d.id === id) || null
  }

  async function fetchData(dataSourceId, options = {}) {
    const ds = getDataSource(dataSourceId)
    if (!ds) return null

    switch (ds.type) {
      case 'mock':
        return fetchMockData(ds, options)
      case 'rest':
        return fetchRestData(ds, options)
      default:
        return null
    }
  }

  function fetchMockData(ds, options) {
    const { path } = options
    if (path && ds.config.data) {
      return ds.config.data[path] || null
    }
    return ds.config.data
  }

  async function fetchRestData(ds, options) {
    const { url, method = 'GET', params = {}, data = {} } = options
    const fullUrl = ds.config.baseUrl + (url || '')

    try {
      const response = await fetch(fullUrl, {
        method,
        headers: ds.config.headers || {},
        body: method !== 'GET' ? JSON.stringify(data) : undefined
      })
      return await response.json()
    } catch (error) {
      console.error('REST API 请求失败:', error)
      return null
    }
  }

  return {
    dataSources,
    activeDataSourceId,
    activeDataSource,
    addDataSource,
    updateDataSource,
    removeDataSource,
    getDataSource,
    fetchData
  }
})
