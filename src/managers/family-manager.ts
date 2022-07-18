import { Family } from '../entities'
import { FamilyRepository } from '../repositories'

export class FamilyManager {
  private repo: FamilyRepository

  constructor(repo: FamilyRepository) {
    this.repo = repo
  }

  public findById(id: number): Promise<Family> {
    return this.repo.findById(id)
  }
  
  public async findAll(): Promise<Family[]> {
    return this.repo.findAll();
  }

  public create(Family: Family): Promise<Family> {
    return this.repo.insert(Family);
  }

  public update(Family: Family): Promise<Family> {
    return this.repo.update(Family)
  }

  public updateStatus(id: number, status: string): Promise<void> {
    return this.repo.updateStatus(id, status);
  }
  
  public delete(id:number): Promise<void> {
    return this.repo.delete(id)
  }
}
