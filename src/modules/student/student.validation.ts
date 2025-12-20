import { z } from 'zod'

export const createStudentZodSchema = z.object({
  body: z.object({
    password: z.string().min(6, 'Password must be at least 6 characters'),
    studentData: z.object({
      // id: z.string().min(1, 'Student ID is required'),
      name: z.string().min(1, 'Name is required'),
      gender: z.enum(['male', 'female']),
      dateOfBirth: z.string().optional(),
      email: z.string().email('Invalid email').optional(),
      contactNo: z.number().int().positive().optional(),
      emergencyContactNo: z.number().int().positive().optional(),
      presentAddress: z.string().optional(),
      permanentAddress: z.string().optional(),
      guardian: z.string().optional(),
      localGuardian: z.string().optional(),
      profileImage: z.string().url('Invalid image URL').optional(),
      admissionSemester: z.string(),
      deleteAt: z.string().nullable().optional(),
    }),
  }),
})

export const studentValidation = {
  createStudentZodSchema,
}
