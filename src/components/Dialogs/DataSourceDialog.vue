<template>
  <el-dialog
    :model-value="modelValue"
    title="数据源管理"
    width="800px"
    @update:model-value="handleClose"
  >
    <div class="data-source-dialog">
      <div class="ds-toolbar">
        <el-button type="primary" :icon="Plus" @click="handleAdd">
          新建数据源
        </el-button>
        <el-input
          v-model="searchKeyword"
          placeholder="搜索数据源"
          size="small"
          style="width: 200px"
          clearable
        >
          <template #prefix>
            <el-icon><Search /></el-icon>
          </template>
        </el-input>
      </div>

      <div class="ds-list">
        <el-table :data="filteredDataSources" style="width: 100%" size="small">
          <el-table-column prop="name" label="数据源名称" min-width="150" />
          <el-table-column label="类型" width="120">
            <template #default="{ row }">
              <el-tag :type="getTypeTag(row.type)" size="small">
                {{ getTypeLabel(row.type) }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="createdAt" label="创建时间" width="120" />
          <el-table-column label="操作" width="180" fixed="right">
            <template #default="{ row }">
              <el-button type="primary" size="small" text @click="handleEdit(row)">
                编辑
              </el-button>
              <el-button type="success" size="small" text @click="handleTest(row)">
                测试连接
              </el-button>
              <el-button type="danger" size="small" text @click="handleDelete(row)">
                删除
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>

    <el-dialog
      v-model="showForm"
      :title="editingDs ? '编辑数据源' : '新建数据源'"
      width="600px"
    >
      <el-form :model="dsForm" label-width="100px" size="small">
        <el-form-item label="数据源名称">
          <el-input v-model="dsForm.name" placeholder="请输入数据源名称" />
        </el-form-item>
        <el-form-item label="数据源类型">
          <el-select v-model="dsForm.type" style="width: 100%">
            <el-option label="Mock 数据" value="mock" />
            <el-option label="REST API" value="rest" />
            <el-option label="GraphQL" value="graphql" />
            <el-option label="SQL 直连" value="sql" />
          </el-select>
        </el-form-item>

        <template v-if="dsForm.type === 'rest'">
          <el-form-item label="基础URL">
            <el-input v-model="dsForm.baseUrl" placeholder="https://api.example.com" />
          </el-form-item>
          <el-form-item label="请求超时(ms)">
            <el-input-number v-model="dsForm.timeout" :min="1000" :max="60000" />
          </el-form-item>
        </template>

        <template v-if="dsForm.type === 'mock'">
          <el-form-item label="Mock 数据">
            <el-input
              type="textarea"
              v-model="dsForm.mockData"
              :rows="8"
              placeholder='{"key": "value"}'
            />
            <div class="tip">请输入 JSON 格式的 Mock 数据</div>
          </el-form-item>
        </template>

        <template v-if="dsForm.type === 'sql'">
          <el-form-item label="数据库类型">
            <el-select v-model="dsForm.dbType" style="width: 100%">
              <el-option label="MySQL" value="mysql" />
              <el-option label="PostgreSQL" value="postgresql" />
              <el-option label="Oracle" value="oracle" />
              <el-option label="SQL Server" value="sqlserver" />
            </el-select>
          </el-form-item>
          <el-form-item label="主机地址">
            <el-input v-model="dsForm.host" placeholder="localhost" />
          </el-form-item>
          <el-form-item label="端口">
            <el-input-number v-model="dsForm.port" :min="1" :max="65535" />
          </el-form-item>
          <el-form-item label="数据库名">
            <el-input v-model="dsForm.database" />
          </el-form-item>
          <el-form-item label="用户名">
            <el-input v-model="dsForm.username" />
          </el-form-item>
          <el-form-item label="密码">
            <el-input v-model="dsForm.password" type="password" show-password />
          </el-form-item>
        </template>
      </el-form>

      <template #footer>
        <el-button @click="showForm = false">取消</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
      </template>
    </el-dialog>
  </el-dialog>
</template>

<script setup>
import { ref, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus, Search } from '@element-plus/icons-vue'
import { useDataSourceStore } from '@/stores/dataSource'

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:modelValue'])

const dataSourceStore = useDataSourceStore()

const searchKeyword = ref('')
const showForm = ref(false)
const editingDs = ref(null)
const dsForm = ref({
  name: '',
  type: 'mock',
  baseUrl: '',
  timeout: 10000,
  mockData: '{}',
  dbType: 'mysql',
  host: 'localhost',
  port: 3306,
  database: '',
  username: '',
  password: ''
})

const filteredDataSources = computed(() => {
  if (!searchKeyword.value) return dataSourceStore.dataSources
  return dataSourceStore.dataSources.filter(ds =>
    ds.name.includes(searchKeyword.value)
  )
})

function getTypeLabel(type) {
  const map = {
    mock: 'Mock 数据',
    rest: 'REST API',
    graphql: 'GraphQL',
    sql: 'SQL 直连'
  }
  return map[type] || type
}

function getTypeTag(type) {
  const map = {
    mock: 'success',
    rest: 'primary',
    graphql: 'warning',
    sql: 'info'
  }
  return map[type] || 'info'
}

function handleClose(val) {
  emit('update:modelValue', val)
}

function handleAdd() {
  editingDs.value = null
  dsForm.value = {
    name: '',
    type: 'mock',
    baseUrl: '',
    timeout: 10000,
    mockData: '{}',
    dbType: 'mysql',
    host: 'localhost',
    port: 3306,
    database: '',
    username: '',
    password: ''
  }
  showForm.value = true
}

function handleEdit(ds) {
  editingDs.value = ds
  dsForm.value = {
    name: ds.name,
    type: ds.type,
    baseUrl: ds.config?.baseUrl || '',
    timeout: ds.config?.timeout || 10000,
    mockData: ds.config?.data ? JSON.stringify(ds.config.data, null, 2) : '{}',
    dbType: ds.config?.dbType || 'mysql',
    host: ds.config?.host || 'localhost',
    port: ds.config?.port || 3306,
    database: ds.config?.database || '',
    username: ds.config?.username || '',
    password: ds.config?.password || ''
  }
  showForm.value = true
}

function handleSave() {
  if (!dsForm.value.name) {
    ElMessage.warning('请输入数据源名称')
    return
  }

  const config = {}
  if (dsForm.value.type === 'rest') {
    config.baseUrl = dsForm.value.baseUrl
    config.timeout = dsForm.value.timeout
    config.headers = { 'Content-Type': 'application/json' }
  } else if (dsForm.value.type === 'mock') {
    try {
      config.data = JSON.parse(dsForm.value.mockData)
    } catch (e) {
      ElMessage.error('Mock 数据格式错误，请输入有效的 JSON')
      return
    }
  } else if (dsForm.value.type === 'sql') {
    config.dbType = dsForm.value.dbType
    config.host = dsForm.value.host
    config.port = dsForm.value.port
    config.database = dsForm.value.database
    config.username = dsForm.value.username
    config.password = dsForm.value.password
  }

  if (editingDs.value) {
    dataSourceStore.updateDataSource(editingDs.value.id, {
      name: dsForm.value.name,
      type: dsForm.value.type,
      config
    })
    ElMessage.success('更新成功')
  } else {
    dataSourceStore.addDataSource({
      name: dsForm.value.name,
      type: dsForm.value.type,
      config
    })
    ElMessage.success('创建成功')
  }

  showForm.value = false
}

function handleDelete(ds) {
  ElMessageBox.confirm(`确定要删除数据源「${ds.name}」吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    dataSourceStore.removeDataSource(ds.id)
    ElMessage.success('删除成功')
  }).catch(() => {})
}

function handleTest(ds) {
  if (ds.type === 'mock') {
    ElMessage.success('Mock 数据源连接成功')
  } else {
    ElMessage.info('连接测试功能开发中...')
  }
}
</script>

<style lang="scss" scoped>
.data-source-dialog {
  .ds-toolbar {
    display: flex;
    justify-content: space-between;
    margin-bottom: 12px;
  }

  .ds-list {
    max-height: 400px;
    overflow-y: auto;
  }

  .tip {
    font-size: 12px;
    color: #909399;
    margin-top: 4px;
  }
}
</style>
