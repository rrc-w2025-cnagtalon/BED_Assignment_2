/**
 * Represents the structure for a Ticket object.
 */
export interface Ticket {
    id: number,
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

