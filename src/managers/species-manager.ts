import { Species } from '../entities'
import { SpeciesRepository } from '../repositories'

export class SpeciesManager {
  private repo: SpeciesRepository

  constructor(repo: SpeciesRepository) {
    this.repo = repo
  }

  public findById(id: number): Promise<Species> {
    return this.repo.findById(id)
  }
  public findByFamilyAndGenusId(familyId: number, genusId: number): Promise<any> {
    return this.repo.findByFamilyAndGenusId(familyId, genusId);
  }
  
  public async findAll(): Promise<Species[]> {
    return this.repo.findAll();
  }
  
  public async findBy(superKingdom: number, kingdom: number, phylum: number, subPhylum: number, crabClass:number, crabOrder:number, infraOrder:number,section:number, subSection:number, superFamily:number, family:number, subFamily:number, genus:number): Promise<any[]> {
    return this.repo.findBy(superKingdom, kingdom, phylum, subPhylum, crabClass, crabOrder,infraOrder,section, subSection, superFamily, family,subFamily, genus);
  }

  public create(Species: Species): Promise<Species> {
    return this.repo.insert(Species);
  }

  public update(Species: Species): Promise<Species> {
    return this.repo.update(Species)
  }

  public updateStatus(id: number, status: string): Promise<void> {
    return this.repo.updateStatus(id, status);
  }
  
  public delete(id:number): Promise<void> {
    return this.repo.delete(id)
  }
}
