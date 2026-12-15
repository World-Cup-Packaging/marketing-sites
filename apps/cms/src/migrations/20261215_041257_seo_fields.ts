import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

// "Search & sharing" fields (title and description for Google, share image) on
// pages, machines and machine types. Only adds empty columns: nothing existing changes.

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "payload"."pages" ADD COLUMN IF NOT EXISTS "seo_title" varchar;
  ALTER TABLE "payload"."pages" ADD COLUMN IF NOT EXISTS "seo_description" varchar;
  ALTER TABLE "payload"."pages" ADD COLUMN IF NOT EXISTS "seo_image_id" integer;
  ALTER TABLE "payload"."_pages_v" ADD COLUMN IF NOT EXISTS "version_seo_title" varchar;
  ALTER TABLE "payload"."_pages_v" ADD COLUMN IF NOT EXISTS "version_seo_description" varchar;
  ALTER TABLE "payload"."_pages_v" ADD COLUMN IF NOT EXISTS "version_seo_image_id" integer;
  ALTER TABLE "payload"."machines" ADD COLUMN IF NOT EXISTS "seo_title" varchar;
  ALTER TABLE "payload"."machines" ADD COLUMN IF NOT EXISTS "seo_description" varchar;
  ALTER TABLE "payload"."machines" ADD COLUMN IF NOT EXISTS "seo_image_id" integer;
  ALTER TABLE "payload"."_machines_v" ADD COLUMN IF NOT EXISTS "version_seo_title" varchar;
  ALTER TABLE "payload"."_machines_v" ADD COLUMN IF NOT EXISTS "version_seo_description" varchar;
  ALTER TABLE "payload"."_machines_v" ADD COLUMN IF NOT EXISTS "version_seo_image_id" integer;
  ALTER TABLE "payload"."machine_types" ADD COLUMN IF NOT EXISTS "seo_title" varchar;
  ALTER TABLE "payload"."machine_types" ADD COLUMN IF NOT EXISTS "seo_description" varchar;
  ALTER TABLE "payload"."machine_types" ADD COLUMN IF NOT EXISTS "seo_image_id" integer;
  ALTER TABLE "payload"."_machine_types_v" ADD COLUMN IF NOT EXISTS "version_seo_title" varchar;
  ALTER TABLE "payload"."_machine_types_v" ADD COLUMN IF NOT EXISTS "version_seo_description" varchar;
  ALTER TABLE "payload"."_machine_types_v" ADD COLUMN IF NOT EXISTS "version_seo_image_id" integer;
  ALTER TABLE "payload"."pages" ADD CONSTRAINT "pages_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v" ADD CONSTRAINT "_pages_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."machines" ADD CONSTRAINT "machines_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_machines_v" ADD CONSTRAINT "_machines_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."machine_types" ADD CONSTRAINT "machine_types_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_machine_types_v" ADD CONSTRAINT "_machine_types_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX IF NOT EXISTS "pages_seo_seo_image_idx" ON "payload"."pages" USING btree ("seo_image_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_version_seo_version_seo_image_idx" ON "payload"."_pages_v" USING btree ("version_seo_image_id");
  CREATE INDEX IF NOT EXISTS "machines_seo_seo_image_idx" ON "payload"."machines" USING btree ("seo_image_id");
  CREATE INDEX IF NOT EXISTS "_machines_v_version_seo_version_seo_image_idx" ON "payload"."_machines_v" USING btree ("version_seo_image_id");
  CREATE INDEX IF NOT EXISTS "machine_types_seo_seo_image_idx" ON "payload"."machine_types" USING btree ("seo_image_id");
  CREATE INDEX IF NOT EXISTS "_machine_types_v_version_seo_version_seo_image_idx" ON "payload"."_machine_types_v" USING btree ("version_seo_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "payload"."pages" DROP CONSTRAINT "pages_seo_image_id_media_id_fk";
  
  ALTER TABLE "payload"."_pages_v" DROP CONSTRAINT "_pages_v_version_seo_image_id_media_id_fk";
  
  ALTER TABLE "payload"."machines" DROP CONSTRAINT "machines_seo_image_id_media_id_fk";
  
  ALTER TABLE "payload"."_machines_v" DROP CONSTRAINT "_machines_v_version_seo_image_id_media_id_fk";
  
  ALTER TABLE "payload"."machine_types" DROP CONSTRAINT "machine_types_seo_image_id_media_id_fk";
  
  ALTER TABLE "payload"."_machine_types_v" DROP CONSTRAINT "_machine_types_v_version_seo_image_id_media_id_fk";
  
  DROP INDEX "payload"."pages_seo_seo_image_idx";
  DROP INDEX "payload"."_pages_v_version_seo_version_seo_image_idx";
  DROP INDEX "payload"."machines_seo_seo_image_idx";
  DROP INDEX "payload"."_machines_v_version_seo_version_seo_image_idx";
  DROP INDEX "payload"."machine_types_seo_seo_image_idx";
  DROP INDEX "payload"."_machine_types_v_version_seo_version_seo_image_idx";
  ALTER TABLE "payload"."pages" DROP COLUMN "seo_title";
  ALTER TABLE "payload"."pages" DROP COLUMN "seo_description";
  ALTER TABLE "payload"."pages" DROP COLUMN "seo_image_id";
  ALTER TABLE "payload"."_pages_v" DROP COLUMN "version_seo_title";
  ALTER TABLE "payload"."_pages_v" DROP COLUMN "version_seo_description";
  ALTER TABLE "payload"."_pages_v" DROP COLUMN "version_seo_image_id";
  ALTER TABLE "payload"."machines" DROP COLUMN "seo_title";
  ALTER TABLE "payload"."machines" DROP COLUMN "seo_description";
  ALTER TABLE "payload"."machines" DROP COLUMN "seo_image_id";
  ALTER TABLE "payload"."_machines_v" DROP COLUMN "version_seo_title";
  ALTER TABLE "payload"."_machines_v" DROP COLUMN "version_seo_description";
  ALTER TABLE "payload"."_machines_v" DROP COLUMN "version_seo_image_id";
  ALTER TABLE "payload"."machine_types" DROP COLUMN "seo_title";
  ALTER TABLE "payload"."machine_types" DROP COLUMN "seo_description";
  ALTER TABLE "payload"."machine_types" DROP COLUMN "seo_image_id";
  ALTER TABLE "payload"."_machine_types_v" DROP COLUMN "version_seo_title";
  ALTER TABLE "payload"."_machine_types_v" DROP COLUMN "version_seo_description";
  ALTER TABLE "payload"."_machine_types_v" DROP COLUMN "version_seo_image_id";`)
}
