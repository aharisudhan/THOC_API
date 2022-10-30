import { Context } from 'koa'
import {  Family } from '../../entities'
import { AuthUser } from '../../lib/authentication'
import { FileUpload } from '../../lib/file_upload'
import { FamilyManager } from '../../managers'
import { FamilyModel } from './model'

export class  FamilyController {
  private manager:  FamilyManager
  private fileUpload: FileUpload
  private filePath: string = "Family";


  constructor(manager:  FamilyManager, fileUpload: FileUpload) {
    this.manager = manager
    this.fileUpload = fileUpload
  }

  public async create(ctx: Context) {
    const authUser: AuthUser = ctx.state.user
    const  familyDto:  Family = ctx.request.body;
    familyDto.updated_by = authUser.id
    const newFamily = await this.manager.create(familyDto)
    ctx.body = new  FamilyModel(newFamily)
    ctx.status = 201
    ctx.set('location', '/api/v1/family/me')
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
    const family = await this.manager.findById(id)
    const images = this.fileUpload.uploadFiles(this.filePath, fileName, files);
     family.name = body.name;
     family.description = body.description;
     family.images = JSON.stringify(images);
     family.updated_by = authUser.id;
    const updatedFamily = await this.manager.update(family)
    ctx.body = new  FamilyModel(updatedFamily)
    ctx.status = 200
  }

  public async getById(ctx: Context) {
    const id = ctx.params.id;
    const  family = await this.manager.findById(id)
    ctx.body = family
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
    const superFamilyId = queryParams.superFamily;    
     
    if(superKingdomId && kingdomId && phylumId && subPhylumId && crabClassId && crabOrderId && infraOrderId && sectionId && subSectionId && superFamilyId){
      const  crabClass = await this.manager.findBy(parseInt(superKingdomId[0]),parseInt(kingdomId[0]),parseInt(phylumId[0]),parseInt(subPhylumId[0]),parseInt(crabClassId[0]),parseInt(crabOrderId[0]),parseInt(infraOrderId[0]),parseInt(sectionId[0]),parseInt(subSectionId[0]),parseInt(superFamilyId[0]))
      ctx.body = crabClass;
      ctx.status = 200
    }else{
      ctx.body = "superKingdom, Kingdom, phylum, subPhylum, class, order, infraOrder, section, subSection, superFamily parameters are required"
      ctx.status = 400
    }
  }
  
  public async getAll(ctx: Context) {
    const  familyList = await this.manager.findAll()
    ctx.body =  familyList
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
