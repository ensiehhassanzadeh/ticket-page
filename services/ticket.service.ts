import type { TicketListResponse, TicketLoadOption } from "../types/ticket";

class TicketService {
  getTickets(params: TicketLoadOption) {
    console.log('params: ', params)
    
    return $fetch<TicketListResponse>(
      "http://api.fixent.ir/api/Ticket/user-tickets",
      {
        method: "GET",
        query: params,
      },
    );
  }
}

export default new TicketService();
