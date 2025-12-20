import { model, Schema } from 'mongoose'
import type { TStudent } from './student.interface.js'

const studentSchema = new Schema<TStudent>({
  id: {
    type: String,
    required: true,
  },
  user: {
    type: Schema.Types.ObjectId,
    required: true,
    unique: true,
    ref: 'User',
  },
  name: {
    type: String,
    required: true,
  },
  gender: {
    type: String,
    enum: ['male', 'female'],
    required: true,
  },
  dateOfBirth: {
    type: String,
  },
  email: {
    type: String,
  },
  contactNo: {
    type: Number,
  },
  emergencyContactNo: {
    type: Number,
  },
  presentAddress: {
    type: String,
  },
  permanentAddress: {
    type: String,
  },
  guardian: {
    type: String,
  },
  localGuardian: {
    type: String,
  },
  profileImage: {
    type: String,
  },
  admissionSemester: {
    type: Schema.Types.ObjectId,
    ref: 'AcademicSemester',
    required: true,
  },
  deleteAt: {
    type: String,
  },
})

const Student = model('Student', studentSchema)

export default Student
