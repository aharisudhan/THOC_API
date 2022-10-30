import { Context } from 'koa'
import {  SuperFamily } from '../../entities'
import { AuthUser } from '../../lib/authentication'
import { FileUpload } from '../../lib/file_upload'
import { SuperFamilyManager } from '../../managers'
import { SuperFamilyModel } from './model'

export class  SuperFamilyController {
  private manager:  SuperFamilyManager
  private fileUpload: FileUpload
  private filePath: string = "SuperFamily";


  constructor(manager:  SuperFamilyManager, fileUpload: FileUpload) {
    this.manager = manager
    this.fileUpload = fileUpload
  }

  public async create(ctx: Context) {
  const authUser: AuthUser = ctx.state.user
  const  superFamilyDto:  SuperFamily = ctx.request.body;
   superFamilyDto.updated_by = authUser.id
  const newSuperFamily = await this.manager.create(superFamilyDto)
  ctx.body = new  SuperFamilyModel(newSuperFamily)
  ctx.status = 201
  ctx.set('location', '/api/v1/superFamily/me')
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
    const superFamily = await this.manager.findById(id)
    const images = this.fileUpload.uploadFiles(this.filePath, fileName, files);
     superFamily.name = body.name;
     superFamily.description = body.description;
     superFamily.images = JSON.stringify(images);
     superFamily.updated_by = authUser.id;
    const updatedSuperFamily = await this.manager.update(superFamily)
    ctx.body = new  SuperFamilyModel(updatedSuperFamily)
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
    const sectionId = queryParams.section;    
    const subSectionId = queryParams.subSection;    
     
    if(superKingdomId && kingdomId && phylumId && subPhylumId && crabClassId && crabOrderId && infraOrderId && sectionId && subSectionId ){
      const  crabClass = await this.manager.findBy(parseInt(superKingdomId[0]),parseInt(kingdomId[0]),parseInt(phylumId[0]),parseInt(subPhylumId[0]),parseInt(crabClassId[0]),parseInt(crabOrderId[0]),parseInt(infraOrderId[0]),parseInt(sectionId[0]),parseInt(subSectionId[0]))
      ctx.body = crabClass;
      ctx.status = 200
    }else{
      ctx.body = "superKingdom, Kingdom, phylum, subPhylum, class, order, infraOrder, section, subSection, superFamilyId parameters are required"
      ctx.status = 400
    }
  }
  public async getById(ctx: Context) {
    const id = ctx.params.id;
    const  superFamily = await this.manager.findById(id)
    ctx.body = superFamily
    ctx.status = 200
  }

  public async getAll(ctx: Context) {
    const  superFamilyList = await this.manager.findAll()
    ctx.body =  superFamilyList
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
