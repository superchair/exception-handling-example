import { ArgumentsHost, Catch, ExceptionFilter } from '@nestjs/common'
import { HttpAdapterHost } from '@nestjs/core'
import { EventEmitter2 } from '@nestjs/event-emitter'
import { HTTP_EXCEPTION_EVENT } from '../constants'
import { HttpException } from '../exceptions/http.exception'

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  constructor(
    private readonly httpAdapterHost: HttpAdapterHost,
    private eventEmitter: EventEmitter2,
  ) {}

  catch(exception: HttpException, host: ArgumentsHost) {
    const { httpAdapter } = this.httpAdapterHost
    const ctx = host.switchToHttp()

    this.eventEmitter.emit(HTTP_EXCEPTION_EVENT, {
      exception,
    })

    const httpStatus = exception.getStatus()
    const responseBody = {
      statusCode: httpStatus,
      timestamp: new Date().toISOString(),
      message: exception.message,
    }

    httpAdapter.reply(ctx.getResponse(), responseBody, httpStatus)
  }
}
