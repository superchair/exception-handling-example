import { HttpException } from '@nestjs/common'

export class Http400Exception extends HttpException {
  constructor(message: string, cause?: unknown) {
    const buildMessageStack = (error: Error) => {
      const messages = [error.message]
      if (error.cause instanceof Error) {
        messages.push(...buildMessageStack(error.cause))
      }
      return messages
    }
    super(
      {
        statusCode: 400,
        timestamp: new Date().toISOString(),
        message,
        cause: buildMessageStack(cause as Error),
      },
      400,
      { cause },
    )
  }
}
