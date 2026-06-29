# Support Tickets - Nuxt 3 Technical Test

This project is a technical assessment built with **Nuxt 3**, **TypeScript**, and **Tailwind CSS**.

## Tech Stack

- Nuxt 3
- Vue 3
- TypeScript
- Tailwind CSS
- VueUse
- Fetch API

## Requirements

- Node.js >= 20
- npm >= 10

## Installation

```bash
npm install
```

## Run Development Server

```bash
npm run dev
```

The application will be available at:

```
http://localhost:3000
```

## Project Structure

```
components/
├── AppHeader.vue
├── TicketPagination.vue
├── TicketSearch.vue
├── TicketStatusBadge.vue
├── TicketStatusTabs.vue
└── TicketTable.vue

composables/
└── useTickets.ts

services/
└── ticket.service.ts

types/
└── ticket.ts

constants/
└── ticket-status.ts

pages/
└── user-tickets.vue
```

## API

API calls are encapsulated inside:

```
services/ticket.service.ts
```

Business logic and state management are handled in:

```
composables/useTickets.ts
```

## Features

- Display support tickets
- Server-side pagination
- Ticket search with debounce
- Filter tickets by status
- Loading state
- Error state
- Responsive layout
- Reusable status badge component
- Reusable filter tabs
- TypeScript support

## Technical Decisions

- API layer is separated from UI components.
- Business logic is handled inside a composable.
- Components are designed to be reusable and maintainable.
- TypeScript interfaces are used to avoid `any`.
- Tailwind CSS is used for styling and responsive design.

## Future Improvements

Given more time, the following improvements would be added:

- Skeleton loading
- Route query synchronization
- Unit tests
- Accessibility improvements
- Better mobile table layout
- Toast notifications
- Better error handling