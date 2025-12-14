import type { NextFunction, Request, RequestHandler, Response } from 'express'
import { createStudentService } from './user.service.js'
import sendResponse from '../../utils/sendResponse.js'
import httpStatus from 'http-status'

export const createStudent: RequestHandler = async (req, res, next) => {
  const { password, studentData } = req.body

  try {
    const result = await createStudentService({ password, studentData })
    sendResponse(res, {
      success: true,
      statusCode: httpStatus.OK,
      message: 'Student created successfully',
      data: result,
    })
  } catch (error) {
    next(error)
  }
}
