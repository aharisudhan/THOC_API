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
    const authUser: AuthUser = ctx.state.user
    const  speciesDto:  Species = ctx.request.body;
    speciesDto.updated_by = authUser.id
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
    ctx.body = species
    ctx.status = 200
  }
  public async getByFamilyAndGenusId(ctx: Context) {
    const queryParams = ctx.request.query;
    const familyId = queryParams.familyId;    
    const genusId = queryParams.genusId;       
    if(familyId && genusId){
      const  genus = await this.manager.findByFamilyAndGenusId(parseInt(familyId[0]), parseInt(genusId[0]))
      ctx.body = genus;
      ctx.status = 200
    }else{
      ctx.body = "familyId & genusId parameters are required"
      ctx.status = 400
    }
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
    const genusId = queryParams.genus;    
     
    if(superKingdomId && kingdomId && phylumId && subPhylumId && crabClassId && crabOrderId && infraOrderId && sectionId && subSectionId && superFamilyId && familyId && subFamilyId && genusId){
      const  crabClass = await this.manager.findBy(parseInt(superKingdomId[0]),parseInt(kingdomId[0]),parseInt(phylumId[0]),parseInt(subPhylumId[0]),parseInt(crabClassId[0]),parseInt(crabOrderId[0]),parseInt(infraOrderId[0]),parseInt(sectionId[0]),parseInt(subSectionId[0]),parseInt(superFamilyId[0]),parseInt(familyId[0]),parseInt(subFamilyId[0]),parseInt(genusId[0]))
      ctx.body = crabClass;
      ctx.status = 200
    }else{
      ctx.body = "superKingdom, Kingdom, phylum, subPhylum, class, order, infraOrder, section, subSection, superFamily, family,subFamily, genus parameters are required"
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
