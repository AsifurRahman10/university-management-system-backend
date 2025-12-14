import type { NextFunction, Request, Response } from 'express'

const globalErrorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const errorStatus = 500
  const errorMessage = err.message || 'Something Went Wrong'

  res.status(errorStatus).json({
    success: false,
    message: errorMessage,
    error: err,
  })
}

export default globalErrorHandler
