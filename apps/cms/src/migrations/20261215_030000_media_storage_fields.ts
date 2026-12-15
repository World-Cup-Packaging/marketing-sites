import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

// The file-storage plugin (Supabase Storage via S3) adds two hidden fields to
// "media" that the first migration missed: where each file sits in the bucket.
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
  ALTER TABLE "payload"."media" ADD COLUMN IF NOT EXISTS "prefix" varchar DEFAULT 'media';
  ALTER TABLE "payload"."media" ADD COLUMN IF NOT EXISTS "_objectkey" varchar;`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
  ALTER TABLE "payload"."media" DROP COLUMN IF EXISTS "prefix";
  ALTER TABLE "payload"."media" DROP COLUMN IF EXISTS "_objectkey";`)
}
