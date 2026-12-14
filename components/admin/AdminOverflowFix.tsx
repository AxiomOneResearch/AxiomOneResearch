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

  return null;
}
