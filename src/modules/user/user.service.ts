import type { TStudent } from '../student/student.interface.js'
import config from '../../config/index.js'
import type { TUser } from './user.interface.js'
import User from './user.model.js'
import Student from '../student/student.model.js'
import { generateStudentID } from './user.utils.js'
import { getSingleSemesterFromDB } from '../academicSemester/academicSemester.service.js'

export const createStudentService = async ({
  password,
  studentData,
}: {
  password: string
  studentData: TStudent
}) => {
  const userData: Partial<TUser> = {}

  const admissionData = await getSingleSemesterFromDB(
    studentData.admissionSemester.toString()
  )

  if (!admissionData) {
    throw new Error('Academic semester not found')
  }

  userData.id = await generateStudentID(admissionData)
  userData.email = studentData?.email
  userData.password = password || (config.defaultPassword as string)
  userData.role = 'student'

  const result = await User.create(userData)

  if (Object.keys(result).length) {
    studentData.id = result?.id
    studentData.user = result._id // user ref

    const student = await Student.create(studentData)
    return student
  }
}
