import { CrabOrder } from '../entities'
import { CrabOrderRepository } from '../repositories'

export class CrabOrderManager {
  private repo: CrabOrderRepository

  constructor(repo: CrabOrderRepository) {
    this.repo = repo
  }

  public findById(id: number): Promise<CrabOrder> {
    return this.repo.findById(id)
  }
  
  public async findBy(superKingdom: number, kingdom: number, phylum: number, subPhylum: number, crabClass:number): Promise<any[]> {
    return this.repo.findBy(superKingdom, kingdom, phylum, subPhylum, crabClass);
  }
  
  public async findAll(): Promise<CrabOrder[]> {
    return this.repo.findAll();
  }

  public create(crabOrder: CrabOrder): Promise<CrabOrder> {
    return this.repo.insert(crabOrder);
  }

  public update(crabOrder: CrabOrder): Promise<CrabOrder> {
    return this.repo.update(crabOrder)
  }

  public updateStatus(id: number, status: string): Promise<void> {
    return this.repo.updateStatus(id, status);
  }
  
  public delete(id:number): Promise<void> {
    return this.repo.delete(id)
  }
}
