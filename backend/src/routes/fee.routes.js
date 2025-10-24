import { Router } from 'express';
import Razorpay from 'razorpay';
import crypto from 'crypto';
import { body, validationResult } from 'express-validator';
import FeePayment from '../models/FeePayment.js';
import PDFDocument from 'pdfkit';
import dayjs from 'dayjs';
import { requireAdmin } from '../middleware/auth.js';

const router = Router();

let razorpay = null;
function getRazorpay() {
  if (razorpay) return razorpay;
  const key_id = process.env.RAZORPAY_KEY_ID;
  const key_secret = process.env.RAZORPAY_KEY_SECRET;
  if (!key_id || !key_secret) {
    const err = new Error('Payment gateway not configured');
    err.status = 500;
    throw err;
  }
  razorpay = new Razorpay({ key_id, key_secret });
  return razorpay;
}

router.post(
  '/order',
  body('amount').isInt({ min: 100 }),
  body('rollNo').isString().trim().notEmpty(),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const { amount, rollNo } = req.body;
    const order = await getRazorpay().orders.create({ amount, currency: 'INR', receipt: `fee_${rollNo}_${Date.now()}` });
    const payment = await FeePayment.create({ rollNo, amount: amount / 100, currency: 'INR', razorpayOrderId: order.id, status: 'created' });
    res.json({ orderId: order.id, amount: order.amount, currency: order.currency, paymentId: payment._id });
  }
);

router.post(
  '/verify',
  body('razorpay_order_id').isString(),
  body('razorpay_payment_id').isString(),
  body('razorpay_signature').isString(),
  body('paymentId').isString(),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, paymentId } = req.body;

    const expected = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    if (expected !== razorpay_signature) {
      await FeePayment.findByIdAndUpdate(paymentId, { status: 'failed' });
      return res.status(400).json({ error: 'Signature verification failed' });
    }

    const updated = await FeePayment.findByIdAndUpdate(
      paymentId,
      { status: 'paid', razorpayPaymentId: razorpay_payment_id, razorpaySignature: razorpay_signature, paidAt: new Date() },
      { new: true }
    );

    res.json({ ok: true, payment: updated });
  }
);

router.get('/receipt/:id.pdf', async (req, res) => {
  const payment = await FeePayment.findById(req.params.id);
  if (!payment) return res.status(404).json({ error: 'Not found' });

  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename="receipt_${payment.rollNo}.pdf"`);

  const doc = new PDFDocument({ size: 'A4', margin: 50 });
  doc.pipe(res);

  doc.fontSize(18).text('Shree Ramraj Memorial Public School', { align: 'center' });
  doc.moveDown(0.5);
  doc.fontSize(12).text('Payment Receipt', { align: 'center' });
  doc.moveDown(1);
  doc.fontSize(12).text(`Roll No: ${payment.rollNo}`);
  doc.text(`Amount: ₹${payment.amount.toFixed(2)}`);
  doc.text(`Status: ${payment.status}`);
  doc.text(`Date: ${dayjs(payment.paidAt || payment.createdAt).format('DD MMM YYYY HH:mm')}`);
  doc.text(`Txn ID: ${payment.razorpayPaymentId || 'N/A'}`);
  doc.moveDown(1);
  doc.text('Thank you for your payment!');

  doc.end();
});

// Admin: list recent payments
router.get('/admin/payments', requireAdmin, async (_req, res) => {
  const payments = await FeePayment.find().sort({ createdAt: -1 }).limit(500);
  res.json(payments);
});

export default router;
