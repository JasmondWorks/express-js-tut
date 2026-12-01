import Joi from 'joi';

export const createUserSchema = Joi.object({
  name: Joi.string().min(3).required(),
  email: Joi.string().email().required(),
  age: Joi.number().integer().min(18).max(120),
});

export const getUserSchema = Joi.object({
  name: Joi.string().min(3).required(),
});
