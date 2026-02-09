import { Router } from "express";
import {getAllTickets, createTicket, getTicketById, deleteTicket, updateTicket, getTicketUrgency} from "../controllers/ticketController"

const router = Router();

//Define the routes 
router.get('/api/v1/tickets', getAllTickets);
router.get('/api/v1/tickets/:id', getTicketById);
router.post('/api/v1/tickets', createTicket);
router.put('/api/v1/tickets/:id', updateTicket);
router.delete('/api/v1/tickets/:id', deleteTicket);

router.get('/api/v1/tickets/:id/urgency', getTicketUrgency);

export default router;