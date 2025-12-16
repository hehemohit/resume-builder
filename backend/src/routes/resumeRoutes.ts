import express from 'express';
import { body } from 'express-validator';
import {
  getResumes,
  getResume,
  createResume,
  updateResume,
  deleteResume,
  duplicateResume,
} from '../controllers/resumeController';
import { protect } from '../middleware/auth';

const router = express.Router();

// All routes are protected
router.use(protect);

// Validation rules
const resumeValidation = [
  body('title').trim().notEmpty().withMessage('Resume title is required'),
  body('personalInfo.fullName')
    .trim()
    .notEmpty()
    .withMessage('Full name is required'),
  body('personalInfo.email')
    .isEmail()
    .withMessage('Please provide a valid email'),
  body('personalInfo.phone')
    .trim()
    .notEmpty()
    .withMessage('Phone number is required'),
];

router.route('/').get(getResumes).post(resumeValidation, createResume);
router
  .route('/:id')
  .get(getResume)
  .put(updateResume)
  .delete(deleteResume);
router.post('/:id/duplicate', duplicateResume);

export default router;

