// Thin wrapper around the ShipStation V1 REST API (https://www.shipstation.com/docs/api/).
// This project uses its own ShipStation store, keyed by SHIPSTATION_STORE_ID — never the
// account or orderKey prefix of any other site.

const BASE_URL = "https://ssapi.shipstation.com";

function authHeader(): string {
  const key = process.env.SHIPSTATION_API_KEY || "";
  const secret = process.env.SHIPSTATION_API_SECRET || "";
  return `Basic ${Buffer.from(`${key}:${secret}`).toString("base64")}`;
}

export function isShipStationConfigured(): boolean {
  return Boolean(process.env.SHIPSTATION_API_KEY && process.env.SHIPSTATION_API_SECRET && process.env.SHIPSTATION_STORE_ID);
}

export async function shipstationRequest<T = any>(
  path: string,
  init: { method?: string; body?: unknown } = {}
): Promise<T> {
  if (!isShipStationConfigured()) {
    throw new Error("ShipStation is not configured (missing SHIPSTATION_API_KEY / SECRET / STORE_ID).");
  }
  const res = await fetch(`${BASE_URL}${path}`, {
    method: init.method ?? "GET",
    headers: {
      Authorization: authHeader(),
      "Content-Type": "application/json",
    },
    body: init.body ? JSON.stringify(init.body) : undefined,
  });

  const text = await res.text();
  const data = text ? JSON.parse(text) : null;

  if (!res.ok) {
    const message = data?.ExceptionMessage || data?.message || text || `ShipStation request failed (${res.status})`;
    throw new Error(message);
  }
  return data as T;
}

/** The only host a webhook's `resource_url` is ever fetched from. */
export const SHIPSTATION_API_HOST = "ssapi.shipstation.com";
