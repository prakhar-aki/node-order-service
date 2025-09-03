const mongoose = require('mongoose');
const { v4: uuidv4 } = require('uuid');

const AddressSchema = new mongoose.Schema({
  line1: { type: String, required: true },
  line2: { type: String },
  city: { type: String, required: true },
  state: { type: String },
  postalCode: { type: String, required: true },
  country: { type: String, required: true }
}, { _id: false });

const ItemSchema = new mongoose.Schema({
  sku: { type: String, required: true },
  name: { type: String, required: true },
  quantity: { type: Number, required: true, min: 1 },
  price: { type: Number, required: true, min: 0 },
  discount: { type: Number, default: 0, min: 0 }
}, { _id: false });

const PaymentSchema = new mongoose.Schema({
  method: { type: String, enum: ['card', 'cash', 'wallet', 'bank_transfer'], required: true },
  transactionId: { type: String },
  status: { type: String, enum: ['pending', 'authorized', 'captured', 'failed', 'refunded'], default: 'pending' }
}, { _id: false });

const CustomerSchema = new mongoose.Schema({
  customerId: { type: String },
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String }
}, { _id: false });

const OrderSchema = new mongoose.Schema({
  orderId: { type: String, unique: true, index: true },
  customer: { type: CustomerSchema, required: true },
  items: { type: [ItemSchema], required: true, validate: v => Array.isArray(v) && v.length > 0 },
  address: {
    shipping: { type: AddressSchema, required: true },
    billing: { type: AddressSchema }
  },
  payment: { type: PaymentSchema, required: true },
  totalAmount: { type: Number, required: true, min: 0 },
  currency: { type: String, default: 'USD' },
  status: { type: String, enum: ['created', 'confirmed', 'shipped', 'delivered', 'cancelled'], default: 'created' },
}, { timestamps: true });

// Ensure orderId is set
OrderSchema.pre('save', function(next) {
  if (!this.orderId) this.orderId = uuidv4();
  next();
});

module.exports = mongoose.model('Order', OrderSchema);
