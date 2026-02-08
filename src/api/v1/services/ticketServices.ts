/**
 * Represents the structure for a Ticket object.
 */
export interface Ticket {
    id: number,
    title: string,
    description: string,
    priority: string,
    status: string,
    createdAt: string
}

let tickets: Ticket[] = [];

/**
 * Returns all tickets
 */
export const getAllTicketsService = (): Ticket[] => {
    return tickets;
};

/**
 * Logic for creating a new ticket with auto-generated fields
 */
export const createTicketService = (ticketData: { title: string, description: string, priority: string }): Ticket => {
    const newTicket: Ticket = {
        id: tickets.length + 1,
        title: ticketData.title,
        description: ticketData.description,
        priority: ticketData.priority,
        status: "open",
        createdAt: new Date().toISOString()
    };

    tickets.push(newTicket);
    return newTicket; 
};

/**
 * Finds a ticket by its ID
 * Returns the ticket object if found, or undefined if not found
 */
export const getTicketByIdService = (id: number): Ticket | undefined => {
    return tickets.find((ticket) => ticket.id === id);
};