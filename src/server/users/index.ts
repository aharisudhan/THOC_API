import * as Joi from 'joi'
import * as Koa from 'koa'
import * as bodyParser from 'koa-bodyparser'
import * as Router from 'koa-router'
import { ServiceContainer } from '../../container'
import { Role } from '../../lib/authentication'
import * as middleware from '../middlewares'
import { UserController } from './controller'
import * as validators from './validators'

export function init(server: Koa, container: ServiceContainer) {
  const router = new Router({ prefix: '/api/v1/users' })
  const controller = new UserController(container.managers.user)
  
  router.get(
    '/me',
    middleware.authentication(container.lib.authenticator),
    middleware.authorization([Role.user, Role.admin, Role.superAdmin]),
    controller.get.bind(controller)
  )
  router.get(
    '/all',
    middleware.authentication(container.lib.authenticator),
    middleware.authorization([Role.superAdmin]),
    controller.getAll.bind(controller)
  )

  router.post(
    '/add',
    bodyParser(),
    middleware.validate({ request: { body: validators.createUser } }),
    controller.create.bind(controller)
  )

  router.post(
    '/login',
    bodyParser(),
    middleware.validate({ request: { body: validators.login } }),
    controller.login.bind(controller)
  )

  router.post(
    '/resetPassword',
    bodyParser(),
    middleware.validate({ request: { body: validators.resetPassword } }),
    controller.resetPassword.bind(controller)
  )

  router.put(
    '/update',
    bodyParser(),
    middleware.authentication(container.lib.authenticator),
    middleware.authorization([Role.user, Role.admin, Role.superAdmin]),
    middleware.validate({ request: { body: validators.updateUser } }),
    controller.update.bind(controller)
  )

  router.put(
    '/changePassword',
    bodyParser(),
    middleware.authentication(container.lib.authenticator),
    middleware.authorization([Role.user, Role.admin, Role.superAdmin]),
    middleware.validate({
      request: {
        body: validators.changePassword
      }
    }),
    controller.changePassword.bind(controller)
  )

  router.put(
    '/updateStatus',
    bodyParser(),
    middleware.authentication(container.lib.authenticator),
    middleware.authorization([Role.admin, Role.superAdmin]),
    middleware.validate({
 request: {
        body: validators.updateStatus
      }    }),
    controller.updateStatus.bind(controller)
  )
  router.delete(
    '/:id',
    middleware.authentication(container.lib.authenticator),
    middleware.authorization([Role.admin, Role.superAdmin]),
    middleware.validate({
      params: { id: Joi.number().required() }
    }),
    controller.delete.bind(controller)
  )
  server.use(router.routes())
}
