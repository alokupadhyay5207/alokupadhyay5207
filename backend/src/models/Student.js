import mongoose from 'mongoose';

const StudentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    className: { type: String, required: true, trim: true },
    rollNo: { type: String, required: true, trim: true, index: true },
    dob: { type: String, required: true },
    guardian: { type: String, required: true, trim: true },
    contact: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

StudentSchema.index({ rollNo: 1, dob: 1 });

export default mongoose.model('Student', StudentSchema);
