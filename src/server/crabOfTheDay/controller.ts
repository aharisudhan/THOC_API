import { Context } from 'koa'
import {  CrabOfTheDay } from '../../entities'
import { AuthUser } from '../../lib/authentication'
import { CrabOfTheDayManager } from '../../managers/crabOfTheDay-manager'
import { crabOfTheDayModel } from './model'

export class  CrabOfTheDayController {
  private manager:  CrabOfTheDayManager

  constructor(manager:  CrabOfTheDayManager) {
    this.manager = manager
  }

  public async create(ctx: Context) {
    const authUser: AuthUser = ctx.state.user
    const  crabDetailsDto:  CrabOfTheDay = ctx.request.body;
    crabDetailsDto.updated_by = authUser.id
    const newCrabOfTheDay = await this.manager.create(crabDetailsDto)
    ctx.body = new  crabOfTheDayModel(newCrabOfTheDay)
    ctx.status = 201
    ctx.set('location', '/api/v1/crabOfTheDay/me')
  }


  public async update(ctx: Context) {
    const body = ctx.request.body;
    const id = body.id;
    const authUser: AuthUser = ctx.state.user
    const crabOfTheDay:crabOfTheDayModel = await this.manager.findById(id)
     crabOfTheDay.crab_id = body.crabId;
     crabOfTheDay.updatedBy = authUser.id;
    const updatedcrabOfTheDay = await this.manager.update(crabOfTheDay)
    ctx.body = updatedcrabOfTheDay
    ctx.status = 200
  }

  public async getById(ctx: Context) {
    const id = ctx.params.id;
    const  crabDetails = await this.manager.findById(id)
    ctx.body = crabDetails
    ctx.status = 200
  }

  public async getAll(ctx: Context) {
    const  crabDetailsList = await this.manager.findAll()
    ctx.body =  crabDetailsList
    ctx.status = 200
  }
  
}
