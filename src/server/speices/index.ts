import * as Joi from 'joi'
import * as Koa from 'koa'
import * as bodyParser from 'koa-bodyparser'
import * as Router from 'koa-router'
import { ServiceContainer } from '../../container'
import { Role } from '../../lib/authentication'
import * as middleware from '../middlewares'
import { SpeciesController } from './controller'
import * as validators from './validators'

export function init(server: Koa, container: ServiceContainer) {
  const router = new Router({ prefix: '/api/v1/speices' })
  const controller = new SpeciesController(container.managers.species, container.lib.fileUpload)
  router.get(
    '/all',
    middleware.authentication(container.lib.authenticator),
    middleware.authorization([Role.user, Role.admin, Role.superAdmin]),
    controller.getAll.bind(controller)
  )
  router.get(
    '/by',
    middleware.authentication(container.lib.authenticator),
    middleware.authorization([Role.user, Role.admin, Role.superAdmin]),     
    controller.getByFamilyAndGenusId.bind(controller)
  )
  
  router.get(
    '/filterBy',
    middleware.authentication(container.lib.authenticator),
    middleware.authorization([Role.user, Role.admin, Role.superAdmin]),
    controller.getBy.bind(controller)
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
    middleware.authorization([Role.user, Role.admin]),
    middleware.validate({ request: { body: validators.update } }),
    controller.update.bind(controller)
  )

  router.put(
    '/updateStatus',
    bodyParser(),
    middleware.authentication(container.lib.authenticator),
    middleware.authorization([Role.user, Role.admin]),
    middleware.validate({ request: { body: validators.updateStatus } }),
    controller.updateStatus.bind(controller)
  )
  
  router.delete(
    '/:id',
    bodyParser(),
    middleware.authentication(container.lib.authenticator),
    middleware.authorization([Role.user, Role.admin]),
     middleware.validate({
      params: { id: Joi.number().required() }
    }), 
    controller.delete.bind(controller)
  )
  server.use(router.routes())
}
