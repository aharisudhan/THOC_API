import { CrabOrder } from '../../entities'

export interface CreateOrder {
  name: string
  superKingdom: number
  kingdom: number
  phylum: number
  subPhylum: number
  class: number
}

export class OrderModel {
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
  public created: Date
  public updated: Date

  constructor(crabOrder: CrabOrder) {
    this.id = crabOrder.id
    this.name = crabOrder.name
    this.images = crabOrder.images
    this.status = crabOrder.status
    this.superKingdom = crabOrder.superKingdom
    this.kingdom = crabOrder.kingdom
    this.phylum = crabOrder.phylum
    this.subPhylum = crabOrder.subPhylum
    this.class = crabOrder.crabClass
    this.description = crabOrder.description
    this.updatedBy = crabOrder.updated_by
    this.created = crabOrder.created
    this.updated = crabOrder.updated
  }
}
