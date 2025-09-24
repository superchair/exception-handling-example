import { Injectable } from '@nestjs/common'

@Injectable()
export class AppService {
  getError(): void {
    // something went wrong which produced an exception
    // it could have been here or maybe in some third party library
    // or module - who knows?  but it ends up throwing from here
    // or thrown from lower in the call stack and then passes back through here
    throw new Error('This is a test error')
  }
}
