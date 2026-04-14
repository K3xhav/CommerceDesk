import { Router } from 'express';
import { getUsersController } from '../controllers/usersController.js';

const router = Router();

router.get('/', getUsersController);

export default router;
