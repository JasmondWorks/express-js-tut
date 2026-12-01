import { NextFunction, Request, Response } from 'express';

export const middleware1 = (req: Request, res: Response, next: NextFunction) => {
  console.log('Middleware 1: This always runs');
  next();
};

// Second middleware
export const middleware2 = (req: Request, res: Response, next: NextFunction) => {
  console.log('Middleware 2: This also always runs');
  next();
};
