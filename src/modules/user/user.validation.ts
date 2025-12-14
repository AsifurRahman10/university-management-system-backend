import z from 'zod'

const userValidationSchema = z.object({
  password: z
    .string()
    .min(8, 'password can not be smaller then 8')
    .max(20, 'Password cannot be more than 20 characters')
    .optional(),
})
