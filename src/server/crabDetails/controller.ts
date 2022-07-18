import { Context } from 'koa'
import {  CrabDetails } from '../../entities'
import { AuthUser } from '../../lib/authentication'
import { FileUpload } from '../../lib/file_upload'
import { CrabDetailsManager } from '../../managers'
import { crabDetailsModel } from './model'

export class  CrabDetailsController {
  private manager:  CrabDetailsManager
  private fileUpload: FileUpload
  private filePath: string = "Crabs";


  constructor(manager:  CrabDetailsManager, fileUpload: FileUpload) {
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
    const  crabDetailsDto:  CrabDetails = ctx.request.body;
    crabDetailsDto.updated_by = authUser.id
    crabDetailsDto.images = JSON.stringify(images)
    const newSpecies = await this.manager.create(crabDetailsDto)
    ctx.body = new  crabDetailsModel(newSpecies)
    ctx.status = 201
    ctx.set('location', '/api/v1/crabDetails/me')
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
    ctx.body = new  crabDetailsModel(updatedSpecies)
    ctx.status = 200
  }

  public async getById(ctx: Context) {
    const id = ctx.params.id;
    const  crabDetails = await this.manager.findById(id)
    ctx.body = new  crabDetailsModel(crabDetails)
    ctx.status = 200
  }

  public async getAll(ctx: Context) {
    const  crabDetailsList = await this.manager.findAll()
    ctx.body =  crabDetailsList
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
