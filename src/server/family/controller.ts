import { Context } from 'koa'
import {  Family } from '../../entities'
import { AuthUser } from '../../lib/authentication'
import { FileUpload } from '../../lib/file_upload'
import { FamilyManager } from '../../managers'
import { FamilyModel } from './model'

export class  FamilyController {
  private manager:  FamilyManager
  private fileUpload: FileUpload
  private filePath: string = "Family";


  constructor(manager:  FamilyManager, fileUpload: FileUpload) {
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
    const  familyDto:  Family = ctx.request.body;
    familyDto.updated_by = authUser.id
    familyDto.images = JSON.stringify(images)
    const newFamily = await this.manager.create(familyDto)
    ctx.body = new  FamilyModel(newFamily)
    ctx.status = 201
    ctx.set('location', '/api/v1/family/me')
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
    const family = await this.manager.findById(id)
    const images = this.fileUpload.uploadFiles(this.filePath, fileName, files);
     family.name = body.name;
     family.description = body.description;
     family.images = JSON.stringify(images);
     family.updated_by = authUser.id;
    const updatedFamily = await this.manager.update(family)
    ctx.body = new  FamilyModel(updatedFamily)
    ctx.status = 200
  }

  public async getById(ctx: Context) {
    const id = ctx.params.id;
    const  family = await this.manager.findById(id)
    ctx.body = new  FamilyModel(family)
    ctx.status = 200
  }

  public async getAll(ctx: Context) {
    const  familyList = await this.manager.findAll()
    ctx.body =  familyList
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
