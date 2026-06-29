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
  <div class="flex flex-wrap justify-center items-center rounded-2xl bg-slate-100 p-1 transition-all duration-200">
    <button v-for="item in ticketStatuses" :key="item.label" class="rounded-xl px-4 py-2 text-sm m-1 border border-primary-100"
      :class="[
        model === item.value
          ? 'bg-white text-primary-600 shadow-sm font-semibold'
          : 'text-slate-600 hover:bg-white/70'
      ]" @click="model = item.value">
      {{ item.label }}
    </button>
  </div>
</template>