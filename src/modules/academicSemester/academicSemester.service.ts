import type {
  TAcademicSemester,
  TAcademicSemesterCodeMapper,
} from './academicSemester.interface.js'
import { AcademicSemester } from './academicSemester.model.js'

const academicSemesterCodeMapper: TAcademicSemesterCodeMapper = {
  Autumn: '01',
  Summer: '02',
  Fall: '04',
}

export const createAcademicSemesterService = async (
  payload: TAcademicSemester
) => {
  if (academicSemesterCodeMapper[payload.name] !== payload.code) {
    throw new Error('Invalid semester code')
  }

  const data = await AcademicSemester.create(payload)
  return data
}

export const getAllSemesterFromDBService = async () => {
  const data = await AcademicSemester.find()
  return data
}

export const getSingleSemesterFromDB = async (id: string) => {
  const data = await AcademicSemester.findOne({ _id: id })
  return data
}

export const updateAcademicSemesterService = async (
  id: string,
  payload: TAcademicSemester
) => {
  if (academicSemesterCodeMapper[payload.name] !== payload.code) {
    throw new Error('Invalid semester code')
  }

  const result = await AcademicSemester.findByIdAndUpdate(
    { _id: id },
    payload,
    { new: true }
  )
  return result
}
