import { Species } from '../../entities'

export interface CreateSpecies {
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
  genus: number
}

export class SpeciesModel {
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
  public genus: number
  public created: Date
  public updated: Date

  constructor(species: Species) {
    this.id = species.id
    this.name = species.name
    this.images = species.images
    this.status = species.status
    this.superKingdom = species.superKingdom
    this.kingdom = species.kingdom
    this.phylum = species.phylum
    this.subPhylum = species.subPhylum
    this.class = species.crabClass
    this.order = species.crabOrder
    this.infraOrder = species.infraOrder
    this.section = species.crabSection
    this.subSection = species.subSection
    this.superFamily = species.superFamily
    this.family = species.family
    this.subFamily = species.subFamily
    this.genus = species.genus
    this.description = species.description
    this.updatedBy = species.updated_by
    this.created = species.created
    this.updated = species.updated
  }
}
