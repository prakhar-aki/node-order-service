const { validationResult } = require('express-validator');
const Order = require('../models/Order');
const { sendOrderConfirmation } = require('../services/emailService');

const createOrder = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400);
      return next(new Error(JSON.stringify({ errors: errors.array() })));
    }

    const payload = req.body;

    // Calculate total if not provided, as a safety net
    if (!payload.totalAmount || payload.totalAmount === 0) {
      payload.totalAmount = payload.items.reduce((sum, it) => {
        const net = Number(it.price) - Number(it.discount || 0);
        return sum + net * Number(it.quantity);
      }, 0);
    }

    payload.status = payload.payment?.status === 'captured' ? 'confirmed' : 'created';

    const order = new Order(payload);
    const saved = await order.save();

    // Send email confirmation (best-effort; log errors but don't block response)
    sendOrderConfirmation(saved).catch(err => {
      console.error('Email send failed:', err.message);
    });

    return res.status(201).json(saved);
  } catch (err) {
    return next(err);
  }
};

const getOrderById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const order = await Order.findOne({ $or: [{ orderId: id }, { _id: id }] });
    if (!order) {
      res.status(404);
      throw new Error('Order not found');
    }
    return res.json(order);
  } catch (err) {
    return next(err);
  }
};

module.exports = { createOrder, getOrderById };
