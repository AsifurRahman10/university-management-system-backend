import mongoose from 'mongoose'
import app from './app.js'
import config from './config/index.js'

async function main() {
  await mongoose.connect(config.databaseUri)

  app.listen(config.port, () => {
    console.log(`Server running on port ${config.port}`)
  })
}

main()
