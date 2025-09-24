import { HttpStatus } from '@nestjs/common'
import { HttpException } from './http.exception'

export class Http400Exception extends HttpException {
  constructor(cause?: any) {
    super('Bad Request', cause)
  }

  getStatus(): number {
    return HttpStatus.BAD_REQUEST
  }
}
