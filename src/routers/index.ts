import { Router } from 'express'

const router = Router()

import userRouter from '../modules/user/user.route.js'
import academicSemesterRouter from '../modules/academicSemester/academicSemester.route.js'

router.use('/users', userRouter)
router.use('/academicSemester', academicSemesterRouter)

export default router
