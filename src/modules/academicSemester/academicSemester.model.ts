import { model, Schema } from 'mongoose'
import type {
  TAcademicSemester,
  TAcademicSemesterCode,
  TAcademicSemesterName,
  TMonth,
} from './academicSemester.interface.js'

export const months: TMonth[] = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

export const academicSemesterName: TAcademicSemesterName[] = [
  'Autumn',
  'Summer',
  'Fall',
]
export const academicSemesterCode: TAcademicSemesterCode[] = ['01', '02', '03']

const academicSemesterSchema = new Schema<TAcademicSemester>(
  {
    name: {
      type: String,
      required: true,
      enum: academicSemesterName,
    },
    code: {
      type: String,
      required: true,
      enum: academicSemesterCode,
    },
    year: {
      type: String,
      required: true,
    },

    startDate: {
      enum: months,
      required: true,
      type: String,
    },
    endDate: {
      type: String,
      enum: months,
      required: true,
    },
  },
  {
    timestamps: true,
  }
)

academicSemesterSchema.pre('save', async function (next) {
  const isSemesterAlreadyExist = await AcademicSemester.findOne({
    name: this.name,
    year: this.year,
  })
  if (isSemesterAlreadyExist) {
    throw new Error('Semester already exist')
  }
})

export const AcademicSemester = model<TAcademicSemester>(
  'AcademicSemester',
  academicSemesterSchema
)
