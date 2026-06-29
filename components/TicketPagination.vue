<script setup lang="ts">
const props = defineProps<{
  page: number
  totalPages: number
}>()

const emit = defineEmits<{
  change: [page: number]
}>()

const changePage = (page: number) => {
  if (page < 1 || page > props.totalPages)
    return

  emit('change', page)
}
</script>

<template>
  <div class="mt-6 flex items-center justify-between rounded-3xl border border-slate-200 bg-white px-6 py-4 shadow-sm">
    <button
      class="rounded-xl border px-4 py-2 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
      :disabled="page === 1" @click="changePage(page - 1)">
      قبلی
    </button>

    <div class="text-sm text-slate-600">
      صفحه

      <span class="font-bold">
        {{ page }}
      </span>

      از

      <span class="font-bold">
        {{ totalPages }}
      </span>
    </div>

    <button
      class="rounded-xl border px-4 py-2 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
      :disabled="page === totalPages" @click="changePage(page + 1)">
      بعدی
    </button>
  </div>
</template>