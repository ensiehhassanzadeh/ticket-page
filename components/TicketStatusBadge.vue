<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  status: number
  title: string
}

const props = defineProps<Props>()

import { TicketStatus } from '~/types/ticket'

const badgeClass = computed(() => {
  switch (props.status) {
    case TicketStatus.Waiting:
      return 'bg-amber-100 text-amber-700 ring-1 ring-amber-200'

    case TicketStatus.Reviewing:
      return 'bg-sky-100 text-sky-700 ring-1 ring-sky-200'

    case TicketStatus.Answered:
      return 'bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200'

    case TicketStatus.Closed:
      return 'bg-slate-100 text-slate-700 ring-1 ring-slate-200'

    default:
      return 'bg-slate-100 text-slate-700 ring-1 ring-slate-200'
  }
})
</script>

<template>
  <span
    class="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap"
    :class="badgeClass">
    {{ title }}
  </span>
</template>