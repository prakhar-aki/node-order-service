const { body } = require('express-validator');

const itemValidator = [
  body('items').isArray({ min: 1 }).withMessage('At least one item is required'),
  body('items.*.sku').isString().trim().notEmpty(),
  body('items.*.name').isString().trim().notEmpty(),
  body('items.*.quantity').isInt({ min: 1 }),
  body('items.*.price').isFloat({ min: 0 }),
  body('items.*.discount').optional().isFloat({ min: 0 }),
];

const addressValidator = [
  body('address.shipping.line1').isString().notEmpty(),
  body('address.shipping.city').isString().notEmpty(),
  body('address.shipping.postalCode').isString().notEmpty(),
  body('address.shipping.country').isString().notEmpty(),
  body('address.billing').optional().isObject()
];

const customerValidator = [
  body('customer.name').isString().trim().notEmpty(),
  body('customer.email').isEmail(),
  body('customer.phone').optional().isString(),
  body('customer.customerId').optional().isString()
];

const paymentValidator = [
  body('payment.method').isIn(['card', 'cash', 'wallet', 'bank_transfer']),
  body('payment.transactionId').optional().isString(),
  body('payment.status').optional().isIn(['pending', 'authorized', 'captured', 'failed', 'refunded'])
];

const orderLevelValidator = [
  body('currency').optional().isString().isLength({ min: 3, max: 3 }),
  body('totalAmount').isFloat({ min: 0 })
];

module.exports = {
  createOrderValidation: [
    ...itemValidator,
    ...addressValidator,
    ...customerValidator,
    ...paymentValidator,
    ...orderLevelValidator
  ]
};
