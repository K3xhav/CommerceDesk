import { Router } from 'express';
import {
  getOrderByIdController,
  getOrdersController,
  updateOrderStatusController
} from '../controllers/ordersController.js';
import { validateRequest } from '../middleware/validateRequest.js';
import { ORDER_STATUSES } from '../constants/orderStatus.js';

const router = Router();

function validateStatusPayload(req) {
  const { status } = req.body;

  if (!status) {
    return 'Status is required.';
  }

  if (!ORDER_STATUSES.includes(status)) {
    return `Status must be one of: ${ORDER_STATUSES.join(', ')}.`;
  }

  return '';
}

router.get('/', getOrdersController);
router.get('/:id', getOrderByIdController);
router.patch(
  '/:id/status',
  validateRequest(validateStatusPayload),
  updateOrderStatusController
);

export default router;
