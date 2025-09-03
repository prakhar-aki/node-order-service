# Node Orders Service

Express-based microservice for creating and retrieving orders, storing them in MongoDB, and sending confirmation emails after capture.

## Features
- `POST /orders` to create an order
- `GET /orders/:id` to fetch by `orderId` (UUID) or Mongo `_id`
- MongoDB persistence (Mongoose)
- Nodemailer-based confirmation emails
- Robust validation (express-validator) and error handling
- Health check at `GET /health`

## Quickstart

1. **Clone & Install**
   ```bash
   npm install
   ```

2. **Configure Environment**
   Copy `.env.example` to `.env` and set values:
   ```bash
   cp .env.example .env
   ```

3. **Run**
   ```bash
   npm run dev
   ```
   Server runs on `http://localhost:3000` by default.

4. **Test Endpoints**
   - Create order:
     ```bash
     curl -X POST http://localhost:3000/orders \           -H "Content-Type: application/json" \           -d '{
         "customer": { "name": "Ada Lovelace", "email": "ada@example.com", "phone": "+971500000000", "customerId": "CUST-1" },
         "items": [
           { "sku": "SKU-1", "name": "Widget", "quantity": 2, "price": 49.99, "discount": 5 }
         ],
         "address": {
           "shipping": { "line1": "123 Main", "city": "Dubai", "postalCode": "00000", "country": "AE" }
         },
         "payment": { "method": "card", "transactionId": "TRX-123", "status": "captured" },
         "currency": "AED",
         "totalAmount": 0
       }'
     ```
   - Get order:
     ```bash
     curl http://localhost:3000/orders/<orderId or _id>
     ```

## Project Structure
```text
src/
  app.js
  server.js
  db/connection.js
  models/Order.js
  services/emailService.js
  middleware/errorHandler.js
  validators/orderValidator.js
  controllers/orderController.js
  routes/orderRoutes.js
```

## Notes
- If `totalAmount` in the request is `0` or missing, it will be computed from items.
- Email sending errors are logged but do not block order creation response.
- `orderId` is generated with UUID v4.

## License
MIT
