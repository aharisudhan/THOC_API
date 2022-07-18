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
    const body = ctx.request.body;
    const fileName = body.name;
    const authUser: AuthUser = ctx.state.user

    let files = ctx.request.files.file
    if (!(files instanceof Array)) {
      files = new Array(files)
    }
    const images = this.fileUpload.uploadFiles(this.filePath, fileName, files);
    const  superFamilyDto:  SuperFamily = ctx.request.body;
     superFamilyDto.updated_by = authUser.id
     superFamilyDto.images = JSON.stringify(images)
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

  public async getById(ctx: Context) {
    const id = ctx.params.id;
    const  superFamily = await this.manager.findById(id)
    ctx.body = new  SuperFamilyModel( superFamily)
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
