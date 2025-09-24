import { Injectable, Logger } from '@nestjs/common'
import { OnEvent } from '@nestjs/event-emitter'
import { HTTP_EXCEPTION_EVENT } from './exception-handler/constants'
import { HttpExceptionPayload } from './exception-handler/types/http-exception-payload.type'

@Injectable()
export class ExceptionHandlerService {
  private readonly logger: Logger = new Logger(ExceptionHandlerService.name)

  @OnEvent(HTTP_EXCEPTION_EVENT)
  handleHttpExceptionEvent(payload: HttpExceptionPayload) {
    const { exception } = payload
    switch (exception.getStatus()) {
      case 400:
      case 401:
      case 403:
        this.logger.warn(exception)
        return

      case 500:
      case 501:
      case 502:
      case 503:
      case 504:
        this.logger.error(exception)
    }
  }
}
