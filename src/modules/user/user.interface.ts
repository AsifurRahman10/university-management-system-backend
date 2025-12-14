export type TUser = {
  id: string
  email: string
  password: string
  newChangePassword: boolean
  role: 'student' | 'faculty' | 'admin'
  status: 'active' | 'inActive'
  isDeleted: boolean
}
