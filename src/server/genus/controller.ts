import { Context } from 'koa'
import {  Genus } from '../../entities'
import { AuthUser } from '../../lib/authentication'
import { FileUpload } from '../../lib/file_upload'
import { GenusManager } from '../../managers'
import { GenusModel } from './model'

export class  GenusController {
  private manager:  GenusManager
  private fileUpload: FileUpload
  private filePath: string = "Genus";


  constructor(manager:  GenusManager, fileUpload: FileUpload) {
    this.manager = manager
    this.fileUpload = fileUpload
  }

  public async create(ctx: Context) {
    const authUser: AuthUser = ctx.state.user
    const  genusDto:  Genus = ctx.request.body;
    genusDto.updated_by = authUser.id
    const newGenus = await this.manager.create(genusDto)
    ctx.body = new  GenusModel(newGenus)
    ctx.status = 201
    ctx.set('location', '/api/v1/genus/me')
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
    const subFamilyId = queryParams.subFamily;    
     
    if(superKingdomId && kingdomId && phylumId && subPhylumId && crabClassId && crabOrderId && infraOrderId && sectionId && subSectionId && superFamilyId && familyId && subFamilyId){
      const  crabClass = await this.manager.findBy(parseInt(superKingdomId[0]),parseInt(kingdomId[0]),parseInt(phylumId[0]),parseInt(subPhylumId[0]),parseInt(crabClassId[0]),parseInt(crabOrderId[0]),parseInt(infraOrderId[0]),parseInt(sectionId[0]),parseInt(subSectionId[0]),parseInt(superFamilyId[0]),parseInt(familyId[0]),parseInt(subFamilyId[0]))
      ctx.body = crabClass;
      ctx.status = 200
    }else{
      ctx.body = "superKingdom, Kingdom, phylum, subPhylum, class, order, infraOrder, section, subSection, superFamily, family,subFamily parameters are required"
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
    const genus = await this.manager.findById(id)
    const images = this.fileUpload.uploadFiles(this.filePath, fileName, files);
     genus.name = body.name;
     genus.description = body.description;
     genus.images = JSON.stringify(images);
     genus.updated_by = authUser.id;
    const updatedGenus = await this.manager.update(genus)
    ctx.body = new  GenusModel(updatedGenus)
    ctx.status = 200
  }

  public async getById(ctx: Context) {
    const id = ctx.params.id;
    const  genus = await this.manager.findById(id)
    ctx.body = genus
    ctx.status = 200
  }
  public async getByFamilyId(ctx: Context) {
    const queryParams = ctx.request.query;
    const familyId = queryParams.familyId;    
    if(familyId){
      const genusList = await this.manager.findByFamilyId(parseInt(familyId[0]))
      ctx.body = genusList
      ctx.status = 200
    }else{
      ctx.body = "familyId parameter is required"
      ctx.status = 400
    }
  }

  public async getAll(ctx: Context) {
    const  genusList = await this.manager.findAll()
    ctx.body =  genusList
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
