<template>
  <div class="image-render">
    <el-image
      :src="schema.props.src"
      :alt="schema.props.alt || ''"
      :style="{ width: (schema.props.width || 200) + 'px' }"
      :fit="schema.props.fit || 'contain'"
      :rounded="schema.props.rounded"
      preview-src-list="[]"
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
.image-render {
  width: 100%;
  padding: 8px 0;
}
</style>
