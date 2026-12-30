# Support tickets

A small TypeScript page that fetches and displays ten fictional support tickets.

## Run it

```powershell
npm install
npm run dev
```

Open the local address printed by Vite. To create a production build, run
`npm run build`.

## TypeScript concepts in this example

- `Ticket` describes the shape of one ticket. `TicketStatus` and
  `TicketPriority` are unions that limit their values to known options.
- `fetchTickets` is an async function that fetches JSON and returns
  `Promise<Ticket[]>`. It validates the unknown JSON before using it.
- `createTicketCard` turns one typed ticket into a page element, and
  `showTickets` fetches the tickets and renders the list.
