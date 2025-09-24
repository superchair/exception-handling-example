import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  NotFoundException,
} from '@nestjs/common'
import { HttpAdapterHost } from '@nestjs/core'
import { EventEmitter2 } from '@nestjs/event-emitter'
import { HTTP_EXCEPTION_EVENT } from '../constants'
import { NotFoundError } from '../errors/not-found.error'

@Catch(NotFoundError)
export class NotFoundExceptionFilter implements ExceptionFilter {
  constructor(
    private readonly httpAdapterHost: HttpAdapterHost,
    private eventEmitter: EventEmitter2,
  ) {}

  catch(exception: NotFoundError, host: ArgumentsHost) {
    const { httpAdapter } = this.httpAdapterHost
    const ctx = host.switchToHttp()

    const httpException = new NotFoundException(exception)

    this.eventEmitter.emit(HTTP_EXCEPTION_EVENT, {
      exception,
    })

    const httpStatus = httpException.getStatus()
    const responseBody = {
      statusCode: httpStatus,
      timestamp: new Date().toISOString(),
      message: exception.message,
    }

    httpAdapter.reply(ctx.getResponse(), responseBody, httpStatus)
  }
}
