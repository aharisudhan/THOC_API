import { SubSection } from '../../entities'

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
}

export class SubSectionModel {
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
  public created: Date
  public updated: Date

  constructor(subSection: SubSection) {
    this.id = subSection.id
    this.name = subSection.name
    this.images = subSection.images
    this.status = subSection.status
    this.superKingdom = subSection.superKingdom
    this.kingdom = subSection.kingdom
    this.phylum = subSection.phylum
    this.subPhylum = subSection.subPhylum
    this.class = subSection.crabClass
    this.order = subSection.crabOrder
    this.infraOrder = subSection.infraOrder
    this.section = subSection.crabSection
    this.description = subSection.description
    this.updatedBy = subSection.updated_by
    this.created = subSection.created
    this.updated = subSection.updated
  }
}
