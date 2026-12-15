"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const ADMIN_PREFIXES = ["/pb-console", "/admin"];

/**
 * Belt-and-suspenders alongside the `.table-wrap`/`.collection-list .table` fix in
 * globals.css: this clips our own outer document's x-overflow on admin routes so
 * nothing else nested under Payload's admin UI (which renders its own <html>/<body>
 * inside this project's shared root layout) can ever cause the whole page to scroll
 * sideways, even if some other wide element shows up later.
 *
 * It also pins the root font-size to what Payload's own CSS expects. Payload's admin
 * styles are entirely rem-based against its own `html{font-size:13px}` (12px under its
 * 1024px breakpoint), but there's only ever one real `<html>` element in the DOM — a
 * nested `<html>` doesn't parse as a second root — so that rule and this project's own
 * `html{font-size:18px}` in globals.css are two same-specificity rules on the exact same
 * element. Which one wins is just whichever stylesheet happens to land later in the
 * cascade, which Next.js does not guarantee across nested layouts; losing that tie is
 * what scales every rem-sized icon/input/scrollbar in the admin UI by ~1.4-1.5x and
 * produces the overlap/misalignment seen there. Setting it inline on admin routes wins
 * outright (inline beats any non-`!important` stylesheet rule) without touching
 * anything Payload stores — purely a visual fix, mirrored on resize to track Payload's
 * own breakpoint, and reverted the moment the route leaves /pb-console.
 */
export default function AdminOverflowFix() {
  const pathname = usePathname();
  const isAdminRoute = ADMIN_PREFIXES.some((prefix) => pathname?.startsWith(prefix));

  useEffect(() => {
    if (!isAdminRoute) return;
    const previousHtmlOverflowX = document.documentElement.style.overflowX;
    const previousBodyOverflowX = document.body.style.overflowX;
    document.documentElement.style.overflowX = "hidden";
    document.body.style.overflowX = "hidden";
    return () => {
      document.documentElement.style.overflowX = previousHtmlOverflowX;
      document.body.style.overflowX = previousBodyOverflowX;
    };
  }, [isAdminRoute]);

  useEffect(() => {
    if (!isAdminRoute) return;
    const previousFontSize = document.documentElement.style.fontSize;

    const syncFontSize = () => {
      document.documentElement.style.fontSize = window.innerWidth <= 1024 ? "12px" : "13px";
    };

    syncFontSize();
    window.addEventListener("resize", syncFontSize);
    return () => {
      window.removeEventListener("resize", syncFontSize);
      document.documentElement.style.fontSize = previousFontSize;
    };
  }, [isAdminRoute]);

  // Same shared-<html> problem as the font-size fix above, this time hitting <table>: this
  // project's own Tailwind preflight resets border-width to 0 and zeroes out default table/cell
  // spacing globally (app/globals.css). Payload's row styling mostly relies on alternating
  // row background (.table tbody tr:nth-child(odd)) rather than literal borders, and whichever
  // stylesheet happens to land later in Next's nested-layout cascade can still blank out cell
  // padding, leaving the list rows looking line-less and cramped. A scoped <style> tag, only
  // present while on an admin route, restores visible row separation and cell padding for
  // Payload's own table markup without editing globals.css (which would affect the real site).
  useEffect(() => {
    if (!isAdminRoute) return;
    const style = document.createElement("style");
    style.setAttribute("data-admin-table-fix", "true");
    style.textContent = `
      .table th, .table td {
        padding: 0.75rem 1rem !important;
        border-bottom: 1px solid var(--theme-elevation-150, rgba(255,255,255,0.12)) !important;
      }
      .table thead th { border-bottom-width: 2px !important; }
      .table tbody tr:last-child td { border-bottom: none !important; }
    `;
    document.head.appendChild(style);
    return () => {
      style.remove();
    };
  }, [isAdminRoute]);

  return null;
}
