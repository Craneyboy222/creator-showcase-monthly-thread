import Joi from 'joi';

export const validateUserRegistration = (data: any) => {
  const schema = Joi.object({
    username: Joi.string().min(3).max(30).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(8).required()
  });
  return schema.validate(data);
};

export const validateThreadCreation = (data: any) => {
  const schema = Joi.object({
    title: Joi.string().min(5).max(100).required()
  });
  return schema.validate(data);
};
