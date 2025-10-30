import { Request, Response, NextFunction } from 'express';
import { HttpError } from '../errors/HttpError.js';

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  if (err instanceof HttpError) {
    const payload: Record<string, unknown> = {
      message: err.message
    };
    if (err.details) {
      payload.details = err.details;
    }
    res.status(err.status).json(payload);
    return;
  }

  console.error(err);
  res.status(500).json({ message: 'Internal server error' });
}
