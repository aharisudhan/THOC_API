import { Context } from 'koa'
import {  CrabOrder } from '../../entities'
import { AuthUser } from '../../lib/authentication'
import { FileUpload } from '../../lib/file_upload'
import { CrabOrderManager } from '../../managers'
import { OrderModel } from './model'

export class  OrderController {
  private manager:  CrabOrderManager
  private fileUpload: FileUpload
  private filePath: string = "Order";


  constructor(manager:  CrabOrderManager, fileUpload: FileUpload) {
    this.manager = manager
    this.fileUpload = fileUpload
  }

  public async create(ctx: Context) {
    const authUser: AuthUser = ctx.state.user
    const  orderDto:  CrabOrder = ctx.request.body;
    orderDto.updated_by = authUser.id
    const newOrder = await this.manager.create(orderDto)
    ctx.body = new  OrderModel(newOrder)
    ctx.status = 201
    ctx.set('location', '/api/v1/order/me')
  }


  public async update(ctx: Context) {
    const body = ctx.request.body;
    const fileName = body.name;
    const id = body.id;
    const authUser: AuthUser = ctx.state.user
    let files = ctx.request.files.file
    if (!(files instanceof Array)) {
      files = new Array(files)
    }
    const crabOrder = await this.manager.findById(id)
    const images = this.fileUpload.uploadFiles(this.filePath, fileName, files);
     crabOrder.name = body.name;
     crabOrder.description = body.description;
     crabOrder.images = JSON.stringify(images);
     crabOrder.updated_by = authUser.id;
    const updatedcrabOrder = await this.manager.update(crabOrder)
    ctx.body = new  OrderModel(updatedcrabOrder)
    ctx.status = 200
  }

  public async getById(ctx: Context) {
    const id = ctx.params.id;
    const  crabOrder = await this.manager.findById(id)
    ctx.body = crabOrder
    ctx.status = 200
  }

  
  public async getBy(ctx: Context) {
    const queryParams = ctx.request.query;
    const superKingdomId = queryParams.superKingdom;    
    const kingdomId = queryParams.kingdom;    
    const phylumId = queryParams.phylum;    
    const subPhylumId = queryParams.subPhylum;    
    const crabClassId = queryParams.class;    
    if(superKingdomId && kingdomId && phylumId && subPhylumId && crabClassId){
      const  crabClass = await this.manager.findBy(parseInt(superKingdomId[0]),parseInt(kingdomId[0]),parseInt(phylumId[0]),parseInt(subPhylumId[0]),parseInt(crabClassId[0]))
      ctx.body = crabClass;
      ctx.status = 200
    }else{
      ctx.body = "superKingdom, Kingdom, phylum, subPhylum, class parameters are required"
      ctx.status = 400
    }
  }

  public async getAll(ctx: Context) {
    const  crabOrderList = await this.manager.findAll()
    ctx.body =  crabOrderList
    ctx.status = 200
  }
  
  
  public async updateStatus(ctx: Context) {
    const id = ctx.request.body.id
    const status = ctx.request.body.status 
    await this.manager.updateStatus(
      id,
      status
    )
    ctx.status = 204
  }
  public async delete(ctx: Context) {
    const id = ctx.params.id;
    await this.manager.delete(
      id
    )
    ctx.status = 204
  }
}
