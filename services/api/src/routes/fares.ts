import { Router } from 'express';
import { z } from 'zod';
import { estimateFare } from '../services/fareService.js';
import { HttpError } from '../errors/HttpError.js';

export const faresRouter = Router();

const estimateSchema = z.object({
  time: z.string().optional(),
  km: z.coerce.number().nonnegative(),
  wait_min: z.coerce.number().nonnegative(),
  bags: z.coerce.number().int().nonnegative().default(0),
  from_airport: z
    .enum(['true', 'false'])
    .optional()
    .default('false')
});

faresRouter.get('/estimate', async (req, res, next) => {
  try {
    const parsed = estimateSchema.parse(req.query);
    const payload = await estimateFare({
      time: parsed.time,
      km: parsed.km,
      waitMinutes: parsed.wait_min,
      bags: parsed.bags,
      fromAirport: parsed.from_airport === 'true'
    });
    res.json(payload);
  } catch (error) {
    if (error instanceof z.ZodError) {
      next(new HttpError(400, 'Invalid query parameters', error.flatten()));
      return;
    }
    next(error);
  }
});
