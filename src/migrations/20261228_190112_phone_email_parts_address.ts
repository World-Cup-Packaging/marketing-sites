import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "csi"."quote_requests" ALTER COLUMN "contact" DROP NOT NULL;
  ALTER TABLE "csi"."quote_requests" ADD COLUMN "phone" varchar;
  ALTER TABLE "csi"."quote_requests" ADD COLUMN "email" varchar;
  ALTER TABLE "csi"."site_settings" ADD COLUMN "parts_email" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "csi"."quote_requests" ALTER COLUMN "contact" SET NOT NULL;
  ALTER TABLE "csi"."quote_requests" DROP COLUMN "phone";
  ALTER TABLE "csi"."quote_requests" DROP COLUMN "email";
  ALTER TABLE "csi"."site_settings" DROP COLUMN "parts_email";`)
}
