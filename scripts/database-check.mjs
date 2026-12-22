// The database check, run by GitHub on every update of an AI work copy (.github/workflows/database-check.yml).
// AI apps can't run Payload's own tools, so they write database changes (src/migrations/*.ts) by hand. This makes
// sure those are right and complete, the way `pnpm generate:migration` would have left them:
//   1. A setting changed but no database change was written: write it (Payload's own migrate:create).
//   2. A hand-written database change has no snapshot (.json, Payload's record of the tables after it): add it.
//   3. Compare two empty databases: one built by every migration, one built straight from the settings. Any
//      difference means a hand-written change doesn't match the settings: fail, saying which tables/columns.
//   4. Refresh the editor's type list (src/payload-types.ts).
// Needs CHECK_DATABASE_SERVER = a Postgres server it may make throwaway databases on (postgres://user:pass@host:port).
// Writes .database-check.txt: one line for the commit status. Exit 1 = failed.
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'

// Postgres client: the one the site's database package already uses
const { Client } = createRequire(import.meta.resolve('@payloadcms/db-postgres'))('pg')

const DIR = 'src/migrations'
const SERVER = process.env.CHECK_DATABASE_SERVER
if (!SERVER) throw new Error('CHECK_DATABASE_SERVER is not set')
const url = (name) => `${SERVER.replace(/\/$/, '')}/${name}`
const sql = async (name, query) => {
  const c = new Client({ connectionString: url(name) })
  await c.connect()
  try {
    return (await c.query({ text: query, rowMode: 'array' })).rows.map((r) => r[0])
  } finally {
    await c.end()
  }
}
const notes = []
const summary = (text) => process.env.GITHUB_STEP_SUMMARY && fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${text}\n`)
const done = (ok, line, details = '') => {
  fs.writeFileSync('.database-check.txt', line.slice(0, 135))
  summary(`### Database check: ${ok ? 'passed' : 'FAILED'}\n\n${line}\n\n${notes.map((n) => `- ${n}`).join('\n')}\n${details ? `\n\`\`\`\n${details}\n\`\`\`\n` : ''}`)
  if (!ok) console.log(`::error title=Database check::${line}${details ? `%0A${details.replace(/\n/g, '%0A')}` : ''}`)
  console.log(`\n${ok ? 'PASSED' : 'FAILED'}: ${line}\n${notes.join('\n')}\n${details}`)
  process.exit(ok ? 0 : 1)
}
const payload = (args, db, extra = {}) => {
  const r = spawnSync('pnpm', ['-s', 'payload', ...args], {
    stdio: 'inherit',
    shell: process.platform === 'win32',
    env: { ...process.env, NODE_ENV: 'development', DATABASE_URL: url(db), PAYLOAD_SECRET: process.env.PAYLOAD_SECRET || 'database-check-only', ...extra },
  })
  if (r.status !== 0) done(false, `Payload's "${args[0]}" failed (see the log above it).`)
}
const files = () => fs.readdirSync(DIR).filter((f) => /^\d{8}_\d{6}.*\.(ts|json)$/.test(f)).sort()

// throwaway databases
for (const db of ['scratch', 'migrated', 'expected']) {
  await sql('postgres', `drop database if exists ${db}`)
  await sql('postgres', `create database ${db}`)
}

// 1 + 2: snapshot for hand-written changes, or a missing change written by Payload
const migrations = files().filter((f) => f.endsWith('.ts')).map((f) => f.slice(0, -3))
const withSnapshot = new Set(files().filter((f) => f.endsWith('.json')).map((f) => f.slice(0, -5)))
const lastSnapshot = migrations.filter((m) => withSnapshot.has(m)).pop()
const handWritten = migrations.filter((m) => !withSnapshot.has(m))
const stray = handWritten.find((m) => lastSnapshot && m < lastSnapshot)
if (stray) done(false, `Database change ${stray} has no snapshot but newer ones do; it can't be checked.`)
const before = new Set(files())
payload(['migrate:create', 'database_change', '--skip-empty'], 'scratch')
const made = files().filter((f) => !before.has(f))
if (made.length) {
  const json = made.find((f) => f.endsWith('.json'))
  const ts = made.find((f) => f.endsWith('.ts'))
  if (handWritten.length) {
    const last = handWritten[handWritten.length - 1]
    fs.renameSync(path.join(DIR, json), path.join(DIR, `${last}.json`))
    fs.rmSync(path.join(DIR, ts))
    notes.push(`Added the snapshot for ${last}.`)
  } else {
    notes.push(`The settings changed without a database change: wrote ${ts}.`)
  }
} else if (handWritten.length) {
  notes.push(`${handWritten.join(', ')}: no table changes (data only), no snapshot needed.`)
}
// the list of database changes Payload runs (src/migrations/index.ts), from the files
const { writeMigrationIndex } = await import('payload')
writeMigrationIndex({ migrationsDir: path.resolve(DIR) })

// 3: the migrations vs the settings
payload(['migrate'], 'migrated')
payload(['run', 'scripts/database-push.ts'], 'expected', { PAYLOAD_DB_PUSH: '1' })
const shape = async (db) =>
  new Set(
    await sql(
      db,
      `select 'column ' || table_name || '.' || column_name || ' ' || udt_name || coalesce('(' || character_maximum_length || ')', '') || case when is_nullable = 'NO' then ' not null' else '' end || coalesce(' default ' || column_default, '')
         from information_schema.columns where table_schema = 'csi' and table_name <> 'payload_migrations'
       union all
       select 'index ' || tablename || ': ' || regexp_replace(indexdef, ' ON [^ ]+ USING', ' USING') from pg_indexes where schemaname = 'csi' and tablename <> 'payload_migrations'
       union all
       select 'constraint ' || conrelid::regclass || ' ' || conname || ': ' || pg_get_constraintdef(oid) from pg_constraint where connamespace = 'csi'::regnamespace and conrelid <> 'csi.payload_migrations'::regclass
       union all
       select 'type ' || t.typname || ': ' || string_agg(e.enumlabel, ', ' order by e.enumsortorder) from pg_type t join pg_enum e on e.enumtypid = t.oid where t.typnamespace = 'csi'::regnamespace group by t.typname`,
    ),
  )
const got = await shape('migrated')
const want = await shape('expected')
const missing = [...want].filter((x) => !got.has(x)).sort()
const extra = [...got].filter((x) => !want.has(x)).sort()
if (missing.length || extra.length) {
  const list = [...missing.slice(0, 20).map((x) => `settings need, migrations don't build: ${x}`), ...extra.slice(0, 20).map((x) => `migrations build, settings don't have: ${x}`)]
  done(false, `The database changes don't match the settings (${missing.length + extra.length} differences).`, list.join('\n'))
}
notes.push(`The migrations build exactly what the settings ask for (${want.size} columns, indexes and links compared).`)

// 4: the editor's type list
payload(['generate:types'], 'scratch')
done(true, notes.length > 1 ? notes.slice(0, -1).join(' ') : 'Database changes match the settings.')
