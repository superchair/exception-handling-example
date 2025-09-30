import {
  CallHandler,
  ExecutionContext,
  HttpException,
  Injectable,
  NestInterceptor,
  Scope,
} from '@nestjs/common'
import { BugsnagService } from 'nestjs-bugsnag'
import { catchError, Observable, tap } from 'rxjs'

interface BugsnagEvent {
  severity: 'error' | 'warning' | 'info'
  unhandled: boolean
  addMetadata: (section: string, data: Record<string, any>) => void
}

interface RequestContext {
  method?: string
  url?: string
  headers?: Record<string, string>
  ip?: string
  user?: { id?: string }
  body?: any
  params?: Record<string, any>
  query?: Record<string, any>
}

interface ResponseContext {
  statusCode?: number
}

@Injectable({ scope: Scope.REQUEST })
export class BugsnagInterceptor implements NestInterceptor {
  constructor(private readonly bugsnagService: BugsnagService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const controller = context.getClass().name
    const handler = context.getHandler().name
    const request = context.switchToHttp().getRequest<RequestContext>()
    const response = context.switchToHttp().getResponse<ResponseContext>()

    // Leave a breadcrumb when entering the handler
    this.bugsnagService.leaveBreadcrumb(`Entering ${controller}.${handler}`, {
      controller,
      handler,
      method: request?.method,
      url: request?.url,
    })

    return next.handle().pipe(
      tap(() => {
        // Leave a breadcrumb on successful completion
        this.bugsnagService.leaveBreadcrumb(
          `Completed ${controller}.${handler}`,
        )
      }),
      catchError((error: Error) => {
        if (error instanceof HttpException && error.getStatus() < 500) {
          // if http 4xx exception, do not report to Bugsnag
          throw error
        }

        // Report the error with comprehensive handling
        this.bugsnagService.notify(error, (event: BugsnagEvent) => {
          event.severity = 'error'
          if (!(error instanceof HttpException)) {
            event.unhandled = true
          }

          event.addMetadata('error_context', {
            controller,
            handler,
            errorName: error.name,
            errorMessage: error.message,
            stack: error.stack,
            timestamp: new Date().toISOString(),
          })

          if (request) {
            event.addMetadata('request', {
              method: request.method,
              url: request.url,
              userAgent: request.headers?.['user-agent'],
              ip: request.ip,
              userId: request.user?.id, // if you have user context
              body: request.body ? JSON.stringify(request.body) : undefined,
              params: request.params,
              query: request.query,
            })
          }

          if (response) {
            event.addMetadata('response', {
              statusCode: response.statusCode,
            })
          }
        })

        throw error
      }),
    )
  }
}
