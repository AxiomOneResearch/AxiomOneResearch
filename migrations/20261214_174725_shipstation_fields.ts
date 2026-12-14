import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_orders_shipstation_sync_status" AS ENUM('not_synced', 'pending', 'synced', 'failed', 'skipped');
  ALTER TABLE "orders" ADD COLUMN "carrier" varchar;
  ALTER TABLE "orders" ADD COLUMN "tracking_number" varchar;
  ALTER TABLE "orders" ADD COLUMN "shipped_at" timestamp(3) with time zone;
  ALTER TABLE "orders" ADD COLUMN "shipstation_order_id" varchar;
  ALTER TABLE "orders" ADD COLUMN "shipstation_sync_status" "enum_orders_shipstation_sync_status" DEFAULT 'not_synced';
  ALTER TABLE "orders" ADD COLUMN "shipstation_sync_error" varchar;
  ALTER TABLE "orders" ADD COLUMN "shipstation_sync_attempts" numeric DEFAULT 0;
  ALTER TABLE "orders" ADD COLUMN "shipstation_synced_at" timestamp(3) with time zone;
  ALTER TABLE "orders" ADD COLUMN "shipstation_retry" boolean;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "orders" DROP COLUMN "carrier";
  ALTER TABLE "orders" DROP COLUMN "tracking_number";
  ALTER TABLE "orders" DROP COLUMN "shipped_at";
  ALTER TABLE "orders" DROP COLUMN "shipstation_order_id";
  ALTER TABLE "orders" DROP COLUMN "shipstation_sync_status";
  ALTER TABLE "orders" DROP COLUMN "shipstation_sync_error";
  ALTER TABLE "orders" DROP COLUMN "shipstation_sync_attempts";
  ALTER TABLE "orders" DROP COLUMN "shipstation_synced_at";
  ALTER TABLE "orders" DROP COLUMN "shipstation_retry";
  DROP TYPE "public"."enum_orders_shipstation_sync_status";`)
}
