import { SubFamily } from '../entities'
import { SubFamilyRepository } from '../repositories'

export class SubFamilyManager {
  private repo: SubFamilyRepository

  constructor(repo: SubFamilyRepository) {
    this.repo = repo
  }

  public findById(id: number): Promise<SubFamily> {
    return this.repo.findById(id)
  }
  
  public async findAll(): Promise<SubFamily[]> {
    return this.repo.findAll();
  }

  public create(SubFamily: SubFamily): Promise<SubFamily> {
    return this.repo.insert(SubFamily);
  }

  public update(SubFamily: SubFamily): Promise<SubFamily> {
    return this.repo.update(SubFamily)
  }

  public updateStatus(id: number, status: string): Promise<void> {
    return this.repo.updateStatus(id, status);
  }
  
  public delete(id:number): Promise<void> {
    return this.repo.delete(id)
  }
}
