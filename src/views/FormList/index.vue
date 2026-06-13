<template>
  <div class="form-list-page">
    <div class="page-header">
      <h1 class="page-title">表单管理</h1>
      <div class="header-actions">
        <el-input
          v-model="searchKeyword"
          placeholder="搜索表单"
          style="width: 240px"
          clearable
        >
          <template #prefix>
            <el-icon><Search /></el-icon>
          </template>
        </el-input>
        <el-button type="primary" :icon="Plus" @click="handleCreate">
          新建表单
        </el-button>
      </div>
    </div>

    <div class="page-content">
      <div class="filter-bar">
        <el-radio-group v-model="filterStatus" size="small">
          <el-radio-button value="all">全部</el-radio-button>
          <el-radio-button value="draft">草稿</el-radio-button>
          <el-radio-button value="testing">测试中</el-radio-button>
          <el-radio-button value="published">已发布</el-radio-button>
        </el-radio-group>
      </div>

      <div class="form-grid">
        <div
          v-for="form in filteredForms"
          :key="form.id"
          class="form-card"
          @click="handleOpen(form)"
        >
          <div class="card-header">
            <div class="form-icon">
              <el-icon><Document /></el-icon>
            </div>
            <el-tag
              :type="getStatusType(form.status)"
              size="small"
              effect="light"
            >
              {{ getStatusLabel(form.status) }}
            </el-tag>
          </div>
          <div class="card-body">
            <h3 class="form-title">{{ form.name }}</h3>
            <p class="form-desc">{{ form.description || '暂无描述' }}</p>
          </div>
          <div class="card-footer">
            <div class="form-meta">
              <span class="meta-item">
                <el-icon><User /></el-icon>
                {{ form.creator }}
              </span>
              <span class="meta-item">
                <el-icon><Clock /></el-icon>
                {{ form.updatedAt }}
              </span>
            </div>
            <div class="form-actions" @click.stop>
              <el-button
                type="primary"
                size="small"
                text
                :icon="Edit"
                @click="handleEdit(form)"
              >
                编辑
              </el-button>
              <el-button
                type="success"
                size="small"
                text
                :icon="View"
                @click="handlePreview(form)"
              >
                预览
              </el-button>
              <el-dropdown @command="cmd => handleMore(cmd, form)">
                <el-button size="small" text>
                  更多
                  <el-icon class="el-icon--right"><ArrowDown /></el-icon>
                </el-button>
                <template #dropdown>
                  <el-dropdown-menu>
                    <el-dropdown-item command="copy">复制</el-dropdown-item>
                    <el-dropdown-item command="export">导出</el-dropdown-item>
                    <el-dropdown-item command="data">数据管理</el-dropdown-item>
                    <el-dropdown-item command="delete" divided>删除</el-dropdown-item>
                  </el-dropdown-menu>
                </template>
              </el-dropdown>
            </div>
          </div>
        </div>

        <div v-if="filteredForms.length === 0" class="empty-state">
          <el-empty description="暂无表单数据">
            <el-button type="primary" @click="handleCreate">
              立即创建
            </el-button>
          </el-empty>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  Search, Plus, Document, User, Clock,
  Edit, View, ArrowDown
} from '@element-plus/icons-vue'

const router = useRouter()

const searchKeyword = ref('')
const filterStatus = ref('all')

const forms = ref([
  {
    id: 1,
    name: '请假申请单',
    description: '员工请假申请表单，包含事假、病假、年假等类型',
    status: 'published',
    creator: '张三',
    createdAt: '2024-01-01',
    updatedAt: '2024-02-15'
  },
  {
    id: 2,
    name: '报销申请表',
    description: '员工费用报销申请',
    status: 'testing',
    creator: '李四',
    createdAt: '2024-01-10',
    updatedAt: '2024-02-20'
  },
  {
    id: 3,
    name: '入职登记表',
    description: '新员工入职信息登记表',
    status: 'draft',
    creator: '王五',
    createdAt: '2024-02-01',
    updatedAt: '2024-02-25'
  },
  {
    id: 4,
    name: '采购申请单',
    description: '物品采购申请审批流程',
    status: 'published',
    creator: '赵六',
    createdAt: '2024-01-15',
    updatedAt: '2024-02-10'
  },
  {
    id: 5,
    name: '绩效考核表',
    description: '员工季度绩效考核评估表',
    status: 'testing',
    creator: '钱七',
    createdAt: '2024-02-05',
    updatedAt: '2024-02-28'
  },
  {
    id: 6,
    name: '会议室预约',
    description: '公司会议室预约登记',
    status: 'published',
    creator: '孙八',
    createdAt: '2024-01-20',
    updatedAt: '2024-02-05'
  }
])

