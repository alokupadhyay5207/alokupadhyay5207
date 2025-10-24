import { Router } from 'express';
import { body, param, validationResult } from 'express-validator';
import Student from '../models/Student.js';
import { requireAdmin } from '../middleware/auth.js';

const router = Router();

// Public registration
router.post(
  '/',
  body('name').isString().trim().notEmpty(),
  body('className').isString().trim().notEmpty(),
  body('rollNo').isString().trim().notEmpty(),
  body('dob').isString().trim().notEmpty(),
  body('guardian').isString().trim().notEmpty(),
  body('contact').isString().trim().notEmpty(),
  body('address').isString().trim().notEmpty(),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const student = await Student.create(req.body);
    res.status(201).json(student);
  }
);

// Admin list
router.get('/', requireAdmin, async (_req, res) => {
  const students = await Student.find().sort({ createdAt: -1 }).limit(500);
  res.json(students);
});

// Admin update
router.put(
  '/:id',
  requireAdmin,
  param('id').isString(),
  body('name').optional().isString().trim(),
  body('className').optional().isString().trim(),
  body('rollNo').optional().isString().trim(),
  body('dob').optional().isString().trim(),
  body('guardian').optional().isString().trim(),
  body('contact').optional().isString().trim(),
  body('address').optional().isString().trim(),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const updated = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ error: 'Not found' });
    res.json(updated);
  }
);

// Admin delete
router.delete('/:id', requireAdmin, async (req, res) => {
  const deleted = await Student.findByIdAndDelete(req.params.id);
  if (!deleted) return res.status(404).json({ error: 'Not found' });
  res.json({ ok: true });
});

export default router;
