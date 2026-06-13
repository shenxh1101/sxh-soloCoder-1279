import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    redirect: '/designer'
  },
  {
    path: '/designer',
    name: 'Designer',
    component: () => import('@/views/Designer/index.vue'),
    meta: { title: '表单设计器' }
  },
  {
    path: '/preview',
    name: 'Preview',
    component: () => import('@/views/Preview/index.vue'),
    meta: { title: '表单预览' }
  },
  {
    path: '/list',
    name: 'FormList',
    component: () => import('@/views/FormList/index.vue'),
    meta: { title: '表单列表' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  document.title = to.meta.title || '低代码表单设计器'
  next()
})

export default router
