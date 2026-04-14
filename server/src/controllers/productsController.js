import {
  createProduct,
  deleteProduct,
  findProductById,
  getProducts,
  updateProduct
} from '../services/productService.js';
import { AppError } from '../utils/appError.js';
import { sendSuccess } from '../utils/http.js';

export function getProductsController(req, res) {
  sendSuccess(res, getProducts(req.query));
}

export function getProductByIdController(req, res, next) {
  const product = findProductById(req.params.id);

  if (!product) {
    next(new AppError('Product not found.', 404));
    return;
  }

  sendSuccess(res, product);
}

export function createProductController(req, res) {
  sendSuccess(res, createProduct(req.body), 201);
}

export function updateProductController(req, res, next) {
  const product = updateProduct(req.params.id, req.body);

  if (!product) {
    next(new AppError('Product not found.', 404));
    return;
  }

  sendSuccess(res, product);
}

export function deleteProductController(req, res, next) {
  const removed = deleteProduct(req.params.id);

  if (!removed) {
    next(new AppError('Product not found.', 404));
    return;
  }

  sendSuccess(res, { id: req.params.id, deleted: true });
}
