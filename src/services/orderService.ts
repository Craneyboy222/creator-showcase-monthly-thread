import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import { Order, OrderItem } from '../types/orderTypes';
import { verifyToken } from '../middleware/auth';
import { logger } from '../utils/logger';
import { validateOrder, validateOrderItem } from '../validation/orderValidation';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

export const createOrder = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user.id;
    const { items, totalAmount } = req.body;

    // Validate order details
    if (!validateOrder(items, totalAmount)) {
      return res.status(400).json({ error: 'Invalid order details' });
    }

    // Start a transaction
    await pool.query('BEGIN');

    // Insert order
    const orderResult = await pool.query(
      'INSERT INTO orders(user_id, total_amount, created_at) VALUES($1, $2, NOW()) RETURNING id',
      [userId, totalAmount]
    );
    const orderId = orderResult.rows[0].id;

    // Insert order items
    for (const item of items) {
      if (!validateOrderItem(item)) {
        throw new Error('Invalid order item');
      }
      await pool.query(
        'INSERT INTO order_items(order_id, product_id, quantity, price) VALUES($1, $2, $3, $4)',
        [orderId, item.productId, item.quantity, item.price]
      );
    }

    // Commit transaction
    await pool.query('COMMIT');

    res.status(201).json({ message: 'Order created successfully', orderId });
  } catch (error) {
    await pool.query('ROLLBACK');
    logger.error('Error creating order', error);
    next(error);
  }
};

export const getOrder = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user.id;
    const orderId = parseInt(req.params.id, 10);

    const orderResult = await pool.query(
      'SELECT * FROM orders WHERE id = $1 AND user_id = $2',
      [orderId, userId]
    );

    if (orderResult.rows.length === 0) {
      return res.status(404).json({ error: 'Order not found' });
    }

    const itemsResult = await pool.query(
      'SELECT * FROM order_items WHERE order_id = $1',
      [orderId]
    );

    const order: Order = {
      ...orderResult.rows[0],
      items: itemsResult.rows
    };

    res.status(200).json(order);
  } catch (error) {
    logger.error('Error fetching order', error);
    next(error);
  }
};

// Middleware for order authorization
export const authorizeOrder = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user.id;
    const orderId = parseInt(req.params.id, 10);

    const result = await pool.query(
      'SELECT * FROM orders WHERE id = $1 AND user_id = $2',
      [orderId, userId]
    );

    if (result.rows.length === 0) {
      return res.status(403).json({ error: 'Unauthorized access to order' });
    }

    next();
  } catch (error) {
    logger.error('Error authorizing order', error);
    next(error);
  }
};

// Middleware for verifying user token
export const authenticateOrderRequest = (req: Request, res: Response, next: NextFunction) => {
  verifyToken(req, res, next);
};

// Error handling middleware
export const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  res.status(500).json({ error: 'Internal server error' });
};
