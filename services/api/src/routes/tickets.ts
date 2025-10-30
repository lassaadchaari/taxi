import { Router } from 'express';
import { z } from 'zod';
import { purchaseTicketPack } from '../services/ticketService.js';
import { HttpError } from '../errors/HttpError.js';

export const ticketsRouter = Router();

const purchaseSchema = z.object({
  driverId: z.string().uuid(),
  packSize: z.coerce.number().refine((value) => [5, 10, 20].includes(value), {
    message: 'packSize must be one of 5, 10, or 20'
  })
});

ticketsRouter.post('/purchase', async (req, res, next) => {
  try {
    const body = purchaseSchema.parse(req.body);
    const ticket = await purchaseTicketPack(body.driverId, body.packSize);
    res.status(201).json(ticket);
  } catch (error) {
    if (error instanceof z.ZodError) {
      next(new HttpError(400, 'Invalid payload', error.flatten()));
      return;
    }
    next(error);
  }
});
