import mongoose from 'mongoose';

const FeePaymentSchema = new mongoose.Schema(
  {
    rollNo: { type: String, required: true, index: true },
    amount: { type: Number, required: true },
    currency: { type: String, default: 'INR' },
    razorpayOrderId: { type: String },
    razorpayPaymentId: { type: String },
    razorpaySignature: { type: String },
    status: { type: String, enum: ['created', 'paid', 'failed'], default: 'created' },
    paidAt: { type: Date },
  },
  { timestamps: true }
);

export default mongoose.model('FeePayment', FeePaymentSchema);
