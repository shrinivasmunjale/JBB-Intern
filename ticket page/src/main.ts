import "./style.css";

type TicketStatus = "Open" | "In Progress" | "Resolved";
type TicketPriority = "Low" | "Normal" | "High";

interface Ticket {
  id: string;
  subject: string;
  description: string;
  customer: string;
  category: string;
  status: TicketStatus;
  priority: TicketPriority;
  createdAt: string;
}

const ticketList = document.querySelector<HTMLUListElement>("#ticket-list");
const ticketMessage = document.querySelector<HTMLParagraphElement>("#ticket-message");
const ticketCount = document.querySelector<HTMLSpanElement>("#ticket-count");

function isTicket(value: unknown): value is Ticket {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const ticket = value as Record<string, unknown>;
  return (
    typeof ticket.id === "string" &&
    typeof ticket.subject === "string" &&
    typeof ticket.description === "string" &&
    typeof ticket.customer === "string" &&
    typeof ticket.category === "string" &&
    (ticket.status === "Open" ||
      ticket.status === "In Progress" ||
      ticket.status === "Resolved") &&
    (ticket.priority === "Low" ||
      ticket.priority === "Normal" ||
      ticket.priority === "High") &&
    typeof ticket.createdAt === "string"
  );
}

async function fetchTickets(): Promise<Ticket[]> {
  const response = await fetch("/tickets.json");
  if (!response.ok) {
    throw new Error(`Could not load tickets (${response.status}).`);
  }

  const data: unknown = await response.json();
  if (!Array.isArray(data) || !data.every(isTicket)) {
    throw new Error("The ticket data has an unexpected format.");
  }

  return data;
}

function formatDate(date: string): string {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

function createTicketCard(ticket: Ticket): HTMLLIElement {
  const item = document.createElement("li");
  item.className = "ticket-card";

  const topRow = document.createElement("div");
  topRow.className = "ticket-top";

  const ticketId = document.createElement("span");
  ticketId.className = "ticket-id";
  ticketId.textContent = ticket.id;

  const status = document.createElement("span");
  status.className = `badge status-${ticket.status.toLowerCase().replaceAll(" ", "-")}`;
  status.textContent = ticket.status;
  topRow.append(ticketId, status);

  const subject = document.createElement("h2");
  subject.className = "ticket-subject";
  subject.textContent = ticket.subject;

  const description = document.createElement("p");
  description.className = "ticket-description";
  description.textContent = ticket.description;

  const footer = document.createElement("div");
  footer.className = "ticket-footer";

  const customer = document.createElement("span");
  customer.textContent = ticket.customer;

  const details = document.createElement("span");
  details.className = "ticket-details";
  details.textContent = `${ticket.category} · ${ticket.priority} priority · ${formatDate(ticket.createdAt)}`;

  footer.append(customer, details);
  item.append(topRow, subject, description, footer);
  return item;
}

async function showTickets(): Promise<void> {
  if (!ticketList || !ticketMessage || !ticketCount) {
    throw new Error("The ticket page is missing a required element.");
  }

  try {
    const tickets = await fetchTickets();
    ticketList.replaceChildren(...tickets.map(createTicketCard));
    ticketCount.textContent = `${tickets.length} tickets`;
    ticketMessage.hidden = true;
  } catch (error) {
    ticketMessage.textContent =
      error instanceof Error ? error.message : "Something went wrong while loading tickets.";
    ticketCount.textContent = "Tickets unavailable";
  }
}

void showTickets();
