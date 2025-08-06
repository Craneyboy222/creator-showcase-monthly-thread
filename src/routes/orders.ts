/* Order management routes */

import express, { Request, Response, NextFunction } from 'express';
import { checkSchema, validationResult } from 'express-validator';
import { verifyToken, isAdmin } from '../middleware/authMiddleware';
import { createOrder, getOrder, updateOrder, deleteOrder } from '../controllers/orderController';
import { Order } from '../models/Order';

const router = express.Router();

// Validation schema for order requests
const orderValidationSchema = checkSchema({
    productId: {
        in: ['body'],
        isInt: true,
        errorMessage: 'Product ID must be an integer.'
    },
    quantity: {
        in: ['body'],
        isInt: true,
        errorMessage: 'Quantity must be an integer.'
    },
    address: {
        in: ['body'],
        isString: true,
        errorMessage: 'Address must be a string.'
    }
});

// Error handling middleware
const handleError = (err: any, req: Request, res: Response, next: NextFunction) => {
    console.error(err);
    res.status(500).send({ error: 'Internal Server Error' });
};

// Route to create a new order
router.post('/', verifyToken, orderValidationSchema, async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    try {
        const order = await createOrder(req.body, req.user.id);
        res.status(201).json(order);
    } catch (err) {
        next(err);
    }
});

// Route to get an order by ID
router.get('/:id', verifyToken, async (req: Request, res: Response, next: NextFunction) => {
    try {
        const order = await getOrder(req.params.id, req.user.id);
        if (!order) {
            return res.status(404).send({ error: 'Order not found' });
        }
        res.json(order);
    } catch (err) {
        next(err);
    }
});

// Route to update an order
router.put('/:id', verifyToken, orderValidationSchema, async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    try {
        const updatedOrder = await updateOrder(req.params.id, req.body, req.user.id);
        if (!updatedOrder) {
            return res.status(404).send({ error: 'Order not found or not authorized' });
        }
        res.json(updatedOrder);
    } catch (err) {
        next(err);
    }
});

// Route to delete an order
router.delete('/:id', verifyToken, isAdmin, async (req: Request, res: Response, next: NextFunction) => {
    try {
        const success = await deleteOrder(req.params.id);
        if (!success) {
            return res.status(404).send({ error: 'Order not found or not authorized' });
        }
        res.status(204).send();
    } catch (err) {
        next(err);
    }
});

// Apply error handling middleware
router.use(handleError);

export default router;
