import {
  Catch,
  ExceptionFilter,
  ArgumentsHost,
  HttpStatus,
  Logger,
  HttpException,
} from '@nestjs/common'
import { HttpAdapterHost } from '@nestjs/core'

@Catch()
export class ExceptionsFilter implements ExceptionFilter {
  private readonly logger: Logger = new Logger(ExceptionsFilter.name)

  constructor(private readonly httpAdapterHost: HttpAdapterHost) {}

  private collectStack(error: Error): string[] {
    const stack = [error.stack || '']
    if (error.cause instanceof Error) {
      stack.push(...this.collectStack(error.cause))
    }
    return stack
  }

  private logStack(error: Error) {
    const stack = this.collectStack(error).join('\nCaused by: ')
    this.logger.error(stack)
  }

  catch(exception: unknown, host: ArgumentsHost) {
    const { httpAdapter } = this.httpAdapterHost
    const ctx = host.switchToHttp()

    this.logStack(exception as Error)
    const message = exception instanceof Error ? exception.message : ''

    let responseBody
    if (exception instanceof HttpException) {
      responseBody = exception.getResponse()
      httpAdapter.reply(ctx.getResponse(), responseBody, exception.getStatus())
    } else {
      const httpStatus = HttpStatus.INTERNAL_SERVER_ERROR
      responseBody = {
        statusCode: httpStatus,
        timestamp: new Date().toISOString(),
        message,
      }
      httpAdapter.reply(ctx.getResponse(), responseBody, httpStatus)
    }
  }
}
