import React from "react";
import Link from "next/link";
import {
  Home,
  ShoppingCart,
  Tag,
  ChevronRight,
  Calculator,
  Award,
  BookOpen,
  User,
  Mail,
  HelpCircle,
  ShieldCheck,
  LucideIcon,
} from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
  icon?: LucideIcon | React.ComponentType<{ className?: string }>;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
  theme?: "light" | "dark";
}

/**
 * Intelligent icon resolver matching the breadcrumb hierarchy:
 * Home -> Products (ShoppingCart) -> Category / Item (Tag), plus contextual fallbacks.
 */
function getAutoIcon(
  item: BreadcrumbItem,
  index: number
): LucideIcon | React.ComponentType<{ className?: string }> {
  if (item.icon) return item.icon;

  const label = item.label.toLowerCase().trim();
  const href = (item.href || "").toLowerCase().trim();

  // Root / Home
  if (index === 0 || label === "home" || href === "/" || href === "") {
    return Home;
  }

  // Shop / Catalog / Products / Store
  if (
    label.includes("product") ||
    label.includes("shop") ||
    label.includes("catalog") ||
    label.includes("store") ||
    href.includes("/shop") ||
    href.includes("/products")
  ) {
    return ShoppingCart;
  }

  // Calculator
  if (label.includes("calculator") || href.includes("/calculator")) {
    return Calculator;
  }

  // Certificates / Quality / COA
  if (
    label.includes("certificate") ||
    label.includes("coa") ||
    label.includes("quality") ||
    href.includes("/certificate")
  ) {
    return Award;
  }

  // Blog / Research / Articles
  if (
    label.includes("blog") ||
    label.includes("article") ||
    label.includes("research") ||
    label.includes("guide") ||
    href.includes("/blog")
  ) {
    return BookOpen;
  }

  // Account / Orders / Profile
  if (
    label.includes("account") ||
    label.includes("order") ||
    label.includes("profile") ||
    href.includes("/account")
  ) {
    return User;
  }

  // Contact
  if (label.includes("contact") || href.includes("/contact")) {
    return Mail;
  }

  // FAQ / Help
  if (label.includes("faq") || label.includes("help") || href.includes("/faq")) {
    return HelpCircle;
  }

  // Legal / Compliance / Terms
  if (
    label.includes("privacy") ||
    label.includes("terms") ||
    label.includes("compliance") ||
    label.includes("military")
  ) {
    return ShieldCheck;
  }

  // Default category/leaf tag (matches the Tag icon in design spec)
  return Tag;
}

/**
 * Universal Axiom One Research Breadcrumb Navigation Component.
 * Styled as a clean rounded container with a Home icon, soft pill chips for intermediate
 * segments, forward-slash separators, and highlighted active current-page text.
 */
export default function Breadcrumbs({
  items,
  className = "",
  theme = "light",
}: BreadcrumbsProps) {
  if (!items || items.length === 0) return null;

  const isDark = theme === "dark";

  return (
    <nav
      aria-label="Breadcrumb"
      style={{ fontFamily: "var(--font-opensans), system-ui, sans-serif" }}
      className={`inline-flex items-center max-w-full rounded-xl px-3.5 sm:px-4 py-2 text-xs sm:text-[13px] ${
        isDark
          ? "bg-white/5 border border-white/10 shadow-[0_2px_12px_rgba(0,0,0,0.25)]"
          : "bg-white border border-slate-200/80 shadow-[0_2px_10px_rgba(15,23,42,0.04)]"
      } ${className}`}
    >
      <ol className="flex flex-wrap items-center gap-1.5 sm:gap-2" role="list">
        {items.map((item, index) => {
          const isFirst = index === 0;
          const isLast = index === items.length - 1;
          const labelLower = item.label.toLowerCase().trim();
          const isHomeRoot = isFirst && (labelLower === "home" || item.href === "/" || item.href === "");
          const Icon = getAutoIcon(item, index);

          return (
            <li key={index} className="inline-flex items-center gap-1.5 sm:gap-2">
              {index > 0 &&
                (index === 1 ? (
                  <ChevronRight
                    className={`w-3.5 h-3.5 stroke-[1.75] select-none shrink-0 ${
                      isDark ? "text-white/40" : "text-slate-400"
                    }`}
                    aria-hidden="true"
                  />
                ) : (
                  <span
                    className={`select-none shrink-0 font-light ${
                      isDark ? "text-white/25" : "text-slate-300"
                    }`}
                    aria-hidden="true"
                  >
                    /
                  </span>
                ))}

              {isHomeRoot ? (
                isLast || !item.href ? (
                  <span
                    aria-label={item.label}
                    aria-current="page"
                    className={`inline-flex items-center justify-center p-1 rounded-md ${
                      isDark ? "text-white" : "text-[#1E293B]"
                    }`}
                  >
                    <Icon className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    aria-label={item.label}
                    className={`inline-flex items-center justify-center p-1 rounded-md transition-colors ${
                      isDark
                        ? "text-white/80 hover:text-white hover:bg-white/10"
                        : "text-[#1E293B] hover:text-[#2563EB] hover:bg-slate-100"
                    }`}
                  >
                    <Icon className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                  </Link>
                )
              ) : isLast || !item.href ? (
                <span
                  className={`inline-flex items-center px-1 py-0.5 font-medium truncate max-w-[240px] sm:max-w-none ${
                    isDark ? "text-[#D2B48C]" : "text-[#2563EB]"
                  }`}
                  aria-current={isLast ? "page" : undefined}
                >
                  <span className="truncate">{item.label}</span>
                </span>
              ) : (
                <Link
                  href={item.href}
                  className={`inline-flex items-center px-2.5 sm:px-3 py-1 rounded-lg font-medium transition-colors truncate max-w-[180px] sm:max-w-none ${
                    isDark
                      ? "bg-white/10 hover:bg-white/15 text-white/85 hover:text-white"
                      : "bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#334155] hover:text-[#0F172A]"
                  }`}
                >
                  <span className="truncate">{item.label}</span>
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
