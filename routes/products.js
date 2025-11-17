const express = require('express');
const router = express.Router();
const { body, param, validationResult } = require('express-validator');
const productController = require('../controllers/productController');

// Validation middleware
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// GET /api/products
router.get('/', productController.getAllProducts);

// GET /api/products/:id
router.get(
  '/:id',
  param('id').isInt().withMessage('ID must be an integer'),
  validate,
  productController.getProductById
);

// POST /api/products
router.post(
  '/',
  [
    body('name').trim().notEmpty().withMessage('Product name is required'),
    body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
    body('description').optional().trim(),
    body('category').optional().trim(),
  ],
  validate,
  productController.createProduct
);

// PUT /api/products/:id
router.put(
  '/:id',
  [
    param('id').isInt().withMessage('ID must be an integer'),
    body('name').optional().trim().notEmpty(),
    body('price').optional().isFloat({ min: 0 }),
    body('description').optional().trim(),
    body('category').optional().trim(),
  ],
  validate,
  productController.updateProduct
);

// DELETE /api/products/:id
router.delete(
  '/:id',
  param('id').isInt().withMessage('ID must be an integer'),
  validate,
  productController.deleteProduct
);

module.exports = router;

