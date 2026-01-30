import 'dotenv/config'
import postgres from 'postgres'
import { drizzle } from 'drizzle-orm/postgres-js'
import { columns, users, accounts } from './schema.js'
import { randomUUID } from 'crypto'
import { scryptAsync } from '@noble/hashes/scrypt.js'
import { bytesToHex, randomBytes } from '@noble/hashes/utils.js'

const DATABASE_URL = process.env.DATABASE_URL!
const DB_NAME = DATABASE_URL.split('/').pop()!
const ROOT_URL = DATABASE_URL.replace(`/${DB_NAME}`, '/postgres')

async function createDatabaseIfNotExists() {
  const sql = postgres(ROOT_URL)

  const result = await sql`
    SELECT 1 FROM pg_database WHERE datname = ${DB_NAME}
  `

  if (result.length === 0) {
    console.log(`Creando database "${DB_NAME}"...`)
    await sql.unsafe(`CREATE DATABASE "${DB_NAME}"`)
    console.log('Database creada')
  } else {
    console.log(`Database "${DB_NAME}" ya existe`)
  }

  await sql.end()
}

async function seed() {
  const sql = postgres(DATABASE_URL)
  const db = drizzle(sql)

  // Crear usuario de prueba
  const userId = randomUUID()
  const accountId = randomUUID()
  // Usar mismo formato que Better Auth (scrypt)
  const salt = bytesToHex(randomBytes(16))
  const key = await scryptAsync('password123', salt, { N: 16384, r: 16, p: 1, dkLen: 64 })
  const hashedPassword = `${salt}:${bytesToHex(key)}`

  console.log('Limpiando datos anteriores...')
  await sql`DELETE FROM accounts WHERE id IN (SELECT id FROM accounts WHERE provider_id = 'credential' AND user_id IN (SELECT id FROM users WHERE email = 'test@test.com'))`
  await sql`DELETE FROM users WHERE email = 'test@test.com'`

  console.log('Creando usuario de prueba...')

  await db.insert(users).values({
    id: userId,
    name: 'Test User',
    email: 'test@test.com',
    emailVerified: true
  })

  await db.insert(accounts).values({
    id: accountId,
    userId,
    accountId: userId,
    providerId: 'credential',
    password: hashedPassword
  })

  // Crear columnas iniciales (si no existen)
  console.log('Creando columnas iniciales...')

  const existingColumns = await db.select().from(columns)

  if (existingColumns.length === 0) {
    const defaultColumns = [
      { id: randomUUID(), name: 'Por hacer', position: 0 },
      { id: randomUUID(), name: 'En progreso', position: 1 },
      { id: randomUUID(), name: 'Hecho', position: 2 }
    ]

    await db.insert(columns).values(defaultColumns)
    console.log('Columnas creadas')
  } else {
    console.log('Columnas ya existen, omitiendo...')
  }

  console.log('Seed completado!')
  console.log('Usuario: test@test.com / password123')

  await sql.end()
}

async function main() {
  await createDatabaseIfNotExists()
  await seed()
}

main().catch(console.error)
