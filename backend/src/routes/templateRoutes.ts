import express from 'express';
import { getTemplates, getTemplate } from '../controllers/templateController';

const router = express.Router();

router.route('/').get(getTemplates);
router.route('/:id').get(getTemplate);

export default router;

