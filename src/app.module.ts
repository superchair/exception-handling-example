import { Module } from '@nestjs/common'
import { AppController } from './app.controller'
import { AppService } from './app.service'
import { ExceptionHandlerModule } from './exception-handler/exception-handler.module'
import { ExceptionHandlerService } from './exception-handler.service'

@Module({
  imports: [ExceptionHandlerModule],
  controllers: [AppController],
  providers: [AppService, ExceptionHandlerService],
})
export class AppModule {}
