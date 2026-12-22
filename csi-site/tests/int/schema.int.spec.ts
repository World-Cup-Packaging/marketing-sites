import { getPayload, Payload } from 'payload'
import { sql } from '@payloadcms/db-postgres'
import config from '@/payload.config'

import { describe, it, beforeAll, expect } from 'vitest'

// Supabase's Data API serves the "public" schema to anyone holding the anon key.
// Payload's tables (users, form submissions) must therefore never be created there.
let payload: Payload

describe('database schema', () => {
  beforeAll(async () => {
    payload = await getPayload({ config: await config })
  })

  it('keeps every Payload table out of the public schema', async () => {
    const db = payload.db as unknown as { drizzle: { execute: (q: unknown) => Promise<{ rows: { table_schema: string; table_name: string }[] }> } }
    const { rows } = await db.drizzle.execute(
      sql`select table_schema, table_name from information_schema.tables where table_schema in ('public', 'csi')`,
    )
    expect(rows.filter((r) => r.table_schema === 'public').map((r) => r.table_name)).toEqual([])
    expect(rows.some((r) => r.table_schema === 'csi' && r.table_name === 'users')).toBe(true)
  })

  it('has the photo-storage columns whether or not S3 is switched on', async () => {
    // The S3 plugin reads media.prefix and media._objectkey. If a migration is made with
    // storage off and the plugin only loads with S3_BUCKET set, uploads on the live site fail.
    const db = payload.db as unknown as { drizzle: { execute: (q: unknown) => Promise<{ rows: { column_name: string }[] }> } }
    const { rows } = await db.drizzle.execute(
      sql`select column_name from information_schema.columns where table_schema = 'csi' and table_name = 'media'`,
    )
    const columns = rows.map((r) => r.column_name)
    expect(columns).toContain('prefix')
    expect(columns).toContain('_objectkey')
  })
})
