<script setup lang="ts">
import type { Ticket } from '~/types/ticket'

defineProps<{
  tickets: Ticket[]
}>()

const badgeClass = (status: number) => {
  switch (status) {
    case 9:
      return 'bg-amber-100 text-amber-700'

    case 10:
      return 'bg-sky-100 text-sky-700'

    case 11:
      return 'bg-emerald-100 text-emerald-700'

    case 12:
      return 'bg-slate-200 text-slate-700'

    default:
      return 'bg-slate-100 text-slate-700'
  }
}
</script>

<template>
  <div class="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
    <div class="overflow-x-auto">
      <table class="min-w-full">
        <thead class="border-b bg-slate-100 tracking-wide font-bold">
          <tr>
            <th class="px-6 py-4 text-right text-sm font-semibold text-slate-500">
              شناسه
            </th>

            <th class="px-6 py-4 text-right text-sm font-semibold text-slate-500">
              موضوع
            </th>

            <th class="px-6 py-4 text-right text-sm font-semibold text-slate-500">
              دپارتمان
            </th>

            <th class="px-6 py-4 text-right text-sm font-semibold text-slate-500">
              وضعیت
            </th>

            <th class="px-6 py-4 text-right text-sm font-semibold text-slate-500 whitespace-nowrap">
              آخرین بروزرسانی
            </th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="ticket in tickets" :key="ticket.id" class="border-b border-slate-100 hover:bg-primary-50 hover:shadow-sm cursor-pointer transition-all duration-200">
            <td class="px-6 py-5 font-medium">
              #{{ ticket.id }}
            </td>

            <td class="px-6 py-5">
              <div class="font-semibold text-slate-800">
                {{ ticket.title }}
              </div>

              <div class="mt-1 line-clamp-1 text-sm leading-6 text-slate-500">
                {{ ticket.description }}
              </div>
            </td>

            <td class="px-6 py-5 text-slate-600">
              {{ ticket.departmentTitle }}
            </td>

            <td class="px-6 py-5">
              <TicketStatusBadge :status="ticket.fkStatusId" :title="ticket.statusTitle" />
            </td>

            <td class="px-6 py-5 text-slate-500">
              {{ ticket.persianModifiedDateTime }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>