const express = require('express');
const router = express.Router();
const { createOrder, getOrderById } = require('../controllers/orderController');
const { createOrderValidation } = require('../validators/orderValidator');

router.post('/', createOrderValidation, createOrder);
router.get('/:id', getOrderById);

module.exports = router;
