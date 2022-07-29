import * as Joi from 'joi'

export const createUser: Joi.SchemaMap = {
  email: Joi.string()
    .email()
    .trim()
    .required(),
  password: Joi.string()
    .trim()
    .required(),
  firstName: Joi.string().required()
  // lastName: Joi.string().required()
}

export const updateUser: Joi.SchemaMap = {
   email: Joi.string()
    .email()
    .trim()
    .required(),
  firstName: Joi.string().required()
  // lastName: Joi.string().required()
}

export const changePassword: Joi.SchemaMap = {
  oldPassword: Joi.string().required(),
  newPassword: Joi.string().required()
}

export const updateStatus: Joi.SchemaMap = {
  userId: Joi.number().required(),
}
export const login: Joi.SchemaMap = {
  email: Joi.string()
    .email()
    .trim()
    .required(),
  password: Joi.string()
    .trim()
    .required()
}

export const resetPassword: Joi.SchemaMap = {
  email: Joi.string()
    .email()
    .trim()
    .required()
}
