import { SuperKingdom } from '../../entities'

export interface CreateSuperKingdom {
  name: string
}

export class SuperKingdomModel {
  public id: number
  public name: string
  public images: any[]
  public status: string
  public description: string
  public updatedBy: number
  public created: Date
  public updated: Date

  constructor(superKingdom: SuperKingdom) {
    this.id = superKingdom.id
    this.name = superKingdom.name
    this.images = superKingdom.images
    this.status = superKingdom.status
    this.description = superKingdom.description
    this.updatedBy = superKingdom.updated_by
    this.created = superKingdom.created
    this.updated = superKingdom.updated
  }
}
