import TicketService from "../services/ticket.service"
import type { Ticket } from '~/types/ticket'

export const useTickets = () => {
  const total = ref(0)
  const totalPages = ref(0)
  const tickets = ref<Ticket[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  const page = ref(1)
  const perPage = ref(20)
  const search = ref("")
  const status = ref<number>()

  const loadTickets = async () => {
    loading.value = true
    error.value = null

    try {
      const response = await TicketService.getTickets({
        Page: page.value,
        PerPage: perPage.value,
        Search: search.value || undefined,
        Status: status.value,
      })

      console.log(response)

      tickets.value = response.data.items
      total.value = response.data.total
      totalPages.value = response.data.totalPages
    } catch (err) {
      error.value = "خطا در دریافت اطلاعات"
      console.error(err)
    } finally {
      loading.value = false
    }
  }

  const onSearch = async () => {
    page.value = 1
    await loadTickets()
  }

  return {
    tickets,
    loading,
    error,
    page,
    perPage,
    total,
    totalPages,
    search,
    status,
    loadTickets,
    onSearch
  }
}
