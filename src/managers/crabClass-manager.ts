import { CrabClass } from '../entities'
import { CrabClassRepository } from '../repositories'

export class CrabClassManager {
  private repo: CrabClassRepository

  constructor(repo: CrabClassRepository) {
    this.repo = repo
  }

  public findById(id: number): Promise<CrabClass> {
    return this.repo.findById(id)
  }
  
  public async findAll(): Promise<CrabClass[]> {
    return this.repo.findAll();
  }

  public create(crabClass: CrabClass): Promise<CrabClass> {
    return this.repo.insert(crabClass);
  }

  public update(crabClass: CrabClass): Promise<CrabClass> {
    return this.repo.update(crabClass)
  }

  public updateStatus(id: number, status: string): Promise<void> {
    return this.repo.updateStatus(id, status);
  }
  
  public delete(id:number): Promise<void> {
    return this.repo.delete(id)
  }
}
