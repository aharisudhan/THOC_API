import { Kingdom } from '../../entities'

export interface CreateKingdom {
  name: string
  superKingdom: number
}

export class KingdomModel {
  public id: number
  public name: string
  public images: any[]
  public status: string
  public description: string
  public updatedBy: number
  public superKingdom: number
  public created: Date
  public updated: Date

  constructor(Kingdom: Kingdom) {
    this.id = Kingdom.id
    this.name = Kingdom.name
    this.images = Kingdom.images
    this.status = Kingdom.status
    this.superKingdom = Kingdom.superKingdom
    this.description = Kingdom.description
    this.updatedBy = Kingdom.updated_by
    this.created = Kingdom.created
    this.updated = Kingdom.updated
  }
}
