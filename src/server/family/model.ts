import { Family } from '../../entities'

export interface CreateFamily {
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
}

export class FamilyModel {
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
  public created: Date
  public updated: Date

  constructor(family: Family) {
    this.id = family.id
    this.name = family.name
    this.images = family.images
    this.status = family.status
    this.superKingdom = family.superKingdom
    this.kingdom = family.kingdom
    this.phylum = family.phylum
    this.subPhylum = family.subPhylum
    this.class = family.crabClass
    this.order = family.crabOrder
    this.infraOrder = family.infraOrder
    this.section = family.crabSection
    this.subSection = family.subSection
    this.superFamily = family.superFamily
    this.description = family.description
    this.updatedBy = family.updated_by
    this.created = family.created
    this.updated = family.updated
  }
}
