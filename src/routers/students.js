import { Router } from 'express';
import { getStudentsController, createStudentController } from '../controllers/students.js';

const router = Router();

router.get('/', getStudentsController);
router.post('/', createStudentController);

export default router;
