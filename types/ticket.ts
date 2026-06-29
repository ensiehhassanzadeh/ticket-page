export enum TicketStatus {
  Waiting = 9,
  Reviewing = 10,
  Answered = 11,
  Closed = 12,
}

export interface Ticket {
  id: number
  title: string
  description: string

  fkDepartmentId: number
  departmentTitle: string

  fkStatusId: TicketStatus
  statusTitle: string

  fkPriorityId: number
  fkOrderId: number
  fkRegisterPersonId: number

  createDateTime: string
  modifiedDateTime: string

  persianCreateDate: string
  persianModifiedDateTime: string

  isActive: boolean
  isTrashed: boolean

  messages: unknown[]
}

export interface TicketLoadOption {
  Page: number
  PerPage: number
  Search?: string
  Status?: TicketStatus
  Id?: number
}

export interface TicketListData {
  items: Ticket[]
  page: number
  perPage: number
  total: number
  totalPages: number
}

export interface ApiResponse<T> {
  code: number
  isSuccess: boolean
  message: string
  customMessage: string
  errors: unknown
  traceId: string | null
  data: T
}

export type TicketListResponse = ApiResponse<TicketListData>
