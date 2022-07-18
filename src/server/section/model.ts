import { CrabSection } from '../../entities'

export interface CreateSection {
  name: string
  superKingdom: number
  kingdom: number
  phylum: number
  subPhylum: number
  class: number
  order: number
  infraOrder: number
}

export class SectionModel {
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
  public class: number
  public order: number
  public infraOrder: number
  public created: Date
  public updated: Date

  constructor(crabSection: CrabSection) {
    this.id = crabSection.id
    this.name = crabSection.name
    this.images = crabSection.images
    this.status = crabSection.status
    this.superKingdom = crabSection.superKingdom
    this.kingdom = crabSection.kingdom
    this.phylum = crabSection.phylum
    this.subPhylum = crabSection.subPhylum
    this.class = crabSection.crabClass
    this.order = crabSection.crabOrder
    this.infraOrder = crabSection.infraOrder
    this.description = crabSection.description
    this.updatedBy = crabSection.updated_by
    this.created = crabSection.created
    this.updated = crabSection.updated
  }
}
