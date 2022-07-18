import { SubSection } from '../entities'
import { SubSectionRepository } from '../repositories'

export class SubSectionManager {
  private repo: SubSectionRepository

  constructor(repo: SubSectionRepository) {
    this.repo = repo
  }

  public findById(id: number): Promise<SubSection> {
    return this.repo.findById(id)
  }
  
  public async findAll(): Promise<SubSection[]> {
    return this.repo.findAll();
  }

  public create(SubSection: SubSection): Promise<SubSection> {
    return this.repo.insert(SubSection);
  }

  public update(SubSection: SubSection): Promise<SubSection> {
    return this.repo.update(SubSection)
  }

  public updateStatus(id: number, status: string): Promise<void> {
    return this.repo.updateStatus(id, status);
  }
  
  public delete(id:number): Promise<void> {
    return this.repo.delete(id)
  }
}
