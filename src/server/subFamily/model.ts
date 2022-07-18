import { SubFamily } from '../../entities'

export interface CreateSubFamily {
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
  superFamily: number
  family: number
}

export class SubFamilyModel {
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
  public superFamily: number
  public family: number
  public created: Date
  public updated: Date

  constructor(subFamily: SubFamily) {
    this.id = subFamily.id
    this.name = subFamily.name
    this.images = subFamily.images
    this.status = subFamily.status
    this.superKingdom = subFamily.superKingdom
    this.kingdom = subFamily.kingdom
    this.phylum = subFamily.phylum
    this.subPhylum = subFamily.subPhylum
    this.class = subFamily.crabClass
    this.order = subFamily.crabOrder
    this.infraOrder = subFamily.infraOrder
    this.section = subFamily.crabSection
    this.subSection = subFamily.subSection
    this.superFamily = subFamily.superFamily
    this.family = subFamily.family
    this.description = subFamily.description
    this.updatedBy = subFamily.updated_by
    this.created = subFamily.created
    this.updated = subFamily.updated
  }
}
