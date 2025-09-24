import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpStatus,
  InternalServerErrorException,
} from '@nestjs/common'
import { HttpAdapterHost } from '@nestjs/core'
import { EventEmitter2 } from '@nestjs/event-emitter'
import { HTTP_EXCEPTION_EVENT } from '../constants'

@Catch()
export class UnhandledExceptionsFilter implements ExceptionFilter {
  constructor(
    private readonly httpAdapterHost: HttpAdapterHost,
    private eventEmitter: EventEmitter2,
  ) {}

  catch(exception: unknown, host: ArgumentsHost) {
    const { httpAdapter } = this.httpAdapterHost
    const ctx = host.switchToHttp()

    let httpException: InternalServerErrorException =
      new InternalServerErrorException()
    if (exception instanceof Error) {
      httpException = new InternalServerErrorException(exception.message, {
        cause: exception,
      })
    }

    this.eventEmitter.emit(HTTP_EXCEPTION_EVENT, {
      exception: httpException,
    })

    const httpStatus = HttpStatus.INTERNAL_SERVER_ERROR
    const responseBody = {
      statusCode: httpStatus,
      timestamp: new Date().toISOString(),
      message: httpException.message,
    }

    httpAdapter.reply(ctx.getResponse(), responseBody, httpStatus)
  }
}
