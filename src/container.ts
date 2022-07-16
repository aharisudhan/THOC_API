import { Logger } from 'pino'
import { Authenticator, JWTAuthenticator } from './lib/authentication'
import { MySql } from './lib/database'
import { BCryptHasher, Hasher } from './lib/hasher'
import { FileUpload } from './lib/file_upload'
import { HealthMonitor } from './lib/health'
import {  SuperKingdomManager, KingdomManager, UserManager, PhylumManager } from './managers'
import {  SuperKingdomRepository, KingdomRepository, UserRepository, PhylumRepository } from './repositories'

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
  }
  managers: {
    user: UserManager
    superKingdom: SuperKingdomManager
    kingdom: KingdomManager
    phylum: PhylumManager
  }
}

export function createContainer(db: MySql, logger: Logger): ServiceContainer {
  const userRepo = new UserRepository(db)
  const superKingdomRepo = new SuperKingdomRepository(db)
  const kingdomRepo = new KingdomRepository(db)
  const phylumRepo = new PhylumRepository(db)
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
      phylum: phylumRepo
    },
    managers: {
      user: new UserManager(userRepo, hasher, authenticator),
      superKingdom: new SuperKingdomManager(superKingdomRepo),
      kingdom: new KingdomManager(kingdomRepo),
      phylum: new PhylumManager(phylumRepo)

    }
  }
}
