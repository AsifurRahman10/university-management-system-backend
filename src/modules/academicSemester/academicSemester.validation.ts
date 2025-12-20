import z from 'zod'
import {
  academicSemesterCode,
  academicSemesterName,
  months,
} from './academicSemester.model.js'

export const createAcademicSemesterValidation = z.object({
  body: z.object({
    name: z.enum([...academicSemesterName]),
    code: z.enum([...academicSemesterCode]),
    year: z.string(),
    startDate: z.enum([...months]),
    endDate: z.enum([...months]),
  }),
})

export const updateAcademicSemesterValidation = z.object({
  body: z.object({
    name: z.enum([...academicSemesterName]).optional(),
    code: z.enum([...academicSemesterCode]).optional(),
    year: z.string().optional(),
    startDate: z.enum([...months]).optional(),
    endDate: z.enum([...months]).optional(),
  }),
})
