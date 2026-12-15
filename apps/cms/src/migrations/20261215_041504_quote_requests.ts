import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

// The "Quote requests" Inbox, plus where each website emails its requests.
// CSI starts out sending to sales@convertingsystems.com (changeable under Settings > Websites).

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "payload"."enum_quote_requests_status" AS ENUM('new', 'contacted', 'quoted', 'won', 'lost', 'spam');
  CREATE TABLE "payload"."quote_requests" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"tenant_id" integer,
  	"status" "payload"."enum_quote_requests_status" DEFAULT 'new' NOT NULL,
  	"notes" varchar,
  	"name" varchar NOT NULL,
  	"company_name" varchar,
  	"contact" varchar NOT NULL,
  	"need" varchar,
  	"answers" jsonb,
  	"message" varchar,
  	"page" varchar,
  	"emailed_to" varchar,
  	"email_problem" varchar,
  	"spam_reason" varchar,
  	"ip_hash" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "payload"."tenants" ADD COLUMN "quote_email" varchar;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD COLUMN "quote_requests_id" integer;
  ALTER TABLE "payload"."quote_requests" ADD CONSTRAINT "quote_requests_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "payload"."tenants"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "quote_requests_tenant_idx" ON "payload"."quote_requests" USING btree ("tenant_id");
  CREATE INDEX "quote_requests_ip_hash_idx" ON "payload"."quote_requests" USING btree ("ip_hash");
  CREATE INDEX "quote_requests_updated_at_idx" ON "payload"."quote_requests" USING btree ("updated_at");
  CREATE INDEX "quote_requests_created_at_idx" ON "payload"."quote_requests" USING btree ("created_at");
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_quote_requests_fk" FOREIGN KEY ("quote_requests_id") REFERENCES "payload"."quote_requests"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_quote_requests_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("quote_requests_id");`)
  await db.execute(sql`UPDATE "payload"."tenants" SET "quote_email" = 'sales@convertingsystems.com' WHERE "slug" = 'csi' AND "quote_email" IS NULL;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "payload"."quote_requests" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "payload"."quote_requests" CASCADE;
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_quote_requests_fk";
  
  DROP INDEX "payload"."payload_locked_documents_rels_quote_requests_id_idx";
  ALTER TABLE "payload"."tenants" DROP COLUMN "quote_email";
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP COLUMN "quote_requests_id";
  DROP TYPE "payload"."enum_quote_requests_status";`)
}
