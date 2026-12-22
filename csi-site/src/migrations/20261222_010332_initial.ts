import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE SCHEMA IF NOT EXISTS "csi";
   CREATE TYPE "csi"."enum_quote_requests_status" AS ENUM('new', 'contacted', 'quoted', 'won', 'lost', 'spam');
  CREATE TYPE "csi"."enum_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "csi"."enum__pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "csi"."enum_machines_status" AS ENUM('draft', 'published');
  CREATE TYPE "csi"."enum__machines_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "csi"."enum_machine_types_status" AS ENUM('draft', 'published');
  CREATE TYPE "csi"."enum__machine_types_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "csi"."enum_case_studies_status" AS ENUM('draft', 'published');
  CREATE TYPE "csi"."enum__case_studies_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "csi"."enum_users_role" AS ENUM('admin', 'editor');
  CREATE TYPE "csi"."enum_banners_status" AS ENUM('draft', 'published');
  CREATE TYPE "csi"."enum__banners_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "csi"."enum_home_page_status" AS ENUM('draft', 'published');
  CREATE TYPE "csi"."enum__home_page_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "csi"."enum_rebuilds_page_status" AS ENUM('draft', 'published');
  CREATE TYPE "csi"."enum__rebuilds_page_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "csi"."enum_menus_status" AS ENUM('draft', 'published');
  CREATE TYPE "csi"."enum__menus_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "csi"."quote_requests" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"status" "csi"."enum_quote_requests_status" DEFAULT 'new' NOT NULL,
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
  
  CREATE TABLE "csi"."pages_blocks_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "csi"."pages_blocks_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"href" varchar,
  	"body" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "csi"."pages_blocks_before_after" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"before_id" integer,
  	"after_id" integer,
  	"caption" varchar
  );
  
  CREATE TABLE "csi"."pages_blocks" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"tint" boolean
  );
  
  CREATE TABLE "csi"."pages_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar
  );
  
  CREATE TABLE "csi"."pages_sheets" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"file_id" integer,
  	"title" varchar
  );
  
  CREATE TABLE "csi"."pages_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"external" boolean
  );
  
  CREATE TABLE "csi"."pages_needs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "csi"."pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"sort_order" numeric DEFAULT 100,
  	"eyebrow" varchar,
  	"summary" varchar,
  	"cta_title" varchar,
  	"cta_body" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"seo_image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "csi"."enum_pages_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "csi"."_pages_v_version_blocks_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "csi"."_pages_v_version_blocks_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"href" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "csi"."_pages_v_version_blocks_before_after" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"before_id" integer,
  	"after_id" integer,
  	"caption" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "csi"."_pages_v_version_blocks" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"tint" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "csi"."_pages_v_version_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "csi"."_pages_v_version_sheets" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"file_id" integer,
  	"title" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "csi"."_pages_v_version_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"external" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "csi"."_pages_v_version_needs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "csi"."_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_sort_order" numeric DEFAULT 100,
  	"version_eyebrow" varchar,
  	"version_summary" varchar,
  	"version_cta_title" varchar,
  	"version_cta_body" varchar,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_seo_image_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "csi"."enum__pages_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "csi"."machines_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar
  );
  
  CREATE TABLE "csi"."machines_key_specs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"big" varchar,
  	"small" varchar
  );
  
  CREATE TABLE "csi"."machines_specs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "csi"."machines_footprint" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "csi"."machines_standard" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "csi"."machines_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "csi"."machines_safety" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "csi"."machines" (
  	"id" serial PRIMARY KEY NOT NULL,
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
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"seo_image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "csi"."enum_machines_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "csi"."machines_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"machines_id" integer
  );
  
  CREATE TABLE "csi"."_machines_v_version_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "csi"."_machines_v_version_key_specs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"big" varchar,
  	"small" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "csi"."_machines_v_version_specs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "csi"."_machines_v_version_footprint" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "csi"."_machines_v_version_standard" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "csi"."_machines_v_version_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "csi"."_machines_v_version_safety" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "csi"."_machines_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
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
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_seo_image_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "csi"."enum__machines_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "csi"."_machines_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"machines_id" integer
  );
  
  CREATE TABLE "csi"."machine_types_also" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "csi"."machine_types_subcategories" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"href" varchar,
  	"body" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "csi"."machine_types_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar
  );
  
  CREATE TABLE "csi"."machine_types_needs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "csi"."machine_types" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"eyebrow" varchar,
  	"summary" varchar,
  	"slug" varchar,
  	"sort_order" numeric DEFAULT 100,
  	"intro" varchar,
  	"image_id" integer,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"seo_image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "csi"."enum_machine_types_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "csi"."machine_types_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"machines_id" integer
  );
  
  CREATE TABLE "csi"."_machine_types_v_version_also" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "csi"."_machine_types_v_version_subcategories" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"href" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "csi"."_machine_types_v_version_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "csi"."_machine_types_v_version_needs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "csi"."_machine_types_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_name" varchar,
  	"version_eyebrow" varchar,
  	"version_summary" varchar,
  	"version_slug" varchar,
  	"version_sort_order" numeric DEFAULT 100,
  	"version_intro" varchar,
  	"version_image_id" integer,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_seo_image_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "csi"."enum__machine_types_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "csi"."_machine_types_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"machines_id" integer
  );
  
  CREATE TABLE "csi"."case_studies" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"industry" varchar,
  	"body" varchar,
  	"result" varchar,
  	"slug" varchar,
  	"sort_order" numeric DEFAULT 100,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "csi"."enum_case_studies_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "csi"."_case_studies_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_industry" varchar,
  	"version_body" varchar,
  	"version_result" varchar,
  	"version_slug" varchar,
  	"version_sort_order" numeric DEFAULT 100,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "csi"."enum__case_studies_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "csi"."media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar NOT NULL,
  	"prefix" varchar DEFAULT '',
  	"_objectkey" varchar,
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
  
  CREATE TABLE "csi"."users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "csi"."users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"role" "csi"."enum_users_role" DEFAULT 'editor' NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"enable_a_p_i_key" boolean,
  	"api_key" varchar,
  	"api_key_index" varchar,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "csi"."payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "csi"."payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "csi"."payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"quote_requests_id" integer,
  	"pages_id" integer,
  	"machines_id" integer,
  	"machine_types_id" integer,
  	"case_studies_id" integer,
  	"media_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "csi"."payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "csi"."payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "csi"."payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "csi"."banners_slides" (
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
  
  CREATE TABLE "csi"."banners" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "csi"."enum_banners_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "csi"."_banners_v_version_slides" (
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
  
  CREATE TABLE "csi"."_banners_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "csi"."enum__banners_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "csi"."home_page_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"big" varchar,
  	"small" varchar
  );
  
  CREATE TABLE "csi"."home_page_intro_cards" (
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
  
  CREATE TABLE "csi"."home_page_cases_industries" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "csi"."home_page_service_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "csi"."home_page" (
  	"id" serial PRIMARY KEY NOT NULL,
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
  	"_status" "csi"."enum_home_page_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "csi"."_home_page_v_version_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"big" varchar,
  	"small" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "csi"."_home_page_v_version_intro_cards" (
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
  
  CREATE TABLE "csi"."_home_page_v_version_cases_industries" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "csi"."_home_page_v_version_service_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "csi"."_home_page_v" (
  	"id" serial PRIMARY KEY NOT NULL,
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
  	"version__status" "csi"."enum__home_page_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "csi"."rebuilds_page_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar
  );
  
  CREATE TABLE "csi"."rebuilds_page_subpages" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "csi"."rebuilds_page_before_after_sets_views" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"before_id" integer,
  	"after_id" integer
  );
  
  CREATE TABLE "csi"."rebuilds_page_before_after_sets" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar
  );
  
  CREATE TABLE "csi"."rebuilds_page_services_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"note" varchar,
  	"sheet_file_id" integer,
  	"sheet_title" varchar
  );
  
  CREATE TABLE "csi"."rebuilds_page_loaner_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar
  );
  
  CREATE TABLE "csi"."rebuilds_page_featured_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar
  );
  
  CREATE TABLE "csi"."rebuilds_page_featured_columns_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "csi"."rebuilds_page_featured_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar
  );
  
  CREATE TABLE "csi"."rebuilds_page" (
  	"id" serial PRIMARY KEY NOT NULL,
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
  	"_status" "csi"."enum_rebuilds_page_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "csi"."_rebuilds_page_v_version_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "csi"."_rebuilds_page_v_version_subpages" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "csi"."_rebuilds_page_v_version_before_after_sets_views" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"before_id" integer,
  	"after_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "csi"."_rebuilds_page_v_version_before_after_sets" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "csi"."_rebuilds_page_v_version_services_items" (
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
  
  CREATE TABLE "csi"."_rebuilds_page_v_version_loaner_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "csi"."_rebuilds_page_v_version_featured_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "csi"."_rebuilds_page_v_version_featured_columns_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "csi"."_rebuilds_page_v_version_featured_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "csi"."_rebuilds_page_v" (
  	"id" serial PRIMARY KEY NOT NULL,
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
  	"version__status" "csi"."enum__rebuilds_page_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "csi"."menus_items_dropdown_subitems" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "csi"."menus_items_dropdown" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "csi"."menus_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "csi"."menus" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "csi"."enum_menus_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "csi"."_menus_v_version_items_dropdown_subitems" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "csi"."_menus_v_version_items_dropdown" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "csi"."_menus_v_version_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "csi"."_menus_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "csi"."enum__menus_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "csi"."site_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"quote_email" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "csi"."pages_blocks_list" ADD CONSTRAINT "pages_blocks_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."pages_blocks"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."pages_blocks_cards" ADD CONSTRAINT "pages_blocks_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "csi"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."pages_blocks_cards" ADD CONSTRAINT "pages_blocks_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."pages_blocks"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."pages_blocks_before_after" ADD CONSTRAINT "pages_blocks_before_after_before_id_media_id_fk" FOREIGN KEY ("before_id") REFERENCES "csi"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."pages_blocks_before_after" ADD CONSTRAINT "pages_blocks_before_after_after_id_media_id_fk" FOREIGN KEY ("after_id") REFERENCES "csi"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."pages_blocks_before_after" ADD CONSTRAINT "pages_blocks_before_after_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."pages_blocks"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."pages_blocks" ADD CONSTRAINT "pages_blocks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."pages_gallery" ADD CONSTRAINT "pages_gallery_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "csi"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."pages_gallery" ADD CONSTRAINT "pages_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."pages_sheets" ADD CONSTRAINT "pages_sheets_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "csi"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."pages_sheets" ADD CONSTRAINT "pages_sheets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."pages_links" ADD CONSTRAINT "pages_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."pages_needs" ADD CONSTRAINT "pages_needs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."pages" ADD CONSTRAINT "pages_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "csi"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."_pages_v_version_blocks_list" ADD CONSTRAINT "_pages_v_version_blocks_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."_pages_v_version_blocks"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."_pages_v_version_blocks_cards" ADD CONSTRAINT "_pages_v_version_blocks_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "csi"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."_pages_v_version_blocks_cards" ADD CONSTRAINT "_pages_v_version_blocks_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."_pages_v_version_blocks"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."_pages_v_version_blocks_before_after" ADD CONSTRAINT "_pages_v_version_blocks_before_after_before_id_media_id_fk" FOREIGN KEY ("before_id") REFERENCES "csi"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."_pages_v_version_blocks_before_after" ADD CONSTRAINT "_pages_v_version_blocks_before_after_after_id_media_id_fk" FOREIGN KEY ("after_id") REFERENCES "csi"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."_pages_v_version_blocks_before_after" ADD CONSTRAINT "_pages_v_version_blocks_before_after_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."_pages_v_version_blocks"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."_pages_v_version_blocks" ADD CONSTRAINT "_pages_v_version_blocks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."_pages_v_version_gallery" ADD CONSTRAINT "_pages_v_version_gallery_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "csi"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."_pages_v_version_gallery" ADD CONSTRAINT "_pages_v_version_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."_pages_v_version_sheets" ADD CONSTRAINT "_pages_v_version_sheets_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "csi"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."_pages_v_version_sheets" ADD CONSTRAINT "_pages_v_version_sheets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."_pages_v_version_links" ADD CONSTRAINT "_pages_v_version_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."_pages_v_version_needs" ADD CONSTRAINT "_pages_v_version_needs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."_pages_v" ADD CONSTRAINT "_pages_v_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "csi"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."_pages_v" ADD CONSTRAINT "_pages_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "csi"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."machines_images" ADD CONSTRAINT "machines_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "csi"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."machines_images" ADD CONSTRAINT "machines_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."machines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."machines_key_specs" ADD CONSTRAINT "machines_key_specs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."machines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."machines_specs" ADD CONSTRAINT "machines_specs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."machines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."machines_footprint" ADD CONSTRAINT "machines_footprint_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."machines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."machines_standard" ADD CONSTRAINT "machines_standard_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."machines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."machines_options" ADD CONSTRAINT "machines_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."machines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."machines_safety" ADD CONSTRAINT "machines_safety_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."machines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."machines" ADD CONSTRAINT "machines_sheet_file_id_media_id_fk" FOREIGN KEY ("sheet_file_id") REFERENCES "csi"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."machines" ADD CONSTRAINT "machines_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "csi"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."machines_rels" ADD CONSTRAINT "machines_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "csi"."machines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."machines_rels" ADD CONSTRAINT "machines_rels_machines_fk" FOREIGN KEY ("machines_id") REFERENCES "csi"."machines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."_machines_v_version_images" ADD CONSTRAINT "_machines_v_version_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "csi"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."_machines_v_version_images" ADD CONSTRAINT "_machines_v_version_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."_machines_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."_machines_v_version_key_specs" ADD CONSTRAINT "_machines_v_version_key_specs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."_machines_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."_machines_v_version_specs" ADD CONSTRAINT "_machines_v_version_specs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."_machines_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."_machines_v_version_footprint" ADD CONSTRAINT "_machines_v_version_footprint_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."_machines_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."_machines_v_version_standard" ADD CONSTRAINT "_machines_v_version_standard_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."_machines_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."_machines_v_version_options" ADD CONSTRAINT "_machines_v_version_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."_machines_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."_machines_v_version_safety" ADD CONSTRAINT "_machines_v_version_safety_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."_machines_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."_machines_v" ADD CONSTRAINT "_machines_v_parent_id_machines_id_fk" FOREIGN KEY ("parent_id") REFERENCES "csi"."machines"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."_machines_v" ADD CONSTRAINT "_machines_v_version_sheet_file_id_media_id_fk" FOREIGN KEY ("version_sheet_file_id") REFERENCES "csi"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."_machines_v" ADD CONSTRAINT "_machines_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "csi"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."_machines_v_rels" ADD CONSTRAINT "_machines_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "csi"."_machines_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."_machines_v_rels" ADD CONSTRAINT "_machines_v_rels_machines_fk" FOREIGN KEY ("machines_id") REFERENCES "csi"."machines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."machine_types_also" ADD CONSTRAINT "machine_types_also_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."machine_types"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."machine_types_subcategories" ADD CONSTRAINT "machine_types_subcategories_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "csi"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."machine_types_subcategories" ADD CONSTRAINT "machine_types_subcategories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."machine_types"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."machine_types_gallery" ADD CONSTRAINT "machine_types_gallery_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "csi"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."machine_types_gallery" ADD CONSTRAINT "machine_types_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."machine_types"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."machine_types_needs" ADD CONSTRAINT "machine_types_needs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."machine_types"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."machine_types" ADD CONSTRAINT "machine_types_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "csi"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."machine_types" ADD CONSTRAINT "machine_types_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "csi"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."machine_types_rels" ADD CONSTRAINT "machine_types_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "csi"."machine_types"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."machine_types_rels" ADD CONSTRAINT "machine_types_rels_machines_fk" FOREIGN KEY ("machines_id") REFERENCES "csi"."machines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."_machine_types_v_version_also" ADD CONSTRAINT "_machine_types_v_version_also_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."_machine_types_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."_machine_types_v_version_subcategories" ADD CONSTRAINT "_machine_types_v_version_subcategories_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "csi"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."_machine_types_v_version_subcategories" ADD CONSTRAINT "_machine_types_v_version_subcategories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."_machine_types_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."_machine_types_v_version_gallery" ADD CONSTRAINT "_machine_types_v_version_gallery_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "csi"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."_machine_types_v_version_gallery" ADD CONSTRAINT "_machine_types_v_version_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."_machine_types_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."_machine_types_v_version_needs" ADD CONSTRAINT "_machine_types_v_version_needs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."_machine_types_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."_machine_types_v" ADD CONSTRAINT "_machine_types_v_parent_id_machine_types_id_fk" FOREIGN KEY ("parent_id") REFERENCES "csi"."machine_types"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."_machine_types_v" ADD CONSTRAINT "_machine_types_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "csi"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."_machine_types_v" ADD CONSTRAINT "_machine_types_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "csi"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."_machine_types_v_rels" ADD CONSTRAINT "_machine_types_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "csi"."_machine_types_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."_machine_types_v_rels" ADD CONSTRAINT "_machine_types_v_rels_machines_fk" FOREIGN KEY ("machines_id") REFERENCES "csi"."machines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."_case_studies_v" ADD CONSTRAINT "_case_studies_v_parent_id_case_studies_id_fk" FOREIGN KEY ("parent_id") REFERENCES "csi"."case_studies"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "csi"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_quote_requests_fk" FOREIGN KEY ("quote_requests_id") REFERENCES "csi"."quote_requests"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "csi"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_machines_fk" FOREIGN KEY ("machines_id") REFERENCES "csi"."machines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_machine_types_fk" FOREIGN KEY ("machine_types_id") REFERENCES "csi"."machine_types"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "csi"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "csi"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "csi"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "csi"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "csi"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."banners_slides" ADD CONSTRAINT "banners_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "csi"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."banners_slides" ADD CONSTRAINT "banners_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."banners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."_banners_v_version_slides" ADD CONSTRAINT "_banners_v_version_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "csi"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."_banners_v_version_slides" ADD CONSTRAINT "_banners_v_version_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."_banners_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."home_page_facts" ADD CONSTRAINT "home_page_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."home_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."home_page_intro_cards" ADD CONSTRAINT "home_page_intro_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "csi"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."home_page_intro_cards" ADD CONSTRAINT "home_page_intro_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."home_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."home_page_cases_industries" ADD CONSTRAINT "home_page_cases_industries_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."home_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."home_page_service_buttons" ADD CONSTRAINT "home_page_service_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."home_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."home_page" ADD CONSTRAINT "home_page_rebuild_before_id_media_id_fk" FOREIGN KEY ("rebuild_before_id") REFERENCES "csi"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."home_page" ADD CONSTRAINT "home_page_rebuild_after_id_media_id_fk" FOREIGN KEY ("rebuild_after_id") REFERENCES "csi"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."home_page" ADD CONSTRAINT "home_page_service_image_id_media_id_fk" FOREIGN KEY ("service_image_id") REFERENCES "csi"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."_home_page_v_version_facts" ADD CONSTRAINT "_home_page_v_version_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."_home_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."_home_page_v_version_intro_cards" ADD CONSTRAINT "_home_page_v_version_intro_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "csi"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."_home_page_v_version_intro_cards" ADD CONSTRAINT "_home_page_v_version_intro_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."_home_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."_home_page_v_version_cases_industries" ADD CONSTRAINT "_home_page_v_version_cases_industries_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."_home_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."_home_page_v_version_service_buttons" ADD CONSTRAINT "_home_page_v_version_service_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."_home_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."_home_page_v" ADD CONSTRAINT "_home_page_v_version_rebuild_before_id_media_id_fk" FOREIGN KEY ("version_rebuild_before_id") REFERENCES "csi"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."_home_page_v" ADD CONSTRAINT "_home_page_v_version_rebuild_after_id_media_id_fk" FOREIGN KEY ("version_rebuild_after_id") REFERENCES "csi"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."_home_page_v" ADD CONSTRAINT "_home_page_v_version_service_image_id_media_id_fk" FOREIGN KEY ("version_service_image_id") REFERENCES "csi"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."rebuilds_page_steps" ADD CONSTRAINT "rebuilds_page_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."rebuilds_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."rebuilds_page_subpages" ADD CONSTRAINT "rebuilds_page_subpages_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."rebuilds_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."rebuilds_page_before_after_sets_views" ADD CONSTRAINT "rebuilds_page_before_after_sets_views_before_id_media_id_fk" FOREIGN KEY ("before_id") REFERENCES "csi"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."rebuilds_page_before_after_sets_views" ADD CONSTRAINT "rebuilds_page_before_after_sets_views_after_id_media_id_fk" FOREIGN KEY ("after_id") REFERENCES "csi"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."rebuilds_page_before_after_sets_views" ADD CONSTRAINT "rebuilds_page_before_after_sets_views_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."rebuilds_page_before_after_sets"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."rebuilds_page_before_after_sets" ADD CONSTRAINT "rebuilds_page_before_after_sets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."rebuilds_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."rebuilds_page_services_items" ADD CONSTRAINT "rebuilds_page_services_items_sheet_file_id_media_id_fk" FOREIGN KEY ("sheet_file_id") REFERENCES "csi"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."rebuilds_page_services_items" ADD CONSTRAINT "rebuilds_page_services_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."rebuilds_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."rebuilds_page_loaner_facts" ADD CONSTRAINT "rebuilds_page_loaner_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."rebuilds_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."rebuilds_page_featured_gallery" ADD CONSTRAINT "rebuilds_page_featured_gallery_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "csi"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."rebuilds_page_featured_gallery" ADD CONSTRAINT "rebuilds_page_featured_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."rebuilds_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."rebuilds_page_featured_columns_items" ADD CONSTRAINT "rebuilds_page_featured_columns_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."rebuilds_page_featured_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."rebuilds_page_featured_columns" ADD CONSTRAINT "rebuilds_page_featured_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."rebuilds_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."rebuilds_page" ADD CONSTRAINT "rebuilds_page_featured_sheet_file_id_media_id_fk" FOREIGN KEY ("featured_sheet_file_id") REFERENCES "csi"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."rebuilds_page" ADD CONSTRAINT "rebuilds_page_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "csi"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."_rebuilds_page_v_version_steps" ADD CONSTRAINT "_rebuilds_page_v_version_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."_rebuilds_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."_rebuilds_page_v_version_subpages" ADD CONSTRAINT "_rebuilds_page_v_version_subpages_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."_rebuilds_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."_rebuilds_page_v_version_before_after_sets_views" ADD CONSTRAINT "_rebuilds_page_v_version_before_after_sets_views_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."_rebuilds_page_v_version_before_after_sets"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."_rebuilds_page_v_version_before_after_sets_views" ADD CONSTRAINT "_rebuilds_page_v_version_before_after_sets_views_be_01628ec9_fk" FOREIGN KEY ("before_id") REFERENCES "csi"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."_rebuilds_page_v_version_before_after_sets_views" ADD CONSTRAINT "_rebuilds_page_v_version_before_after_sets_views_af_e00da7d8_fk" FOREIGN KEY ("after_id") REFERENCES "csi"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."_rebuilds_page_v_version_before_after_sets" ADD CONSTRAINT "_rebuilds_page_v_version_before_after_sets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."_rebuilds_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."_rebuilds_page_v_version_services_items" ADD CONSTRAINT "_rebuilds_page_v_version_services_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."_rebuilds_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."_rebuilds_page_v_version_services_items" ADD CONSTRAINT "_rebuilds_page_v_version_services_items_sheet_file__2bffafec_fk" FOREIGN KEY ("sheet_file_id") REFERENCES "csi"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."_rebuilds_page_v_version_loaner_facts" ADD CONSTRAINT "_rebuilds_page_v_version_loaner_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."_rebuilds_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."_rebuilds_page_v_version_featured_gallery" ADD CONSTRAINT "_rebuilds_page_v_version_featured_gallery_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "csi"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."_rebuilds_page_v_version_featured_gallery" ADD CONSTRAINT "_rebuilds_page_v_version_featured_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."_rebuilds_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."_rebuilds_page_v_version_featured_columns_items" ADD CONSTRAINT "_rebuilds_page_v_version_featured_columns_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."_rebuilds_page_v_version_featured_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."_rebuilds_page_v_version_featured_columns" ADD CONSTRAINT "_rebuilds_page_v_version_featured_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."_rebuilds_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."_rebuilds_page_v" ADD CONSTRAINT "_rebuilds_page_v_version_featured_sheet_file_id_media_id_fk" FOREIGN KEY ("version_featured_sheet_file_id") REFERENCES "csi"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."_rebuilds_page_v" ADD CONSTRAINT "_rebuilds_page_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "csi"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csi"."menus_items_dropdown_subitems" ADD CONSTRAINT "menus_items_dropdown_subitems_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."menus_items_dropdown"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."menus_items_dropdown" ADD CONSTRAINT "menus_items_dropdown_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."menus_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."menus_items" ADD CONSTRAINT "menus_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."menus"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."_menus_v_version_items_dropdown_subitems" ADD CONSTRAINT "_menus_v_version_items_dropdown_subitems_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."_menus_v_version_items_dropdown"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."_menus_v_version_items_dropdown" ADD CONSTRAINT "_menus_v_version_items_dropdown_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."_menus_v_version_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csi"."_menus_v_version_items" ADD CONSTRAINT "_menus_v_version_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "csi"."_menus_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "quote_requests_ip_hash_idx" ON "csi"."quote_requests" USING btree ("ip_hash");
  CREATE INDEX "quote_requests_updated_at_idx" ON "csi"."quote_requests" USING btree ("updated_at");
  CREATE INDEX "quote_requests_created_at_idx" ON "csi"."quote_requests" USING btree ("created_at");
  CREATE INDEX "pages_blocks_list_order_idx" ON "csi"."pages_blocks_list" USING btree ("_order");
  CREATE INDEX "pages_blocks_list_parent_id_idx" ON "csi"."pages_blocks_list" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cards_order_idx" ON "csi"."pages_blocks_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_cards_parent_id_idx" ON "csi"."pages_blocks_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cards_image_idx" ON "csi"."pages_blocks_cards" USING btree ("image_id");
  CREATE INDEX "pages_blocks_before_after_order_idx" ON "csi"."pages_blocks_before_after" USING btree ("_order");
  CREATE INDEX "pages_blocks_before_after_parent_id_idx" ON "csi"."pages_blocks_before_after" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_before_after_before_idx" ON "csi"."pages_blocks_before_after" USING btree ("before_id");
  CREATE INDEX "pages_blocks_before_after_after_idx" ON "csi"."pages_blocks_before_after" USING btree ("after_id");
  CREATE INDEX "pages_blocks_order_idx" ON "csi"."pages_blocks" USING btree ("_order");
  CREATE INDEX "pages_blocks_parent_id_idx" ON "csi"."pages_blocks" USING btree ("_parent_id");
  CREATE INDEX "pages_gallery_order_idx" ON "csi"."pages_gallery" USING btree ("_order");
  CREATE INDEX "pages_gallery_parent_id_idx" ON "csi"."pages_gallery" USING btree ("_parent_id");
  CREATE INDEX "pages_gallery_image_idx" ON "csi"."pages_gallery" USING btree ("image_id");
  CREATE INDEX "pages_sheets_order_idx" ON "csi"."pages_sheets" USING btree ("_order");
  CREATE INDEX "pages_sheets_parent_id_idx" ON "csi"."pages_sheets" USING btree ("_parent_id");
  CREATE INDEX "pages_sheets_file_idx" ON "csi"."pages_sheets" USING btree ("file_id");
  CREATE INDEX "pages_links_order_idx" ON "csi"."pages_links" USING btree ("_order");
  CREATE INDEX "pages_links_parent_id_idx" ON "csi"."pages_links" USING btree ("_parent_id");
  CREATE INDEX "pages_needs_order_idx" ON "csi"."pages_needs" USING btree ("_order");
  CREATE INDEX "pages_needs_parent_id_idx" ON "csi"."pages_needs" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_slug_idx" ON "csi"."pages" USING btree ("slug");
  CREATE INDEX "pages_seo_seo_image_idx" ON "csi"."pages" USING btree ("seo_image_id");
  CREATE INDEX "pages_updated_at_idx" ON "csi"."pages" USING btree ("updated_at");
  CREATE INDEX "pages_created_at_idx" ON "csi"."pages" USING btree ("created_at");
  CREATE INDEX "pages__status_idx" ON "csi"."pages" USING btree ("_status");
  CREATE INDEX "_pages_v_version_blocks_list_order_idx" ON "csi"."_pages_v_version_blocks_list" USING btree ("_order");
  CREATE INDEX "_pages_v_version_blocks_list_parent_id_idx" ON "csi"."_pages_v_version_blocks_list" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_blocks_cards_order_idx" ON "csi"."_pages_v_version_blocks_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_version_blocks_cards_parent_id_idx" ON "csi"."_pages_v_version_blocks_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_blocks_cards_image_idx" ON "csi"."_pages_v_version_blocks_cards" USING btree ("image_id");
  CREATE INDEX "_pages_v_version_blocks_before_after_order_idx" ON "csi"."_pages_v_version_blocks_before_after" USING btree ("_order");
  CREATE INDEX "_pages_v_version_blocks_before_after_parent_id_idx" ON "csi"."_pages_v_version_blocks_before_after" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_blocks_before_after_before_idx" ON "csi"."_pages_v_version_blocks_before_after" USING btree ("before_id");
  CREATE INDEX "_pages_v_version_blocks_before_after_after_idx" ON "csi"."_pages_v_version_blocks_before_after" USING btree ("after_id");
  CREATE INDEX "_pages_v_version_blocks_order_idx" ON "csi"."_pages_v_version_blocks" USING btree ("_order");
  CREATE INDEX "_pages_v_version_blocks_parent_id_idx" ON "csi"."_pages_v_version_blocks" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_gallery_order_idx" ON "csi"."_pages_v_version_gallery" USING btree ("_order");
  CREATE INDEX "_pages_v_version_gallery_parent_id_idx" ON "csi"."_pages_v_version_gallery" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_gallery_image_idx" ON "csi"."_pages_v_version_gallery" USING btree ("image_id");
  CREATE INDEX "_pages_v_version_sheets_order_idx" ON "csi"."_pages_v_version_sheets" USING btree ("_order");
  CREATE INDEX "_pages_v_version_sheets_parent_id_idx" ON "csi"."_pages_v_version_sheets" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_sheets_file_idx" ON "csi"."_pages_v_version_sheets" USING btree ("file_id");
  CREATE INDEX "_pages_v_version_links_order_idx" ON "csi"."_pages_v_version_links" USING btree ("_order");
  CREATE INDEX "_pages_v_version_links_parent_id_idx" ON "csi"."_pages_v_version_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_needs_order_idx" ON "csi"."_pages_v_version_needs" USING btree ("_order");
  CREATE INDEX "_pages_v_version_needs_parent_id_idx" ON "csi"."_pages_v_version_needs" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_parent_idx" ON "csi"."_pages_v" USING btree ("parent_id");
  CREATE INDEX "_pages_v_version_version_slug_idx" ON "csi"."_pages_v" USING btree ("version_slug");
  CREATE INDEX "_pages_v_version_seo_version_seo_image_idx" ON "csi"."_pages_v" USING btree ("version_seo_image_id");
  CREATE INDEX "_pages_v_version_version_updated_at_idx" ON "csi"."_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_pages_v_version_version_created_at_idx" ON "csi"."_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_pages_v_version_version__status_idx" ON "csi"."_pages_v" USING btree ("version__status");
  CREATE INDEX "_pages_v_created_at_idx" ON "csi"."_pages_v" USING btree ("created_at");
  CREATE INDEX "_pages_v_updated_at_idx" ON "csi"."_pages_v" USING btree ("updated_at");
  CREATE INDEX "_pages_v_latest_idx" ON "csi"."_pages_v" USING btree ("latest");
  CREATE INDEX "_pages_v_autosave_idx" ON "csi"."_pages_v" USING btree ("autosave");
  CREATE INDEX "machines_images_order_idx" ON "csi"."machines_images" USING btree ("_order");
  CREATE INDEX "machines_images_parent_id_idx" ON "csi"."machines_images" USING btree ("_parent_id");
  CREATE INDEX "machines_images_image_idx" ON "csi"."machines_images" USING btree ("image_id");
  CREATE INDEX "machines_key_specs_order_idx" ON "csi"."machines_key_specs" USING btree ("_order");
  CREATE INDEX "machines_key_specs_parent_id_idx" ON "csi"."machines_key_specs" USING btree ("_parent_id");
  CREATE INDEX "machines_specs_order_idx" ON "csi"."machines_specs" USING btree ("_order");
  CREATE INDEX "machines_specs_parent_id_idx" ON "csi"."machines_specs" USING btree ("_parent_id");
  CREATE INDEX "machines_footprint_order_idx" ON "csi"."machines_footprint" USING btree ("_order");
  CREATE INDEX "machines_footprint_parent_id_idx" ON "csi"."machines_footprint" USING btree ("_parent_id");
  CREATE INDEX "machines_standard_order_idx" ON "csi"."machines_standard" USING btree ("_order");
  CREATE INDEX "machines_standard_parent_id_idx" ON "csi"."machines_standard" USING btree ("_parent_id");
  CREATE INDEX "machines_options_order_idx" ON "csi"."machines_options" USING btree ("_order");
  CREATE INDEX "machines_options_parent_id_idx" ON "csi"."machines_options" USING btree ("_parent_id");
  CREATE INDEX "machines_safety_order_idx" ON "csi"."machines_safety" USING btree ("_order");
  CREATE INDEX "machines_safety_parent_id_idx" ON "csi"."machines_safety" USING btree ("_parent_id");
  CREATE INDEX "machines_slug_idx" ON "csi"."machines" USING btree ("slug");
  CREATE INDEX "machines_sheet_sheet_file_idx" ON "csi"."machines" USING btree ("sheet_file_id");
  CREATE INDEX "machines_seo_seo_image_idx" ON "csi"."machines" USING btree ("seo_image_id");
  CREATE INDEX "machines_updated_at_idx" ON "csi"."machines" USING btree ("updated_at");
  CREATE INDEX "machines_created_at_idx" ON "csi"."machines" USING btree ("created_at");
  CREATE INDEX "machines__status_idx" ON "csi"."machines" USING btree ("_status");
  CREATE INDEX "machines_rels_order_idx" ON "csi"."machines_rels" USING btree ("order");
  CREATE INDEX "machines_rels_parent_idx" ON "csi"."machines_rels" USING btree ("parent_id");
  CREATE INDEX "machines_rels_path_idx" ON "csi"."machines_rels" USING btree ("path");
  CREATE INDEX "machines_rels_machines_id_idx" ON "csi"."machines_rels" USING btree ("machines_id");
  CREATE INDEX "_machines_v_version_images_order_idx" ON "csi"."_machines_v_version_images" USING btree ("_order");
  CREATE INDEX "_machines_v_version_images_parent_id_idx" ON "csi"."_machines_v_version_images" USING btree ("_parent_id");
  CREATE INDEX "_machines_v_version_images_image_idx" ON "csi"."_machines_v_version_images" USING btree ("image_id");
  CREATE INDEX "_machines_v_version_key_specs_order_idx" ON "csi"."_machines_v_version_key_specs" USING btree ("_order");
  CREATE INDEX "_machines_v_version_key_specs_parent_id_idx" ON "csi"."_machines_v_version_key_specs" USING btree ("_parent_id");
  CREATE INDEX "_machines_v_version_specs_order_idx" ON "csi"."_machines_v_version_specs" USING btree ("_order");
  CREATE INDEX "_machines_v_version_specs_parent_id_idx" ON "csi"."_machines_v_version_specs" USING btree ("_parent_id");
  CREATE INDEX "_machines_v_version_footprint_order_idx" ON "csi"."_machines_v_version_footprint" USING btree ("_order");
  CREATE INDEX "_machines_v_version_footprint_parent_id_idx" ON "csi"."_machines_v_version_footprint" USING btree ("_parent_id");
  CREATE INDEX "_machines_v_version_standard_order_idx" ON "csi"."_machines_v_version_standard" USING btree ("_order");
  CREATE INDEX "_machines_v_version_standard_parent_id_idx" ON "csi"."_machines_v_version_standard" USING btree ("_parent_id");
  CREATE INDEX "_machines_v_version_options_order_idx" ON "csi"."_machines_v_version_options" USING btree ("_order");
  CREATE INDEX "_machines_v_version_options_parent_id_idx" ON "csi"."_machines_v_version_options" USING btree ("_parent_id");
  CREATE INDEX "_machines_v_version_safety_order_idx" ON "csi"."_machines_v_version_safety" USING btree ("_order");
  CREATE INDEX "_machines_v_version_safety_parent_id_idx" ON "csi"."_machines_v_version_safety" USING btree ("_parent_id");
  CREATE INDEX "_machines_v_parent_idx" ON "csi"."_machines_v" USING btree ("parent_id");
  CREATE INDEX "_machines_v_version_version_slug_idx" ON "csi"."_machines_v" USING btree ("version_slug");
  CREATE INDEX "_machines_v_version_sheet_version_sheet_file_idx" ON "csi"."_machines_v" USING btree ("version_sheet_file_id");
  CREATE INDEX "_machines_v_version_seo_version_seo_image_idx" ON "csi"."_machines_v" USING btree ("version_seo_image_id");
  CREATE INDEX "_machines_v_version_version_updated_at_idx" ON "csi"."_machines_v" USING btree ("version_updated_at");
  CREATE INDEX "_machines_v_version_version_created_at_idx" ON "csi"."_machines_v" USING btree ("version_created_at");
  CREATE INDEX "_machines_v_version_version__status_idx" ON "csi"."_machines_v" USING btree ("version__status");
  CREATE INDEX "_machines_v_created_at_idx" ON "csi"."_machines_v" USING btree ("created_at");
  CREATE INDEX "_machines_v_updated_at_idx" ON "csi"."_machines_v" USING btree ("updated_at");
  CREATE INDEX "_machines_v_latest_idx" ON "csi"."_machines_v" USING btree ("latest");
  CREATE INDEX "_machines_v_autosave_idx" ON "csi"."_machines_v" USING btree ("autosave");
  CREATE INDEX "_machines_v_rels_order_idx" ON "csi"."_machines_v_rels" USING btree ("order");
  CREATE INDEX "_machines_v_rels_parent_idx" ON "csi"."_machines_v_rels" USING btree ("parent_id");
  CREATE INDEX "_machines_v_rels_path_idx" ON "csi"."_machines_v_rels" USING btree ("path");
  CREATE INDEX "_machines_v_rels_machines_id_idx" ON "csi"."_machines_v_rels" USING btree ("machines_id");
  CREATE INDEX "machine_types_also_order_idx" ON "csi"."machine_types_also" USING btree ("_order");
  CREATE INDEX "machine_types_also_parent_id_idx" ON "csi"."machine_types_also" USING btree ("_parent_id");
  CREATE INDEX "machine_types_subcategories_order_idx" ON "csi"."machine_types_subcategories" USING btree ("_order");
  CREATE INDEX "machine_types_subcategories_parent_id_idx" ON "csi"."machine_types_subcategories" USING btree ("_parent_id");
  CREATE INDEX "machine_types_subcategories_image_idx" ON "csi"."machine_types_subcategories" USING btree ("image_id");
  CREATE INDEX "machine_types_gallery_order_idx" ON "csi"."machine_types_gallery" USING btree ("_order");
  CREATE INDEX "machine_types_gallery_parent_id_idx" ON "csi"."machine_types_gallery" USING btree ("_parent_id");
  CREATE INDEX "machine_types_gallery_image_idx" ON "csi"."machine_types_gallery" USING btree ("image_id");
  CREATE INDEX "machine_types_needs_order_idx" ON "csi"."machine_types_needs" USING btree ("_order");
  CREATE INDEX "machine_types_needs_parent_id_idx" ON "csi"."machine_types_needs" USING btree ("_parent_id");
  CREATE INDEX "machine_types_slug_idx" ON "csi"."machine_types" USING btree ("slug");
  CREATE INDEX "machine_types_image_idx" ON "csi"."machine_types" USING btree ("image_id");
  CREATE INDEX "machine_types_seo_seo_image_idx" ON "csi"."machine_types" USING btree ("seo_image_id");
  CREATE INDEX "machine_types_updated_at_idx" ON "csi"."machine_types" USING btree ("updated_at");
  CREATE INDEX "machine_types_created_at_idx" ON "csi"."machine_types" USING btree ("created_at");
  CREATE INDEX "machine_types__status_idx" ON "csi"."machine_types" USING btree ("_status");
  CREATE INDEX "machine_types_rels_order_idx" ON "csi"."machine_types_rels" USING btree ("order");
  CREATE INDEX "machine_types_rels_parent_idx" ON "csi"."machine_types_rels" USING btree ("parent_id");
  CREATE INDEX "machine_types_rels_path_idx" ON "csi"."machine_types_rels" USING btree ("path");
  CREATE INDEX "machine_types_rels_machines_id_idx" ON "csi"."machine_types_rels" USING btree ("machines_id");
  CREATE INDEX "_machine_types_v_version_also_order_idx" ON "csi"."_machine_types_v_version_also" USING btree ("_order");
  CREATE INDEX "_machine_types_v_version_also_parent_id_idx" ON "csi"."_machine_types_v_version_also" USING btree ("_parent_id");
  CREATE INDEX "_machine_types_v_version_subcategories_order_idx" ON "csi"."_machine_types_v_version_subcategories" USING btree ("_order");
  CREATE INDEX "_machine_types_v_version_subcategories_parent_id_idx" ON "csi"."_machine_types_v_version_subcategories" USING btree ("_parent_id");
  CREATE INDEX "_machine_types_v_version_subcategories_image_idx" ON "csi"."_machine_types_v_version_subcategories" USING btree ("image_id");
  CREATE INDEX "_machine_types_v_version_gallery_order_idx" ON "csi"."_machine_types_v_version_gallery" USING btree ("_order");
  CREATE INDEX "_machine_types_v_version_gallery_parent_id_idx" ON "csi"."_machine_types_v_version_gallery" USING btree ("_parent_id");
  CREATE INDEX "_machine_types_v_version_gallery_image_idx" ON "csi"."_machine_types_v_version_gallery" USING btree ("image_id");
  CREATE INDEX "_machine_types_v_version_needs_order_idx" ON "csi"."_machine_types_v_version_needs" USING btree ("_order");
  CREATE INDEX "_machine_types_v_version_needs_parent_id_idx" ON "csi"."_machine_types_v_version_needs" USING btree ("_parent_id");
  CREATE INDEX "_machine_types_v_parent_idx" ON "csi"."_machine_types_v" USING btree ("parent_id");
  CREATE INDEX "_machine_types_v_version_version_slug_idx" ON "csi"."_machine_types_v" USING btree ("version_slug");
  CREATE INDEX "_machine_types_v_version_version_image_idx" ON "csi"."_machine_types_v" USING btree ("version_image_id");
  CREATE INDEX "_machine_types_v_version_seo_version_seo_image_idx" ON "csi"."_machine_types_v" USING btree ("version_seo_image_id");
  CREATE INDEX "_machine_types_v_version_version_updated_at_idx" ON "csi"."_machine_types_v" USING btree ("version_updated_at");
  CREATE INDEX "_machine_types_v_version_version_created_at_idx" ON "csi"."_machine_types_v" USING btree ("version_created_at");
  CREATE INDEX "_machine_types_v_version_version__status_idx" ON "csi"."_machine_types_v" USING btree ("version__status");
  CREATE INDEX "_machine_types_v_created_at_idx" ON "csi"."_machine_types_v" USING btree ("created_at");
  CREATE INDEX "_machine_types_v_updated_at_idx" ON "csi"."_machine_types_v" USING btree ("updated_at");
  CREATE INDEX "_machine_types_v_latest_idx" ON "csi"."_machine_types_v" USING btree ("latest");
  CREATE INDEX "_machine_types_v_autosave_idx" ON "csi"."_machine_types_v" USING btree ("autosave");
  CREATE INDEX "_machine_types_v_rels_order_idx" ON "csi"."_machine_types_v_rels" USING btree ("order");
  CREATE INDEX "_machine_types_v_rels_parent_idx" ON "csi"."_machine_types_v_rels" USING btree ("parent_id");
  CREATE INDEX "_machine_types_v_rels_path_idx" ON "csi"."_machine_types_v_rels" USING btree ("path");
  CREATE INDEX "_machine_types_v_rels_machines_id_idx" ON "csi"."_machine_types_v_rels" USING btree ("machines_id");
  CREATE INDEX "case_studies_slug_idx" ON "csi"."case_studies" USING btree ("slug");
  CREATE INDEX "case_studies_updated_at_idx" ON "csi"."case_studies" USING btree ("updated_at");
  CREATE INDEX "case_studies_created_at_idx" ON "csi"."case_studies" USING btree ("created_at");
  CREATE INDEX "case_studies__status_idx" ON "csi"."case_studies" USING btree ("_status");
  CREATE INDEX "_case_studies_v_parent_idx" ON "csi"."_case_studies_v" USING btree ("parent_id");
  CREATE INDEX "_case_studies_v_version_version_slug_idx" ON "csi"."_case_studies_v" USING btree ("version_slug");
  CREATE INDEX "_case_studies_v_version_version_updated_at_idx" ON "csi"."_case_studies_v" USING btree ("version_updated_at");
  CREATE INDEX "_case_studies_v_version_version_created_at_idx" ON "csi"."_case_studies_v" USING btree ("version_created_at");
  CREATE INDEX "_case_studies_v_version_version__status_idx" ON "csi"."_case_studies_v" USING btree ("version__status");
  CREATE INDEX "_case_studies_v_created_at_idx" ON "csi"."_case_studies_v" USING btree ("created_at");
  CREATE INDEX "_case_studies_v_updated_at_idx" ON "csi"."_case_studies_v" USING btree ("updated_at");
  CREATE INDEX "_case_studies_v_latest_idx" ON "csi"."_case_studies_v" USING btree ("latest");
  CREATE INDEX "_case_studies_v_autosave_idx" ON "csi"."_case_studies_v" USING btree ("autosave");
  CREATE INDEX "media_updated_at_idx" ON "csi"."media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "csi"."media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "csi"."media" USING btree ("filename");
  CREATE INDEX "users_sessions_order_idx" ON "csi"."users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "csi"."users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "csi"."users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "csi"."users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "csi"."users" USING btree ("email");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "csi"."payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "csi"."payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "csi"."payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "csi"."payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "csi"."payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "csi"."payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "csi"."payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_quote_requests_id_idx" ON "csi"."payload_locked_documents_rels" USING btree ("quote_requests_id");
  CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "csi"."payload_locked_documents_rels" USING btree ("pages_id");
  CREATE INDEX "payload_locked_documents_rels_machines_id_idx" ON "csi"."payload_locked_documents_rels" USING btree ("machines_id");
  CREATE INDEX "payload_locked_documents_rels_machine_types_id_idx" ON "csi"."payload_locked_documents_rels" USING btree ("machine_types_id");
  CREATE INDEX "payload_locked_documents_rels_case_studies_id_idx" ON "csi"."payload_locked_documents_rels" USING btree ("case_studies_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "csi"."payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "csi"."payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_preferences_key_idx" ON "csi"."payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "csi"."payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "csi"."payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "csi"."payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "csi"."payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "csi"."payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "csi"."payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "csi"."payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "csi"."payload_migrations" USING btree ("created_at");
  CREATE INDEX "banners_slides_order_idx" ON "csi"."banners_slides" USING btree ("_order");
  CREATE INDEX "banners_slides_parent_id_idx" ON "csi"."banners_slides" USING btree ("_parent_id");
  CREATE INDEX "banners_slides_image_idx" ON "csi"."banners_slides" USING btree ("image_id");
  CREATE INDEX "banners__status_idx" ON "csi"."banners" USING btree ("_status");
  CREATE INDEX "_banners_v_version_slides_order_idx" ON "csi"."_banners_v_version_slides" USING btree ("_order");
  CREATE INDEX "_banners_v_version_slides_parent_id_idx" ON "csi"."_banners_v_version_slides" USING btree ("_parent_id");
  CREATE INDEX "_banners_v_version_slides_image_idx" ON "csi"."_banners_v_version_slides" USING btree ("image_id");
  CREATE INDEX "_banners_v_version_version__status_idx" ON "csi"."_banners_v" USING btree ("version__status");
  CREATE INDEX "_banners_v_created_at_idx" ON "csi"."_banners_v" USING btree ("created_at");
  CREATE INDEX "_banners_v_updated_at_idx" ON "csi"."_banners_v" USING btree ("updated_at");
  CREATE INDEX "_banners_v_latest_idx" ON "csi"."_banners_v" USING btree ("latest");
  CREATE INDEX "_banners_v_autosave_idx" ON "csi"."_banners_v" USING btree ("autosave");
  CREATE INDEX "home_page_facts_order_idx" ON "csi"."home_page_facts" USING btree ("_order");
  CREATE INDEX "home_page_facts_parent_id_idx" ON "csi"."home_page_facts" USING btree ("_parent_id");
  CREATE INDEX "home_page_intro_cards_order_idx" ON "csi"."home_page_intro_cards" USING btree ("_order");
  CREATE INDEX "home_page_intro_cards_parent_id_idx" ON "csi"."home_page_intro_cards" USING btree ("_parent_id");
  CREATE INDEX "home_page_intro_cards_image_idx" ON "csi"."home_page_intro_cards" USING btree ("image_id");
  CREATE INDEX "home_page_cases_industries_order_idx" ON "csi"."home_page_cases_industries" USING btree ("_order");
  CREATE INDEX "home_page_cases_industries_parent_id_idx" ON "csi"."home_page_cases_industries" USING btree ("_parent_id");
  CREATE INDEX "home_page_service_buttons_order_idx" ON "csi"."home_page_service_buttons" USING btree ("_order");
  CREATE INDEX "home_page_service_buttons_parent_id_idx" ON "csi"."home_page_service_buttons" USING btree ("_parent_id");
  CREATE INDEX "home_page_rebuild_rebuild_before_idx" ON "csi"."home_page" USING btree ("rebuild_before_id");
  CREATE INDEX "home_page_rebuild_rebuild_after_idx" ON "csi"."home_page" USING btree ("rebuild_after_id");
  CREATE INDEX "home_page_service_service_image_idx" ON "csi"."home_page" USING btree ("service_image_id");
  CREATE INDEX "home_page__status_idx" ON "csi"."home_page" USING btree ("_status");
  CREATE INDEX "_home_page_v_version_facts_order_idx" ON "csi"."_home_page_v_version_facts" USING btree ("_order");
  CREATE INDEX "_home_page_v_version_facts_parent_id_idx" ON "csi"."_home_page_v_version_facts" USING btree ("_parent_id");
  CREATE INDEX "_home_page_v_version_intro_cards_order_idx" ON "csi"."_home_page_v_version_intro_cards" USING btree ("_order");
  CREATE INDEX "_home_page_v_version_intro_cards_parent_id_idx" ON "csi"."_home_page_v_version_intro_cards" USING btree ("_parent_id");
  CREATE INDEX "_home_page_v_version_intro_cards_image_idx" ON "csi"."_home_page_v_version_intro_cards" USING btree ("image_id");
  CREATE INDEX "_home_page_v_version_cases_industries_order_idx" ON "csi"."_home_page_v_version_cases_industries" USING btree ("_order");
  CREATE INDEX "_home_page_v_version_cases_industries_parent_id_idx" ON "csi"."_home_page_v_version_cases_industries" USING btree ("_parent_id");
  CREATE INDEX "_home_page_v_version_service_buttons_order_idx" ON "csi"."_home_page_v_version_service_buttons" USING btree ("_order");
  CREATE INDEX "_home_page_v_version_service_buttons_parent_id_idx" ON "csi"."_home_page_v_version_service_buttons" USING btree ("_parent_id");
  CREATE INDEX "_home_page_v_version_rebuild_version_rebuild_before_idx" ON "csi"."_home_page_v" USING btree ("version_rebuild_before_id");
  CREATE INDEX "_home_page_v_version_rebuild_version_rebuild_after_idx" ON "csi"."_home_page_v" USING btree ("version_rebuild_after_id");
  CREATE INDEX "_home_page_v_version_service_version_service_image_idx" ON "csi"."_home_page_v" USING btree ("version_service_image_id");
  CREATE INDEX "_home_page_v_version_version__status_idx" ON "csi"."_home_page_v" USING btree ("version__status");
  CREATE INDEX "_home_page_v_created_at_idx" ON "csi"."_home_page_v" USING btree ("created_at");
  CREATE INDEX "_home_page_v_updated_at_idx" ON "csi"."_home_page_v" USING btree ("updated_at");
  CREATE INDEX "_home_page_v_latest_idx" ON "csi"."_home_page_v" USING btree ("latest");
  CREATE INDEX "_home_page_v_autosave_idx" ON "csi"."_home_page_v" USING btree ("autosave");
  CREATE INDEX "rebuilds_page_steps_order_idx" ON "csi"."rebuilds_page_steps" USING btree ("_order");
  CREATE INDEX "rebuilds_page_steps_parent_id_idx" ON "csi"."rebuilds_page_steps" USING btree ("_parent_id");
  CREATE INDEX "rebuilds_page_subpages_order_idx" ON "csi"."rebuilds_page_subpages" USING btree ("_order");
  CREATE INDEX "rebuilds_page_subpages_parent_id_idx" ON "csi"."rebuilds_page_subpages" USING btree ("_parent_id");
  CREATE INDEX "rebuilds_page_before_after_sets_views_order_idx" ON "csi"."rebuilds_page_before_after_sets_views" USING btree ("_order");
  CREATE INDEX "rebuilds_page_before_after_sets_views_parent_id_idx" ON "csi"."rebuilds_page_before_after_sets_views" USING btree ("_parent_id");
  CREATE INDEX "rebuilds_page_before_after_sets_views_before_idx" ON "csi"."rebuilds_page_before_after_sets_views" USING btree ("before_id");
  CREATE INDEX "rebuilds_page_before_after_sets_views_after_idx" ON "csi"."rebuilds_page_before_after_sets_views" USING btree ("after_id");
  CREATE INDEX "rebuilds_page_before_after_sets_order_idx" ON "csi"."rebuilds_page_before_after_sets" USING btree ("_order");
  CREATE INDEX "rebuilds_page_before_after_sets_parent_id_idx" ON "csi"."rebuilds_page_before_after_sets" USING btree ("_parent_id");
  CREATE INDEX "rebuilds_page_services_items_order_idx" ON "csi"."rebuilds_page_services_items" USING btree ("_order");
  CREATE INDEX "rebuilds_page_services_items_parent_id_idx" ON "csi"."rebuilds_page_services_items" USING btree ("_parent_id");
  CREATE INDEX "rebuilds_page_services_items_sheet_sheet_file_idx" ON "csi"."rebuilds_page_services_items" USING btree ("sheet_file_id");
  CREATE INDEX "rebuilds_page_loaner_facts_order_idx" ON "csi"."rebuilds_page_loaner_facts" USING btree ("_order");
  CREATE INDEX "rebuilds_page_loaner_facts_parent_id_idx" ON "csi"."rebuilds_page_loaner_facts" USING btree ("_parent_id");
  CREATE INDEX "rebuilds_page_featured_gallery_order_idx" ON "csi"."rebuilds_page_featured_gallery" USING btree ("_order");
  CREATE INDEX "rebuilds_page_featured_gallery_parent_id_idx" ON "csi"."rebuilds_page_featured_gallery" USING btree ("_parent_id");
  CREATE INDEX "rebuilds_page_featured_gallery_image_idx" ON "csi"."rebuilds_page_featured_gallery" USING btree ("image_id");
  CREATE INDEX "rebuilds_page_featured_columns_items_order_idx" ON "csi"."rebuilds_page_featured_columns_items" USING btree ("_order");
  CREATE INDEX "rebuilds_page_featured_columns_items_parent_id_idx" ON "csi"."rebuilds_page_featured_columns_items" USING btree ("_parent_id");
  CREATE INDEX "rebuilds_page_featured_columns_order_idx" ON "csi"."rebuilds_page_featured_columns" USING btree ("_order");
  CREATE INDEX "rebuilds_page_featured_columns_parent_id_idx" ON "csi"."rebuilds_page_featured_columns" USING btree ("_parent_id");
  CREATE INDEX "rebuilds_page_featured_sheet_featured_sheet_file_idx" ON "csi"."rebuilds_page" USING btree ("featured_sheet_file_id");
  CREATE INDEX "rebuilds_page_seo_seo_image_idx" ON "csi"."rebuilds_page" USING btree ("seo_image_id");
  CREATE INDEX "rebuilds_page__status_idx" ON "csi"."rebuilds_page" USING btree ("_status");
  CREATE INDEX "_rebuilds_page_v_version_steps_order_idx" ON "csi"."_rebuilds_page_v_version_steps" USING btree ("_order");
  CREATE INDEX "_rebuilds_page_v_version_steps_parent_id_idx" ON "csi"."_rebuilds_page_v_version_steps" USING btree ("_parent_id");
  CREATE INDEX "_rebuilds_page_v_version_subpages_order_idx" ON "csi"."_rebuilds_page_v_version_subpages" USING btree ("_order");
  CREATE INDEX "_rebuilds_page_v_version_subpages_parent_id_idx" ON "csi"."_rebuilds_page_v_version_subpages" USING btree ("_parent_id");
  CREATE INDEX "_rebuilds_page_v_version_before_after_sets_views_order_idx" ON "csi"."_rebuilds_page_v_version_before_after_sets_views" USING btree ("_order");
  CREATE INDEX "_rebuilds_page_v_version_before_after_sets_views_parent_id_idx" ON "csi"."_rebuilds_page_v_version_before_after_sets_views" USING btree ("_parent_id");
  CREATE INDEX "_rebuilds_page_v_version_before_after_sets_views_before_idx" ON "csi"."_rebuilds_page_v_version_before_after_sets_views" USING btree ("before_id");
  CREATE INDEX "_rebuilds_page_v_version_before_after_sets_views_after_idx" ON "csi"."_rebuilds_page_v_version_before_after_sets_views" USING btree ("after_id");
  CREATE INDEX "_rebuilds_page_v_version_before_after_sets_order_idx" ON "csi"."_rebuilds_page_v_version_before_after_sets" USING btree ("_order");
  CREATE INDEX "_rebuilds_page_v_version_before_after_sets_parent_id_idx" ON "csi"."_rebuilds_page_v_version_before_after_sets" USING btree ("_parent_id");
  CREATE INDEX "_rebuilds_page_v_version_services_items_order_idx" ON "csi"."_rebuilds_page_v_version_services_items" USING btree ("_order");
  CREATE INDEX "_rebuilds_page_v_version_services_items_parent_id_idx" ON "csi"."_rebuilds_page_v_version_services_items" USING btree ("_parent_id");
  CREATE INDEX "_rebuilds_page_v_version_services_items_sheet_sheet_file_idx" ON "csi"."_rebuilds_page_v_version_services_items" USING btree ("sheet_file_id");
  CREATE INDEX "_rebuilds_page_v_version_loaner_facts_order_idx" ON "csi"."_rebuilds_page_v_version_loaner_facts" USING btree ("_order");
  CREATE INDEX "_rebuilds_page_v_version_loaner_facts_parent_id_idx" ON "csi"."_rebuilds_page_v_version_loaner_facts" USING btree ("_parent_id");
  CREATE INDEX "_rebuilds_page_v_version_featured_gallery_order_idx" ON "csi"."_rebuilds_page_v_version_featured_gallery" USING btree ("_order");
  CREATE INDEX "_rebuilds_page_v_version_featured_gallery_parent_id_idx" ON "csi"."_rebuilds_page_v_version_featured_gallery" USING btree ("_parent_id");
  CREATE INDEX "_rebuilds_page_v_version_featured_gallery_image_idx" ON "csi"."_rebuilds_page_v_version_featured_gallery" USING btree ("image_id");
  CREATE INDEX "_rebuilds_page_v_version_featured_columns_items_order_idx" ON "csi"."_rebuilds_page_v_version_featured_columns_items" USING btree ("_order");
  CREATE INDEX "_rebuilds_page_v_version_featured_columns_items_parent_id_idx" ON "csi"."_rebuilds_page_v_version_featured_columns_items" USING btree ("_parent_id");
  CREATE INDEX "_rebuilds_page_v_version_featured_columns_order_idx" ON "csi"."_rebuilds_page_v_version_featured_columns" USING btree ("_order");
  CREATE INDEX "_rebuilds_page_v_version_featured_columns_parent_id_idx" ON "csi"."_rebuilds_page_v_version_featured_columns" USING btree ("_parent_id");
  CREATE INDEX "_rebuilds_page_v_version_featured_sheet_version_featured_idx" ON "csi"."_rebuilds_page_v" USING btree ("version_featured_sheet_file_id");
  CREATE INDEX "_rebuilds_page_v_version_seo_version_seo_image_idx" ON "csi"."_rebuilds_page_v" USING btree ("version_seo_image_id");
  CREATE INDEX "_rebuilds_page_v_version_version__status_idx" ON "csi"."_rebuilds_page_v" USING btree ("version__status");
  CREATE INDEX "_rebuilds_page_v_created_at_idx" ON "csi"."_rebuilds_page_v" USING btree ("created_at");
  CREATE INDEX "_rebuilds_page_v_updated_at_idx" ON "csi"."_rebuilds_page_v" USING btree ("updated_at");
  CREATE INDEX "_rebuilds_page_v_latest_idx" ON "csi"."_rebuilds_page_v" USING btree ("latest");
  CREATE INDEX "_rebuilds_page_v_autosave_idx" ON "csi"."_rebuilds_page_v" USING btree ("autosave");
  CREATE INDEX "menus_items_dropdown_subitems_order_idx" ON "csi"."menus_items_dropdown_subitems" USING btree ("_order");
  CREATE INDEX "menus_items_dropdown_subitems_parent_id_idx" ON "csi"."menus_items_dropdown_subitems" USING btree ("_parent_id");
  CREATE INDEX "menus_items_dropdown_order_idx" ON "csi"."menus_items_dropdown" USING btree ("_order");
  CREATE INDEX "menus_items_dropdown_parent_id_idx" ON "csi"."menus_items_dropdown" USING btree ("_parent_id");
  CREATE INDEX "menus_items_order_idx" ON "csi"."menus_items" USING btree ("_order");
  CREATE INDEX "menus_items_parent_id_idx" ON "csi"."menus_items" USING btree ("_parent_id");
  CREATE INDEX "menus__status_idx" ON "csi"."menus" USING btree ("_status");
  CREATE INDEX "_menus_v_version_items_dropdown_subitems_order_idx" ON "csi"."_menus_v_version_items_dropdown_subitems" USING btree ("_order");
  CREATE INDEX "_menus_v_version_items_dropdown_subitems_parent_id_idx" ON "csi"."_menus_v_version_items_dropdown_subitems" USING btree ("_parent_id");
  CREATE INDEX "_menus_v_version_items_dropdown_order_idx" ON "csi"."_menus_v_version_items_dropdown" USING btree ("_order");
  CREATE INDEX "_menus_v_version_items_dropdown_parent_id_idx" ON "csi"."_menus_v_version_items_dropdown" USING btree ("_parent_id");
  CREATE INDEX "_menus_v_version_items_order_idx" ON "csi"."_menus_v_version_items" USING btree ("_order");
  CREATE INDEX "_menus_v_version_items_parent_id_idx" ON "csi"."_menus_v_version_items" USING btree ("_parent_id");
  CREATE INDEX "_menus_v_version_version__status_idx" ON "csi"."_menus_v" USING btree ("version__status");
  CREATE INDEX "_menus_v_created_at_idx" ON "csi"."_menus_v" USING btree ("created_at");
  CREATE INDEX "_menus_v_updated_at_idx" ON "csi"."_menus_v" USING btree ("updated_at");
  CREATE INDEX "_menus_v_latest_idx" ON "csi"."_menus_v" USING btree ("latest");
  CREATE INDEX "_menus_v_autosave_idx" ON "csi"."_menus_v" USING btree ("autosave");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "csi"."quote_requests" CASCADE;
  DROP TABLE "csi"."pages_blocks_list" CASCADE;
  DROP TABLE "csi"."pages_blocks_cards" CASCADE;
  DROP TABLE "csi"."pages_blocks_before_after" CASCADE;
  DROP TABLE "csi"."pages_blocks" CASCADE;
  DROP TABLE "csi"."pages_gallery" CASCADE;
  DROP TABLE "csi"."pages_sheets" CASCADE;
  DROP TABLE "csi"."pages_links" CASCADE;
  DROP TABLE "csi"."pages_needs" CASCADE;
  DROP TABLE "csi"."pages" CASCADE;
  DROP TABLE "csi"."_pages_v_version_blocks_list" CASCADE;
  DROP TABLE "csi"."_pages_v_version_blocks_cards" CASCADE;
  DROP TABLE "csi"."_pages_v_version_blocks_before_after" CASCADE;
  DROP TABLE "csi"."_pages_v_version_blocks" CASCADE;
  DROP TABLE "csi"."_pages_v_version_gallery" CASCADE;
  DROP TABLE "csi"."_pages_v_version_sheets" CASCADE;
  DROP TABLE "csi"."_pages_v_version_links" CASCADE;
  DROP TABLE "csi"."_pages_v_version_needs" CASCADE;
  DROP TABLE "csi"."_pages_v" CASCADE;
  DROP TABLE "csi"."machines_images" CASCADE;
  DROP TABLE "csi"."machines_key_specs" CASCADE;
  DROP TABLE "csi"."machines_specs" CASCADE;
  DROP TABLE "csi"."machines_footprint" CASCADE;
  DROP TABLE "csi"."machines_standard" CASCADE;
  DROP TABLE "csi"."machines_options" CASCADE;
  DROP TABLE "csi"."machines_safety" CASCADE;
  DROP TABLE "csi"."machines" CASCADE;
  DROP TABLE "csi"."machines_rels" CASCADE;
  DROP TABLE "csi"."_machines_v_version_images" CASCADE;
  DROP TABLE "csi"."_machines_v_version_key_specs" CASCADE;
  DROP TABLE "csi"."_machines_v_version_specs" CASCADE;
  DROP TABLE "csi"."_machines_v_version_footprint" CASCADE;
  DROP TABLE "csi"."_machines_v_version_standard" CASCADE;
  DROP TABLE "csi"."_machines_v_version_options" CASCADE;
  DROP TABLE "csi"."_machines_v_version_safety" CASCADE;
  DROP TABLE "csi"."_machines_v" CASCADE;
  DROP TABLE "csi"."_machines_v_rels" CASCADE;
  DROP TABLE "csi"."machine_types_also" CASCADE;
  DROP TABLE "csi"."machine_types_subcategories" CASCADE;
  DROP TABLE "csi"."machine_types_gallery" CASCADE;
  DROP TABLE "csi"."machine_types_needs" CASCADE;
  DROP TABLE "csi"."machine_types" CASCADE;
  DROP TABLE "csi"."machine_types_rels" CASCADE;
  DROP TABLE "csi"."_machine_types_v_version_also" CASCADE;
  DROP TABLE "csi"."_machine_types_v_version_subcategories" CASCADE;
  DROP TABLE "csi"."_machine_types_v_version_gallery" CASCADE;
  DROP TABLE "csi"."_machine_types_v_version_needs" CASCADE;
  DROP TABLE "csi"."_machine_types_v" CASCADE;
  DROP TABLE "csi"."_machine_types_v_rels" CASCADE;
  DROP TABLE "csi"."case_studies" CASCADE;
  DROP TABLE "csi"."_case_studies_v" CASCADE;
  DROP TABLE "csi"."media" CASCADE;
  DROP TABLE "csi"."users_sessions" CASCADE;
  DROP TABLE "csi"."users" CASCADE;
  DROP TABLE "csi"."payload_kv" CASCADE;
  DROP TABLE "csi"."payload_locked_documents" CASCADE;
  DROP TABLE "csi"."payload_locked_documents_rels" CASCADE;
  DROP TABLE "csi"."payload_preferences" CASCADE;
  DROP TABLE "csi"."payload_preferences_rels" CASCADE;
  DROP TABLE "csi"."payload_migrations" CASCADE;
  DROP TABLE "csi"."banners_slides" CASCADE;
  DROP TABLE "csi"."banners" CASCADE;
  DROP TABLE "csi"."_banners_v_version_slides" CASCADE;
  DROP TABLE "csi"."_banners_v" CASCADE;
  DROP TABLE "csi"."home_page_facts" CASCADE;
  DROP TABLE "csi"."home_page_intro_cards" CASCADE;
  DROP TABLE "csi"."home_page_cases_industries" CASCADE;
  DROP TABLE "csi"."home_page_service_buttons" CASCADE;
  DROP TABLE "csi"."home_page" CASCADE;
  DROP TABLE "csi"."_home_page_v_version_facts" CASCADE;
  DROP TABLE "csi"."_home_page_v_version_intro_cards" CASCADE;
  DROP TABLE "csi"."_home_page_v_version_cases_industries" CASCADE;
  DROP TABLE "csi"."_home_page_v_version_service_buttons" CASCADE;
  DROP TABLE "csi"."_home_page_v" CASCADE;
  DROP TABLE "csi"."rebuilds_page_steps" CASCADE;
  DROP TABLE "csi"."rebuilds_page_subpages" CASCADE;
  DROP TABLE "csi"."rebuilds_page_before_after_sets_views" CASCADE;
  DROP TABLE "csi"."rebuilds_page_before_after_sets" CASCADE;
  DROP TABLE "csi"."rebuilds_page_services_items" CASCADE;
  DROP TABLE "csi"."rebuilds_page_loaner_facts" CASCADE;
  DROP TABLE "csi"."rebuilds_page_featured_gallery" CASCADE;
  DROP TABLE "csi"."rebuilds_page_featured_columns_items" CASCADE;
  DROP TABLE "csi"."rebuilds_page_featured_columns" CASCADE;
  DROP TABLE "csi"."rebuilds_page" CASCADE;
  DROP TABLE "csi"."_rebuilds_page_v_version_steps" CASCADE;
  DROP TABLE "csi"."_rebuilds_page_v_version_subpages" CASCADE;
  DROP TABLE "csi"."_rebuilds_page_v_version_before_after_sets_views" CASCADE;
  DROP TABLE "csi"."_rebuilds_page_v_version_before_after_sets" CASCADE;
  DROP TABLE "csi"."_rebuilds_page_v_version_services_items" CASCADE;
  DROP TABLE "csi"."_rebuilds_page_v_version_loaner_facts" CASCADE;
  DROP TABLE "csi"."_rebuilds_page_v_version_featured_gallery" CASCADE;
  DROP TABLE "csi"."_rebuilds_page_v_version_featured_columns_items" CASCADE;
  DROP TABLE "csi"."_rebuilds_page_v_version_featured_columns" CASCADE;
  DROP TABLE "csi"."_rebuilds_page_v" CASCADE;
  DROP TABLE "csi"."menus_items_dropdown_subitems" CASCADE;
  DROP TABLE "csi"."menus_items_dropdown" CASCADE;
  DROP TABLE "csi"."menus_items" CASCADE;
  DROP TABLE "csi"."menus" CASCADE;
  DROP TABLE "csi"."_menus_v_version_items_dropdown_subitems" CASCADE;
  DROP TABLE "csi"."_menus_v_version_items_dropdown" CASCADE;
  DROP TABLE "csi"."_menus_v_version_items" CASCADE;
  DROP TABLE "csi"."_menus_v" CASCADE;
  DROP TABLE "csi"."site_settings" CASCADE;
  DROP TYPE "csi"."enum_quote_requests_status";
  DROP TYPE "csi"."enum_pages_status";
  DROP TYPE "csi"."enum__pages_v_version_status";
  DROP TYPE "csi"."enum_machines_status";
  DROP TYPE "csi"."enum__machines_v_version_status";
  DROP TYPE "csi"."enum_machine_types_status";
  DROP TYPE "csi"."enum__machine_types_v_version_status";
  DROP TYPE "csi"."enum_case_studies_status";
  DROP TYPE "csi"."enum__case_studies_v_version_status";
  DROP TYPE "csi"."enum_users_role";
  DROP TYPE "csi"."enum_banners_status";
  DROP TYPE "csi"."enum__banners_v_version_status";
  DROP TYPE "csi"."enum_home_page_status";
  DROP TYPE "csi"."enum__home_page_v_version_status";
  DROP TYPE "csi"."enum_rebuilds_page_status";
  DROP TYPE "csi"."enum__rebuilds_page_v_version_status";
  DROP TYPE "csi"."enum_menus_status";
  DROP TYPE "csi"."enum__menus_v_version_status";`)
}
