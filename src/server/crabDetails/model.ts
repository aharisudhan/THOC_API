import { CrabDetails } from '../../entities'

export interface CreateCrabDetails {
  name: string
  superKingdom: number
  kingdom: number
  phylum: number
  subPhylum: number
  class: number
  order: number
  infraOrder: number
  section: number
  subSection: number
  superFamily: number
  family: number
  subFamily: number
  genus: number
  species: number
  identification: string
  anotomy: string
  lifecycle: string
  molting: string
  maling: string
  spawning: string
  crabDieseases: string
  hardShellCrabing: string
  softShellCrabing: string
  crabFossil: string
  regionalCrabbingInfo: string
  crabingIndustry: string
  internetLinks: string
  faq: string
  booksAndResources: string
  biologicalInformation: string
}

export class crabDetailsModel {
  public id: number
  public name: string
  public images: any[]
  public status: string
  public description: string
  public updatedBy: number
  public superKingdom: number
  public kingdom: number
  public phylum: number
  public subPhylum: number
  public class: number
  public order: number
  public infraOrder: number
  public section: number
  public subSection: number
  public superFamily: number
  public family: number
  public subFamily: number
  public genus: number
  public species: number
  public identification: string
  public anotomy: string
  public lifecycle: string
  public molting: string
  public maling: string
  public spawning: string
  public crabDieseases: string
  public hardShellCrabing: string
  public softShellCrabing: string
  public crabFossil: string
  public regionalCrabbingInfo: string
  public crabingIndustry: string
  public internetLinks: string
  public faq: string
  public booksAndResources: string
  public biologicalInformation: string
  public created: Date
  public updated: Date

  constructor(crabDetails: CrabDetails) {
    this.id = crabDetails.id
    this.name = crabDetails.name
    this.images = crabDetails.images
    this.description = crabDetails.description
    this.status = crabDetails.status
    this.superKingdom = crabDetails.superKingdom
    this.kingdom = crabDetails.kingdom
    this.phylum = crabDetails.phylum
    this.subPhylum = crabDetails.subPhylum
    this.class = crabDetails.crabClass
    this.order = crabDetails.crabOrder
    this.infraOrder = crabDetails.infraOrder
    this.section = crabDetails.crabSection
    this.subSection = crabDetails.subSection
    this.superFamily = crabDetails.superFamily
    this.family = crabDetails.family
    this.subFamily = crabDetails.subFamily
    this.genus = crabDetails.genus
    this.species = crabDetails.species
    this.identification = crabDetails.identification
    this.anotomy = crabDetails.anotomy
    this.lifecycle = crabDetails.lifecycle
    this.molting = crabDetails.molting
    this.maling = crabDetails.maling
    this.spawning = crabDetails.spawning
    this.crabDieseases = crabDetails.crabDieseases
    this.hardShellCrabing = crabDetails.hardShellCrabing
    this.softShellCrabing = crabDetails.softShellCrabing
    this.crabFossil = crabDetails.crabFossil
    this.regionalCrabbingInfo = crabDetails.regionalCrabbingInfo
    this.crabingIndustry = crabDetails.crabingIndustry
    this.internetLinks = crabDetails.internetLinks
    this.faq = crabDetails.faq
    this.booksAndResources = crabDetails.booksAndResources
    this.biologicalInformation = crabDetails.biologicalInformation
    this.updatedBy = crabDetails.updated_by
    this.created = crabDetails.created
    this.updated = crabDetails.updated
  }
}
