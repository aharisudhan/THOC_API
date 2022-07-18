import { Genus } from '../../entities'

export interface CreateGenus {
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
  subFamily: number
}

export class GenusModel {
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
  public subFamily: number
  public created: Date
  public updated: Date

  constructor(genus: Genus) {
    this.id = genus.id
    this.name = genus.name
    this.images = genus.images
    this.status = genus.status
    this.superKingdom = genus.superKingdom
    this.kingdom = genus.kingdom
    this.phylum = genus.phylum
    this.subPhylum = genus.subPhylum
    this.class = genus.crabClass
    this.order = genus.crabOrder
    this.infraOrder = genus.infraOrder
    this.section = genus.crabSection
    this.subSection = genus.subSection
    this.superFamily = genus.superFamily
    this.family = genus.family
    this.subFamily = genus.subFamily
    this.description = genus.description
    this.updatedBy = genus.updated_by
    this.created = genus.created
    this.updated = genus.updated
  }
}
