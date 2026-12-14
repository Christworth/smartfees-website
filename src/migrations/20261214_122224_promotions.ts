import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "promotions_key_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "promotions_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "promotions_terms" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "promotions" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"headline" varchar NOT NULL,
  	"summary" varchar NOT NULL,
  	"banner_text" varchar,
  	"fund_amount" numeric,
  	"max_percent" numeric,
  	"permit_number" varchar,
  	"display_order" numeric DEFAULT 100,
  	"active" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_promotions_v_version_key_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"value" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_promotions_v_version_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_promotions_v_version_terms" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_promotions_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar NOT NULL,
  	"version_slug" varchar NOT NULL,
  	"version_headline" varchar NOT NULL,
  	"version_summary" varchar NOT NULL,
  	"version_banner_text" varchar,
  	"version_fund_amount" numeric,
  	"version_max_percent" numeric,
  	"version_permit_number" varchar,
  	"version_display_order" numeric DEFAULT 100,
  	"version_active" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "promotions_id" integer;
  ALTER TABLE "promotions_key_facts" ADD CONSTRAINT "promotions_key_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."promotions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "promotions_steps" ADD CONSTRAINT "promotions_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."promotions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "promotions_terms" ADD CONSTRAINT "promotions_terms_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."promotions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_promotions_v_version_key_facts" ADD CONSTRAINT "_promotions_v_version_key_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_promotions_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_promotions_v_version_steps" ADD CONSTRAINT "_promotions_v_version_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_promotions_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_promotions_v_version_terms" ADD CONSTRAINT "_promotions_v_version_terms_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_promotions_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_promotions_v" ADD CONSTRAINT "_promotions_v_parent_id_promotions_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."promotions"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "promotions_key_facts_order_idx" ON "promotions_key_facts" USING btree ("_order");
  CREATE INDEX "promotions_key_facts_parent_id_idx" ON "promotions_key_facts" USING btree ("_parent_id");
  CREATE INDEX "promotions_steps_order_idx" ON "promotions_steps" USING btree ("_order");
  CREATE INDEX "promotions_steps_parent_id_idx" ON "promotions_steps" USING btree ("_parent_id");
  CREATE INDEX "promotions_terms_order_idx" ON "promotions_terms" USING btree ("_order");
  CREATE INDEX "promotions_terms_parent_id_idx" ON "promotions_terms" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "promotions_slug_idx" ON "promotions" USING btree ("slug");
  CREATE INDEX "promotions_updated_at_idx" ON "promotions" USING btree ("updated_at");
  CREATE INDEX "promotions_created_at_idx" ON "promotions" USING btree ("created_at");
  CREATE INDEX "_promotions_v_version_key_facts_order_idx" ON "_promotions_v_version_key_facts" USING btree ("_order");
  CREATE INDEX "_promotions_v_version_key_facts_parent_id_idx" ON "_promotions_v_version_key_facts" USING btree ("_parent_id");
  CREATE INDEX "_promotions_v_version_steps_order_idx" ON "_promotions_v_version_steps" USING btree ("_order");
  CREATE INDEX "_promotions_v_version_steps_parent_id_idx" ON "_promotions_v_version_steps" USING btree ("_parent_id");
  CREATE INDEX "_promotions_v_version_terms_order_idx" ON "_promotions_v_version_terms" USING btree ("_order");
  CREATE INDEX "_promotions_v_version_terms_parent_id_idx" ON "_promotions_v_version_terms" USING btree ("_parent_id");
  CREATE INDEX "_promotions_v_parent_idx" ON "_promotions_v" USING btree ("parent_id");
  CREATE INDEX "_promotions_v_version_version_slug_idx" ON "_promotions_v" USING btree ("version_slug");
  CREATE INDEX "_promotions_v_version_version_updated_at_idx" ON "_promotions_v" USING btree ("version_updated_at");
  CREATE INDEX "_promotions_v_version_version_created_at_idx" ON "_promotions_v" USING btree ("version_created_at");
  CREATE INDEX "_promotions_v_created_at_idx" ON "_promotions_v" USING btree ("created_at");
  CREATE INDEX "_promotions_v_updated_at_idx" ON "_promotions_v" USING btree ("updated_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_promotions_fk" FOREIGN KEY ("promotions_id") REFERENCES "public"."promotions"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_promotions_id_idx" ON "payload_locked_documents_rels" USING btree ("promotions_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "promotions_key_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "promotions_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "promotions_terms" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "promotions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_promotions_v_version_key_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_promotions_v_version_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_promotions_v_version_terms" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_promotions_v" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "promotions_key_facts" CASCADE;
  DROP TABLE "promotions_steps" CASCADE;
  DROP TABLE "promotions_terms" CASCADE;
  DROP TABLE "promotions" CASCADE;
  DROP TABLE "_promotions_v_version_key_facts" CASCADE;
  DROP TABLE "_promotions_v_version_steps" CASCADE;
  DROP TABLE "_promotions_v_version_terms" CASCADE;
  DROP TABLE "_promotions_v" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_promotions_fk";
  
  DROP INDEX "payload_locked_documents_rels_promotions_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "promotions_id";`)
}
