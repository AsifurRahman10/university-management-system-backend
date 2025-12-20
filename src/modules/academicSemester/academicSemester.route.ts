import { Router } from 'express'
import {
  createAcademicSemester,
  getAllAcademicSemester,
  getSingleAcademicSemester,
  updateAcademicSemester,
} from './academicSemester.controller.js'
import { validateRequest } from '../../middleware/validateRequest.js'
import {
  createAcademicSemesterValidation,
  updateAcademicSemesterValidation,
} from './academicSemester.validation.js'
const router = Router()

// create route
router.post(
  '/create',
  validateRequest(createAcademicSemesterValidation),
  createAcademicSemester
)
router.get('/', getAllAcademicSemester)
router.get('/:id', getSingleAcademicSemester)
router.patch(
  '/:id',
  validateRequest(updateAcademicSemesterValidation),
  updateAcademicSemester
)

export default router
