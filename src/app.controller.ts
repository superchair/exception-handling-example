import { Controller, Get } from '@nestjs/common'
import { AppService } from './app.service'
import { Http400Exception } from './exceptions/http/http-400.exception'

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
      // Return a standard 400 Bad Request response
      throw new Http400Exception('A specific error occurred', error)
    }
  }

  @Get('ok')
  getOk(): string {
    return 'ok'
  }
}
