import type { TAcademicSemester } from '../academicSemester/academicSemester.interface.js'
import User from './user.model.js'

const getLastStudentID = async () => {
  const data = await User.findOne(
    { role: 'student' },
    {
      id: 1,
      _id: 0,
    }
  )
    .sort({ createdAt: -1 })
    .lean()

  return data?.id ? data.id.substring(6) : undefined
}

export const generateStudentID = async (payload: TAcademicSemester) => {
  const currentId = (await getLastStudentID()) || (0).toString()
  const incrementId = (Number(currentId) + 1).toString().padStart(4, '0')
  return `${payload.year}${payload.code}${incrementId}`
}
