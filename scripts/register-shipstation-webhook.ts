// Registers this project's SHIP_NOTIFY webhook with ShipStation.
//
// Dry run (default) — just prints what would be registered:
//   npx tsx scripts/register-shipstation-webhook.ts
//
// Actually registers it:
//   npx tsx scripts/register-shipstation-webhook.ts --apply
//
// Requires SHIPSTATION_API_KEY, SHIPSTATION_API_SECRET, NEXT_PUBLIC_SITE_URL, and
// SHIPSTATION_WEBHOOK_TOKEN (or CRON_SECRET) in the environment.

import dotenv from "dotenv";
dotenv.config({ path: ".env" });
dotenv.config({ path: ".env.local", override: true });

async function main() {
  const apply = process.argv.includes("--apply");

  const key = process.env.SHIPSTATION_API_KEY;
  const secret = process.env.SHIPSTATION_API_SECRET;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  const token = process.env.SHIPSTATION_WEBHOOK_TOKEN || process.env.CRON_SECRET;

  if (!key || !secret) throw new Error("Missing SHIPSTATION_API_KEY / SHIPSTATION_API_SECRET.");
  if (!siteUrl) throw new Error("Missing NEXT_PUBLIC_SITE_URL.");
  if (!token) throw new Error("Missing SHIPSTATION_WEBHOOK_TOKEN (or CRON_SECRET as a fallback).");

  const targetUrl = `${siteUrl.replace(/\/$/, "")}/api/webhooks/shipstation?token=${encodeURIComponent(token)}`;
  const body = { target_url: targetUrl, event: "SHIP_NOTIFY", store_id: process.env.SHIPSTATION_STORE_ID };

  console.log(`${apply ? "Registering" : "[dry run] Would register"} webhook:`, body);
  if (!apply) {
    console.log("Re-run with --apply to actually register it.");
    return;
  }

  const res = await fetch("https://ssapi.shipstation.com/webhooks/subscribe", {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${key}:${secret}`).toString("base64")}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`ShipStation webhook registration failed (${res.status}): ${text}`);
  console.log("Registered:", text);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
