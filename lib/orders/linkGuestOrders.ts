import type { Payload } from "payload";
import { sql } from "@payloadcms/db-postgres/drizzle";

/**
 * Links any unowned guest orders whose `guest_email` matches `email` (case-insensitively)
 * to `userId`. Safe to call on both signup and sign-in so guest orders placed before or
 * while logged out appear in the customer's account history.
 */
export async function linkGuestOrdersToUser(
  payload: Payload,
  userId: string | number,
  email: string | null | undefined
): Promise<void> {
  const normalizedEmail = email?.trim().toLowerCase();
  if (!normalizedEmail) return;

  const parsedId = typeof userId === "string" && !Number.isNaN(Number(userId)) ? Number(userId) : userId;

  try {
    await (payload.db as any).drizzle.execute(
      sql`UPDATE orders SET owner_id = ${parsedId} WHERE owner_id IS NULL AND lower(trim(guest_email)) = ${normalizedEmail}`
    );
  } catch (err) {
    console.error("Failed to link guest orders to user:", err);
  }
}
