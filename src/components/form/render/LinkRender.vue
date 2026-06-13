<template>
  <div class="link-render">
    <el-link
      :type="schema.props.type || 'primary'"
      :underline="schema.props.underline !== false"
      :href="schema.props.href"
      :target="schema.props.target || '_blank'"
    >
      {{ schema.props.text }}
    </el-link>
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
.link-render {
  width: 100%;
  padding: 8px 0;
}
</style>
