import dotenv from 'dotenv'

dotenv.config()

interface Config {
  port: number
  nodeEnv: string
  databaseUri: string
  defaultPassword: string
  salt: number
}

const config: Config = {
  port: Number(process.env.PORT) || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  databaseUri: process.env.DATABASE_URI || '',
  defaultPassword: process.env.DEFAULT_PASSWORD || '',
  salt: Number(process.env.SALT) || 10,
}

export default config
