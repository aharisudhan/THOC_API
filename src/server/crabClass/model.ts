import { CrabClass } from '../../entities'

export interface CreateClass {
  name: string
  superKingdom: number
  kingdom: number
  phylum: number
  subPhylum: number
}

export class ClassModel {
  public id: number
  public name: string
  public images: any[]
  public status: string
  public description: string
  public updatedBy: number
  public superKingdom: number
  public kingdom: number
  public phylum: number
  public subPhylum: number
  public created: Date
  public updated: Date

  constructor(crabClass: CrabClass) {
    this.id = crabClass.id
    this.name = crabClass.name
    this.images = crabClass.images
    this.status = crabClass.status
    this.superKingdom = crabClass.superKingdom
    this.kingdom = crabClass.kingdom
    this.phylum = crabClass.phylum
    this.subPhylum = crabClass.subPhylum
    this.description = crabClass.description
    this.updatedBy = crabClass.updated_by
    this.created = crabClass.created
    this.updated = crabClass.updated
  }
}
