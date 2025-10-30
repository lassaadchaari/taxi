import { Router } from 'express';
import { z } from 'zod';
import { getDriverTicketBalance } from '../services/ticketService.js';
import { HttpError } from '../errors/HttpError.js';

export const driversRouter = Router();

const balanceSchema = z.object({
  driver_id: z.string().uuid()
});

driversRouter.get('/tickets-balance', async (req, res, next) => {
  try {
    const query = balanceSchema.parse(req.query);
    const balance = await getDriverTicketBalance(query.driver_id);
    res.json({ driverId: query.driver_id, balance });
  } catch (error) {
    if (error instanceof z.ZodError) {
      next(new HttpError(400, 'Invalid driver identifier', error.flatten()));
      return;
    }
    next(error);
  }
});
