import { BadRequestException, Controller, Get } from '@nestjs/common'
import { AppService } from './app.service'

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
    } catch (error: unknown) {
      throw new BadRequestException(error, {
        cause: error,
      })
    }
  }
}
