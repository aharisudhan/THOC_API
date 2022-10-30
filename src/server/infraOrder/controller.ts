import { Context } from 'koa'
import {  InfraOrder } from '../../entities'
import { AuthUser } from '../../lib/authentication'
import { FileUpload } from '../../lib/file_upload'
import { InfraOrderManager } from '../../managers'
import { InfraOrderModel } from './model'

export class  InfraOrderController {
  private manager:  InfraOrderManager
  private fileUpload: FileUpload
  private filePath: string = "InfraOrder";


  constructor(manager:  InfraOrderManager, fileUpload: FileUpload) {
    this.manager = manager
    this.fileUpload = fileUpload
  }

  public async create(ctx: Context) {
    const body = ctx.request.body;
    const fileName = body.name;
    const authUser: AuthUser = ctx.state.user

    let files = ctx.request.files.file
    if (!(files instanceof Array)) {
      files = new Array(files)
    }
    const images = this.fileUpload.uploadFiles(this.filePath, fileName, files);
    const  infraOrderDto:  InfraOrder = ctx.request.body;
     infraOrderDto.updated_by = authUser.id
     infraOrderDto.images = JSON.stringify(images)
    const newInfraOrder = await this.manager.create(infraOrderDto)
    ctx.body = new  InfraOrderModel(newInfraOrder)
    ctx.status = 201
    ctx.set('location', '/api/v1/infraOrder/me')
  }


 
  
  public async getBy(ctx: Context) {
    const queryParams = ctx.request.query;
    const superKingdomId = queryParams.superKingdom;    
    const kingdomId = queryParams.kingdom;    
    const phylumId = queryParams.phylum;    
    const subPhylumId = queryParams.subPhylum;    
    const crabClassId = queryParams.class;    
    const crabOrderId = queryParams.order;    
    if(superKingdomId && kingdomId && phylumId && subPhylumId && crabClassId && crabOrderId){
      const  crabClass = await this.manager.findBy(parseInt(superKingdomId[0]),parseInt(kingdomId[0]),parseInt(phylumId[0]),parseInt(subPhylumId[0]),parseInt(crabClassId[0]),parseInt(crabOrderId[0]))
      ctx.body = crabClass;
      ctx.status = 200
    }else{
      ctx.body = "superKingdom, Kingdom, phylum, subPhylum, class parameters are required"
      ctx.status = 400
    }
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
    const crabInfraOrder = await this.manager.findById(id)
    const images = this.fileUpload.uploadFiles(this.filePath, fileName, files);
     crabInfraOrder.name = body.name;
     crabInfraOrder.description = body.description;
     crabInfraOrder.images = JSON.stringify(images);
     crabInfraOrder.updated_by = authUser.id;
    const updatedcrabInfraOrder = await this.manager.update(crabInfraOrder)
    ctx.body = new  InfraOrderModel(updatedcrabInfraOrder)
    ctx.status = 200
  }

  public async getById(ctx: Context) {
    const id = ctx.params.id;
    const  crabInfraOrder = await this.manager.findById(id)
    ctx.body =crabInfraOrder
    ctx.status = 200
  }

  public async getAll(ctx: Context) {
    const  crabInfraOrderList = await this.manager.findAll()
    ctx.body =  crabInfraOrderList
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
