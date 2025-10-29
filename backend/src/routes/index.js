import { Router } from 'express';

import { healthController } from '../controllers/health.controller.js';

const router = Router();

router.get('/status', healthController.status);

export default router;
