import { Context } from 'koa'
import {  CrabSection } from '../../entities'
import { AuthUser } from '../../lib/authentication'
import { FileUpload } from '../../lib/file_upload'
import { CrabSectionManager } from '../../managers'
import { SectionModel } from './model'

export class  SectionController {
  private manager:  CrabSectionManager
  private fileUpload: FileUpload
  private filePath: string = "Section";


  constructor(manager:  CrabSectionManager, fileUpload: FileUpload) {
    this.manager = manager
    this.fileUpload = fileUpload
  }

  public async create(ctx: Context) {
    const authUser: AuthUser = ctx.state.user
    const  crabSectionDto:  CrabSection = ctx.request.body;
    crabSectionDto.updated_by = authUser.id
    const newInfraOrder = await this.manager.create(crabSectionDto)
    ctx.body = new  SectionModel(newInfraOrder)
    ctx.status = 201
    ctx.set('location', '/api/v1/section/me')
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
    const crabSection = await this.manager.findById(id)
    const images = this.fileUpload.uploadFiles(this.filePath, fileName, files);
     crabSection.name = body.name;
     crabSection.description = body.description;
     crabSection.images = JSON.stringify(images);
     crabSection.updated_by = authUser.id;
    const updatedcrabSection = await this.manager.update(crabSection)
    ctx.body = new  SectionModel(updatedcrabSection)
    ctx.status = 200
  }

  public async getById(ctx: Context) {
    const id = ctx.params.id;
    const  crabSection = await this.manager.findById(id)
    ctx.body = crabSection
    ctx.status = 200
  }

  public async getAll(ctx: Context) {
    const  crabSectionList = await this.manager.findAll()
    ctx.body =  crabSectionList
    ctx.status = 200
  }
  
  
  public async getBy(ctx: Context) {
    const queryParams = ctx.request.query;
    const superKingdomId = queryParams.superKingdom;    
    const kingdomId = queryParams.kingdom;    
    const phylumId = queryParams.phylum;    
    const subPhylumId = queryParams.subPhylum;    
    const crabClassId = queryParams.class;    
    const crabOrderId = queryParams.order;    
    const infraOrderId = queryParams.infraOrder;    
    if(superKingdomId && kingdomId && phylumId && subPhylumId && crabClassId && crabOrderId && infraOrderId){
      const  crabClass = await this.manager.findBy(parseInt(superKingdomId[0]),parseInt(kingdomId[0]),parseInt(phylumId[0]),parseInt(subPhylumId[0]),parseInt(crabClassId[0]),parseInt(crabOrderId[0]),parseInt(infraOrderId[0]))
      ctx.body = crabClass;
      ctx.status = 200
    }else{
      ctx.body = "superKingdom, Kingdom, phylum, subPhylum, class, order, infraOrder parameters are required"
      ctx.status = 400
    }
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
