import httpStatus from 'http-status'
import catchError from '../../utils/catchAsync.js'
import sendResponse from '../../utils/sendResponse.js'
import {
  createAcademicSemesterService,
  getAllSemesterFromDBService,
  getSingleSemesterFromDB,
  updateAcademicSemesterService,
} from './academicSemester.service.js'

export const createAcademicSemester = catchError(async (req, res) => {
  const payload = req.body

  const result = await createAcademicSemesterService(payload)

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: 'Academic Semester created successfully',
    data: result,
  })
})

export const getAllAcademicSemester = catchError(async (req, res) => {
  const result = await getAllSemesterFromDBService()

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: 'Academic Semesters retrieved successfully',
    data: result,
  })
})

export const getSingleAcademicSemester = catchError(async (req, res) => {
  const id = req.params.id

  if (!id) {
    throw new Error('ID is required')
  }

  const result = await getSingleSemesterFromDB(id)
  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: 'Academic Semester retrieved successfully',
    data: result,
  })
})

export const updateAcademicSemester = catchError(async (req, res) => {
  const id = req.params.id
  const updatedData = req.body

  if (!id) {
    throw new Error('ID is required')
  }

  const result = await updateAcademicSemesterService(id, updatedData)
  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: 'Academic Semesters retrieved successfully',
    data: result,
  })
})
