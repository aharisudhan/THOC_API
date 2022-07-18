import { SuperFamily } from '../../entities'

export interface CreateSubSection {
  name: string
  superKingdom: number
  kingdom: number
  phylum: number
  subPhylum: number
  class: number
  order: number
  infraOrder: number
  section: number
  subSection: number
}

export class SuperFamilyModel {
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
  public section: number
  public subSection: number
  public created: Date
  public updated: Date

  constructor(superFamily: SuperFamily) {
    this.id = superFamily.id
    this.name = superFamily.name
    this.images = superFamily.images
    this.status = superFamily.status
    this.superKingdom = superFamily.superKingdom
    this.kingdom = superFamily.kingdom
    this.phylum = superFamily.phylum
    this.subPhylum = superFamily.subPhylum
    this.class = superFamily.crabClass
    this.order = superFamily.crabOrder
    this.infraOrder = superFamily.infraOrder
    this.section = superFamily.crabSection
    this.subSection = superFamily.subSection
    this.description = superFamily.description
    this.updatedBy = superFamily.updated_by
    this.created = superFamily.created
    this.updated = superFamily.updated
  }
}
