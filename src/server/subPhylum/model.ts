import { SubPhylum } from '../../entities'

export interface CreateSubPhylum {
  name: string
  superKingdom: number
  kingdom: number
  phylum: number
}

export class SubPhylumModel {
  public id: number
  public name: string
  public images: any[]
  public status: string
  public description: string
  public updatedBy: number
  public superKingdom: number
  public kingdom: number
  public phylum: number
  public created: Date
  public updated: Date

  constructor(subPhylum: SubPhylum) {
    this.id = subPhylum.id
    this.name = subPhylum.name
    this.images = subPhylum.images
    this.status = subPhylum.status
    this.superKingdom = subPhylum.superKingdom
    this.kingdom = subPhylum.kingdom
    this.phylum = subPhylum.phylum
    this.description = subPhylum.description
    this.updatedBy = subPhylum.updated_by
    this.created = subPhylum.created
    this.updated = subPhylum.updated
  }
}
