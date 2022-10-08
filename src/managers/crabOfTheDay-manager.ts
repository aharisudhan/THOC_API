import { CrabOfTheDay } from '../entities'
import { CrabOfTheDayRepository } from '../repositories'
import { crabOfTheDayModel } from '../server/crabOfTheDay/model';

export class CrabOfTheDayManager {
  private repo: CrabOfTheDayRepository

  constructor(repo: CrabOfTheDayRepository) {
    this.repo = repo
  }
  
  public async findById(id: number): Promise<any> {
    return this.repo.findById(id);
  }

  public async findAll(): Promise<any[]> {
    return this.repo.findAll();
  }
  public create(crabOfTheDay: CrabOfTheDay): Promise<CrabOfTheDay> {
    return this.repo.insert(crabOfTheDay);
  }

  public update(crabOfTheDay: crabOfTheDayModel): Promise<CrabOfTheDay> {
    return this.repo.update(crabOfTheDay)
  }

}
