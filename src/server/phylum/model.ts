import { Phylum } from '../../entities'

export interface CreatePhylum {
  name: string
  superKingdom: number
  kingdom: number
}

export class PhylumModel {
  public id: number
  public name: string
  public images: any[]
  public status: string
  public description: string
  public updatedBy: number
  public superKingdom: number
  public kingdom: number
  public created: Date
  public updated: Date

  constructor(phylum: Phylum) {
    this.id = phylum.id
    this.name = phylum.name
    this.images = phylum.images
    this.status = phylum.status
    this.superKingdom = phylum.superKingdom
    this.kingdom = phylum.kingdom
    this.description = phylum.description
    this.updatedBy = phylum.updated_by
    this.created = phylum.created
    this.updated = phylum.updated
  }
}
