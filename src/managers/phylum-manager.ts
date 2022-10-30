import { Phylum } from '../entities'
import { PhylumRepository } from '../repositories'

export class PhylumManager {
  private repo: PhylumRepository

  constructor(repo: PhylumRepository) {
    this.repo = repo
  }

  public findById(id: number): Promise<Phylum> {
    return this.repo.findById(id)
  }
  
  public async findAll(): Promise<Phylum[]> {
    return this.repo.findAll();
  }

  public async findBy(superKingdom: number, kingdom: number): Promise<any[]> {
    return this.repo.findBy(superKingdom, kingdom);
  }

  public create(phylum: Phylum): Promise<Phylum> {
    return this.repo.insert(phylum);
  }

  public update(phylum: Phylum): Promise<Phylum> {
    return this.repo.update(phylum)
  }

  public updateStatus(id: number, status: string): Promise<void> {
    return this.repo.updateStatus(id, status);
  }
  
  public delete(id:number): Promise<void> {
    return this.repo.delete(id)
  }
}
