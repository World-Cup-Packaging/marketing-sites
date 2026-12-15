import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

// Autosave (so Live Preview updates while editing) marks each automatic save in
// the version history. Adds that marker to the previewable collections.
const TABLES = ['_pages_v', '_machines_v', '_machine_types_v', '_banners_v']

export async function up({ db }: MigrateUpArgs): Promise<void> {
  for (const t of TABLES) {
    await db.execute(sql.raw(`ALTER TABLE "payload"."${t}" ADD COLUMN IF NOT EXISTS "autosave" boolean;`))
    await db.execute(sql.raw(`CREATE INDEX IF NOT EXISTS "${t}_autosave_idx" ON "payload"."${t}" USING btree ("autosave");`))
  }
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  for (const t of TABLES) {
    await db.execute(sql.raw(`DROP INDEX IF EXISTS "payload"."${t}_autosave_idx";`))
    await db.execute(sql.raw(`ALTER TABLE "payload"."${t}" DROP COLUMN IF EXISTS "autosave";`))
  }
}
