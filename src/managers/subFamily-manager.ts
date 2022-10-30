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
  
  public async findBy(superKingdom: number, kingdom: number, phylum: number, subPhylum: number, crabClass:number, crabOrder:number, infraOrder:number,section:number, subSection:number, superFamily:number, family:number): Promise<any[]> {
    return this.repo.findBy(superKingdom, kingdom, phylum, subPhylum, crabClass, crabOrder,infraOrder,section, subSection, superFamily, family);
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
