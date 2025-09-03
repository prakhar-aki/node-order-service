const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 587),
  secure: String(process.env.SMTP_SECURE || 'false') === 'true',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

const sendOrderConfirmation = async (order) => {
  const from = process.env.EMAIL_FROM || 'no-reply@example.com';
  const to = order.customer.email;
  const subject = `Your order ${order.orderId} is confirmed`;

  const itemsHtml = order.items.map(it => (
    `<li>${it.quantity} × ${it.name} (${it.sku}) — ${(it.price - (it.discount || 0)).toFixed(2)} ${order.currency}</li>`
  )).join('');

  const html = `
    <div style="font-family:Arial,sans-serif">
      <h2>Thank you for your order!</h2>
      <p>Hi ${order.customer.name},</p>
      <p>Your order <strong>${order.orderId}</strong> has been captured.</p>
      <h3>Order Summary</h3>
      <ul>${itemsHtml}</ul>
      <p><strong>Total:</strong> ${order.totalAmount.toFixed(2)} ${order.currency}</p>
      <p>We’ll notify you when your items ship.</p>
    </div>
  `;

  await transporter.sendMail({ from, to, subject, html });
};

module.exports = { sendOrderConfirmation };
