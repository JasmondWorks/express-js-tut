export interface AppErrorOptions {
  message: string;
  statusCode?: number;
  code?: string;
  details?: unknown;
}

export class AppError extends Error {
  statusCode: number;
  status: string;
  isOperational: boolean;
  code?: string;
  details?: unknown;

  constructor(messageOrOptions: string | AppErrorOptions, statusCode = 500) {
    const message =
      typeof messageOrOptions === 'string' ? messageOrOptions : messageOrOptions.message;

    const finalStatusCode =
      typeof messageOrOptions === 'string' ? statusCode : (messageOrOptions.statusCode ?? 500);

    super(message);

    this.statusCode = finalStatusCode;
    this.status = `${finalStatusCode}`.startsWith('4') ? 'fail' : 'error';

    this.isOperational = true;

    this.code = typeof messageOrOptions === 'string' ? undefined : messageOrOptions.code;

    this.details = typeof messageOrOptions === 'string' ? undefined : messageOrOptions.details;

    Error.captureStackTrace(this, this.constructor);
  }
}
