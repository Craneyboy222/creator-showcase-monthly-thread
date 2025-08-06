import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { verifyJWT } from '../middleware/authMiddleware';
import { ProductService } from '../services/ProductService';
import { Product, User } from '../models';
import { logger } from '../utils/logger';

const router = express.Router();

// Helper function for error handling
const handleErrors = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    logger.error('Validation errors: ', errors.array());
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// GET /api/products - List all products
router.get('/', verifyJWT, async (req: Request, res: Response) => {
  try {
    const products = await ProductService.getAllProducts();
    res.json(products);
  } catch (error) {
    logger.error('Error fetching products: ', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// POST /api/products - Create a new product
router.post(
  '/',
  verifyJWT,
  body('name').isString().withMessage('Name is required'),
  body('description').isString().withMessage('Description is required'),
  body('price').isFloat({ gt: 0 }).withMessage('Price must be greater than zero'),
  handleErrors,
  async (req: Request, res: Response) => {
    try {
      const { name, description, price } = req.body;
      const userId = (req.user as User).id;
      const newProduct = await ProductService.createProduct({ name, description, price, userId });
      res.status(201).json(newProduct);
    } catch (error) {
      logger.error('Error creating product: ', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
);

// GET /api/products/:id - Get a specific product
router.get(
  '/:id',
  verifyJWT,
  param('id').isInt().withMessage('Product ID must be an integer'),
  handleErrors,
  async (req: Request, res: Response) => {
    try {
      const productId = parseInt(req.params.id, 10);
      const product = await ProductService.getProductById(productId);
      if (!product) {
        return res.status(404).json({ message: 'Product not found' });
      }
      res.json(product);
    } catch (error) {
      logger.error('Error fetching product: ', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
);

// PUT /api/products/:id - Update a product
router.put(
  '/:id',
  verifyJWT,
  param('id').isInt().withMessage('Product ID must be an integer'),
  body('name').optional().isString().withMessage('Name must be a string'),
  body('description').optional().isString().withMessage('Description must be a string'),
  body('price').optional().isFloat({ gt: 0 }).withMessage('Price must be greater than zero'),
  handleErrors,
  async (req: Request, res: Response) => {
    try {
      const productId = parseInt(req.params.id, 10);
      const updates = req.body;
      const updatedProduct = await ProductService.updateProduct(productId, updates);
      if (!updatedProduct) {
        return res.status(404).json({ message: 'Product not found' });
      }
      res.json(updatedProduct);
    } catch (error) {
      logger.error('Error updating product: ', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
);

// DELETE /api/products/:id - Delete a product
router.delete(
  '/:id',
  verifyJWT,
  param('id').isInt().withMessage('Product ID must be an integer'),
  handleErrors,
  async (req: Request, res: Response) => {
    try {
      const productId = parseInt(req.params.id, 10);
      const deleted = await ProductService.deleteProduct(productId);
      if (!deleted) {
        return res.status(404).json({ message: 'Product not found' });
      }
      res.status(204).send();
    } catch (error) {
      logger.error('Error deleting product: ', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
);

export default router;
