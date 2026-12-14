import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_site_settings_contacts_purpose" AS ENUM('onboarding', 'technical', 'general');
  CREATE TYPE "public"."enum__site_settings_v_version_contacts_purpose" AS ENUM('onboarding', 'technical', 'general');
  CREATE TABLE "site_settings_contacts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"purpose" "enum_site_settings_contacts_purpose" NOT NULL,
  	"email" varchar NOT NULL
  );
  
  CREATE TABLE "_site_settings_v_version_contacts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"purpose" "enum__site_settings_v_version_contacts_purpose" NOT NULL,
  	"email" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  ALTER TABLE "site_settings_contacts" ADD CONSTRAINT "site_settings_contacts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_settings_v_version_contacts" ADD CONSTRAINT "_site_settings_v_version_contacts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_settings_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "site_settings_contacts_order_idx" ON "site_settings_contacts" USING btree ("_order");
  CREATE INDEX "site_settings_contacts_parent_id_idx" ON "site_settings_contacts" USING btree ("_parent_id");
  CREATE INDEX "_site_settings_v_version_contacts_order_idx" ON "_site_settings_v_version_contacts" USING btree ("_order");
  CREATE INDEX "_site_settings_v_version_contacts_parent_id_idx" ON "_site_settings_v_version_contacts" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "site_settings_contacts" CASCADE;
  DROP TABLE "_site_settings_v_version_contacts" CASCADE;
  DROP TYPE "public"."enum_site_settings_contacts_purpose";
  DROP TYPE "public"."enum__site_settings_v_version_contacts_purpose";`)
}
