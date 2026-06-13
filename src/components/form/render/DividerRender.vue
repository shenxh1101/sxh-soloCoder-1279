<template>
  <div class="divider-render">
    <el-divider
      :direction="schema.props.direction || 'horizontal'"
      :content-position="schema.props.contentPosition || 'center'"
    >
      <span v-if="schema.props.label">{{ schema.props.label }}</span>
    </el-divider>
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
.divider-render {
  width: 100%;
  margin: 8px 0;
}
</style>
