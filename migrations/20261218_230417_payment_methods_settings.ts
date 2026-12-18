import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_payment_methods_settings_methods_method" AS ENUM('axiomonepay', 'zelle', 'venmo', 'cashapp', 'amex', 'circoflows', 'stripe_link', 'stripe');
  CREATE TABLE "payment_methods_settings_methods" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"method" "enum_payment_methods_settings_methods_method" NOT NULL,
  	"enabled" boolean DEFAULT false,
  	"label" varchar NOT NULL,
  	"description" varchar
  );
  
  CREATE TABLE "payment_methods_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "payment_methods_settings_methods" ADD CONSTRAINT "payment_methods_settings_methods_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."payment_methods_settings"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payment_methods_settings_methods_order_idx" ON "payment_methods_settings_methods" USING btree ("_order");
  CREATE INDEX "payment_methods_settings_methods_parent_id_idx" ON "payment_methods_settings_methods" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "payment_methods_settings_methods" CASCADE;
  DROP TABLE "payment_methods_settings" CASCADE;
  DROP TYPE "public"."enum_payment_methods_settings_methods_method";`)
}