const filteredForms = computed(() => {
  let result = forms.value

  if (filterStatus.value !== 'all') {
    result = result.filter(f => f.status === filterStatus.value)
  }

  if (searchKeyword.value) {
    result = result.filter(f =>
      f.name.includes(searchKeyword.value) ||
      f.description.includes(searchKeyword.value)
    )
  }

  return result
})

function getStatusType(status) {
  const map = {
    draft: 'info',
    testing: 'warning',
    published: 'success',
    archived: 'info'
  }
  return map[status] || 'info'
}

function getStatusLabel(status) {
  const map = {
    draft: '草稿',
    testing: '测试中',
    published: '已发布',
    archived: '已归档'
  }
  return map[status] || status
}

function handleCreate() {
  router.push('/designer')
}

function handleEdit(form) {
  router.push('/designer')
}

function handlePreview(form) {
  router.push('/preview')
}

function handleOpen(form) {
  handleEdit(form)
}

function handleMore(command, form) {
  switch (command) {
    case 'copy':
      ElMessage.success('复制成功')
      break
    case 'export':
      ElMessage.success('导出成功')
      break
    case 'data':
      ElMessage.info('数据管理功能开发中...')
      break
    case 'delete':
      ElMessageBox.confirm(`确定删除表单「${form.name}」吗？`, '提示', {
        type: 'warning',
        confirmButtonText: '删除',
        cancelButtonText: '取消'
      }).then(() => {
        const index = forms.value.findIndex(f => f.id === form.id)
        if (index !== -1) {
          forms.value.splice(index, 1)
        }
        ElMessage.success('删除成功')
      }).catch(() => {})
      break
  }
}
</script>

<style lang="scss" scoped>
.form-list-page {
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f5f7fa;

  .page-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20px 32px;
    background: #fff;
    border-bottom: 1px solid #e4e7ed;

    .page-title {
      font-size: 22px;
      font-weight: 600;
      color: #303133;
      margin: 0;
    }

    .header-actions {
      display: flex;
      gap: 12px;
    }
  }

  .page-content {
    flex: 1;
    overflow: auto;
    padding: 24px 32px;

    .filter-bar {
      margin-bottom: 20px;
    }

    .form-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 20px;
    }

    .form-card {
      background: #fff;
      border-radius: 12px;
      border: 1px solid #e4e7ed;
      overflow: hidden;
      cursor: pointer;
      transition: all 0.3s;

      &:hover {
        transform: translateY(-4px);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
        border-color: #409eff;
      }

      .card-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        padding: 16px 20px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

        .form-icon {
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 10px;
          color: #fff;
          font-size: 24px;
        }
      }

      .card-body {
        padding: 16px 20px;

        .form-title {
          font-size: 16px;
          font-weight: 600;
          color: #303133;
          margin: 0 0 8px 0;
        }

        .form-desc {
          font-size: 13px;
          color: #909399;
          margin: 0;
          line-height: 1.5;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      }

      .card-footer {
        padding: 12px 20px;
        border-top: 1px solid #f0f0f0;

        .form-meta {
          display: flex;
          gap: 16px;
          margin-bottom: 8px;

          .meta-item {
            display: flex;
            align-items: center;
            gap: 4px;
            font-size: 12px;
            color: #909399;

            .el-icon {
              font-size: 14px;
            }
          }
        }

        .form-actions {
          display: flex;
          justify-content: flex-end;
        }
      }
    }

    .empty-state {
      grid-column: 1 / -1;
      padding: 60px 0;
    }
  }
}
</style>
