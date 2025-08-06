import { body, param } from 'express-validator';

export const registerValidation = [
  body('username').isString().isLength({ min: 5, max: 15 }),
  body('email').isEmail(),
  body('password').isLength({ min: 8 })
];

export const loginValidation = [
  body('email').isEmail(),
  body('password').isLength({ min: 8 })
];

export const postValidation = [
  body('title').isString().isLength({ min: 5, max: 100 }),
  body('description').isString().isLength({ min: 10 })
];

export const commentValidation = [
  body('content').isString().isLength({ min: 2, max: 500 })
];