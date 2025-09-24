export abstract class HttpException extends Error {
  constructor(message: string, cause?: unknown) {
    super(message, { cause })
  }

  abstract getStatus(): number
}
