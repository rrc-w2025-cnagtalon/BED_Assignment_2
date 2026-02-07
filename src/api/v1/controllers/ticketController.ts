import {Request, Response} from "express";
import {} from "../services/ticketServices"
import {HTTP_STATUS} from "../../../constants/httpConstants"

export const getAllTickets = (req: Request, res: Response) => {
    let result = getAllTickets()
    res.status(HTTP_STATUS.OK).json(result)
}