import { HttpException } from '@nestjs/common'

export type HttpExceptionPayload = {
  exception: HttpException
}
