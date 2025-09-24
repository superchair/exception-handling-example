import { Module } from '@nestjs/common'
import { UnhandledExceptionsFilter } from './filters/unhandled-exception.filter'
import { HttpExceptionFilter } from './filters/http-exception.filter'
import { EventEmitterModule } from '@nestjs/event-emitter'

@Module({
  imports: [EventEmitterModule.forRoot()],
  providers: [
    {
      provide: 'APP_FILTER',
      useClass: UnhandledExceptionsFilter,
    },
    {
      provide: 'APP_FILTER',
      useClass: HttpExceptionFilter,
    },
  ],
})
export class ExceptionHandlerModule {}
