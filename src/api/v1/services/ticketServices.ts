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

/**
 * Deletes a ticket by ID.
 * Returns true if deleted, false if the ticket wasn't found.
 */
export const deleteTicketService = (id: number): boolean => {
    const ticketToDeleteIndex = tickets.findIndex((t) => t.id === id);

    if (ticketToDeleteIndex === -1) {
        return false;
    }

    tickets.splice(ticketToDeleteIndex, 1);
    
    return true;
};

export const updateTicketService = (id: number, updatedTicket: Partial<Ticket>): Ticket | undefined => {
    //get the index of the ticket that is being updated
    const ticketToUpdate = tickets.findIndex((t) => t.id === id);

    if (ticketToUpdate === -1) {
        return undefined;
    }

    //get the current existing ticket's data
    const existingTicket = tickets[ticketToUpdate];

    //update the data, else keep teh old existing data
    existingTicket.title = updatedTicket.title || existingTicket.title;
    existingTicket.description = updatedTicket.description || existingTicket.description;
    existingTicket.priority = updatedTicket.priority || existingTicket.priority;
    existingTicket.status = updatedTicket.status || existingTicket.status;

    return existingTicket;
};