import { Router } from 'express';
import { z } from 'zod';
import { deductTicketForRide } from '../services/ticketService.js';
import { HttpError } from '../errors/HttpError.js';

export const ridesRouter = Router();

const deductSchema = z.object({
  driverId: z.string().uuid().optional()
});

ridesRouter.put('/:rideId/deduct-ticket', async (req, res, next) => {
  try {
    const params = z.object({ rideId: z.string().uuid() }).parse(req.params);
    const body = deductSchema.parse(req.body ?? {});
    const result = await deductTicketForRide(params.rideId, body.driverId);
    res.json({ rideId: params.rideId, ...result });
  } catch (error) {
    if (error instanceof z.ZodError) {
      next(new HttpError(400, 'Invalid payload', error.flatten()));
      return;
    }
    next(error);
  }
});
