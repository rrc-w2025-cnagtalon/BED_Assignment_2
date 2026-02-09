import {Request, Response} from "express";
import { getAllTicketsService, createTicketService, getTicketByIdService, deleteTicketService, updateTicketService, getTicketUrgencyService } from "../services/ticketServices"  
import {HTTP_STATUS} from "../../../constants/httpConstants"

export const getAllTickets = (req: Request, res: Response) => {
    let result = getAllTicketsService()
    res.status(HTTP_STATUS.OK).json(result)
};

export const getTicketById = (req: Request, res: Response) => {
    const id = parseInt(req.params.id)
    
    if (Number.isNaN(id)) {
        res.status(HTTP_STATUS.BAD_REQUEST).json({ 
            message: "ID must be convertible to a number" });
        return;
    }
    
    let result = getTicketByIdService(id)

    if (result === undefined) {
        res.status(HTTP_STATUS.NOT_FOUND).json({
            message: "Ticket not found"
        });
        return;
    }

    res.status(HTTP_STATUS.OK).json(result)
};

export const createTicket = (req: Request, res: Response) => {
    const {title, description, priority} = req.body

    //Check for missing title
    if (!title) {
        res.status(HTTP_STATUS.BAD_REQUEST).json({
            message: "Missing required field: title"
        });
        return;
    }

    //check for missing description
    if (!description) {
        res.status(HTTP_STATUS.BAD_REQUEST).json({
            message: "Missing required field: description"
        });
        return;
    }

    //CHeck for priority
    const validPriorities = ["critical", "high", "medium", "low"];
    if (!priority || !validPriorities.includes(priority)) {
        res.status(HTTP_STATUS.BAD_REQUEST).json({
            message: "Invalid priority. Must be one of: critical, high, medium, low"
        });
        return;
    }

    const newTicket = createTicketService(req.body);
    res.status(HTTP_STATUS.CREATED).json(newTicket)
};

export const deleteTicket = (req: Request, res: Response) => {
    const id = parseInt(req.params.id);

    //Check that it is a valid number
    if (Number.isNaN(id)) {
        res.status(HTTP_STATUS.BAD_REQUEST).json({ 
            message: "ID must be convertible to a number" });
        return;
    }

    const isDeleted = deleteTicketService(id);

    if (!isDeleted) {
        res.status(HTTP_STATUS.NOT_FOUND).json({
            message: "Ticket not found"
        });
        return;
    }

    res.status(HTTP_STATUS.NO_CONTENT).send()
};

export const updateTicket = (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    const { title, description, priority, status} = req.body;

    //Check that id entered is a valid number
    if (Number.isNaN(id)) {
        res.status(HTTP_STATUS.BAD_REQUEST).json({ 
            message: "ID must be convertible to a number" });
        return;
    }

    //Validate priority if it is given
    const validPriorities = ["critical", "high", "medium", "low"];
    if (priority && !validPriorities.includes(priority)) {
        res.status(HTTP_STATUS.BAD_REQUEST).json({
            message: "Invalid priority. Must be one of: critical, high, medium, low"
        });
        return;
    } 

    //validate status if it is given
    const validStatuses = ["open", "in-progress", "resolved"];
    if (status && !validStatuses.includes(status)) {
        res.status(HTTP_STATUS.BAD_REQUEST).json({ 
            message: "Invalid status. Must be one of: open, in-progress, resolved" 
        });
        return;
    }

    const updatedTicket = updateTicketService(id, req.body);

    if (!updatedTicket) {
        res.status(HTTP_STATUS.NOT_FOUND).json({ 
            message: "Ticket not found" });
        return;
    }

    res.status(HTTP_STATUS.OK).json(updatedTicket);
};

export const getTicketUrgency = (req: Request, res: Response) => {
    const id = parseInt(req.params.id);

    //ID validation
    if (Number.isNaN(id)) {
        res.status(HTTP_STATUS.BAD_REQUEST).json({ 
            message: "ID must be convertible to a number" 
        });
        return;
    }

    const result = getTicketUrgencyService(id);

    if (!result) {
        res.status(HTTP_STATUS.NOT_FOUND).json({ 
            message: "Ticket not found" 
        });
        return;
    }

    res.status(HTTP_STATUS.OK).json(result);
};
