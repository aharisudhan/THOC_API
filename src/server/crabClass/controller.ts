import { Context } from 'koa'
import {  CrabClass } from '../../entities'
import { AuthUser } from '../../lib/authentication'
import { FileUpload } from '../../lib/file_upload'
import { CrabClassManager } from '../../managers'
import { ClassModel } from './model'

export class  ClassController {
  private manager:  CrabClassManager
  private fileUpload: FileUpload
  private filePath: string = "Class";


  constructor(manager:  CrabClassManager, fileUpload: FileUpload) {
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
    const  classDto:  CrabClass = ctx.request.body;
     classDto.updated_by = authUser.id
     classDto.images = JSON.stringify(images)
    const newPhylum = await this.manager.create(classDto)
    ctx.body = new  ClassModel(newPhylum)
    ctx.status = 201
    ctx.set('location', '/api/v1/class/me')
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
    const crabClass = await this.manager.findById(id)
    const images = this.fileUpload.uploadFiles(this.filePath, fileName, files);
     crabClass.name = body.name;
     crabClass.description = body.description;
     crabClass.images = JSON.stringify(images);
     crabClass.updated_by = authUser.id;
    const updatedcrabClass = await this.manager.update(crabClass)
    ctx.body = new  ClassModel(updatedcrabClass)
    ctx.status = 200
  }

  public async getById(ctx: Context) {
    const id = ctx.params.id;
    const  crabClass = await this.manager.findById(id)
    ctx.body = new  ClassModel( crabClass)
    ctx.status = 200
  }

  public async getAll(ctx: Context) {
    const  crabClassList = await this.manager.findAll()
    ctx.body =  crabClassList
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
