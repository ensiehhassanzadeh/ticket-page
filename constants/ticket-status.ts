import { TicketStatus } from '~/types/ticket'

export const ticketStatuses = [
  {
    label: 'همه',
    value: undefined
  },
  {
    label: 'در انتظار پاسخ',
    value: TicketStatus.Waiting
  },
  {
    label: 'در حال بررسی',
    value: TicketStatus.Reviewing
  },
  {
    label: 'پاسخ داده شده',
    value: TicketStatus.Answered
  },
  {
    label: 'بسته شده',
    value: TicketStatus.Closed
  }
]