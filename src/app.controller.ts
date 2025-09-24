import { Controller, Get, UseFilters } from '@nestjs/common'
import { AppService } from './app.service'
import { NotFoundExceptionFilter } from './filters/not-found.filter'

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('unhandled')
  getUnhandled(): void {
    // we expect this to do something but instead, it will throw an error
    this.appService.getSomeOtherError()
  }

  @Get('handled')
  @UseFilters(NotFoundExceptionFilter)
  getHandled(): void {
    // NOTE that we do NOT try/catch here - we let the filter handle it all
    this.appService.getNotFoundError()
  }
}
