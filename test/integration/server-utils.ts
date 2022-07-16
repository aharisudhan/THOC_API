import * as pino from 'pino'
import { createContainer } from '../../src/container'
import { createServer } from '../../src/server'
import { database } from './database-utils'

const logger = pino({ name: 'test', level: 'silent' })
const container = createContainer(database, logger)
const port = Number(process.env.PORT) || 8080

export const appServer = createServer(container)
export const testServer = appServer.listen(port)

export function shuttingDown(): void {
  container.health.shuttingDown()
}

