import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  // Payload keeps its tables in their own "payload" schema, away from Supabase's public API.
  await db.execute(sql`CREATE SCHEMA IF NOT EXISTS "payload";`)
  await db.execute(sql`
   CREATE TYPE "payload"."enum_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_machines_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__machines_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_machine_types_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__machine_types_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_case_studies_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__case_studies_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_banners_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__banners_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_users_roles" AS ENUM('super-admin', 'editor');
  CREATE TABLE "payload"."pages_blocks_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "payload"."pages_blocks_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"href" varchar,
  	"body" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "payload"."pages_blocks_before_after" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"before_id" integer,
  	"after_id" integer,
  	"caption" varchar
  );
  
  CREATE TABLE "payload"."pages_blocks" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"tint" boolean
  );
  
  CREATE TABLE "payload"."pages_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar
  );
  
  CREATE TABLE "payload"."pages_sheets" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"file_id" integer,
  	"title" varchar
  );
  
  CREATE TABLE "payload"."pages_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"external" boolean
  );
  
  CREATE TABLE "payload"."pages_needs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "payload"."pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"tenant_id" integer,
  	"title" varchar,
  	"path" varchar,
  	"sort_order" numeric DEFAULT 100,
  	"eyebrow" varchar,
  	"summary" varchar,
  	"cta_title" varchar,
  	"cta_body" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "payload"."enum_pages_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "payload"."_pages_v_version_blocks_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_version_blocks_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"href" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_version_blocks_before_after" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"before_id" integer,
  	"after_id" integer,
  	"caption" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_version_blocks" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"tint" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_version_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_version_sheets" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"file_id" integer,
  	"title" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_version_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"external" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_version_needs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_tenant_id" integer,
  	"version_title" varchar,
  	"version_path" varchar,
  	"version_sort_order" numeric DEFAULT 100,
  	"version_eyebrow" varchar,
  	"version_summary" varchar,
  	"version_cta_title" varchar,
  	"version_cta_body" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "payload"."enum__pages_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "payload"."machines_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar
  );
  
  CREATE TABLE "payload"."machines_key_specs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"big" varchar,
  	"small" varchar
  );
  
  CREATE TABLE "payload"."machines_specs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "payload"."machines_footprint" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "payload"."machines_standard" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "payload"."machines_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "payload"."machines_safety" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "payload"."machines" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"tenant_id" integer,
  	"name" varchar,
  	"model" varchar,
  	"family" varchar,
  	"type" varchar,
  	"summary" varchar,
  	"slug" varchar,
  	"sort_order" numeric DEFAULT 100,
  	"sheet_file_id" integer,
  	"sheet_title" varchar,
  	"intro" varchar,
  	"offered_as" varchar,
  	"footprint_note" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "payload"."enum_machines_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "payload"."machines_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"machines_id" integer
  );
  
  CREATE TABLE "payload"."_machines_v_version_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_machines_v_version_key_specs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"big" varchar,
  	"small" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_machines_v_version_specs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_machines_v_version_footprint" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_machines_v_version_standard" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_machines_v_version_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_machines_v_version_safety" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_machines_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_tenant_id" integer,
  	"version_name" varchar,
  	"version_model" varchar,
  	"version_family" varchar,
  	"version_type" varchar,
  	"version_summary" varchar,
  	"version_slug" varchar,
  	"version_sort_order" numeric DEFAULT 100,
  	"version_sheet_file_id" integer,
  	"version_sheet_title" varchar,
  	"version_intro" varchar,
  	"version_offered_as" varchar,
  	"version_footprint_note" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "payload"."enum__machines_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "payload"."_machines_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"machines_id" integer
  );
  
  CREATE TABLE "payload"."machine_types_also" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "payload"."machine_types_subcategories" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"href" varchar,
  	"body" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "payload"."machine_types_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar
  );
  
  CREATE TABLE "payload"."machine_types_needs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "payload"."machine_types" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"tenant_id" integer,
  	"name" varchar,
  	"eyebrow" varchar,
  	"summary" varchar,
  	"slug" varchar,
  	"sort_order" numeric DEFAULT 100,
  	"intro" varchar,
  	"image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "payload"."enum_machine_types_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "payload"."machine_types_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"machines_id" integer
  );
  
  CREATE TABLE "payload"."_machine_types_v_version_also" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_machine_types_v_version_subcategories" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"href" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_machine_types_v_version_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_machine_types_v_version_needs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_machine_types_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_tenant_id" integer,
  	"version_name" varchar,
  	"version_eyebrow" varchar,
  	"version_summary" varchar,
  	"version_slug" varchar,
  	"version_sort_order" numeric DEFAULT 100,
  	"version_intro" varchar,
  	"version_image_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "payload"."enum__machine_types_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "payload"."_machine_types_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"machines_id" integer
  );
  
  CREATE TABLE "payload"."case_studies" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"tenant_id" integer,
  	"title" varchar,
  	"industry" varchar,
  	"body" varchar,
  	"result" varchar,
  	"slug" varchar,
  	"sort_order" numeric DEFAULT 100,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "payload"."enum_case_studies_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "payload"."_case_studies_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_tenant_id" integer,
  	"version_title" varchar,
  	"version_industry" varchar,
  	"version_body" varchar,
  	"version_result" varchar,
  	"version_slug" varchar,
  	"version_sort_order" numeric DEFAULT 100,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "payload"."enum__case_studies_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "payload"."banners_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"cta_external" boolean,
  	"cta2_label" varchar,
  	"cta2_href" varchar,
  	"image_id" integer,
  	"image_contain" boolean,
  	"badge_big" varchar,
  	"badge_small" varchar
  );
  
  CREATE TABLE "payload"."banners" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"tenant_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "payload"."enum_banners_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "payload"."_banners_v_version_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"cta_external" boolean,
  	"cta2_label" varchar,
  	"cta2_href" varchar,
  	"image_id" integer,
  	"image_contain" boolean,
  	"badge_big" varchar,
  	"badge_small" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_banners_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_tenant_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "payload"."enum__banners_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "payload"."media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"tenant_id" integer,
  	"alt" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  CREATE TABLE "payload"."tenants" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"site_url" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload"."users_roles" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "payload"."enum_users_roles",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "payload"."users_tenants" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tenant_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "payload"."users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "payload"."payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload"."payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload"."payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"machines_id" integer,
  	"machine_types_id" integer,
  	"case_studies_id" integer,
  	"banners_id" integer,
  	"media_id" integer,
  	"tenants_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "payload"."payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload"."payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload"."payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "payload"."pages_blocks_list" ADD CONSTRAINT "pages_blocks_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_cards" ADD CONSTRAINT "pages_blocks_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_cards" ADD CONSTRAINT "pages_blocks_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_before_after" ADD CONSTRAINT "pages_blocks_before_after_before_id_media_id_fk" FOREIGN KEY ("before_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_before_after" ADD CONSTRAINT "pages_blocks_before_after_after_id_media_id_fk" FOREIGN KEY ("after_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_before_after" ADD CONSTRAINT "pages_blocks_before_after_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks" ADD CONSTRAINT "pages_blocks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_gallery" ADD CONSTRAINT "pages_gallery_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."pages_gallery" ADD CONSTRAINT "pages_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_sheets" ADD CONSTRAINT "pages_sheets_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."pages_sheets" ADD CONSTRAINT "pages_sheets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_links" ADD CONSTRAINT "pages_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_needs" ADD CONSTRAINT "pages_needs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages" ADD CONSTRAINT "pages_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "payload"."tenants"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_version_blocks_list" ADD CONSTRAINT "_pages_v_version_blocks_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_version_blocks"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_version_blocks_cards" ADD CONSTRAINT "_pages_v_version_blocks_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_version_blocks_cards" ADD CONSTRAINT "_pages_v_version_blocks_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_version_blocks"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_version_blocks_before_after" ADD CONSTRAINT "_pages_v_version_blocks_before_after_before_id_media_id_fk" FOREIGN KEY ("before_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_version_blocks_before_after" ADD CONSTRAINT "_pages_v_version_blocks_before_after_after_id_media_id_fk" FOREIGN KEY ("after_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_version_blocks_before_after" ADD CONSTRAINT "_pages_v_version_blocks_before_after_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_version_blocks"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_version_blocks" ADD CONSTRAINT "_pages_v_version_blocks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_version_gallery" ADD CONSTRAINT "_pages_v_version_gallery_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_version_gallery" ADD CONSTRAINT "_pages_v_version_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_version_sheets" ADD CONSTRAINT "_pages_v_version_sheets_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_version_sheets" ADD CONSTRAINT "_pages_v_version_sheets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_version_links" ADD CONSTRAINT "_pages_v_version_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_version_needs" ADD CONSTRAINT "_pages_v_version_needs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v" ADD CONSTRAINT "_pages_v_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v" ADD CONSTRAINT "_pages_v_version_tenant_id_tenants_id_fk" FOREIGN KEY ("version_tenant_id") REFERENCES "payload"."tenants"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."machines_images" ADD CONSTRAINT "machines_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."machines_images" ADD CONSTRAINT "machines_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."machines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."machines_key_specs" ADD CONSTRAINT "machines_key_specs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."machines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."machines_specs" ADD CONSTRAINT "machines_specs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."machines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."machines_footprint" ADD CONSTRAINT "machines_footprint_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."machines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."machines_standard" ADD CONSTRAINT "machines_standard_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."machines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."machines_options" ADD CONSTRAINT "machines_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."machines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."machines_safety" ADD CONSTRAINT "machines_safety_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."machines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."machines" ADD CONSTRAINT "machines_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "payload"."tenants"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."machines" ADD CONSTRAINT "machines_sheet_file_id_media_id_fk" FOREIGN KEY ("sheet_file_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."machines_rels" ADD CONSTRAINT "machines_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."machines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."machines_rels" ADD CONSTRAINT "machines_rels_machines_fk" FOREIGN KEY ("machines_id") REFERENCES "payload"."machines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_machines_v_version_images" ADD CONSTRAINT "_machines_v_version_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_machines_v_version_images" ADD CONSTRAINT "_machines_v_version_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_machines_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_machines_v_version_key_specs" ADD CONSTRAINT "_machines_v_version_key_specs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_machines_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_machines_v_version_specs" ADD CONSTRAINT "_machines_v_version_specs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_machines_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_machines_v_version_footprint" ADD CONSTRAINT "_machines_v_version_footprint_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_machines_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_machines_v_version_standard" ADD CONSTRAINT "_machines_v_version_standard_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_machines_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_machines_v_version_options" ADD CONSTRAINT "_machines_v_version_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_machines_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_machines_v_version_safety" ADD CONSTRAINT "_machines_v_version_safety_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_machines_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_machines_v" ADD CONSTRAINT "_machines_v_parent_id_machines_id_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."machines"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_machines_v" ADD CONSTRAINT "_machines_v_version_tenant_id_tenants_id_fk" FOREIGN KEY ("version_tenant_id") REFERENCES "payload"."tenants"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_machines_v" ADD CONSTRAINT "_machines_v_version_sheet_file_id_media_id_fk" FOREIGN KEY ("version_sheet_file_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_machines_v_rels" ADD CONSTRAINT "_machines_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."_machines_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_machines_v_rels" ADD CONSTRAINT "_machines_v_rels_machines_fk" FOREIGN KEY ("machines_id") REFERENCES "payload"."machines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."machine_types_also" ADD CONSTRAINT "machine_types_also_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."machine_types"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."machine_types_subcategories" ADD CONSTRAINT "machine_types_subcategories_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."machine_types_subcategories" ADD CONSTRAINT "machine_types_subcategories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."machine_types"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."machine_types_gallery" ADD CONSTRAINT "machine_types_gallery_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."machine_types_gallery" ADD CONSTRAINT "machine_types_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."machine_types"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."machine_types_needs" ADD CONSTRAINT "machine_types_needs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."machine_types"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."machine_types" ADD CONSTRAINT "machine_types_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "payload"."tenants"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."machine_types" ADD CONSTRAINT "machine_types_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."machine_types_rels" ADD CONSTRAINT "machine_types_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."machine_types"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."machine_types_rels" ADD CONSTRAINT "machine_types_rels_machines_fk" FOREIGN KEY ("machines_id") REFERENCES "payload"."machines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_machine_types_v_version_also" ADD CONSTRAINT "_machine_types_v_version_also_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_machine_types_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_machine_types_v_version_subcategories" ADD CONSTRAINT "_machine_types_v_version_subcategories_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_machine_types_v_version_subcategories" ADD CONSTRAINT "_machine_types_v_version_subcategories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_machine_types_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_machine_types_v_version_gallery" ADD CONSTRAINT "_machine_types_v_version_gallery_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_machine_types_v_version_gallery" ADD CONSTRAINT "_machine_types_v_version_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_machine_types_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_machine_types_v_version_needs" ADD CONSTRAINT "_machine_types_v_version_needs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_machine_types_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_machine_types_v" ADD CONSTRAINT "_machine_types_v_parent_id_machine_types_id_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."machine_types"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_machine_types_v" ADD CONSTRAINT "_machine_types_v_version_tenant_id_tenants_id_fk" FOREIGN KEY ("version_tenant_id") REFERENCES "payload"."tenants"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_machine_types_v" ADD CONSTRAINT "_machine_types_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_machine_types_v_rels" ADD CONSTRAINT "_machine_types_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."_machine_types_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_machine_types_v_rels" ADD CONSTRAINT "_machine_types_v_rels_machines_fk" FOREIGN KEY ("machines_id") REFERENCES "payload"."machines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."case_studies" ADD CONSTRAINT "case_studies_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "payload"."tenants"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_case_studies_v" ADD CONSTRAINT "_case_studies_v_parent_id_case_studies_id_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."case_studies"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_case_studies_v" ADD CONSTRAINT "_case_studies_v_version_tenant_id_tenants_id_fk" FOREIGN KEY ("version_tenant_id") REFERENCES "payload"."tenants"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."banners_slides" ADD CONSTRAINT "banners_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."banners_slides" ADD CONSTRAINT "banners_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."banners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."banners" ADD CONSTRAINT "banners_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "payload"."tenants"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_banners_v_version_slides" ADD CONSTRAINT "_banners_v_version_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_banners_v_version_slides" ADD CONSTRAINT "_banners_v_version_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_banners_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_banners_v" ADD CONSTRAINT "_banners_v_parent_id_banners_id_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."banners"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_banners_v" ADD CONSTRAINT "_banners_v_version_tenant_id_tenants_id_fk" FOREIGN KEY ("version_tenant_id") REFERENCES "payload"."tenants"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."media" ADD CONSTRAINT "media_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "payload"."tenants"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."users_roles" ADD CONSTRAINT "users_roles_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."users_tenants" ADD CONSTRAINT "users_tenants_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "payload"."tenants"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."users_tenants" ADD CONSTRAINT "users_tenants_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_machines_fk" FOREIGN KEY ("machines_id") REFERENCES "payload"."machines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_machine_types_fk" FOREIGN KEY ("machine_types_id") REFERENCES "payload"."machine_types"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "payload"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_banners_fk" FOREIGN KEY ("banners_id") REFERENCES "payload"."banners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "payload"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_tenants_fk" FOREIGN KEY ("tenants_id") REFERENCES "payload"."tenants"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "payload"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "payload"."users"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_list_order_idx" ON "payload"."pages_blocks_list" USING btree ("_order");
  CREATE INDEX "pages_blocks_list_parent_id_idx" ON "payload"."pages_blocks_list" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cards_order_idx" ON "payload"."pages_blocks_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_cards_parent_id_idx" ON "payload"."pages_blocks_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cards_image_idx" ON "payload"."pages_blocks_cards" USING btree ("image_id");
  CREATE INDEX "pages_blocks_before_after_order_idx" ON "payload"."pages_blocks_before_after" USING btree ("_order");
  CREATE INDEX "pages_blocks_before_after_parent_id_idx" ON "payload"."pages_blocks_before_after" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_before_after_before_idx" ON "payload"."pages_blocks_before_after" USING btree ("before_id");
  CREATE INDEX "pages_blocks_before_after_after_idx" ON "payload"."pages_blocks_before_after" USING btree ("after_id");
  CREATE INDEX "pages_blocks_order_idx" ON "payload"."pages_blocks" USING btree ("_order");
  CREATE INDEX "pages_blocks_parent_id_idx" ON "payload"."pages_blocks" USING btree ("_parent_id");
  CREATE INDEX "pages_gallery_order_idx" ON "payload"."pages_gallery" USING btree ("_order");
  CREATE INDEX "pages_gallery_parent_id_idx" ON "payload"."pages_gallery" USING btree ("_parent_id");
  CREATE INDEX "pages_gallery_image_idx" ON "payload"."pages_gallery" USING btree ("image_id");
  CREATE INDEX "pages_sheets_order_idx" ON "payload"."pages_sheets" USING btree ("_order");
  CREATE INDEX "pages_sheets_parent_id_idx" ON "payload"."pages_sheets" USING btree ("_parent_id");
  CREATE INDEX "pages_sheets_file_idx" ON "payload"."pages_sheets" USING btree ("file_id");
  CREATE INDEX "pages_links_order_idx" ON "payload"."pages_links" USING btree ("_order");
  CREATE INDEX "pages_links_parent_id_idx" ON "payload"."pages_links" USING btree ("_parent_id");
  CREATE INDEX "pages_needs_order_idx" ON "payload"."pages_needs" USING btree ("_order");
  CREATE INDEX "pages_needs_parent_id_idx" ON "payload"."pages_needs" USING btree ("_parent_id");
  CREATE INDEX "pages_tenant_idx" ON "payload"."pages" USING btree ("tenant_id");
  CREATE INDEX "pages_path_idx" ON "payload"."pages" USING btree ("path");
  CREATE INDEX "pages_updated_at_idx" ON "payload"."pages" USING btree ("updated_at");
  CREATE INDEX "pages_created_at_idx" ON "payload"."pages" USING btree ("created_at");
  CREATE INDEX "pages__status_idx" ON "payload"."pages" USING btree ("_status");
  CREATE INDEX "_pages_v_version_blocks_list_order_idx" ON "payload"."_pages_v_version_blocks_list" USING btree ("_order");
  CREATE INDEX "_pages_v_version_blocks_list_parent_id_idx" ON "payload"."_pages_v_version_blocks_list" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_blocks_cards_order_idx" ON "payload"."_pages_v_version_blocks_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_version_blocks_cards_parent_id_idx" ON "payload"."_pages_v_version_blocks_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_blocks_cards_image_idx" ON "payload"."_pages_v_version_blocks_cards" USING btree ("image_id");
  CREATE INDEX "_pages_v_version_blocks_before_after_order_idx" ON "payload"."_pages_v_version_blocks_before_after" USING btree ("_order");
  CREATE INDEX "_pages_v_version_blocks_before_after_parent_id_idx" ON "payload"."_pages_v_version_blocks_before_after" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_blocks_before_after_before_idx" ON "payload"."_pages_v_version_blocks_before_after" USING btree ("before_id");
  CREATE INDEX "_pages_v_version_blocks_before_after_after_idx" ON "payload"."_pages_v_version_blocks_before_after" USING btree ("after_id");
  CREATE INDEX "_pages_v_version_blocks_order_idx" ON "payload"."_pages_v_version_blocks" USING btree ("_order");
  CREATE INDEX "_pages_v_version_blocks_parent_id_idx" ON "payload"."_pages_v_version_blocks" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_gallery_order_idx" ON "payload"."_pages_v_version_gallery" USING btree ("_order");
  CREATE INDEX "_pages_v_version_gallery_parent_id_idx" ON "payload"."_pages_v_version_gallery" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_gallery_image_idx" ON "payload"."_pages_v_version_gallery" USING btree ("image_id");
  CREATE INDEX "_pages_v_version_sheets_order_idx" ON "payload"."_pages_v_version_sheets" USING btree ("_order");
  CREATE INDEX "_pages_v_version_sheets_parent_id_idx" ON "payload"."_pages_v_version_sheets" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_sheets_file_idx" ON "payload"."_pages_v_version_sheets" USING btree ("file_id");
  CREATE INDEX "_pages_v_version_links_order_idx" ON "payload"."_pages_v_version_links" USING btree ("_order");
  CREATE INDEX "_pages_v_version_links_parent_id_idx" ON "payload"."_pages_v_version_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_needs_order_idx" ON "payload"."_pages_v_version_needs" USING btree ("_order");
  CREATE INDEX "_pages_v_version_needs_parent_id_idx" ON "payload"."_pages_v_version_needs" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_parent_idx" ON "payload"."_pages_v" USING btree ("parent_id");
  CREATE INDEX "_pages_v_version_version_tenant_idx" ON "payload"."_pages_v" USING btree ("version_tenant_id");
  CREATE INDEX "_pages_v_version_version_path_idx" ON "payload"."_pages_v" USING btree ("version_path");
  CREATE INDEX "_pages_v_version_version_updated_at_idx" ON "payload"."_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_pages_v_version_version_created_at_idx" ON "payload"."_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_pages_v_version_version__status_idx" ON "payload"."_pages_v" USING btree ("version__status");
  CREATE INDEX "_pages_v_created_at_idx" ON "payload"."_pages_v" USING btree ("created_at");
  CREATE INDEX "_pages_v_updated_at_idx" ON "payload"."_pages_v" USING btree ("updated_at");
  CREATE INDEX "_pages_v_latest_idx" ON "payload"."_pages_v" USING btree ("latest");
  CREATE INDEX "machines_images_order_idx" ON "payload"."machines_images" USING btree ("_order");
  CREATE INDEX "machines_images_parent_id_idx" ON "payload"."machines_images" USING btree ("_parent_id");
  CREATE INDEX "machines_images_image_idx" ON "payload"."machines_images" USING btree ("image_id");
  CREATE INDEX "machines_key_specs_order_idx" ON "payload"."machines_key_specs" USING btree ("_order");
  CREATE INDEX "machines_key_specs_parent_id_idx" ON "payload"."machines_key_specs" USING btree ("_parent_id");
  CREATE INDEX "machines_specs_order_idx" ON "payload"."machines_specs" USING btree ("_order");
  CREATE INDEX "machines_specs_parent_id_idx" ON "payload"."machines_specs" USING btree ("_parent_id");
  CREATE INDEX "machines_footprint_order_idx" ON "payload"."machines_footprint" USING btree ("_order");
  CREATE INDEX "machines_footprint_parent_id_idx" ON "payload"."machines_footprint" USING btree ("_parent_id");
  CREATE INDEX "machines_standard_order_idx" ON "payload"."machines_standard" USING btree ("_order");
  CREATE INDEX "machines_standard_parent_id_idx" ON "payload"."machines_standard" USING btree ("_parent_id");
  CREATE INDEX "machines_options_order_idx" ON "payload"."machines_options" USING btree ("_order");
  CREATE INDEX "machines_options_parent_id_idx" ON "payload"."machines_options" USING btree ("_parent_id");
  CREATE INDEX "machines_safety_order_idx" ON "payload"."machines_safety" USING btree ("_order");
  CREATE INDEX "machines_safety_parent_id_idx" ON "payload"."machines_safety" USING btree ("_parent_id");
  CREATE INDEX "machines_tenant_idx" ON "payload"."machines" USING btree ("tenant_id");
  CREATE INDEX "machines_slug_idx" ON "payload"."machines" USING btree ("slug");
  CREATE INDEX "machines_sheet_sheet_file_idx" ON "payload"."machines" USING btree ("sheet_file_id");
  CREATE INDEX "machines_updated_at_idx" ON "payload"."machines" USING btree ("updated_at");
  CREATE INDEX "machines_created_at_idx" ON "payload"."machines" USING btree ("created_at");
  CREATE INDEX "machines__status_idx" ON "payload"."machines" USING btree ("_status");
  CREATE INDEX "machines_rels_order_idx" ON "payload"."machines_rels" USING btree ("order");
  CREATE INDEX "machines_rels_parent_idx" ON "payload"."machines_rels" USING btree ("parent_id");
  CREATE INDEX "machines_rels_path_idx" ON "payload"."machines_rels" USING btree ("path");
  CREATE INDEX "machines_rels_machines_id_idx" ON "payload"."machines_rels" USING btree ("machines_id");
  CREATE INDEX "_machines_v_version_images_order_idx" ON "payload"."_machines_v_version_images" USING btree ("_order");
  CREATE INDEX "_machines_v_version_images_parent_id_idx" ON "payload"."_machines_v_version_images" USING btree ("_parent_id");
  CREATE INDEX "_machines_v_version_images_image_idx" ON "payload"."_machines_v_version_images" USING btree ("image_id");
  CREATE INDEX "_machines_v_version_key_specs_order_idx" ON "payload"."_machines_v_version_key_specs" USING btree ("_order");
  CREATE INDEX "_machines_v_version_key_specs_parent_id_idx" ON "payload"."_machines_v_version_key_specs" USING btree ("_parent_id");
  CREATE INDEX "_machines_v_version_specs_order_idx" ON "payload"."_machines_v_version_specs" USING btree ("_order");
  CREATE INDEX "_machines_v_version_specs_parent_id_idx" ON "payload"."_machines_v_version_specs" USING btree ("_parent_id");
  CREATE INDEX "_machines_v_version_footprint_order_idx" ON "payload"."_machines_v_version_footprint" USING btree ("_order");
  CREATE INDEX "_machines_v_version_footprint_parent_id_idx" ON "payload"."_machines_v_version_footprint" USING btree ("_parent_id");
  CREATE INDEX "_machines_v_version_standard_order_idx" ON "payload"."_machines_v_version_standard" USING btree ("_order");
  CREATE INDEX "_machines_v_version_standard_parent_id_idx" ON "payload"."_machines_v_version_standard" USING btree ("_parent_id");
  CREATE INDEX "_machines_v_version_options_order_idx" ON "payload"."_machines_v_version_options" USING btree ("_order");
  CREATE INDEX "_machines_v_version_options_parent_id_idx" ON "payload"."_machines_v_version_options" USING btree ("_parent_id");
  CREATE INDEX "_machines_v_version_safety_order_idx" ON "payload"."_machines_v_version_safety" USING btree ("_order");
  CREATE INDEX "_machines_v_version_safety_parent_id_idx" ON "payload"."_machines_v_version_safety" USING btree ("_parent_id");
  CREATE INDEX "_machines_v_parent_idx" ON "payload"."_machines_v" USING btree ("parent_id");
  CREATE INDEX "_machines_v_version_version_tenant_idx" ON "payload"."_machines_v" USING btree ("version_tenant_id");
  CREATE INDEX "_machines_v_version_version_slug_idx" ON "payload"."_machines_v" USING btree ("version_slug");
  CREATE INDEX "_machines_v_version_sheet_version_sheet_file_idx" ON "payload"."_machines_v" USING btree ("version_sheet_file_id");
  CREATE INDEX "_machines_v_version_version_updated_at_idx" ON "payload"."_machines_v" USING btree ("version_updated_at");
  CREATE INDEX "_machines_v_version_version_created_at_idx" ON "payload"."_machines_v" USING btree ("version_created_at");
  CREATE INDEX "_machines_v_version_version__status_idx" ON "payload"."_machines_v" USING btree ("version__status");
  CREATE INDEX "_machines_v_created_at_idx" ON "payload"."_machines_v" USING btree ("created_at");
  CREATE INDEX "_machines_v_updated_at_idx" ON "payload"."_machines_v" USING btree ("updated_at");
  CREATE INDEX "_machines_v_latest_idx" ON "payload"."_machines_v" USING btree ("latest");
  CREATE INDEX "_machines_v_rels_order_idx" ON "payload"."_machines_v_rels" USING btree ("order");
  CREATE INDEX "_machines_v_rels_parent_idx" ON "payload"."_machines_v_rels" USING btree ("parent_id");
  CREATE INDEX "_machines_v_rels_path_idx" ON "payload"."_machines_v_rels" USING btree ("path");
  CREATE INDEX "_machines_v_rels_machines_id_idx" ON "payload"."_machines_v_rels" USING btree ("machines_id");
  CREATE INDEX "machine_types_also_order_idx" ON "payload"."machine_types_also" USING btree ("_order");
  CREATE INDEX "machine_types_also_parent_id_idx" ON "payload"."machine_types_also" USING btree ("_parent_id");
  CREATE INDEX "machine_types_subcategories_order_idx" ON "payload"."machine_types_subcategories" USING btree ("_order");
  CREATE INDEX "machine_types_subcategories_parent_id_idx" ON "payload"."machine_types_subcategories" USING btree ("_parent_id");
  CREATE INDEX "machine_types_subcategories_image_idx" ON "payload"."machine_types_subcategories" USING btree ("image_id");
  CREATE INDEX "machine_types_gallery_order_idx" ON "payload"."machine_types_gallery" USING btree ("_order");
  CREATE INDEX "machine_types_gallery_parent_id_idx" ON "payload"."machine_types_gallery" USING btree ("_parent_id");
  CREATE INDEX "machine_types_gallery_image_idx" ON "payload"."machine_types_gallery" USING btree ("image_id");
  CREATE INDEX "machine_types_needs_order_idx" ON "payload"."machine_types_needs" USING btree ("_order");
  CREATE INDEX "machine_types_needs_parent_id_idx" ON "payload"."machine_types_needs" USING btree ("_parent_id");
  CREATE INDEX "machine_types_tenant_idx" ON "payload"."machine_types" USING btree ("tenant_id");
  CREATE INDEX "machine_types_slug_idx" ON "payload"."machine_types" USING btree ("slug");
  CREATE INDEX "machine_types_image_idx" ON "payload"."machine_types" USING btree ("image_id");
  CREATE INDEX "machine_types_updated_at_idx" ON "payload"."machine_types" USING btree ("updated_at");
  CREATE INDEX "machine_types_created_at_idx" ON "payload"."machine_types" USING btree ("created_at");
  CREATE INDEX "machine_types__status_idx" ON "payload"."machine_types" USING btree ("_status");
  CREATE INDEX "machine_types_rels_order_idx" ON "payload"."machine_types_rels" USING btree ("order");
  CREATE INDEX "machine_types_rels_parent_idx" ON "payload"."machine_types_rels" USING btree ("parent_id");
  CREATE INDEX "machine_types_rels_path_idx" ON "payload"."machine_types_rels" USING btree ("path");
  CREATE INDEX "machine_types_rels_machines_id_idx" ON "payload"."machine_types_rels" USING btree ("machines_id");
  CREATE INDEX "_machine_types_v_version_also_order_idx" ON "payload"."_machine_types_v_version_also" USING btree ("_order");
  CREATE INDEX "_machine_types_v_version_also_parent_id_idx" ON "payload"."_machine_types_v_version_also" USING btree ("_parent_id");
  CREATE INDEX "_machine_types_v_version_subcategories_order_idx" ON "payload"."_machine_types_v_version_subcategories" USING btree ("_order");
  CREATE INDEX "_machine_types_v_version_subcategories_parent_id_idx" ON "payload"."_machine_types_v_version_subcategories" USING btree ("_parent_id");
  CREATE INDEX "_machine_types_v_version_subcategories_image_idx" ON "payload"."_machine_types_v_version_subcategories" USING btree ("image_id");
  CREATE INDEX "_machine_types_v_version_gallery_order_idx" ON "payload"."_machine_types_v_version_gallery" USING btree ("_order");
  CREATE INDEX "_machine_types_v_version_gallery_parent_id_idx" ON "payload"."_machine_types_v_version_gallery" USING btree ("_parent_id");
  CREATE INDEX "_machine_types_v_version_gallery_image_idx" ON "payload"."_machine_types_v_version_gallery" USING btree ("image_id");
  CREATE INDEX "_machine_types_v_version_needs_order_idx" ON "payload"."_machine_types_v_version_needs" USING btree ("_order");
  CREATE INDEX "_machine_types_v_version_needs_parent_id_idx" ON "payload"."_machine_types_v_version_needs" USING btree ("_parent_id");
  CREATE INDEX "_machine_types_v_parent_idx" ON "payload"."_machine_types_v" USING btree ("parent_id");
  CREATE INDEX "_machine_types_v_version_version_tenant_idx" ON "payload"."_machine_types_v" USING btree ("version_tenant_id");
  CREATE INDEX "_machine_types_v_version_version_slug_idx" ON "payload"."_machine_types_v" USING btree ("version_slug");
  CREATE INDEX "_machine_types_v_version_version_image_idx" ON "payload"."_machine_types_v" USING btree ("version_image_id");
  CREATE INDEX "_machine_types_v_version_version_updated_at_idx" ON "payload"."_machine_types_v" USING btree ("version_updated_at");
  CREATE INDEX "_machine_types_v_version_version_created_at_idx" ON "payload"."_machine_types_v" USING btree ("version_created_at");
  CREATE INDEX "_machine_types_v_version_version__status_idx" ON "payload"."_machine_types_v" USING btree ("version__status");
  CREATE INDEX "_machine_types_v_created_at_idx" ON "payload"."_machine_types_v" USING btree ("created_at");
  CREATE INDEX "_machine_types_v_updated_at_idx" ON "payload"."_machine_types_v" USING btree ("updated_at");
  CREATE INDEX "_machine_types_v_latest_idx" ON "payload"."_machine_types_v" USING btree ("latest");
  CREATE INDEX "_machine_types_v_rels_order_idx" ON "payload"."_machine_types_v_rels" USING btree ("order");
  CREATE INDEX "_machine_types_v_rels_parent_idx" ON "payload"."_machine_types_v_rels" USING btree ("parent_id");
  CREATE INDEX "_machine_types_v_rels_path_idx" ON "payload"."_machine_types_v_rels" USING btree ("path");
  CREATE INDEX "_machine_types_v_rels_machines_id_idx" ON "payload"."_machine_types_v_rels" USING btree ("machines_id");
  CREATE INDEX "case_studies_tenant_idx" ON "payload"."case_studies" USING btree ("tenant_id");
  CREATE INDEX "case_studies_slug_idx" ON "payload"."case_studies" USING btree ("slug");
  CREATE INDEX "case_studies_updated_at_idx" ON "payload"."case_studies" USING btree ("updated_at");
  CREATE INDEX "case_studies_created_at_idx" ON "payload"."case_studies" USING btree ("created_at");
  CREATE INDEX "case_studies__status_idx" ON "payload"."case_studies" USING btree ("_status");
  CREATE INDEX "_case_studies_v_parent_idx" ON "payload"."_case_studies_v" USING btree ("parent_id");
  CREATE INDEX "_case_studies_v_version_version_tenant_idx" ON "payload"."_case_studies_v" USING btree ("version_tenant_id");
  CREATE INDEX "_case_studies_v_version_version_slug_idx" ON "payload"."_case_studies_v" USING btree ("version_slug");
  CREATE INDEX "_case_studies_v_version_version_updated_at_idx" ON "payload"."_case_studies_v" USING btree ("version_updated_at");
  CREATE INDEX "_case_studies_v_version_version_created_at_idx" ON "payload"."_case_studies_v" USING btree ("version_created_at");
  CREATE INDEX "_case_studies_v_version_version__status_idx" ON "payload"."_case_studies_v" USING btree ("version__status");
  CREATE INDEX "_case_studies_v_created_at_idx" ON "payload"."_case_studies_v" USING btree ("created_at");
  CREATE INDEX "_case_studies_v_updated_at_idx" ON "payload"."_case_studies_v" USING btree ("updated_at");
  CREATE INDEX "_case_studies_v_latest_idx" ON "payload"."_case_studies_v" USING btree ("latest");
  CREATE INDEX "banners_slides_order_idx" ON "payload"."banners_slides" USING btree ("_order");
  CREATE INDEX "banners_slides_parent_id_idx" ON "payload"."banners_slides" USING btree ("_parent_id");
  CREATE INDEX "banners_slides_image_idx" ON "payload"."banners_slides" USING btree ("image_id");
  CREATE UNIQUE INDEX "banners_tenant_idx" ON "payload"."banners" USING btree ("tenant_id");
  CREATE INDEX "banners_updated_at_idx" ON "payload"."banners" USING btree ("updated_at");
  CREATE INDEX "banners_created_at_idx" ON "payload"."banners" USING btree ("created_at");
  CREATE INDEX "banners__status_idx" ON "payload"."banners" USING btree ("_status");
  CREATE INDEX "_banners_v_version_slides_order_idx" ON "payload"."_banners_v_version_slides" USING btree ("_order");
  CREATE INDEX "_banners_v_version_slides_parent_id_idx" ON "payload"."_banners_v_version_slides" USING btree ("_parent_id");
  CREATE INDEX "_banners_v_version_slides_image_idx" ON "payload"."_banners_v_version_slides" USING btree ("image_id");
  CREATE INDEX "_banners_v_parent_idx" ON "payload"."_banners_v" USING btree ("parent_id");
  CREATE INDEX "_banners_v_version_version_tenant_idx" ON "payload"."_banners_v" USING btree ("version_tenant_id");
  CREATE INDEX "_banners_v_version_version_updated_at_idx" ON "payload"."_banners_v" USING btree ("version_updated_at");
  CREATE INDEX "_banners_v_version_version_created_at_idx" ON "payload"."_banners_v" USING btree ("version_created_at");
  CREATE INDEX "_banners_v_version_version__status_idx" ON "payload"."_banners_v" USING btree ("version__status");
  CREATE INDEX "_banners_v_created_at_idx" ON "payload"."_banners_v" USING btree ("created_at");
  CREATE INDEX "_banners_v_updated_at_idx" ON "payload"."_banners_v" USING btree ("updated_at");
  CREATE INDEX "_banners_v_latest_idx" ON "payload"."_banners_v" USING btree ("latest");
  CREATE INDEX "media_tenant_idx" ON "payload"."media" USING btree ("tenant_id");
  CREATE INDEX "media_updated_at_idx" ON "payload"."media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "payload"."media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "payload"."media" USING btree ("filename");
  CREATE UNIQUE INDEX "tenants_slug_idx" ON "payload"."tenants" USING btree ("slug");
  CREATE INDEX "tenants_updated_at_idx" ON "payload"."tenants" USING btree ("updated_at");
  CREATE INDEX "tenants_created_at_idx" ON "payload"."tenants" USING btree ("created_at");
  CREATE INDEX "users_roles_order_idx" ON "payload"."users_roles" USING btree ("order");
  CREATE INDEX "users_roles_parent_idx" ON "payload"."users_roles" USING btree ("parent_id");
  CREATE INDEX "users_tenants_order_idx" ON "payload"."users_tenants" USING btree ("_order");
  CREATE INDEX "users_tenants_parent_id_idx" ON "payload"."users_tenants" USING btree ("_parent_id");
  CREATE INDEX "users_tenants_tenant_idx" ON "payload"."users_tenants" USING btree ("tenant_id");
  CREATE INDEX "users_sessions_order_idx" ON "payload"."users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "payload"."users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "payload"."users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "payload"."users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "payload"."users" USING btree ("email");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload"."payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload"."payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload"."payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload"."payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload"."payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload"."payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload"."payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("pages_id");
  CREATE INDEX "payload_locked_documents_rels_machines_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("machines_id");
  CREATE INDEX "payload_locked_documents_rels_machine_types_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("machine_types_id");
  CREATE INDEX "payload_locked_documents_rels_case_studies_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("case_studies_id");
  CREATE INDEX "payload_locked_documents_rels_banners_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("banners_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_tenants_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("tenants_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload"."payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload"."payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload"."payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload"."payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload"."payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload"."payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload"."payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload"."payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload"."payload_migrations" USING btree ("created_at");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "payload"."pages_blocks_list" CASCADE;
  DROP TABLE "payload"."pages_blocks_cards" CASCADE;
  DROP TABLE "payload"."pages_blocks_before_after" CASCADE;
  DROP TABLE "payload"."pages_blocks" CASCADE;
  DROP TABLE "payload"."pages_gallery" CASCADE;
  DROP TABLE "payload"."pages_sheets" CASCADE;
  DROP TABLE "payload"."pages_links" CASCADE;
  DROP TABLE "payload"."pages_needs" CASCADE;
  DROP TABLE "payload"."pages" CASCADE;
  DROP TABLE "payload"."_pages_v_version_blocks_list" CASCADE;
  DROP TABLE "payload"."_pages_v_version_blocks_cards" CASCADE;
  DROP TABLE "payload"."_pages_v_version_blocks_before_after" CASCADE;
  DROP TABLE "payload"."_pages_v_version_blocks" CASCADE;
  DROP TABLE "payload"."_pages_v_version_gallery" CASCADE;
  DROP TABLE "payload"."_pages_v_version_sheets" CASCADE;
  DROP TABLE "payload"."_pages_v_version_links" CASCADE;
  DROP TABLE "payload"."_pages_v_version_needs" CASCADE;
  DROP TABLE "payload"."_pages_v" CASCADE;
  DROP TABLE "payload"."machines_images" CASCADE;
  DROP TABLE "payload"."machines_key_specs" CASCADE;
  DROP TABLE "payload"."machines_specs" CASCADE;
  DROP TABLE "payload"."machines_footprint" CASCADE;
  DROP TABLE "payload"."machines_standard" CASCADE;
  DROP TABLE "payload"."machines_options" CASCADE;
  DROP TABLE "payload"."machines_safety" CASCADE;
  DROP TABLE "payload"."machines" CASCADE;
  DROP TABLE "payload"."machines_rels" CASCADE;
  DROP TABLE "payload"."_machines_v_version_images" CASCADE;
  DROP TABLE "payload"."_machines_v_version_key_specs" CASCADE;
  DROP TABLE "payload"."_machines_v_version_specs" CASCADE;
  DROP TABLE "payload"."_machines_v_version_footprint" CASCADE;
  DROP TABLE "payload"."_machines_v_version_standard" CASCADE;
  DROP TABLE "payload"."_machines_v_version_options" CASCADE;
  DROP TABLE "payload"."_machines_v_version_safety" CASCADE;
  DROP TABLE "payload"."_machines_v" CASCADE;
  DROP TABLE "payload"."_machines_v_rels" CASCADE;
  DROP TABLE "payload"."machine_types_also" CASCADE;
  DROP TABLE "payload"."machine_types_subcategories" CASCADE;
  DROP TABLE "payload"."machine_types_gallery" CASCADE;
  DROP TABLE "payload"."machine_types_needs" CASCADE;
  DROP TABLE "payload"."machine_types" CASCADE;
  DROP TABLE "payload"."machine_types_rels" CASCADE;
  DROP TABLE "payload"."_machine_types_v_version_also" CASCADE;
  DROP TABLE "payload"."_machine_types_v_version_subcategories" CASCADE;
  DROP TABLE "payload"."_machine_types_v_version_gallery" CASCADE;
  DROP TABLE "payload"."_machine_types_v_version_needs" CASCADE;
  DROP TABLE "payload"."_machine_types_v" CASCADE;
  DROP TABLE "payload"."_machine_types_v_rels" CASCADE;
  DROP TABLE "payload"."case_studies" CASCADE;
  DROP TABLE "payload"."_case_studies_v" CASCADE;
  DROP TABLE "payload"."banners_slides" CASCADE;
  DROP TABLE "payload"."banners" CASCADE;
  DROP TABLE "payload"."_banners_v_version_slides" CASCADE;
  DROP TABLE "payload"."_banners_v" CASCADE;
  DROP TABLE "payload"."media" CASCADE;
  DROP TABLE "payload"."tenants" CASCADE;
  DROP TABLE "payload"."users_roles" CASCADE;
  DROP TABLE "payload"."users_tenants" CASCADE;
  DROP TABLE "payload"."users_sessions" CASCADE;
  DROP TABLE "payload"."users" CASCADE;
  DROP TABLE "payload"."payload_kv" CASCADE;
  DROP TABLE "payload"."payload_locked_documents" CASCADE;
  DROP TABLE "payload"."payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload"."payload_preferences" CASCADE;
  DROP TABLE "payload"."payload_preferences_rels" CASCADE;
  DROP TABLE "payload"."payload_migrations" CASCADE;
  DROP TYPE "payload"."enum_pages_status";
  DROP TYPE "payload"."enum__pages_v_version_status";
  DROP TYPE "payload"."enum_machines_status";
  DROP TYPE "payload"."enum__machines_v_version_status";
  DROP TYPE "payload"."enum_machine_types_status";
  DROP TYPE "payload"."enum__machine_types_v_version_status";
  DROP TYPE "payload"."enum_case_studies_status";
  DROP TYPE "payload"."enum__case_studies_v_version_status";
  DROP TYPE "payload"."enum_banners_status";
  DROP TYPE "payload"."enum__banners_v_version_status";
  DROP TYPE "payload"."enum_users_roles";`)
}
