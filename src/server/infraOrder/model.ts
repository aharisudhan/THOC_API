import { InfraOrder } from '../../entities'

export interface CreateInfraOrder {
  name: string
  superKingdom: number
  kingdom: number
  phylum: number
  subPhylum: number
  class: number
  order: number
}

export class InfraOrderModel {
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
  public created: Date
  public updated: Date

  constructor(infraOrder: InfraOrder) {
    this.id = infraOrder.id
    this.name = infraOrder.name
    this.images = infraOrder.images
    this.status = infraOrder.status
    this.superKingdom = infraOrder.superKingdom
    this.kingdom = infraOrder.kingdom
    this.phylum = infraOrder.phylum
    this.subPhylum = infraOrder.subPhylum
    this.class = infraOrder.crabClass
    this.order = infraOrder.crabOrder
    this.description = infraOrder.description
    this.updatedBy = infraOrder.updated_by
    this.created = infraOrder.created
    this.updated = infraOrder.updated
  }
}
