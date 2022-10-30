import { CrabSection } from '../entities'
import { SectionRepository } from '../repositories'

export class CrabSectionManager {
  private repo: SectionRepository

  constructor(repo: SectionRepository) {
    this.repo = repo
  }

  public findById(id: number): Promise<CrabSection> {
    return this.repo.findById(id)
  }
  
  public async findAll(): Promise<CrabSection[]> {
    return this.repo.findAll();
  }
  
  public async findBy(superKingdom: number, kingdom: number, phylum: number, subPhylum: number, crabClass:number, crabOrder:number, infraOrder:number): Promise<any[]> {
    return this.repo.findBy(superKingdom, kingdom, phylum, subPhylum, crabClass, crabOrder,infraOrder);
  }

  public create(crabSection: CrabSection): Promise<CrabSection> {
    return this.repo.insert(crabSection);
  }

  public update(crabSection: CrabSection): Promise<CrabSection> {
    return this.repo.update(crabSection)
  }

  public updateStatus(id: number, status: string): Promise<void> {
    return this.repo.updateStatus(id, status);
  }
  
  public delete(id:number): Promise<void> {
    return this.repo.delete(id)
  }
}
