import type { Types } from 'mongoose'

export type TStudent = {
  id: string
  user: Types.ObjectId
  name: string
  gender: 'Male' | 'female'
  dateOfBirth: string
  email: string
  contactNo: number
  emergencyContactNo: number
  presentAddress: string
  permanentAddress: string
  guardian: string
  localGuardian: string
  profileImage: string
  admissionSemester: string
  deleteAt: string
}
