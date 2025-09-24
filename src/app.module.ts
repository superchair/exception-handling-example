import { Module } from '@nestjs/common'
import { AppController } from './app.controller'
import { AppService } from './app.service'
import { UnhandledExceptionsFilter } from './filters/unhandled-exception.filter'
import { ExceptionHandlerService } from './exception-handler.service'
import { EventEmitterModule } from '@nestjs/event-emitter'

@Module({
  imports: [EventEmitterModule.forRoot()],
  controllers: [AppController],
  providers: [
    AppService,
    ExceptionHandlerService,
    {
      provide: 'APP_FILTER',
      useClass: UnhandledExceptionsFilter,
    },
  ],
})
export class AppModule {}
