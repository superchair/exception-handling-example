import { Injectable } from '@nestjs/common'
import { SomeOtherError } from './errors/some-other.error'
import { NotFoundError } from './errors/not-found.error'

@Injectable()
export class AppService {
  getNotFoundError(): void {
    throw new NotFoundError('this resource was not found')
  }

  getSomeOtherError(): void {
    throw new SomeOtherError('this is some other unhandled error')
  }
}
