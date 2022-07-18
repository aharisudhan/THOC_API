import { Context } from 'koa'
import {  SubSection } from '../../entities'
import { AuthUser } from '../../lib/authentication'
import { FileUpload } from '../../lib/file_upload'
import { SubSectionManager } from '../../managers'
import { SubSectionModel } from './model'

export class  SubSectionController {
  private manager:  SubSectionManager
  private fileUpload: FileUpload
  private filePath: string = "SubSection";


  constructor(manager:  SubSectionManager, fileUpload: FileUpload) {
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
    const  subSectionDto:  SubSection = ctx.request.body;
     subSectionDto.updated_by = authUser.id
     subSectionDto.images = JSON.stringify(images)
    const newSubSection = await this.manager.create(subSectionDto)
    ctx.body = new  SubSectionModel(newSubSection)
    ctx.status = 201
    ctx.set('location', '/api/v1/subSection/me')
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
    const subSection = await this.manager.findById(id)
    const images = this.fileUpload.uploadFiles(this.filePath, fileName, files);
     subSection.name = body.name;
     subSection.description = body.description;
     subSection.images = JSON.stringify(images);
     subSection.updated_by = authUser.id;
    const updatedsubSection = await this.manager.update(subSection)
    ctx.body = new  SubSectionModel(updatedsubSection)
    ctx.status = 200
  }

  public async getById(ctx: Context) {
    const id = ctx.params.id;
    const  crabSection = await this.manager.findById(id)
    ctx.body = new  SubSectionModel( crabSection)
    ctx.status = 200
  }

  public async getAll(ctx: Context) {
    const  crabSectionList = await this.manager.findAll()
    ctx.body =  crabSectionList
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
