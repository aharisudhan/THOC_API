import { SubPhylum } from '../entities'
import { SubPhylumRepository } from '../repositories'

export class SubPhylumManager {
  private repo: SubPhylumRepository

  constructor(repo: SubPhylumRepository) {
    this.repo = repo
  }

  public findById(id: number): Promise<SubPhylum> {
    return this.repo.findById(id)
  }
  
  public async findAll(): Promise<SubPhylum[]> {
    return this.repo.findAll();
  }

  public async findBy(superKingdom: number, kingdom: number, phylum: number): Promise<any[]> {
    return this.repo.findBy(superKingdom, kingdom, phylum);
  }
  public create(subPhylum: SubPhylum): Promise<SubPhylum> {
    return this.repo.insert(subPhylum);
  }

  public update(subPhylum: SubPhylum): Promise<SubPhylum> {
    return this.repo.update(subPhylum)
  }

  public updateStatus(id: number, status: string): Promise<void> {
    return this.repo.updateStatus(id, status);
  }
  
  public delete(id:number): Promise<void> {
    return this.repo.delete(id)
  }
}
