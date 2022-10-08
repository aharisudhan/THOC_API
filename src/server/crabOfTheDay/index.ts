import * as Joi from 'joi'
import * as Koa from 'koa'
import * as bodyParser from 'koa-bodyparser'
import * as Router from 'koa-router'
import { ServiceContainer } from '../../container'
import { Role } from '../../lib/authentication'
import * as middleware from '../middlewares'
import { CrabOfTheDayController } from './controller'
import * as validators from './validators'

export function init(server: Koa, container: ServiceContainer) {
  const router = new Router({ prefix: '/api/v1/crabOfTheDay' })
  const controller = new CrabOfTheDayController(container.managers.crabOfTheDay)
  router.get(
    '/all',
    middleware.authentication(container.lib.authenticator),
    middleware.authorization([Role.user, Role.admin, Role.superAdmin]),
    controller.getAll.bind(controller)
  )
router.get(
    '/:id',
    middleware.authentication(container.lib.authenticator),
    middleware.authorization([Role.user, Role.admin, Role.superAdmin]),
    middleware.validate({
      params: { id: Joi.number().required() }
    }),    
    controller.getById.bind(controller)
  )
  router.post(
    '/add',
    bodyParser(),
    middleware.authentication(container.lib.authenticator),
    middleware.authorization([Role.admin, Role.superAdmin]),
    middleware.validate({ request: { body: validators.create } }),
    controller.create.bind(controller)
  )

  router.put(
    '/update',
    bodyParser(),
    middleware.authentication(container.lib.authenticator),
    middleware.authorization([Role.superAdmin, Role.admin]),
    middleware.validate({ request: { body: validators.update } }),
    controller.update.bind(controller)
  )
  server.use(router.routes())
}
