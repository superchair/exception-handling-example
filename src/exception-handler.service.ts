import { Injectable, Logger } from '@nestjs/common'
import { OnEvent } from '@nestjs/event-emitter'
import { HTTP_EXCEPTION_EVENT, UNHANDLED_EXCEPTION_EVENT } from './constants'
import { ExceptionEventPayload } from './types/exception-event-payload.type'

@Injectable()
export class ExceptionHandlerService {
  private readonly logger: Logger = new Logger(ExceptionHandlerService.name)

  @OnEvent(HTTP_EXCEPTION_EVENT)
  handleHttpExceptionEvent(payload: ExceptionEventPayload) {
    const { exception } = payload
    this.logger.warn(exception)
  }

  @OnEvent(UNHANDLED_EXCEPTION_EVENT)
  handleUnhandledExceptionEvent(payload: ExceptionEventPayload) {
    const { exception } = payload
    this.logger.error(exception)
  }
}
