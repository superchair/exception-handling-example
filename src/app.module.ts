import { Module } from '@nestjs/common'
import { AppController } from './app.controller'
import { AppService } from './app.service'
import { BugsnagModule } from 'nestjs-bugsnag'
import { ExceptionsFilter } from './filters/exception.filter'

@Module({
  imports: [
    BugsnagModule.forRoot({
      apiKey: '4a745119730e27c0d5aa771488dc682c',
      releaseStage: 'local',
      appVersion: '1.0.0',
      enabledReleaseStages: ['local'],
      enabledErrorTypes: {
        unhandledExceptions: false,
        unhandledRejections: false,
      },
    }),
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: 'APP_FILTER',
      useClass: ExceptionsFilter,
    },
  ],
})
export class AppModule {}
