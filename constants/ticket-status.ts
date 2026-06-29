import { TicketStatus } from "../types/ticket";

export const TicketStatusLabel = {
  [TicketStatus.Waiting]: "در انتظار پاسخ",
  [TicketStatus.Reviewing]: "در حال بررسی",
  [TicketStatus.Answered]: "پاسخ داده شده",
  [TicketStatus.Closed]: "بسته شده",
}
