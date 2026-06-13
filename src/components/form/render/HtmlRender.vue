<template>
  <div class="html-render" v-html="schema.props.content"></div>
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
.html-render {
  width: 100%;
  padding: 8px 0;
}
</style>
