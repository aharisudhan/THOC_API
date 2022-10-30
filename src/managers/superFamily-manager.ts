import { SuperFamily } from '../entities'
import { SuperFamilyRepository } from '../repositories'

export class SuperFamilyManager {
  private repo: SuperFamilyRepository

  constructor(repo: SuperFamilyRepository) {
    this.repo = repo
  }

  public findById(id: number): Promise<SuperFamily> {
    return this.repo.findById(id)
  }
  
  public async findAll(): Promise<SuperFamily[]> {
    return this.repo.findAll();
  }

  public async findBy(superKingdom: number, kingdom: number, phylum: number, subPhylum: number, crabClass:number, crabOrder:number, infraOrder:number,section:number, subSection:number): Promise<any[]> {
    return this.repo.findBy(superKingdom, kingdom, phylum, subPhylum, crabClass, crabOrder,infraOrder,section, subSection);
  }
  public create(SuperFamily: SuperFamily): Promise<SuperFamily> {
    return this.repo.insert(SuperFamily);
  }

  public update(SuperFamily: SuperFamily): Promise<SuperFamily> {
    return this.repo.update(SuperFamily)
  }

  public updateStatus(id: number, status: string): Promise<void> {
    return this.repo.updateStatus(id, status);
  }
  
  public delete(id:number): Promise<void> {
    return this.repo.delete(id)
  }
}
