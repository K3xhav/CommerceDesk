import {
  findOrderById,
  getOrders,
  updateOrderStatus
} from '../services/orderService.js';
import { AppError } from '../utils/appError.js';
import { sendSuccess } from '../utils/http.js';

export function getOrdersController(req, res) {
  sendSuccess(res, getOrders(req.query));
}

export function getOrderByIdController(req, res, next) {
  const order = findOrderById(req.params.id);

  if (!order) {
    next(new AppError('Order not found.', 404));
    return;
  }

  sendSuccess(res, order);
}

export function updateOrderStatusController(req, res, next) {
  const order = updateOrderStatus(req.params.id, req.body.status);

  if (!order) {
    next(new AppError('Order not found.', 404));
    return;
  }

  sendSuccess(res, order);
}
