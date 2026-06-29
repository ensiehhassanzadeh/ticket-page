<script setup lang="ts">
const {
  tickets,
  page,
  totalPages,
  loading,
  error,
  loadTickets
} = useTickets()

onMounted(loadTickets)

const onPageChange = async (newPage: number) => {
  page.value = newPage

  await loadTickets()
}
</script>

<template>
  <AppHeader
    title="تیکت‌های پشتیبانی"
    subtitle="Support Tickets"
    button-text="ثبت تیکت جدید"
  >
    <template #icon>
      ...
    </template>
  </AppHeader>

  <div
    v-if="loading"
    class="rounded-3xl bg-white p-10 text-center"
  >
    در حال بارگذاری...
  </div>

  <div
    v-else-if="error"
    class="rounded-3xl bg-red-50 p-10 text-center text-red-600"
  >
    {{ error }}
  </div>

  <template v-else>
    <TicketTable
      :tickets="tickets"
    />

    <TicketPagination
      :page="page"
      :total-pages="totalPages"
      @change="onPageChange"
    />
  </template>
</template>