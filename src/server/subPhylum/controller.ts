import { Context } from 'koa'
import {  SubPhylum } from '../../entities'
import { AuthUser } from '../../lib/authentication'
import { FileUpload } from '../../lib/file_upload'
import { SubPhylumManager } from '../../managers'
import { SubPhylumModel} from './model'

export class  SubPhylumController {
  private manager:  SubPhylumManager
  private fileUpload: FileUpload
  private filePath: string = "SubPhylum";


  constructor(manager:  SubPhylumManager, fileUpload: FileUpload) {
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
    const  SubPhylumDto:  SubPhylum = ctx.request.body;
     SubPhylumDto.updated_by = authUser.id
     SubPhylumDto.images = JSON.stringify(images)
    const newPhylum = await this.manager.create(SubPhylumDto)
    ctx.body = new  SubPhylumModel(newPhylum)
    ctx.status = 201
    ctx.set('location', '/api/v1/subphylum/me')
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
    const subPhylum = await this.manager.findById(id)
    const images = this.fileUpload.uploadFiles(this.filePath, fileName, files);
     subPhylum.name = body.name;
     subPhylum.description = body.description;
     subPhylum.images = JSON.stringify(images);
     subPhylum.updated_by = authUser.id;
    const updatedsubPhylum = await this.manager.update(subPhylum)
    ctx.body = new  SubPhylumModel(updatedsubPhylum)
    ctx.status = 200
  }

  public async getById(ctx: Context) {
    const id = ctx.params.id;
    const  subPhylum = await this.manager.findById(id)
    ctx.body = new  SubPhylumModel( subPhylum)
    ctx.status = 200
  }

  public async getAll(ctx: Context) {
    const  subPhylumList = await this.manager.findAll()
    ctx.body =  subPhylumList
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
