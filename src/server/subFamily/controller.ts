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
    const body = ctx.request.body;
    const fileName = body.name;
    const authUser: AuthUser = ctx.state.user

    let files = ctx.request.files.file
    if (!(files instanceof Array)) {
      files = new Array(files)
    }
    const images = this.fileUpload.uploadFiles(this.filePath, fileName, files);
    const  subFamilyDto:  SubFamily = ctx.request.body;
    subFamilyDto.updated_by = authUser.id
    subFamilyDto.images = JSON.stringify(images)
    const newSubFamily = await this.manager.create(subFamilyDto)
    ctx.body = new  SubFamilyModel(newSubFamily)
    ctx.status = 201
    ctx.set('location', '/api/v1/subFamily/me')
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
    ctx.body = new  SubFamilyModel(subFamily)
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
