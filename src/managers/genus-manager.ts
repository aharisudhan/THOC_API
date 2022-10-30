import { Genus } from '../entities'
import { GenusRepository } from '../repositories'

export class GenusManager {
  private repo: GenusRepository

  constructor(repo: GenusRepository) {
    this.repo = repo
  }

  public findById(id: number): Promise<Genus> {
    return this.repo.findById(id)
  }
  public findByFamilyId(id: number): Promise<any> {
    return this.repo.findByFamilyId(id)
  }
  
  public async findBy(superKingdom: number, kingdom: number, phylum: number, subPhylum: number, crabClass:number, crabOrder:number, infraOrder:number,section:number, subSection:number, superFamily:number, family:number, subFamily:number): Promise<any[]> {
    return this.repo.findBy(superKingdom, kingdom, phylum, subPhylum, crabClass, crabOrder,infraOrder,section, subSection, superFamily, family,subFamily);
  }

  public async findAll(): Promise<Genus[]> {
    return this.repo.findAll();
  }

  public create(Genus: Genus): Promise<Genus> {
    return this.repo.insert(Genus);
  }

  public update(Genus: Genus): Promise<Genus> {
    return this.repo.update(Genus)
  }

  public updateStatus(id: number, status: string): Promise<void> {
    return this.repo.updateStatus(id, status);
  }
  
  public delete(id:number): Promise<void> {
    return this.repo.delete(id)
  }
}
