import { Router } from 'express'
import { createStudent } from './user.controller.js'
import { createStudentZodSchema } from '../student/student.validation.js'
import { validateRequest } from '../../middleware/validateRequest.js'

const router = Router()

router.post(
  '/create-student',
  validateRequest(createStudentZodSchema),
  createStudent
)

export default router
