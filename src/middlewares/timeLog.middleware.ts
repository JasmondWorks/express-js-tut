import { NextFunction, Request, Response } from 'express';

export const logTimePerRequest = (_req: Request, _res: Response, next: NextFunction) => {
  console.log('Time: ', Date.now());

  next();
};
