import { Controller, Get } from '@nestjs/common'
import { AppService } from './app.service'

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('unhandled')
  getUnhandled(): void {
    // we expect this to do something but instead, it will throw an error
    this.appService.getSomeOtherError()
  }

  @Get('handled')
  getHandled(): void {
    // NOTE that we do NOT try/catch here - we let the filter handle it all
    this.appService.getNotFoundError()
  }
}
