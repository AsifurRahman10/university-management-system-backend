import type { NextFunction, Request, RequestHandler, Response } from 'express'
import { createStudentService } from './user.service.js'
import sendResponse from '../../utils/sendResponse.js'
import httpStatus from 'http-status'
import catchError from '../../utils/catchAsync.js'

export const createStudent = catchError(async (req, res, next) => {
  const { password, studentData } = req.body

  const result = await createStudentService({ password, studentData })
  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: 'Student created successfully',
    data: result,
  })
})
