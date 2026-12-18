import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_orders_payment_method" ADD VALUE 'axiomonepay';
  ALTER TABLE "orders" ADD COLUMN "axiomonepay_payment_intent_id" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "orders" DROP COLUMN "axiomonepay_payment_intent_id";`)
  // Postgres has no "DROP VALUE" for enums — removing one requires recreating the whole type.
  // The unused 'axiomonepay' value is left in "enum_orders_payment_method" on rollback; it is
  // harmless since nothing references it once the column above is gone.
}
