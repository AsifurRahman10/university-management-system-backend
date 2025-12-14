import express from 'express'
import router from './routers/index.js'
import globalErrorHandler from './middleware/globalErrorHandler.js'
import notFound from './middleware/notFound.js'

const app = express()

app.use(express.json())
// application routes
app.use('/api/v1', router)

app.use(globalErrorHandler)
app.use(notFound)

export default app
