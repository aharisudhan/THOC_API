import { CrabOfTheDay } from '../../entities'

export class crabOfTheDayModel {
  public id: number
  public crab_id: number
  public updatedBy: number
  public created: Date
  public updated: Date

  constructor(crabDetails: CrabOfTheDay) {
    this.id = crabDetails.id
    this.crab_id = crabDetails.crabId
    this.updatedBy = crabDetails.updated_by
    this.created = crabDetails.created
    this.updated = crabDetails.updated
  }
}
