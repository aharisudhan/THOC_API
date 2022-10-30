import { Context } from 'koa'
import {  Kingdom } from '../../entities'
import { AuthUser } from '../../lib/authentication'
import { FileUpload } from '../../lib/file_upload'
import {  KingdomManager } from '../../managers'
import { KingdomModel} from './model'

export class  KingdomController {
  private manager:  KingdomManager
  private fileUpload: FileUpload
  private filePath: string = "kingdom";


  constructor(manager:  KingdomManager, fileUpload: FileUpload) {
    this.manager = manager
    this.fileUpload = fileUpload
  }

  public async create(ctx: Context) {
    const body = ctx.request.body;
    const authUser: AuthUser = ctx.state.user;
    const  KingdomDto:  Kingdom = body;
    KingdomDto.updated_by = authUser.id;
    const newKingdom = await this.manager.create( KingdomDto)
    ctx.body = new  KingdomModel(newKingdom)
    ctx.status = 201
    ctx.set('location', '/api/v1/kingdom/me')
  }


  public async update(ctx: Context) {
    const body = ctx.request.body;
    const authUser: AuthUser = ctx.state.user
    const id = body.id;
    const fileName = body.name;
    let files = ctx.request.files.file
    if (!(files instanceof Array)) {
      files = new Array(files)
    }
    const kingdom = await this.manager.findById(id)
    const images = this.fileUpload.uploadFiles(this.filePath, fileName, files);
     kingdom.name = body.name;
     kingdom.description = body.description;
     kingdom.images = JSON.stringify(images);
     kingdom.updated_by = authUser.id;
    const updatedKingdom = await this.manager.update(kingdom)
    ctx.body = new  KingdomModel(updatedKingdom)
    ctx.status = 200
  }

  public async getById(ctx: Context) {
    const id = ctx.params.id;
    const  Kingdom = await this.manager.findById(id)
    ctx.body =  Kingdom
    ctx.status = 200
  }

  public async getBy(ctx: Context) {
    const queryParams = ctx.request.query;
    const superKingdomId = queryParams.superKingdom;    
    if(superKingdomId){
      const  kingdom = await this.manager.findBy(parseInt(superKingdomId[0]))
      ctx.body = kingdom;
      ctx.status = 200
    }else{
      ctx.body = "superKingdom  parameters are required"
      ctx.status = 400
    }
  }
  public async getAll(ctx: Context) {
    const  KingdomList = await this.manager.findAll()
    ctx.body =  KingdomList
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
