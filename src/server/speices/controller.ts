import { Context } from 'koa'
import {  Species } from '../../entities'
import { AuthUser } from '../../lib/authentication'
import { FileUpload } from '../../lib/file_upload'
import { SpeciesManager } from '../../managers'
import { SpeciesModel } from './model'

export class  SpeciesController {
  private manager:  SpeciesManager
  private fileUpload: FileUpload
  private filePath: string = "Species";


  constructor(manager:  SpeciesManager, fileUpload: FileUpload) {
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
    const  speciesDto:  Species = ctx.request.body;
    speciesDto.updated_by = authUser.id
    speciesDto.images = JSON.stringify(images)
    const newSpecies = await this.manager.create(speciesDto)
    ctx.body = new  SpeciesModel(newSpecies)
    ctx.status = 201
    ctx.set('location', '/api/v1/species/me')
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
    const species = await this.manager.findById(id)
    const images = this.fileUpload.uploadFiles(this.filePath, fileName, files);
     species.name = body.name;
     species.description = body.description;
     species.images = JSON.stringify(images);
     species.updated_by = authUser.id;
    const updatedSpecies = await this.manager.update(species)
    ctx.body = new  SpeciesModel(updatedSpecies)
    ctx.status = 200
  }

  public async getById(ctx: Context) {
    const id = ctx.params.id;
    const  species = await this.manager.findById(id)
    ctx.body = new  SpeciesModel(species)
    ctx.status = 200
  }
  public async getByFamilyAndGenusId(ctx: Context) {
    const queryParams = ctx.request.query;
    const familyId = queryParams.familyId;    
    const genusId = queryParams.genusId;       
    if(familyId && genusId){
      const  genus = await this.manager.findByFamilyAndGenusId(parseInt(familyId[0]), parseInt(genusId[0]))
      ctx.body = new  SpeciesModel(genus)
      ctx.status = 200
    }else{
      ctx.body = "familyId & genusId parameters are required"
      ctx.status = 400
    }
  }

  public async getAll(ctx: Context) {
    const  speciesList = await this.manager.findAll()
    ctx.body =  speciesList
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
