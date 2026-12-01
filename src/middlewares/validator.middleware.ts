// src/middlewares/validator.middleware.ts
import { Request, Response, NextFunction } from 'express';
import Joi from 'joi';

type ValidationSource = 'body' | 'query' | 'params';

// The outer function takes your configuration
export const validate = ({
  schema,
  source = 'body',
}: {
  schema: Joi.ObjectSchema;
  source: ValidationSource;
}) => {
  // The inner function is the actual Express middleware
  return (req: Request, _res: Response, next: NextFunction) => {
    const { error: validationError, value } = schema.validate(req[source], {
      abortEarly: false, // collects all validation errors, not just the first
    });

    if (validationError) {
      const err: any = new Error(validationError.details.map(d => d.message).join(', '));
      err.statusCode = 400; // Bad Request
      return next(err);
    }

    // Replace with validated & coerced values (e.g. string "15" -> number 15)
    if (source === 'query') {
      (req as any).validatedQuery = value;
    } else {
      req[source] = value;
    }
    next();
  };
};
