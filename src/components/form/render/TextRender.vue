<template>
  <div class="text-render" :style="textStyle">
    {{ schema.props.content }}
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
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

const textStyle = computed(() => ({
  fontSize: (props.schema.props.fontSize || 14) + 'px',
  fontWeight: props.schema.props.fontWeight || 'normal',
  color: props.schema.props.color || '#303133',
  textAlign: props.schema.props.align || 'left'
}))
</script>

<style lang="scss" scoped>
.text-render {
  width: 100%;
  padding: 8px 0;
  line-height: 1.5;
  word-break: break-word;
}
</style>
