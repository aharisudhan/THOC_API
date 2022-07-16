import * as Joi from 'joi'

export const create: Joi.SchemaMap = {
  name: Joi.string().required(),
  superKingdom: Joi.number().required()
}

export const update: Joi.SchemaMap = {
  id: Joi.number().required(),
  name: Joi.string().required(),
  superKingdom: Joi.number().required()
}

export const updateStatus: Joi.SchemaMap = {
  id: Joi.number().required(),
  status: Joi.string().required()
}

