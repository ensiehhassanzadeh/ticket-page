<script setup lang="ts">
import { useDebounceFn } from '@vueuse/core';
import { ticketStatuses } from '~/constants/ticket-status'

const model = defineModel<number | undefined>()

const emit = defineEmits<{
  search: []
}>()

const debounceSearch = useDebounceFn(() => {
  emit('search')
}, 500)

watch(model, () => {
  debounceSearch()
})
</script>

<template>
  <div class="flex flex-wrap gap-2 justify-center">
    <button v-for="item in ticketStatuses" :key="item.label" class="rounded-xl border px-4 py-2 text-sm transition"
      :class="[
        model === item.value
          ? 'border-blue-600 bg-blue-600 text-white'
          : 'border-slate-200 bg-white hover:bg-slate-100'
      ]" @click="model = item.value">
      {{ item.label }}
    </button>
  </div>
</template>