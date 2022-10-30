import { InfraOrder } from '../entities'
import { InfraOrderRepository } from '../repositories'

export class InfraOrderManager {
  private repo: InfraOrderRepository

  constructor(repo: InfraOrderRepository) {
    this.repo = repo
  }

  public findById(id: number): Promise<InfraOrder> {
    return this.repo.findById(id)
  }
  
  public async findAll(): Promise<InfraOrder[]> {
    return this.repo.findAll();
  }

  public async findBy(superKingdom: number, kingdom: number, phylum: number, subPhylum: number, crabClass:number, crabOrder:number): Promise<any[]> {
    return this.repo.findBy(superKingdom, kingdom, phylum, subPhylum, crabClass, crabOrder);
  }
  
  public create(infraOrder: InfraOrder): Promise<InfraOrder> {
    return this.repo.insert(infraOrder);
  }

  public update(infraOrder: InfraOrder): Promise<InfraOrder> {
    return this.repo.update(infraOrder)
  }

  public updateStatus(id: number, status: string): Promise<void> {
    return this.repo.updateStatus(id, status);
  }
  
  public delete(id:number): Promise<void> {
    return this.repo.delete(id)
  }
}
