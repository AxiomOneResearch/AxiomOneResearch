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

  // Same root cause as the fixes above, two more symptoms of it: Payload's own stylesheet wraps
  // everything in `@layer payload-default`, and by the CSS cascade-layers spec any *unlayered*
  // rule always beats *any* layered one regardless of specificity or source order — so this
  // project's plain `@tailwind base/components/utilities` output in globals.css (which is not in
  // a layer) unconditionally wins over Payload's layered styles on every shared property, not just
  // the font-size/table-border ones already patched above.
  // 1) Payload's collapsible row header renders a full-width, full-height button over the whole
  //    header as an invisible click target, with its own accessibility-only label ("Toggle block")
  //    kept invisible via `.collapsible__toggle{color:transparent}` rather than being clipped out of
  //    layout. Something in Tailwind's unlayered output sets `color` on that element too (even if
  //    only via inheritance reaching it before Payload's own rule would, layers make an unlayered
  //    color win regardless), so the label renders in visible text, overlapping the row's real title.
  // 2) Payload's text/textarea inputs are themed via `var(--theme-input-bg)`/`var(--theme-text)`;
  //    Tailwind's preflight resets `background-color`/`color` on form elements, which (being
  //    unlayered) wins over Payload's themed values and leaves some inputs with the browser's
  //    plain white/black defaults instead of the dark theme.
  useEffect(() => {
    if (!isAdminRoute) return;
    const style = document.createElement("style");
    style.setAttribute("data-admin-input-fix", "true");
    style.textContent = `
      .collapsible__toggle, .collapsible__toggle span {
        color: transparent !important;
      }
      .field-type input[type="text"],
      .field-type input[type="number"],
      .field-type textarea,
      .field-type select {
        background: var(--theme-input-bg) !important;
        color: var(--theme-text) !important;
      }
    `;
    document.head.appendChild(style);
    return () => {
      style.remove();
    };
  }, [isAdminRoute]);

  return null;
}
