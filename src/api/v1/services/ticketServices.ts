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


export const getTicketUrgencyService = (id: number) => {
    //get the ticket
    const ticket = tickets.find((t) => t.id === id);
    if (!ticket) return undefined;

    //get todays date, and the date of the ticket
    const today = new Date().getTime();
    const created = new Date(ticket.createdAt).getTime();
    const numberOfDays = 3;
    //const numberOfDays = Math.floor((today - created) / (1000 * 60 * 60 * 24));

    //Set a the ticket's priority score
    let priorityScore = 0;
    if (ticket.priority === "critical") priorityScore = 50;
    else if (ticket.priority === "high") priorityScore = 30;
    else if (ticket.priority === "medium") priorityScore = 20; 
    else priorityScore = 10;

    //get the total score
    let totalScore = (numberOfDays * 3) + priorityScore;

    let level = ""

    //conditionals for setting the urgency level
   if (ticket.status === "resolved") {
        totalScore = 0;
        level = "Minimal. Ticket resolved.";
    } else if (totalScore >= 80) {
        level = "Critical. Immediate attention required.";
    } else if (totalScore >= 50) {
        level = "High urgency. Prioritize resolution."; 
    }else if (totalScore >= 30) {
        level = "Moderate. Schedule for attention.";
    }else {
        level = "Low urgency. Address when capacity allows.";
    }

    return {
        message: "Ticket urgency calculated",
        data: {
            id: ticket.id,
            title: ticket.title,
            description: ticket.description,
            priority: ticket.priority,
            status: ticket.status,
            createdAt: ticket.createdAt,
            ticketAge: numberOfDays,
            urgencyScore: totalScore,
            urgencyLevel: level
        }
    };
};
