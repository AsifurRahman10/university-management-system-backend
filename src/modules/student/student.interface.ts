import type { Types } from 'mongoose'

export type TStudent = {
  id: string
  user: Types.ObjectId
  name: string
  gender: 'male' | 'female'
  dateOfBirth: string
  email: string
  contactNo: number
  emergencyContactNo: number
  presentAddress: string
  permanentAddress: string
  guardian: string
  localGuardian: string
  profileImage: string
  admissionSemester: Types.ObjectId
  deleteAt: string
}
