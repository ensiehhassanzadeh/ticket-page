<script setup lang="ts">
import { useDebounceFn } from '@vueuse/core'

const model = defineModel<string>({
  default: ''
})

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
  <div class="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
    <div class="relative">
      <input v-model="model" type="text" placeholder="جستجو در تیکت‌ها..."
        class="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 pr-11 text-sm transition-all duration-200 placeholder:text-slate-400 focus:border-primary-500 focus:bg-white focus:ring-4 focus:ring-primary-100">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"
        class="absolute right-4 top-1/2 size-5 -translate-y-1/2 text-slate-400 pointer-events-none">
        <path stroke-linecap="round" stroke-linejoin="round"
          d="m21 21-4.35-4.35m0 0A7.5 7.5 0 1 0 5.4 5.4a7.5 7.5 0 0 0 11.25 11.25Z" />
      </svg>
    </div>
  </div>
</template>