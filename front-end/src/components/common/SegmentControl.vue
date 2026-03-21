<template>
  <div class="inline-flex items-center gap-1">
    <button
      v-for="opt in options"
      :key="opt.value"
      @click="$emit('update:modelValue', opt.value)"
      class="px-3 py-1 text-xs font-sans tracking-wider transition-colors duration-150"
      :style="modelValue === opt.value
        ? 'background:#A63A32; color:#F5F0E6; border:1px solid #A63A32;'
        : 'background:transparent; color:#6E6255; border:1px solid #D9D2C5;'"
    >
      {{ opt.label }}
    </button>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  options: { label: string; value: string }[]
  modelValue: string
}>()
defineEmits(['update:modelValue'])
</script>
