import { Router } from 'express';
import {
  createProductController,
  deleteProductController,
  getProductByIdController,
  getProductsController,
  updateProductController
} from '../controllers/productsController.js';
import { validateRequest } from '../middleware/validateRequest.js';

const router = Router();

function validateProductPayload(req) {
  const { name, description, category, price, stock } = req.body;

  if (!name?.trim()) return 'Product name is required.';
  if (!description?.trim()) return 'Product description is required.';
  if (!category?.trim()) return 'Product category is required.';
  if (Number.isNaN(Number(price)) || Number(price) < 0) {
    return 'Price must be a valid positive number.';
  }
  if (Number.isNaN(Number(stock)) || Number(stock) < 0) {
    return 'Stock must be a valid positive number.';
  }

  return '';
}

router.get('/', getProductsController);
router.get('/:id', getProductByIdController);
router.post('/', validateRequest(validateProductPayload), createProductController);
router.put('/:id', validateRequest(validateProductPayload), updateProductController);
router.delete('/:id', deleteProductController);

export default router;
