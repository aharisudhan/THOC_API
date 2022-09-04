import * as Joi from 'joi'

export const create: Joi.SchemaMap = {
  name: Joi.string().required(),
  superKingdom: Joi.number().required(),
  kingdom: Joi.number().required(),
  phylum: Joi.number().required(),
  subPhylum: Joi.number().required(),
  crabClass: Joi.number().required(),
  crabOrder: Joi.number().required(),
  infraOrder: Joi.number().required(),
  crabSection: Joi.number().required(),
  subSection: Joi.number().required(),
  superFamily: Joi.number().required(),
  family: Joi.number().required(),
  subFamily: Joi.number().required(),
  genus: Joi.number().required(),
  speices: Joi.number().required(),
}

export const update: Joi.SchemaMap = {
  id: Joi.number().required(),
  name: Joi.string().required(),
  superKingdom: Joi.number().required(),
  kingdom: Joi.number().required(),
  phylum: Joi.number().required(),
  subPhylum: Joi.number().required(),
  crabClass: Joi.number().required(),
  crabOrder: Joi.number().required(),
  infraOrder: Joi.number().required(),
  crabSection: Joi.number().required(),
  subSection: Joi.number().required(),
  superFamily: Joi.number().required(),
  family: Joi.number().required(),
  subFamily: Joi.number().required(),
  genus: Joi.number().required(),
  speices: Joi.number().required(),
}

export const updateStatus: Joi.SchemaMap = {
  id: Joi.number().required(),
  status: Joi.string().required()
}

