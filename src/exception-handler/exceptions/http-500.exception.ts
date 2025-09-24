import { HttpStatus } from '@nestjs/common'
import { HttpException } from './http.exception'

export class Http500Exception extends HttpException {
  constructor(cause?: any) {
    super('Internal Server Error', cause)
  }

  getStatus(): number {
    return HttpStatus.INTERNAL_SERVER_ERROR
  }
}
