import { Context } from 'koa'
import {  SubFamily } from '../../entities'
import { AuthUser } from '../../lib/authentication'
import { FileUpload } from '../../lib/file_upload'
import { SubFamilyManager } from '../../managers'
import { SubFamilyModel } from './model'

export class  SubFamilyController {
  private manager:  SubFamilyManager
  private fileUpload: FileUpload
  private filePath: string = "SubFamily";


  constructor(manager:  SubFamilyManager, fileUpload: FileUpload) {
    this.manager = manager
    this.fileUpload = fileUpload
  }

  public async create(ctx: Context) {
    const authUser: AuthUser = ctx.state.user
    const  subFamilyDto:  SubFamily = ctx.request.body;
    subFamilyDto.updated_by = authUser.id
    const newSubFamily = await this.manager.create(subFamilyDto)
    ctx.body = new  SubFamilyModel(newSubFamily)
    ctx.status = 201
    ctx.set('location', '/api/v1/subFamily/me')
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
    const familyId = queryParams.family;    
     
    if(superKingdomId && kingdomId && phylumId && subPhylumId && crabClassId && crabOrderId && infraOrderId && sectionId && subSectionId && superFamilyId && familyId){
      const  crabClass = await this.manager.findBy(parseInt(superKingdomId[0]),parseInt(kingdomId[0]),parseInt(phylumId[0]),parseInt(subPhylumId[0]),parseInt(crabClassId[0]),parseInt(crabOrderId[0]),parseInt(infraOrderId[0]),parseInt(sectionId[0]),parseInt(subSectionId[0]),parseInt(superFamilyId[0]),parseInt(familyId[0]))
      ctx.body = crabClass;
      ctx.status = 200
    }else{
      ctx.body = "superKingdom, Kingdom, phylum, subPhylum, class, order, infraOrder, section, subSection, superFamily, family parameters are required"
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
    const SubFamily = await this.manager.findById(id)
    const images = this.fileUpload.uploadFiles(this.filePath, fileName, files);
     SubFamily.name = body.name;
     SubFamily.description = body.description;
     SubFamily.images = JSON.stringify(images);
     SubFamily.updated_by = authUser.id;
    const updatedSubFamily = await this.manager.update(SubFamily)
    ctx.body = new  SubFamilyModel(updatedSubFamily)
    ctx.status = 200
  }

  public async getById(ctx: Context) {
    const id = ctx.params.id;
    const  subFamily = await this.manager.findById(id)
    ctx.body = subFamily
    ctx.status = 200
  }

  public async getAll(ctx: Context) {
    const  subFamilyList = await this.manager.findAll()
    ctx.body =  subFamilyList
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
