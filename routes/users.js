const express = require('express');
const router = express.Router();
const { body, param, validationResult } = require('express-validator');
const userController = require('../controllers/userController');

// In-memory data store (replace with database in production)
let users = [
  { id: 1, name: 'John Doe', email: 'john@example.com', age: 30 },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', age: 25 },
];

// Validation middleware
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// GET /api/users
router.get('/', userController.getAllUsers);

// GET /api/users/:id
router.get(
  '/:id',
  param('id').isInt().withMessage('ID must be an integer'),
  validate,
  userController.getUserById
);

// POST /api/users
router.post(
  '/',
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('age').optional().isInt({ min: 0 }).withMessage('Age must be a positive integer'),
  ],
  validate,
  userController.createUser
);

// PUT /api/users/:id
router.put(
  '/:id',
  [
    param('id').isInt().withMessage('ID must be an integer'),
    body('name').optional().trim().notEmpty(),
    body('email').optional().isEmail(),
    body('age').optional().isInt({ min: 0 }),
  ],
  validate,
  userController.updateUser
);

// DELETE /api/users/:id
router.delete(
  '/:id',
  param('id').isInt().withMessage('ID must be an integer'),
  validate,
  userController.deleteUser
);

module.exports = router;

