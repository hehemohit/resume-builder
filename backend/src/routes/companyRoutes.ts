import express from 'express';
import { body } from 'express-validator';
import {
  getCompanies,
  getCompany,
  createCompany,
  updateCompany,
  deleteCompany,
} from '../controllers/companyController';
import { protect } from '../middleware/auth';

const router = express.Router();

// All routes are protected
router.use(protect);

// Validation rules
const companyValidation = [
  body('companyName')
    .trim()
    .notEmpty()
    .withMessage('Company name is required'),
  body('jobTitle').trim().notEmpty().withMessage('Job title is required'),
];

router
  .route('/')
  .get(getCompanies)
  .post(companyValidation, createCompany);
router
  .route('/:id')
  .get(getCompany)
  .put(updateCompany)
  .delete(deleteCompany);

export default router;

