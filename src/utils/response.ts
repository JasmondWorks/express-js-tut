import { Response } from 'express';

interface SuccessResponseOptions<T> {
  message?: string;
  data: T;
  statusCode?: number;
}

export const sendSuccessResponse = <T>(
  res: Response,
  { message, data, statusCode = 200 }: SuccessResponseOptions<T>
) => {
  res.status(statusCode).json({
    message,
    status: 'success',
    statusCode,
    data,
  });
};
