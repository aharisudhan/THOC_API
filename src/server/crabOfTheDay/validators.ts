import * as Joi from 'joi'

export const create: Joi.SchemaMap = {
  crabId: Joi.number().required(),
}

export const update: Joi.SchemaMap = {
  crabId: Joi.number().required(),
}
