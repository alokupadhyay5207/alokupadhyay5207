import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import { requireAdmin } from '../middleware/auth.js';
import Result from '../models/Result.js';
import PDFDocument from 'pdfkit';

const router = Router();

router.post(
  '/',
  requireAdmin,
  body('name').isString().trim().notEmpty(),
  body('rollNo').isString().trim().notEmpty(),
  body('dob').isString().trim().notEmpty(),
  body('subjects').isArray({ min: 1 }),
  body('percentage').isFloat({ min: 0, max: 100 }),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const created = await Result.create(req.body);
    res.status(201).json(created);
  }
);

router.post('/view', body('rollNo').isString(), body('dob').isString(), async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  const { rollNo, dob } = req.body;
  const result = await Result.findOne({ rollNo, dob });
  if (!result) return res.status(404).json({ error: 'Result not found' });
  res.json(result);
});

router.get('/:id.pdf', async (req, res) => {
  const result = await Result.findById(req.params.id);
  if (!result) return res.status(404).json({ error: 'Not found' });
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename="result_${result.rollNo}.pdf"`);

  const doc = new PDFDocument({ size: 'A4', margin: 50 });
  doc.pipe(res);

  doc.fontSize(18).text('Shree Ramraj Memorial Public School', { align: 'center' });
  doc.moveDown(0.5);
  doc.fontSize(12).text('RESULT', { align: 'center' });
  doc.moveDown(1);
  doc.fontSize(12).text(`Name: ${result.name}`);
  doc.text(`Roll No: ${result.rollNo}`);
  doc.text(`DOB: ${result.dob}`);

  doc.moveDown(1);
  doc.text('Subjects:');
  result.subjects.forEach((s) => {
    doc.text(`- ${s.subject}: ${s.marks} (${s.grade})`);
  });
  doc.moveDown(1);
  doc.text(`Percentage: ${result.percentage}%`);

  doc.end();
});

export default router;
