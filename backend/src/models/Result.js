import mongoose from 'mongoose';

const ResultSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    rollNo: { type: String, required: true, index: true },
    dob: { type: String, required: true },
    subjects: [
      {
        subject: { type: String, required: true },
        marks: { type: Number, required: true },
        grade: { type: String, required: true },
      },
    ],
    percentage: { type: Number, required: true },
  },
  { timestamps: true }
);

ResultSchema.index({ rollNo: 1, dob: 1 });

export default mongoose.model('Result', ResultSchema);
