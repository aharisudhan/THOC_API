import { Context } from 'koa'
// import { SuperKingdom } from '../../entities'
import { AuthUser } from '../../lib/authentication'
import { FileUpload } from '../../lib/file_upload'
import { SuperKingdomManager } from '../../managers'
import {SuperKingdomModel} from './model'

export class SuperKingdomController {
  private manager: SuperKingdomManager
  private fileUpload: FileUpload
  private filePath: string = "superKingdom";


  constructor(manager: SuperKingdomManager, fileUpload: FileUpload) {
    this.manager = manager
    this.fileUpload = fileUpload
  }

  public async create(ctx: Context) {
    const body = ctx.request.body.data;
    console.log("ctx.request.name:: ", body.name);
    // console.log("ctx.request.images:: ", body.images);
    console.log("ctx.request.dec:: ", body.description);
    
    const fileName = body.name;
    // const authUser: AuthUser = ctx.state.user
    let files = ctx.request.body.images
    console.log("files size::", files.length);
    console.log("files::", files);
    
    if (!(files instanceof Array)) {
      files = new Array(files)
    }
    console.log("files", files);
    
    const images = this.fileUpload.uploadFiles(this.filePath, fileName, files);
    console.log("images:: ", images);
    
    // const superKingdomDto: SuperKingdom = ctx.request.body;
    // superKingdomDto.updated_by = authUser.id
    // superKingdomDto.images = JSON.stringify(images)
    // const newSuperKingdom = await this.manager.create(superKingdomDto)
    // ctx.body = new SuperKingdomModel(newSuperKingdom)
    ctx.status = 201
    // ctx.set('location', '/api/v1/superKingdom/me')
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
    const superKingdom = await this.manager.findById(id)
    const images = this.fileUpload.uploadFiles(this.filePath, fileName, files);
    superKingdom.name = body.name;
    superKingdom.description = body.description;
    superKingdom.images = JSON.stringify(images);
    superKingdom.updated_by = authUser.id;
    const updatedSuperKingdom = await this.manager.update(superKingdom)
    ctx.body = new SuperKingdomModel(updatedSuperKingdom)
    ctx.status = 200
  }

  public async getById(ctx: Context) {
    const id = ctx.params.id;
    const superKingdom = await this.manager.findById(id)
    ctx.body = superKingdom
    ctx.status = 200
  }

  public async getAll(ctx: Context) {
    const superKingdomList = await this.manager.findAll()
    ctx.body = superKingdomList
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
