import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useTabsStore = defineStore('tabs', () => {
  const tabs = ref([])
  const activeTabId = ref('')
  const maxTabs = ref(10)

  const tabCount = computed(() => tabs.value.length)
  const canAddTab = computed(() => tabs.value.length < maxTabs.value)

  function addTab(tabData) {
    if (!canAddTab.value) {
      return null
    }

    const existTab = tabs.value.find(t => t.id === tabData.id)
    if (existTab) {
      activeTabId.value = tabData.id
      return existTab
    }

    const newTab = {
      id: tabData.id,
      title: tabData.title || '未命名表单',
      formSchema: tabData.formSchema || null,
      dirty: false,
      createdAt: Date.now()
    }

    tabs.value.push(newTab)
    activeTabId.value = newTab.id
    return newTab
  }

  function closeTab(id) {
    const index = tabs.value.findIndex(t => t.id === id)
    if (index === -1) return

    tabs.value.splice(index, 1)

    if (activeTabId.value === id) {
      if (tabs.value.length > 0) {
        activeTabId.value = tabs.value[Math.min(index, tabs.value.length - 1)].id
      } else {
        activeTabId.value = ''
      }
    }
  }

  function setActiveTab(id) {
    const tab = tabs.value.find(t => t.id === id)
    if (tab) {
      activeTabId.value = id
    }
  }

  function updateTab(id, updates) {
    const tab = tabs.value.find(t => t.id === id)
    if (tab) {
      Object.assign(tab, updates)
    }
  }

  function markDirty(id, dirty = true) {
    const tab = tabs.value.find(t => t.id === id)
    if (tab) {
      tab.dirty = dirty
    }
  }

  function getTab(id) {
    return tabs.value.find(t => t.id === id) || null
  }

  function closeAllTabs() {
    tabs.value = []
    activeTabId.value = ''
  }

  function closeOtherTabs(id) {
    tabs.value = tabs.value.filter(t => t.id === id)
    activeTabId.value = id
  }

  return {
    tabs,
    activeTabId,
    maxTabs,
    tabCount,
    canAddTab,
    addTab,
    closeTab,
    setActiveTab,
    updateTab,
    markDirty,
    getTab,
    closeAllTabs,
    closeOtherTabs
  }
})
