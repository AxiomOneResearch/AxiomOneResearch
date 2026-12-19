"use client";

import { useRowLabel } from "@payloadcms/ui";

type Row = { method?: string; label?: string; enabled?: boolean };

// Payload defaults an array row's title to "Method 01", "Method 02"… when no RowLabel is set,
// which is what showed up in /pb-console. This swaps it for the method's own label (or its
// identifier before one is typed) plus whether it's enabled, so rows are distinguishable at a glance.
export default function PaymentMethodRowLabel() {
  const { data, rowNumber } = useRowLabel<Row>();
  const name = data?.label || data?.method || `Method ${(rowNumber ?? 0) + 1}`;
  return <span>{name}{data?.enabled ? "" : " (disabled)"}</span>;
}
