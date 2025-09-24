import { Controller, Get } from '@nestjs/common'
import { AppService } from './app.service'
import { Http400Exception } from './exception-handler/exceptions/http-400.exception'

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('unhandled')
  getUnhandled(): void {
    // we expect this to do something but instead, it will throw an error
    this.appService.getError()
  }

  @Get('handled')
  getHandled(): void {
    try {
      this.appService.getError()
    } catch (error: any) {
      throw new Http400Exception(error)
    }
  }
}
