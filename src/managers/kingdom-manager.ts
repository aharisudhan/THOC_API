import { Kingdom } from '../entities'
import { KingdomRepository } from '../repositories'

export class KingdomManager {
  private repo: KingdomRepository

  constructor(repo: KingdomRepository) {
    this.repo = repo
  }

  public findById(id: number): Promise<Kingdom> {
    return this.repo.findById(id)
  }

  
  public findBy(superKingdom: number): Promise<Kingdom> {
    return this.repo.findBy(superKingdom)
  }
  
  public async findAll(): Promise<Kingdom[]> {
    return this.repo.findAll();
  }

  public create(kingdom: Kingdom): Promise<Kingdom> {
    return this.repo.insert(kingdom);
  }

  public update(Kingdom: Kingdom): Promise<Kingdom> {
    return this.repo.update(Kingdom)
  }

  public updateStatus(id: number, status: string): Promise<void> {
    return this.repo.updateStatus(id, status);
  }
  
  public delete(id:number): Promise<void> {
    return this.repo.delete(id)
  }
}
