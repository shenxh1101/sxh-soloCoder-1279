import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { cloneDeep, uniqueId } from 'lodash-es'
import { defaultFormSchema } from '@/components/form/config'

export const useFormDesignerStore = defineStore('formDesigner', () => {
  const formSchema = ref(cloneDeep(defaultFormSchema))
  const selectedId = ref('')
  const selectedPath = ref([])
  const historyStack = ref([])
  const historyIndex = ref(-1)
  const maxHistory = ref(50)

  const selectedComponent = computed(() => {
    if (!selectedId.value) return null
    return findComponentById(formSchema.value, selectedId.value)
  })

  const canUndo = computed(() => historyIndex.value > 0)
  const canRedo = computed(() => historyIndex.value < historyStack.value.length - 1)

  function findComponentById(schema, id) {
    if (schema.id === id) return schema
    if (schema.children) {
      for (const child of schema.children) {
        const found = findComponentById(child, id)
        if (found) return found
      }
    }
    if (schema.columns) {
      for (const col of schema.columns) {
        const found = findComponentById(col, id)
        if (found) return found
      }
    }
    return null
  }

  function findParentAndIndex(schema, id, parent = null, index = -1) {
    if (schema.id === id) return { parent, index, schema }
    if (schema.children) {
      for (let i = 0; i < schema.children.length; i++) {
        const result = findParentAndIndex(schema.children[i], id, schema, i)
        if (result) return result
      }
    }
    if (schema.columns) {
      for (let i = 0; i < schema.columns.length; i++) {
        const result = findParentAndIndex(schema.columns[i], id, schema, i)
        if (result) return result
      }
    }
    return null
  }

  function selectComponent(id) {
    selectedId.value = id
  }

  function addComponent(componentConfig, parentId = null, index = -1) {
    const newComponent = {
      ...cloneDeep(componentConfig),
      id: uniqueId('comp_'),
      props: { ...componentConfig.props },
      children: componentConfig.children ? [] : undefined
    }

    if (!parentId || parentId === formSchema.value.id) {
      if (index === -1) {
        formSchema.value.children.push(newComponent)
      } else {
        formSchema.value.children.splice(index, 0, newComponent)
      }
    } else {
      const parent = findComponentById(formSchema.value, parentId)
      if (parent && parent.children) {
        if (index === -1) {
          parent.children.push(newComponent)
        } else {
          parent.children.splice(index, 0, newComponent)
        }
      }
    }

    selectedId.value = newComponent.id
    saveHistory()
    return newComponent
  }

  function removeComponent(id) {
    const result = findParentAndIndex(formSchema.value, id)
    if (result && result.parent && result.index !== -1) {
      if (result.parent.children) {
        result.parent.children.splice(result.index, 1)
      } else if (result.parent.columns) {
        result.parent.columns.splice(result.index, 1)
      }
      selectedId.value = ''
      saveHistory()
    }
  }

  function moveComponent(fromId, toParentId, toIndex) {
    const fromResult = findParentAndIndex(formSchema.value, fromId)
    if (!fromResult || !fromResult.parent) return

    const component = fromResult.parent.children
      ? fromResult.parent.children.splice(fromResult.index, 1)[0]
      : fromResult.parent.columns.splice(fromResult.index, 1)[0]

    const toParent = findComponentById(formSchema.value, toParentId)
    if (toParent) {
      const list = toParent.children || toParent.columns
      if (list) {
        if (toIndex === -1 || toIndex >= list.length) {
          list.push(component)
        } else {
          list.splice(toIndex, 0, component)
        }
      }
    }

    saveHistory()
  }

  function copyComponent(id) {
    const component = findComponentById(formSchema.value, id)
    if (!component) return null

    const result = findParentAndIndex(formSchema.value, id)
    if (!result || !result.parent) return null

    const newComponent = cloneDeep(component)
    regenerateIds(newComponent)

    const list = result.parent.children || result.parent.columns
    if (list) {
      list.splice(result.index + 1, 0, newComponent)
      selectedId.value = newComponent.id
      saveHistory()
    }

    return newComponent
  }

  function regenerateIds(component) {
    component.id = uniqueId('comp_')
    if (component.children) {
      component.children.forEach(child => regenerateIds(child))
    }
    if (component.columns) {
      component.columns.forEach(col => regenerateIds(col))
    }
    if (component.props && component.props.field) {
      component.props.field = component.props.field + '_copy_' + Date.now().toString(36)
    }
  }

  function updateComponent(id, updates) {
    const component = findComponentById(formSchema.value, id)
    if (component) {
      Object.assign(component, updates)
      saveHistory()
    }
  }

  function updateComponentProps(id, propUpdates) {
    const component = findComponentById(formSchema.value, id)
    if (component && component.props) {
      Object.assign(component.props, propUpdates)
      saveHistory()
    }
  }

  function saveHistory() {
    const snapshot = cloneDeep(formSchema.value)
    if (historyIndex.value < historyStack.value.length - 1) {
      historyStack.value = historyStack.value.slice(0, historyIndex.value + 1)
    }
    historyStack.value.push(snapshot)
    if (historyStack.value.length > maxHistory.value) {
      historyStack.value.shift()
    } else {
      historyIndex.value++
    }
  }

  function undo() {
    if (canUndo.value) {
      historyIndex.value--
      formSchema.value = cloneDeep(historyStack.value[historyIndex.value])
    }
  }

  function redo() {
    if (canRedo.value) {
      historyIndex.value++
      formSchema.value = cloneDeep(historyStack.value[historyIndex.value])
    }
  }

  function initHistory() {
    historyStack.value = [cloneDeep(formSchema.value)]
    historyIndex.value = 0
  }

  function setFormSchema(schema) {
    formSchema.value = cloneDeep(schema)
    initHistory()
    selectedId.value = ''
  }

  function resetForm() {
    formSchema.value = cloneDeep(defaultFormSchema)
    initHistory()
    selectedId.value = ''
  }

  function getFormData() {
    const data = {}
    collectFields(formSchema.value, data)
    return data
  }

  function collectFields(schema, data) {
    if (schema.props && schema.props.field) {
      data[schema.props.field] = schema.props.defaultValue || ''
    }
    if (schema.children) {
      schema.children.forEach(child => collectFields(child, data))
    }
    if (schema.columns) {
      schema.columns.forEach(col => collectFields(col, data))
    }
  }

  initHistory()

  return {
    formSchema,
    selectedId,
    selectedComponent,
    canUndo,
    canRedo,
    selectComponent,
    addComponent,
    removeComponent,
    moveComponent,
    copyComponent,
    updateComponent,
    updateComponentProps,
    findComponentById,
    undo,
    redo,
    setFormSchema,
    resetForm,
    getFormData,
    saveHistory
  }
})
