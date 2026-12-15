import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "payload"."enum_home_page_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__home_page_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_rebuilds_page_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__rebuilds_page_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_menus_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__menus_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "payload"."home_page_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"big" varchar,
  	"small" varchar
  );
  
  CREATE TABLE "payload"."home_page_intro_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"href" varchar,
  	"body" varchar,
  	"link_label" varchar,
  	"image_id" integer,
  	"contain" boolean
  );
  
  CREATE TABLE "payload"."home_page_cases_industries" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "payload"."home_page_service_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "payload"."home_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"tenant_id" integer,
  	"intro_eyebrow" varchar,
  	"intro_heading" varchar,
  	"intro_body" varchar,
  	"rebuild_eyebrow" varchar,
  	"rebuild_heading" varchar,
  	"rebuild_body" varchar,
  	"rebuild_button_label" varchar,
  	"rebuild_button_href" varchar,
  	"rebuild_before_id" integer,
  	"rebuild_after_id" integer,
  	"rebuild_caption" varchar,
  	"cases_eyebrow" varchar,
  	"cases_heading" varchar,
  	"cases_empty_text" varchar,
  	"cases_industries_label" varchar,
  	"service_image_id" integer,
  	"service_eyebrow" varchar,
  	"service_heading" varchar,
  	"service_body" varchar,
  	"quote_title" varchar,
  	"quote_body" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "payload"."enum_home_page_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "payload"."_home_page_v_version_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"big" varchar,
  	"small" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_home_page_v_version_intro_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"href" varchar,
  	"body" varchar,
  	"link_label" varchar,
  	"image_id" integer,
  	"contain" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_home_page_v_version_cases_industries" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_home_page_v_version_service_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_home_page_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_tenant_id" integer,
  	"version_intro_eyebrow" varchar,
  	"version_intro_heading" varchar,
  	"version_intro_body" varchar,
  	"version_rebuild_eyebrow" varchar,
  	"version_rebuild_heading" varchar,
  	"version_rebuild_body" varchar,
  	"version_rebuild_button_label" varchar,
  	"version_rebuild_button_href" varchar,
  	"version_rebuild_before_id" integer,
  	"version_rebuild_after_id" integer,
  	"version_rebuild_caption" varchar,
  	"version_cases_eyebrow" varchar,
  	"version_cases_heading" varchar,
  	"version_cases_empty_text" varchar,
  	"version_cases_industries_label" varchar,
  	"version_service_image_id" integer,
  	"version_service_eyebrow" varchar,
  	"version_service_heading" varchar,
  	"version_service_body" varchar,
  	"version_quote_title" varchar,
  	"version_quote_body" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "payload"."enum__home_page_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "payload"."rebuilds_page_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar
  );
  
  CREATE TABLE "payload"."rebuilds_page_subpages" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "payload"."rebuilds_page_before_after_sets_views" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"before_id" integer,
  	"after_id" integer
  );
  
  CREATE TABLE "payload"."rebuilds_page_before_after_sets" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar
  );
  
  CREATE TABLE "payload"."rebuilds_page_services_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"note" varchar,
  	"sheet_file_id" integer,
  	"sheet_title" varchar
  );
  
  CREATE TABLE "payload"."rebuilds_page_loaner_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar
  );
  
  CREATE TABLE "payload"."rebuilds_page_featured_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar
  );
  
  CREATE TABLE "payload"."rebuilds_page_featured_columns_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "payload"."rebuilds_page_featured_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar
  );
  
  CREATE TABLE "payload"."rebuilds_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"tenant_id" integer,
  	"title" varchar,
  	"summary" varchar,
  	"cards_heading" varchar,
  	"before_after_eyebrow" varchar,
  	"before_after_heading" varchar,
  	"before_after_body" varchar,
  	"services_eyebrow" varchar,
  	"services_heading" varchar,
  	"loaner_eyebrow" varchar,
  	"loaner_heading" varchar,
  	"loaner_body" varchar,
  	"featured_eyebrow" varchar,
  	"featured_heading" varchar,
  	"featured_body" varchar,
  	"featured_note" varchar,
  	"featured_sheet_file_id" integer,
  	"featured_sheet_title" varchar,
  	"cta_title" varchar,
  	"cta_body" varchar,
  	"cta_button" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"seo_image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "payload"."enum_rebuilds_page_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "payload"."_rebuilds_page_v_version_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_rebuilds_page_v_version_subpages" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_rebuilds_page_v_version_before_after_sets_views" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"before_id" integer,
  	"after_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_rebuilds_page_v_version_before_after_sets" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_rebuilds_page_v_version_services_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"note" varchar,
  	"sheet_file_id" integer,
  	"sheet_title" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_rebuilds_page_v_version_loaner_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_rebuilds_page_v_version_featured_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_rebuilds_page_v_version_featured_columns_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_rebuilds_page_v_version_featured_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_rebuilds_page_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_tenant_id" integer,
  	"version_title" varchar,
  	"version_summary" varchar,
  	"version_cards_heading" varchar,
  	"version_before_after_eyebrow" varchar,
  	"version_before_after_heading" varchar,
  	"version_before_after_body" varchar,
  	"version_services_eyebrow" varchar,
  	"version_services_heading" varchar,
  	"version_loaner_eyebrow" varchar,
  	"version_loaner_heading" varchar,
  	"version_loaner_body" varchar,
  	"version_featured_eyebrow" varchar,
  	"version_featured_heading" varchar,
  	"version_featured_body" varchar,
  	"version_featured_note" varchar,
  	"version_featured_sheet_file_id" integer,
  	"version_featured_sheet_title" varchar,
  	"version_cta_title" varchar,
  	"version_cta_body" varchar,
  	"version_cta_button" varchar,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_seo_image_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "payload"."enum__rebuilds_page_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "payload"."menus_items_dropdown_subitems" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "payload"."menus_items_dropdown" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "payload"."menus_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "payload"."menus" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"tenant_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "payload"."enum_menus_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "payload"."_menus_v_version_items_dropdown_subitems" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_menus_v_version_items_dropdown" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_menus_v_version_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_menus_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_tenant_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "payload"."enum__menus_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD COLUMN "home_page_id" integer;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD COLUMN "rebuilds_page_id" integer;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD COLUMN "menus_id" integer;
  ALTER TABLE "payload"."home_page_facts" ADD CONSTRAINT "home_page_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."home_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."home_page_intro_cards" ADD CONSTRAINT "home_page_intro_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."home_page_intro_cards" ADD CONSTRAINT "home_page_intro_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."home_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."home_page_cases_industries" ADD CONSTRAINT "home_page_cases_industries_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."home_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."home_page_service_buttons" ADD CONSTRAINT "home_page_service_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."home_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."home_page" ADD CONSTRAINT "home_page_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "payload"."tenants"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."home_page" ADD CONSTRAINT "home_page_rebuild_before_id_media_id_fk" FOREIGN KEY ("rebuild_before_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."home_page" ADD CONSTRAINT "home_page_rebuild_after_id_media_id_fk" FOREIGN KEY ("rebuild_after_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."home_page" ADD CONSTRAINT "home_page_service_image_id_media_id_fk" FOREIGN KEY ("service_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_home_page_v_version_facts" ADD CONSTRAINT "_home_page_v_version_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_home_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_home_page_v_version_intro_cards" ADD CONSTRAINT "_home_page_v_version_intro_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_home_page_v_version_intro_cards" ADD CONSTRAINT "_home_page_v_version_intro_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_home_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_home_page_v_version_cases_industries" ADD CONSTRAINT "_home_page_v_version_cases_industries_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_home_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_home_page_v_version_service_buttons" ADD CONSTRAINT "_home_page_v_version_service_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_home_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_home_page_v" ADD CONSTRAINT "_home_page_v_parent_id_home_page_id_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."home_page"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_home_page_v" ADD CONSTRAINT "_home_page_v_version_tenant_id_tenants_id_fk" FOREIGN KEY ("version_tenant_id") REFERENCES "payload"."tenants"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_home_page_v" ADD CONSTRAINT "_home_page_v_version_rebuild_before_id_media_id_fk" FOREIGN KEY ("version_rebuild_before_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_home_page_v" ADD CONSTRAINT "_home_page_v_version_rebuild_after_id_media_id_fk" FOREIGN KEY ("version_rebuild_after_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_home_page_v" ADD CONSTRAINT "_home_page_v_version_service_image_id_media_id_fk" FOREIGN KEY ("version_service_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."rebuilds_page_steps" ADD CONSTRAINT "rebuilds_page_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."rebuilds_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."rebuilds_page_subpages" ADD CONSTRAINT "rebuilds_page_subpages_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."rebuilds_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."rebuilds_page_before_after_sets_views" ADD CONSTRAINT "rebuilds_page_before_after_sets_views_before_id_media_id_fk" FOREIGN KEY ("before_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."rebuilds_page_before_after_sets_views" ADD CONSTRAINT "rebuilds_page_before_after_sets_views_after_id_media_id_fk" FOREIGN KEY ("after_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."rebuilds_page_before_after_sets_views" ADD CONSTRAINT "rebuilds_page_before_after_sets_views_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."rebuilds_page_before_after_sets"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."rebuilds_page_before_after_sets" ADD CONSTRAINT "rebuilds_page_before_after_sets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."rebuilds_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."rebuilds_page_services_items" ADD CONSTRAINT "rebuilds_page_services_items_sheet_file_id_media_id_fk" FOREIGN KEY ("sheet_file_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."rebuilds_page_services_items" ADD CONSTRAINT "rebuilds_page_services_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."rebuilds_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."rebuilds_page_loaner_facts" ADD CONSTRAINT "rebuilds_page_loaner_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."rebuilds_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."rebuilds_page_featured_gallery" ADD CONSTRAINT "rebuilds_page_featured_gallery_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."rebuilds_page_featured_gallery" ADD CONSTRAINT "rebuilds_page_featured_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."rebuilds_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."rebuilds_page_featured_columns_items" ADD CONSTRAINT "rebuilds_page_featured_columns_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."rebuilds_page_featured_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."rebuilds_page_featured_columns" ADD CONSTRAINT "rebuilds_page_featured_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."rebuilds_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."rebuilds_page" ADD CONSTRAINT "rebuilds_page_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "payload"."tenants"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."rebuilds_page" ADD CONSTRAINT "rebuilds_page_featured_sheet_file_id_media_id_fk" FOREIGN KEY ("featured_sheet_file_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."rebuilds_page" ADD CONSTRAINT "rebuilds_page_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_rebuilds_page_v_version_steps" ADD CONSTRAINT "_rebuilds_page_v_version_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_rebuilds_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_rebuilds_page_v_version_subpages" ADD CONSTRAINT "_rebuilds_page_v_version_subpages_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_rebuilds_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_rebuilds_page_v_version_before_after_sets_views" ADD CONSTRAINT "_rebuilds_page_v_version_before_after_sets_views_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_rebuilds_page_v_version_before_after_sets"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_rebuilds_page_v_version_before_after_sets_views" ADD CONSTRAINT "_rebuilds_page_v_version_before_after_sets_views_be_01628ec9_fk" FOREIGN KEY ("before_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_rebuilds_page_v_version_before_after_sets_views" ADD CONSTRAINT "_rebuilds_page_v_version_before_after_sets_views_af_e00da7d8_fk" FOREIGN KEY ("after_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_rebuilds_page_v_version_before_after_sets" ADD CONSTRAINT "_rebuilds_page_v_version_before_after_sets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_rebuilds_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_rebuilds_page_v_version_services_items" ADD CONSTRAINT "_rebuilds_page_v_version_services_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_rebuilds_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_rebuilds_page_v_version_services_items" ADD CONSTRAINT "_rebuilds_page_v_version_services_items_sheet_file__2bffafec_fk" FOREIGN KEY ("sheet_file_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_rebuilds_page_v_version_loaner_facts" ADD CONSTRAINT "_rebuilds_page_v_version_loaner_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_rebuilds_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_rebuilds_page_v_version_featured_gallery" ADD CONSTRAINT "_rebuilds_page_v_version_featured_gallery_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_rebuilds_page_v_version_featured_gallery" ADD CONSTRAINT "_rebuilds_page_v_version_featured_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_rebuilds_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_rebuilds_page_v_version_featured_columns_items" ADD CONSTRAINT "_rebuilds_page_v_version_featured_columns_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_rebuilds_page_v_version_featured_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_rebuilds_page_v_version_featured_columns" ADD CONSTRAINT "_rebuilds_page_v_version_featured_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_rebuilds_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_rebuilds_page_v" ADD CONSTRAINT "_rebuilds_page_v_parent_id_rebuilds_page_id_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."rebuilds_page"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_rebuilds_page_v" ADD CONSTRAINT "_rebuilds_page_v_version_tenant_id_tenants_id_fk" FOREIGN KEY ("version_tenant_id") REFERENCES "payload"."tenants"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_rebuilds_page_v" ADD CONSTRAINT "_rebuilds_page_v_version_featured_sheet_file_id_media_id_fk" FOREIGN KEY ("version_featured_sheet_file_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_rebuilds_page_v" ADD CONSTRAINT "_rebuilds_page_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."menus_items_dropdown_subitems" ADD CONSTRAINT "menus_items_dropdown_subitems_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."menus_items_dropdown"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."menus_items_dropdown" ADD CONSTRAINT "menus_items_dropdown_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."menus_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."menus_items" ADD CONSTRAINT "menus_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."menus"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."menus" ADD CONSTRAINT "menus_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "payload"."tenants"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_menus_v_version_items_dropdown_subitems" ADD CONSTRAINT "_menus_v_version_items_dropdown_subitems_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_menus_v_version_items_dropdown"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_menus_v_version_items_dropdown" ADD CONSTRAINT "_menus_v_version_items_dropdown_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_menus_v_version_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_menus_v_version_items" ADD CONSTRAINT "_menus_v_version_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_menus_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_menus_v" ADD CONSTRAINT "_menus_v_parent_id_menus_id_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."menus"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_menus_v" ADD CONSTRAINT "_menus_v_version_tenant_id_tenants_id_fk" FOREIGN KEY ("version_tenant_id") REFERENCES "payload"."tenants"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "home_page_facts_order_idx" ON "payload"."home_page_facts" USING btree ("_order");
  CREATE INDEX "home_page_facts_parent_id_idx" ON "payload"."home_page_facts" USING btree ("_parent_id");
  CREATE INDEX "home_page_intro_cards_order_idx" ON "payload"."home_page_intro_cards" USING btree ("_order");
  CREATE INDEX "home_page_intro_cards_parent_id_idx" ON "payload"."home_page_intro_cards" USING btree ("_parent_id");
  CREATE INDEX "home_page_intro_cards_image_idx" ON "payload"."home_page_intro_cards" USING btree ("image_id");
  CREATE INDEX "home_page_cases_industries_order_idx" ON "payload"."home_page_cases_industries" USING btree ("_order");
  CREATE INDEX "home_page_cases_industries_parent_id_idx" ON "payload"."home_page_cases_industries" USING btree ("_parent_id");
  CREATE INDEX "home_page_service_buttons_order_idx" ON "payload"."home_page_service_buttons" USING btree ("_order");
  CREATE INDEX "home_page_service_buttons_parent_id_idx" ON "payload"."home_page_service_buttons" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "home_page_tenant_idx" ON "payload"."home_page" USING btree ("tenant_id");
  CREATE INDEX "home_page_rebuild_rebuild_before_idx" ON "payload"."home_page" USING btree ("rebuild_before_id");
  CREATE INDEX "home_page_rebuild_rebuild_after_idx" ON "payload"."home_page" USING btree ("rebuild_after_id");
  CREATE INDEX "home_page_service_service_image_idx" ON "payload"."home_page" USING btree ("service_image_id");
  CREATE INDEX "home_page_updated_at_idx" ON "payload"."home_page" USING btree ("updated_at");
  CREATE INDEX "home_page_created_at_idx" ON "payload"."home_page" USING btree ("created_at");
  CREATE INDEX "home_page__status_idx" ON "payload"."home_page" USING btree ("_status");
  CREATE INDEX "_home_page_v_version_facts_order_idx" ON "payload"."_home_page_v_version_facts" USING btree ("_order");
  CREATE INDEX "_home_page_v_version_facts_parent_id_idx" ON "payload"."_home_page_v_version_facts" USING btree ("_parent_id");
  CREATE INDEX "_home_page_v_version_intro_cards_order_idx" ON "payload"."_home_page_v_version_intro_cards" USING btree ("_order");
  CREATE INDEX "_home_page_v_version_intro_cards_parent_id_idx" ON "payload"."_home_page_v_version_intro_cards" USING btree ("_parent_id");
  CREATE INDEX "_home_page_v_version_intro_cards_image_idx" ON "payload"."_home_page_v_version_intro_cards" USING btree ("image_id");
  CREATE INDEX "_home_page_v_version_cases_industries_order_idx" ON "payload"."_home_page_v_version_cases_industries" USING btree ("_order");
  CREATE INDEX "_home_page_v_version_cases_industries_parent_id_idx" ON "payload"."_home_page_v_version_cases_industries" USING btree ("_parent_id");
  CREATE INDEX "_home_page_v_version_service_buttons_order_idx" ON "payload"."_home_page_v_version_service_buttons" USING btree ("_order");
  CREATE INDEX "_home_page_v_version_service_buttons_parent_id_idx" ON "payload"."_home_page_v_version_service_buttons" USING btree ("_parent_id");
  CREATE INDEX "_home_page_v_parent_idx" ON "payload"."_home_page_v" USING btree ("parent_id");
  CREATE INDEX "_home_page_v_version_version_tenant_idx" ON "payload"."_home_page_v" USING btree ("version_tenant_id");
  CREATE INDEX "_home_page_v_version_rebuild_version_rebuild_before_idx" ON "payload"."_home_page_v" USING btree ("version_rebuild_before_id");
  CREATE INDEX "_home_page_v_version_rebuild_version_rebuild_after_idx" ON "payload"."_home_page_v" USING btree ("version_rebuild_after_id");
  CREATE INDEX "_home_page_v_version_service_version_service_image_idx" ON "payload"."_home_page_v" USING btree ("version_service_image_id");
  CREATE INDEX "_home_page_v_version_version_updated_at_idx" ON "payload"."_home_page_v" USING btree ("version_updated_at");
  CREATE INDEX "_home_page_v_version_version_created_at_idx" ON "payload"."_home_page_v" USING btree ("version_created_at");
  CREATE INDEX "_home_page_v_version_version__status_idx" ON "payload"."_home_page_v" USING btree ("version__status");
  CREATE INDEX "_home_page_v_created_at_idx" ON "payload"."_home_page_v" USING btree ("created_at");
  CREATE INDEX "_home_page_v_updated_at_idx" ON "payload"."_home_page_v" USING btree ("updated_at");
  CREATE INDEX "_home_page_v_latest_idx" ON "payload"."_home_page_v" USING btree ("latest");
  CREATE INDEX "_home_page_v_autosave_idx" ON "payload"."_home_page_v" USING btree ("autosave");
  CREATE INDEX "rebuilds_page_steps_order_idx" ON "payload"."rebuilds_page_steps" USING btree ("_order");
  CREATE INDEX "rebuilds_page_steps_parent_id_idx" ON "payload"."rebuilds_page_steps" USING btree ("_parent_id");
  CREATE INDEX "rebuilds_page_subpages_order_idx" ON "payload"."rebuilds_page_subpages" USING btree ("_order");
  CREATE INDEX "rebuilds_page_subpages_parent_id_idx" ON "payload"."rebuilds_page_subpages" USING btree ("_parent_id");
  CREATE INDEX "rebuilds_page_before_after_sets_views_order_idx" ON "payload"."rebuilds_page_before_after_sets_views" USING btree ("_order");
  CREATE INDEX "rebuilds_page_before_after_sets_views_parent_id_idx" ON "payload"."rebuilds_page_before_after_sets_views" USING btree ("_parent_id");
  CREATE INDEX "rebuilds_page_before_after_sets_views_before_idx" ON "payload"."rebuilds_page_before_after_sets_views" USING btree ("before_id");
  CREATE INDEX "rebuilds_page_before_after_sets_views_after_idx" ON "payload"."rebuilds_page_before_after_sets_views" USING btree ("after_id");
  CREATE INDEX "rebuilds_page_before_after_sets_order_idx" ON "payload"."rebuilds_page_before_after_sets" USING btree ("_order");
  CREATE INDEX "rebuilds_page_before_after_sets_parent_id_idx" ON "payload"."rebuilds_page_before_after_sets" USING btree ("_parent_id");
  CREATE INDEX "rebuilds_page_services_items_order_idx" ON "payload"."rebuilds_page_services_items" USING btree ("_order");
  CREATE INDEX "rebuilds_page_services_items_parent_id_idx" ON "payload"."rebuilds_page_services_items" USING btree ("_parent_id");
  CREATE INDEX "rebuilds_page_services_items_sheet_sheet_file_idx" ON "payload"."rebuilds_page_services_items" USING btree ("sheet_file_id");
  CREATE INDEX "rebuilds_page_loaner_facts_order_idx" ON "payload"."rebuilds_page_loaner_facts" USING btree ("_order");
  CREATE INDEX "rebuilds_page_loaner_facts_parent_id_idx" ON "payload"."rebuilds_page_loaner_facts" USING btree ("_parent_id");
  CREATE INDEX "rebuilds_page_featured_gallery_order_idx" ON "payload"."rebuilds_page_featured_gallery" USING btree ("_order");
  CREATE INDEX "rebuilds_page_featured_gallery_parent_id_idx" ON "payload"."rebuilds_page_featured_gallery" USING btree ("_parent_id");
  CREATE INDEX "rebuilds_page_featured_gallery_image_idx" ON "payload"."rebuilds_page_featured_gallery" USING btree ("image_id");
  CREATE INDEX "rebuilds_page_featured_columns_items_order_idx" ON "payload"."rebuilds_page_featured_columns_items" USING btree ("_order");
  CREATE INDEX "rebuilds_page_featured_columns_items_parent_id_idx" ON "payload"."rebuilds_page_featured_columns_items" USING btree ("_parent_id");
  CREATE INDEX "rebuilds_page_featured_columns_order_idx" ON "payload"."rebuilds_page_featured_columns" USING btree ("_order");
  CREATE INDEX "rebuilds_page_featured_columns_parent_id_idx" ON "payload"."rebuilds_page_featured_columns" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "rebuilds_page_tenant_idx" ON "payload"."rebuilds_page" USING btree ("tenant_id");
  CREATE INDEX "rebuilds_page_featured_sheet_featured_sheet_file_idx" ON "payload"."rebuilds_page" USING btree ("featured_sheet_file_id");
  CREATE INDEX "rebuilds_page_seo_seo_image_idx" ON "payload"."rebuilds_page" USING btree ("seo_image_id");
  CREATE INDEX "rebuilds_page_updated_at_idx" ON "payload"."rebuilds_page" USING btree ("updated_at");
  CREATE INDEX "rebuilds_page_created_at_idx" ON "payload"."rebuilds_page" USING btree ("created_at");
  CREATE INDEX "rebuilds_page__status_idx" ON "payload"."rebuilds_page" USING btree ("_status");
  CREATE INDEX "_rebuilds_page_v_version_steps_order_idx" ON "payload"."_rebuilds_page_v_version_steps" USING btree ("_order");
  CREATE INDEX "_rebuilds_page_v_version_steps_parent_id_idx" ON "payload"."_rebuilds_page_v_version_steps" USING btree ("_parent_id");
  CREATE INDEX "_rebuilds_page_v_version_subpages_order_idx" ON "payload"."_rebuilds_page_v_version_subpages" USING btree ("_order");
  CREATE INDEX "_rebuilds_page_v_version_subpages_parent_id_idx" ON "payload"."_rebuilds_page_v_version_subpages" USING btree ("_parent_id");
  CREATE INDEX "_rebuilds_page_v_version_before_after_sets_views_order_idx" ON "payload"."_rebuilds_page_v_version_before_after_sets_views" USING btree ("_order");
  CREATE INDEX "_rebuilds_page_v_version_before_after_sets_views_parent_id_idx" ON "payload"."_rebuilds_page_v_version_before_after_sets_views" USING btree ("_parent_id");
  CREATE INDEX "_rebuilds_page_v_version_before_after_sets_views_before_idx" ON "payload"."_rebuilds_page_v_version_before_after_sets_views" USING btree ("before_id");
  CREATE INDEX "_rebuilds_page_v_version_before_after_sets_views_after_idx" ON "payload"."_rebuilds_page_v_version_before_after_sets_views" USING btree ("after_id");
  CREATE INDEX "_rebuilds_page_v_version_before_after_sets_order_idx" ON "payload"."_rebuilds_page_v_version_before_after_sets" USING btree ("_order");
  CREATE INDEX "_rebuilds_page_v_version_before_after_sets_parent_id_idx" ON "payload"."_rebuilds_page_v_version_before_after_sets" USING btree ("_parent_id");
  CREATE INDEX "_rebuilds_page_v_version_services_items_order_idx" ON "payload"."_rebuilds_page_v_version_services_items" USING btree ("_order");
  CREATE INDEX "_rebuilds_page_v_version_services_items_parent_id_idx" ON "payload"."_rebuilds_page_v_version_services_items" USING btree ("_parent_id");
  CREATE INDEX "_rebuilds_page_v_version_services_items_sheet_sheet_file_idx" ON "payload"."_rebuilds_page_v_version_services_items" USING btree ("sheet_file_id");
  CREATE INDEX "_rebuilds_page_v_version_loaner_facts_order_idx" ON "payload"."_rebuilds_page_v_version_loaner_facts" USING btree ("_order");
  CREATE INDEX "_rebuilds_page_v_version_loaner_facts_parent_id_idx" ON "payload"."_rebuilds_page_v_version_loaner_facts" USING btree ("_parent_id");
  CREATE INDEX "_rebuilds_page_v_version_featured_gallery_order_idx" ON "payload"."_rebuilds_page_v_version_featured_gallery" USING btree ("_order");
  CREATE INDEX "_rebuilds_page_v_version_featured_gallery_parent_id_idx" ON "payload"."_rebuilds_page_v_version_featured_gallery" USING btree ("_parent_id");
  CREATE INDEX "_rebuilds_page_v_version_featured_gallery_image_idx" ON "payload"."_rebuilds_page_v_version_featured_gallery" USING btree ("image_id");
  CREATE INDEX "_rebuilds_page_v_version_featured_columns_items_order_idx" ON "payload"."_rebuilds_page_v_version_featured_columns_items" USING btree ("_order");
  CREATE INDEX "_rebuilds_page_v_version_featured_columns_items_parent_id_idx" ON "payload"."_rebuilds_page_v_version_featured_columns_items" USING btree ("_parent_id");
  CREATE INDEX "_rebuilds_page_v_version_featured_columns_order_idx" ON "payload"."_rebuilds_page_v_version_featured_columns" USING btree ("_order");
  CREATE INDEX "_rebuilds_page_v_version_featured_columns_parent_id_idx" ON "payload"."_rebuilds_page_v_version_featured_columns" USING btree ("_parent_id");
  CREATE INDEX "_rebuilds_page_v_parent_idx" ON "payload"."_rebuilds_page_v" USING btree ("parent_id");
  CREATE INDEX "_rebuilds_page_v_version_version_tenant_idx" ON "payload"."_rebuilds_page_v" USING btree ("version_tenant_id");
  CREATE INDEX "_rebuilds_page_v_version_featured_sheet_version_featured_idx" ON "payload"."_rebuilds_page_v" USING btree ("version_featured_sheet_file_id");
  CREATE INDEX "_rebuilds_page_v_version_seo_version_seo_image_idx" ON "payload"."_rebuilds_page_v" USING btree ("version_seo_image_id");
  CREATE INDEX "_rebuilds_page_v_version_version_updated_at_idx" ON "payload"."_rebuilds_page_v" USING btree ("version_updated_at");
  CREATE INDEX "_rebuilds_page_v_version_version_created_at_idx" ON "payload"."_rebuilds_page_v" USING btree ("version_created_at");
  CREATE INDEX "_rebuilds_page_v_version_version__status_idx" ON "payload"."_rebuilds_page_v" USING btree ("version__status");
  CREATE INDEX "_rebuilds_page_v_created_at_idx" ON "payload"."_rebuilds_page_v" USING btree ("created_at");
  CREATE INDEX "_rebuilds_page_v_updated_at_idx" ON "payload"."_rebuilds_page_v" USING btree ("updated_at");
  CREATE INDEX "_rebuilds_page_v_latest_idx" ON "payload"."_rebuilds_page_v" USING btree ("latest");
  CREATE INDEX "_rebuilds_page_v_autosave_idx" ON "payload"."_rebuilds_page_v" USING btree ("autosave");
  CREATE INDEX "menus_items_dropdown_subitems_order_idx" ON "payload"."menus_items_dropdown_subitems" USING btree ("_order");
  CREATE INDEX "menus_items_dropdown_subitems_parent_id_idx" ON "payload"."menus_items_dropdown_subitems" USING btree ("_parent_id");
  CREATE INDEX "menus_items_dropdown_order_idx" ON "payload"."menus_items_dropdown" USING btree ("_order");
  CREATE INDEX "menus_items_dropdown_parent_id_idx" ON "payload"."menus_items_dropdown" USING btree ("_parent_id");
  CREATE INDEX "menus_items_order_idx" ON "payload"."menus_items" USING btree ("_order");
  CREATE INDEX "menus_items_parent_id_idx" ON "payload"."menus_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "menus_tenant_idx" ON "payload"."menus" USING btree ("tenant_id");
  CREATE INDEX "menus_updated_at_idx" ON "payload"."menus" USING btree ("updated_at");
  CREATE INDEX "menus_created_at_idx" ON "payload"."menus" USING btree ("created_at");
  CREATE INDEX "menus__status_idx" ON "payload"."menus" USING btree ("_status");
  CREATE INDEX "_menus_v_version_items_dropdown_subitems_order_idx" ON "payload"."_menus_v_version_items_dropdown_subitems" USING btree ("_order");
  CREATE INDEX "_menus_v_version_items_dropdown_subitems_parent_id_idx" ON "payload"."_menus_v_version_items_dropdown_subitems" USING btree ("_parent_id");
  CREATE INDEX "_menus_v_version_items_dropdown_order_idx" ON "payload"."_menus_v_version_items_dropdown" USING btree ("_order");
  CREATE INDEX "_menus_v_version_items_dropdown_parent_id_idx" ON "payload"."_menus_v_version_items_dropdown" USING btree ("_parent_id");
  CREATE INDEX "_menus_v_version_items_order_idx" ON "payload"."_menus_v_version_items" USING btree ("_order");
  CREATE INDEX "_menus_v_version_items_parent_id_idx" ON "payload"."_menus_v_version_items" USING btree ("_parent_id");
  CREATE INDEX "_menus_v_parent_idx" ON "payload"."_menus_v" USING btree ("parent_id");
  CREATE INDEX "_menus_v_version_version_tenant_idx" ON "payload"."_menus_v" USING btree ("version_tenant_id");
  CREATE INDEX "_menus_v_version_version_updated_at_idx" ON "payload"."_menus_v" USING btree ("version_updated_at");
  CREATE INDEX "_menus_v_version_version_created_at_idx" ON "payload"."_menus_v" USING btree ("version_created_at");
  CREATE INDEX "_menus_v_version_version__status_idx" ON "payload"."_menus_v" USING btree ("version__status");
  CREATE INDEX "_menus_v_created_at_idx" ON "payload"."_menus_v" USING btree ("created_at");
  CREATE INDEX "_menus_v_updated_at_idx" ON "payload"."_menus_v" USING btree ("updated_at");
  CREATE INDEX "_menus_v_latest_idx" ON "payload"."_menus_v" USING btree ("latest");
  CREATE INDEX "_menus_v_autosave_idx" ON "payload"."_menus_v" USING btree ("autosave");
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_home_page_fk" FOREIGN KEY ("home_page_id") REFERENCES "payload"."home_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_rebuilds_page_fk" FOREIGN KEY ("rebuilds_page_id") REFERENCES "payload"."rebuilds_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_menus_fk" FOREIGN KEY ("menus_id") REFERENCES "payload"."menus"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_home_page_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("home_page_id");
  CREATE INDEX "payload_locked_documents_rels_rebuilds_page_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("rebuilds_page_id");
  CREATE INDEX "payload_locked_documents_rels_menus_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("menus_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "payload"."home_page_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."home_page_intro_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."home_page_cases_industries" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."home_page_service_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."home_page" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_home_page_v_version_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_home_page_v_version_intro_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_home_page_v_version_cases_industries" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_home_page_v_version_service_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_home_page_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."rebuilds_page_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."rebuilds_page_subpages" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."rebuilds_page_before_after_sets_views" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."rebuilds_page_before_after_sets" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."rebuilds_page_services_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."rebuilds_page_loaner_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."rebuilds_page_featured_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."rebuilds_page_featured_columns_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."rebuilds_page_featured_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."rebuilds_page" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_rebuilds_page_v_version_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_rebuilds_page_v_version_subpages" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_rebuilds_page_v_version_before_after_sets_views" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_rebuilds_page_v_version_before_after_sets" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_rebuilds_page_v_version_services_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_rebuilds_page_v_version_loaner_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_rebuilds_page_v_version_featured_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_rebuilds_page_v_version_featured_columns_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_rebuilds_page_v_version_featured_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_rebuilds_page_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."menus_items_dropdown_subitems" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."menus_items_dropdown" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."menus_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."menus" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_menus_v_version_items_dropdown_subitems" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_menus_v_version_items_dropdown" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_menus_v_version_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_menus_v" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "payload"."home_page_facts" CASCADE;
  DROP TABLE "payload"."home_page_intro_cards" CASCADE;
  DROP TABLE "payload"."home_page_cases_industries" CASCADE;
  DROP TABLE "payload"."home_page_service_buttons" CASCADE;
  DROP TABLE "payload"."home_page" CASCADE;
  DROP TABLE "payload"."_home_page_v_version_facts" CASCADE;
  DROP TABLE "payload"."_home_page_v_version_intro_cards" CASCADE;
  DROP TABLE "payload"."_home_page_v_version_cases_industries" CASCADE;
  DROP TABLE "payload"."_home_page_v_version_service_buttons" CASCADE;
  DROP TABLE "payload"."_home_page_v" CASCADE;
  DROP TABLE "payload"."rebuilds_page_steps" CASCADE;
  DROP TABLE "payload"."rebuilds_page_subpages" CASCADE;
  DROP TABLE "payload"."rebuilds_page_before_after_sets_views" CASCADE;
  DROP TABLE "payload"."rebuilds_page_before_after_sets" CASCADE;
  DROP TABLE "payload"."rebuilds_page_services_items" CASCADE;
  DROP TABLE "payload"."rebuilds_page_loaner_facts" CASCADE;
  DROP TABLE "payload"."rebuilds_page_featured_gallery" CASCADE;
  DROP TABLE "payload"."rebuilds_page_featured_columns_items" CASCADE;
  DROP TABLE "payload"."rebuilds_page_featured_columns" CASCADE;
  DROP TABLE "payload"."rebuilds_page" CASCADE;
  DROP TABLE "payload"."_rebuilds_page_v_version_steps" CASCADE;
  DROP TABLE "payload"."_rebuilds_page_v_version_subpages" CASCADE;
  DROP TABLE "payload"."_rebuilds_page_v_version_before_after_sets_views" CASCADE;
  DROP TABLE "payload"."_rebuilds_page_v_version_before_after_sets" CASCADE;
  DROP TABLE "payload"."_rebuilds_page_v_version_services_items" CASCADE;
  DROP TABLE "payload"."_rebuilds_page_v_version_loaner_facts" CASCADE;
  DROP TABLE "payload"."_rebuilds_page_v_version_featured_gallery" CASCADE;
  DROP TABLE "payload"."_rebuilds_page_v_version_featured_columns_items" CASCADE;
  DROP TABLE "payload"."_rebuilds_page_v_version_featured_columns" CASCADE;
  DROP TABLE "payload"."_rebuilds_page_v" CASCADE;
  DROP TABLE "payload"."menus_items_dropdown_subitems" CASCADE;
  DROP TABLE "payload"."menus_items_dropdown" CASCADE;
  DROP TABLE "payload"."menus_items" CASCADE;
  DROP TABLE "payload"."menus" CASCADE;
  DROP TABLE "payload"."_menus_v_version_items_dropdown_subitems" CASCADE;
  DROP TABLE "payload"."_menus_v_version_items_dropdown" CASCADE;
  DROP TABLE "payload"."_menus_v_version_items" CASCADE;
  DROP TABLE "payload"."_menus_v" CASCADE;
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_home_page_fk";
  
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_rebuilds_page_fk";
  
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_menus_fk";
  
  DROP INDEX "payload"."payload_locked_documents_rels_home_page_id_idx";
  DROP INDEX "payload"."payload_locked_documents_rels_rebuilds_page_id_idx";
  DROP INDEX "payload"."payload_locked_documents_rels_menus_id_idx";
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP COLUMN "home_page_id";
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP COLUMN "rebuilds_page_id";
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP COLUMN "menus_id";
  DROP TYPE "payload"."enum_home_page_status";
  DROP TYPE "payload"."enum__home_page_v_version_status";
  DROP TYPE "payload"."enum_rebuilds_page_status";
  DROP TYPE "payload"."enum__rebuilds_page_v_version_status";
  DROP TYPE "payload"."enum_menus_status";
  DROP TYPE "payload"."enum__menus_v_version_status";`)
}
