import { Injectable } from '@nestjs/common'
import { BugsnagService } from 'nestjs-bugsnag'

export class SpecificError extends Error {}

@Injectable()
export class AppService {
  constructor(private readonly bugsnagService: BugsnagService) {}
  getError(): void {
    // something went wrong which produced an exception
    // it could have been here or maybe in some third party library
    // or module - who knows?  but it ends up throwing from here
    // or thrown from lower in the call stack and then passes back through here
    const prevError = new Error('This is the root cause')
    throw new SpecificError('This is a test error', { cause: prevError })
  }
}
