import {Request, Response} from "express";
import { getAllTicketsService, getTicketByIdService } from "../services/ticketServices"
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
