import { Context } from 'koa'
import {  Phylum } from '../../entities'
import { AuthUser } from '../../lib/authentication'
import { FileUpload } from '../../lib/file_upload'
import { PhylumManager } from '../../managers'
import { PhylumModel} from './model'

export class  PhylumController {
  private manager:  PhylumManager
  private fileUpload: FileUpload
  private filePath: string = "Phylum";


  constructor(manager:  PhylumManager, fileUpload: FileUpload) {
    this.manager = manager
    this.fileUpload = fileUpload
  }

  public async create(ctx: Context) {
    const authUser: AuthUser = ctx.state.user
    const  PhylumDto:  Phylum = ctx.request.body;
    PhylumDto.updated_by = authUser.id
    const newPhylum = await this.manager.create(PhylumDto)
    ctx.body = new  PhylumModel(newPhylum)
    ctx.status = 201
    ctx.set('location', '/api/v1/phylum/me')
  }


  public async getBy(ctx: Context) {
    const queryParams = ctx.request.query;
    const superKingdomId = queryParams.superKingdom;    
    const kingdomId = queryParams.kingdom;    
    if(superKingdomId && kingdomId){
      const  phylum = await this.manager.findBy(parseInt(superKingdomId[0]),parseInt(kingdomId[0]))
      ctx.body = phylum;
      ctx.status = 200
    }else{
      ctx.body = "superKingdom and Kingdom parameters are required"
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
    const phylum = await this.manager.findById(id)
    const images = this.fileUpload.uploadFiles(this.filePath, fileName, files);
     phylum.name = body.name;
     phylum.description = body.description;
     phylum.images = JSON.stringify(images);
     phylum.updated_by = authUser.id;
    const updatedPhylum = await this.manager.update(phylum)
    ctx.body = new  PhylumModel(updatedPhylum)
    ctx.status = 200
  }

  public async getById(ctx: Context) {
    const id = ctx.params.id;
    const  phylum = await this.manager.findById(id)
    ctx.body = phylum
    ctx.status = 200
  }

  public async getAll(ctx: Context) {
    const  phylumList = await this.manager.findAll()
    ctx.body =  phylumList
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
