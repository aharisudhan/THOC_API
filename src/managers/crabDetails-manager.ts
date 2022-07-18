import { CrabDetails } from '../entities'
import { CrabDetailsRepository } from '../repositories'

export class CrabDetailsManager {
  private repo: CrabDetailsRepository

  constructor(repo: CrabDetailsRepository) {
    this.repo = repo
  }

  public findById(id: number): Promise<CrabDetails> {
    return this.repo.findById(id)
  }
  
  public async findAll(): Promise<CrabDetails[]> {
    return this.repo.findAll();
  }

  public create(crabDetails: CrabDetails): Promise<CrabDetails> {
    return this.repo.insert(crabDetails);
  }

  public update(crabDetails: CrabDetails): Promise<CrabDetails> {
    return this.repo.update(crabDetails)
  }

  public updateStatus(id: number, status: string): Promise<void> {
    return this.repo.updateStatus(id, status);
  }
  
  public delete(id:number): Promise<void> {
    return this.repo.delete(id)
  }
}
