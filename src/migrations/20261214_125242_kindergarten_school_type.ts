import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_schools_school_type" ADD VALUE 'kindergarten' BEFORE 'primary';
  ALTER TYPE "public"."enum__schools_v_version_school_type" ADD VALUE 'kindergarten' BEFORE 'primary';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "schools" ALTER COLUMN "school_type" SET DATA TYPE text;
  DROP TYPE "public"."enum_schools_school_type";
  CREATE TYPE "public"."enum_schools_school_type" AS ENUM('primary', 'secondary', 'combined', 'tertiary');
  ALTER TABLE "schools" ALTER COLUMN "school_type" SET DATA TYPE "public"."enum_schools_school_type" USING "school_type"::"public"."enum_schools_school_type";
  ALTER TABLE "_schools_v" ALTER COLUMN "version_school_type" SET DATA TYPE text;
  DROP TYPE "public"."enum__schools_v_version_school_type";
  CREATE TYPE "public"."enum__schools_v_version_school_type" AS ENUM('primary', 'secondary', 'combined', 'tertiary');
  ALTER TABLE "_schools_v" ALTER COLUMN "version_school_type" SET DATA TYPE "public"."enum__schools_v_version_school_type" USING "version_school_type"::"public"."enum__schools_v_version_school_type";`)
}
