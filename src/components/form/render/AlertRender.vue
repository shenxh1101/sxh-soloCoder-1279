<template>
  <div class="alert-render">
    <el-alert
      :title="schema.props.title"
      :type="schema.props.type || 'info'"
      :description="schema.props.description"
      :closable="schema.props.closable !== false"
      :show-icon="schema.props.showIcon !== false"
    />
  </div>
</template>

<script setup>
defineProps({
  schema: {
    type: Object,
    required: true
  },
  mode: {
    type: String,
    default: 'design'
  },
  formModel: {
    type: Object,
    default: () => ({})
  }
})

defineEmits(['select', 'add-component'])
</script>

<style lang="scss" scoped>
.alert-render {
  width: 100%;
  margin: 8px 0;
}
</style>
