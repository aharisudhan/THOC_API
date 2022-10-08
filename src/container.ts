import { Logger } from 'pino'
import { Authenticator, JWTAuthenticator } from './lib/authentication'
import { MySql } from './lib/database'
import { BCryptHasher, Hasher } from './lib/hasher'
import { FileUpload } from './lib/file_upload'
import { HealthMonitor } from './lib/health'
import {  SuperKingdomManager, KingdomManager, UserManager, PhylumManager, SubPhylumManager, CrabClassManager,CrabOrderManager, InfraOrderManager,SubSectionManager, SuperFamilyManager, FamilyManager, SubFamilyManager, GenusManager, SpeciesManager, CrabSectionManager, CrabDetailsManager, CrabOfTheDayManager } from './managers'
import {  SuperKingdomRepository, KingdomRepository, UserRepository, PhylumRepository, SubPhylumRepository, CrabClassRepository, CrabOrderRepository, InfraOrderRepository, SubSectionRepository, SuperFamilyRepository, FamilyRepository, SubFamilyRepository, GenusRepository, SpeciesRepository, SectionRepository, CrabDetailsRepository, CrabOfTheDayRepository } from './repositories'

export interface ServiceContainer {
  health: HealthMonitor
  logger: Logger
  lib: {
    hasher: Hasher
    fileUpload: FileUpload
    authenticator: Authenticator
  }
  repositories: {
    user: UserRepository
    superKingdom: SuperKingdomRepository
    kingdom: KingdomRepository
    phylum: PhylumRepository
    subPhylum: SubPhylumRepository
    crabClass:CrabClassRepository
    crabOrder:CrabOrderRepository
    infraOrder:InfraOrderRepository
    crabSection:SectionRepository
    subSection:SubSectionRepository
    superFamily:SuperFamilyRepository 
    family:FamilyRepository
    subFamily:SubFamilyRepository 
    genus:GenusRepository
    species:SpeciesRepository
    crabDetails:CrabDetailsRepository
    crabOfTheDay:CrabOfTheDayRepository
  }
  managers: {
    user: UserManager
    superKingdom: SuperKingdomManager
    kingdom: KingdomManager
    phylum: PhylumManager
    subPhylum: SubPhylumManager
    crabClass: CrabClassManager
    crabOrder: CrabOrderManager
    crabSection: CrabSectionManager
    infraOrder: InfraOrderManager
    subSection: SubSectionManager
    superFamily: SuperFamilyManager
    family: FamilyManager
    subFamily: SubFamilyManager
    genus: GenusManager
    species: SpeciesManager
    crabDetails: CrabDetailsManager
    crabOfTheDay: CrabOfTheDayManager
    
  }
}

export function createContainer(db: MySql, logger: Logger): ServiceContainer {
  const userRepo = new UserRepository(db)
  const superKingdomRepo = new SuperKingdomRepository(db)
  const kingdomRepo = new KingdomRepository(db)
  const phylumRepo = new PhylumRepository(db)
  const subPhylumRepo = new SubPhylumRepository(db)
  const crabClassRepo = new CrabClassRepository(db)
  const crabOrderRepo = new CrabOrderRepository(db)
  const infraOrderRepo = new InfraOrderRepository(db)
  const crabSectionRepo = new SectionRepository(db)
  const subSectionRepo = new SubSectionRepository(db)
  const superFamilyRepo = new SuperFamilyRepository (db)
  const familyRepo = new FamilyRepository(db)
  const subFamilyRepo = new SubFamilyRepository (db)
  const genusRepo = new GenusRepository(db)
  const speciesRepo = new SpeciesRepository(db)
  const crabDetailsRepo = new CrabDetailsRepository(db)
  const crabOfTheDayRepo = new CrabOfTheDayRepository(db)
  const hasher = new BCryptHasher()
  const fileUpload = new FileUpload()
  const authenticator = new JWTAuthenticator(userRepo)
  const healthMonitor = new HealthMonitor()

  return {
    health: healthMonitor,
    logger,
    lib: {
      hasher,
      authenticator,
      fileUpload
    },
    repositories: {
      user: userRepo,
      superKingdom: superKingdomRepo,
      kingdom: kingdomRepo,
      phylum: phylumRepo,
      subPhylum: subPhylumRepo,
      crabClass: crabClassRepo,
      crabOrder: crabOrderRepo,
      infraOrder: infraOrderRepo,
      crabSection: crabSectionRepo,
      subSection: subSectionRepo,
      superFamily: superFamilyRepo,
      family: familyRepo,
      subFamily: subFamilyRepo,
      genus: genusRepo,
      species: speciesRepo,
      crabDetails: crabDetailsRepo,
      crabOfTheDay: crabOfTheDayRepo
    },
    managers: {
      user: new UserManager(userRepo, hasher, authenticator),
      superKingdom: new SuperKingdomManager(superKingdomRepo),
      kingdom: new KingdomManager(kingdomRepo),
      phylum: new PhylumManager(phylumRepo),
      subPhylum: new SubPhylumManager(subPhylumRepo),
      crabClass: new  CrabClassManager(crabClassRepo),
      crabOrder: new  CrabOrderManager(crabOrderRepo),
      infraOrder: new  InfraOrderManager(infraOrderRepo),
      crabSection: new  CrabSectionManager(crabSectionRepo),
      subSection: new  SubSectionManager(subSectionRepo),
      superFamily: new  SuperFamilyManager(superFamilyRepo),
      family: new  FamilyManager(familyRepo),
      subFamily: new  SubFamilyManager(subFamilyRepo),
      genus: new  GenusManager(genusRepo),
      species: new  SpeciesManager(speciesRepo),
      crabDetails: new  CrabDetailsManager(crabDetailsRepo),
      crabOfTheDay: new CrabOfTheDayManager(crabOfTheDayRepo)
    }
  }
}
