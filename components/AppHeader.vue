<script setup lang="ts">
interface Props {
  title: string
  subtitle?: string
  buttonText?: string
}

defineProps<Props>()

const emit = defineEmits<{
  action: []
}>()
</script>

<template>
  <section class="mb-6 rounded-card border border-slate-200 bg-white p-6 shadow-card">
    <div class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div class="flex items-center gap-4">
        <div class="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-100 text-primary-600">
          <slot name="icon" />
        </div>

        <div>
          <h1 class="text-2xl font-bold text-slate-800">
            {{ title }}
          </h1>

          <p v-if="subtitle" class="mt-1 text-sm text-slate-500">
            {{ subtitle }}
          </p>
        </div>
      </div>

      <button v-if="buttonText"
        class="rounded-2xl bg-primary-600 px-6 py-3 text-white shadow-card transition hover:bg-primary-700"
        @click="emit('action')">
        {{ buttonText }}
      </button>
    </div>
  </section>
</template>