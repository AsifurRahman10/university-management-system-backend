import type { TStudent } from '../student/student.interface.js'
import config from '../../config/index.js'
import type { TUser } from './user.interface.js'
import User from './user.model.js'
import Student from '../student/student.model.js'

export const createStudentService = async ({
  password,
  studentData,
}: {
  password: string
  studentData: TStudent
}) => {
  const userData: Partial<TUser> = {}

  userData.id = '1234324'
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
