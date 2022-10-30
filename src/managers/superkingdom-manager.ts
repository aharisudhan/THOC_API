import { SuperKingdom } from '../entities'
import { SuperKingdomRepository } from '../repositories'

export class SuperKingdomManager {
  private repo: SuperKingdomRepository

  constructor(repo: SuperKingdomRepository) {
    this.repo = repo
  }

  public findById(id: number): Promise<SuperKingdom> {
    return this.repo.findById(id)
  }
  
  public async findAll(): Promise<SuperKingdom[]> {
    return this.repo.findAll();
  }

  public async findBy(): Promise<SuperKingdom[]> {
    return this.repo.findBy();
  }
  public create(superkingdom: SuperKingdom): Promise<SuperKingdom> {
    return this.repo.insert(superkingdom);
  }

  public update(superKingdom: SuperKingdom): Promise<SuperKingdom> {
    return this.repo.update(superKingdom)
  }

  public updateStatus(id: number, status: string): Promise<void> {
    return this.repo.updateStatus(id, status);
  }
  
  public delete(id:number): Promise<void> {
    return this.repo.delete(id)
  }
}
