import { model, Schema } from 'mongoose'
import bcrypt from 'bcrypt'
import type { TUser } from './user.interface.js'
import config from '../../config/index.js'

const userSchema = new Schema<TUser>(
  {
    id: {
      type: String,
      unique: true,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    newChangePassword: {
      type: Boolean,
      default: true,
    },
    role: {
      type: String,
      enum: ['student', 'faculty', 'admin'],
    },
    status: {
      type: String,
      enum: ['active', 'inActive'],
      default: 'active',
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
)

userSchema.pre('save', async function () {
  const user = this
  user.password = await bcrypt.hash(user.password, Number(config.salt))
})

const User = model('User', userSchema)

export default User
