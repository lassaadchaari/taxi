import { Router } from 'express';
import { faresRouter } from './fares.js';
import { ticketsRouter } from './tickets.js';
import { driversRouter } from './drivers.js';
import { ridesRouter } from './rides.js';
import { healthRouter } from './health.js';
import { realtimeRouter } from './realtime.js';

export const router = Router();

router.use('/health', healthRouter);
router.use('/fares', faresRouter);
router.use('/tickets', ticketsRouter);
router.use('/drivers', driversRouter);
router.use('/rides', ridesRouter);
router.use('/realtime', realtimeRouter);
