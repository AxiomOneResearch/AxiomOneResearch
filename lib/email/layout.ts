import { escapeHtml } from "./escapeHtml";
import { SITE_URL } from "@/lib/siteUrl";

const BRAND_NAME = "Axiom One Research";
const NAVY = "#060B18"; // Axiom One Midnight Obsidian-Navy
const ELEVATED_NAVY = "#0B1222"; // Elevated Obsidian Card Surface
const ACCENT = "#2563EB"; // Axiom One Royal Blue accent
const SKY = "#60A5FA"; // Sky blue accent on dark navy
const SKY_LIGHT = "#93C5FD"; // Eyebrow pill text on dark navy
const CANVAS = "#060B18"; // Midnight Obsidian-Navy outer email canvas
const SURFACE = "#F8FAFC"; // Clinical Slate-White elevated card surface
const BORDER = "#E2E8F0"; // Cool slate border

// No fallback address: an unset SUPPORT_EMAIL previously routed new-user alerts, password-reset
// warnings and Stripe dispute notices to another company inbox. sendTrackedEmail skips delivery
// when there is no recipient rather than sending them anywhere unintended.
const ADMIN_EMAIL = process.env.SUPPORT_EMAIL ?? "";
const LOGO_URL = `${SITE_URL}/assets/axiom-logo.jpeg`;
const SUPPORT_CONTACT_SUFFIX = ADMIN_EMAIL
  ? ` or contact <a href="mailto:${escapeHtml(ADMIN_EMAIL)}" style="color:${SKY};text-decoration:underline;">${escapeHtml(ADMIN_EMAIL)}</a>.`
  : ".";

export type EmailButton = { label: string; href: string };

// ---------------------------------------------------------------------------
// Building blocks shared by every template, so all emails read as one system.
// ---------------------------------------------------------------------------

export const emailHeading = (text: string, color = NAVY) =>
  `<h2 style="margin:0 0 16px 0;font-family:Georgia,'Times New Roman',serif;font-size:26px;color:${color};font-weight:400;letter-spacing:-0.3px;line-height:1.2;">${text}</h2>`;

export const emailParagraph = (html: string, opts: { muted?: boolean; mb?: number } = {}) =>
  `<p style="margin:0 0 ${opts.mb ?? 16}px 0;font-size:${opts.muted ? 13 : 15}px;color:${opts.muted ? "#64748B" : "#334155"};line-height:1.65;">${html}</p>`;

export const emailLabel = (text: string) =>
  `<p style="margin:0 0 4px 0;font-size:11px;text-transform:uppercase;letter-spacing:0.12em;color:#64748B;font-weight:700;">${text}</p>`;

/** Off-white rounded card used for info blocks (details, toolkits, summaries). */
export const emailCard = (innerHtml: string, mb = 28) =>
  `<table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:${SURFACE};border-radius:8px;border:1px solid ${BORDER};margin-bottom:${mb}px;">
    <tr><td style="padding:24px;">${innerHtml}</td></tr>
  </table>`;

/** Left-accented callout, for notes and explanations. */
export const emailCallout = (innerHtml: string, color = ACCENT) =>
  `<div style="background-color:${SURFACE};border:1px solid ${BORDER};border-left:4px solid ${color};padding:18px 20px;border-radius:0 8px 8px 0;margin-bottom:24px;">${innerHtml}</div>`;

/** Dashed copy-me box for coupon codes, referral links, etc. */
export const emailCodeBox = (text: string, big = false) =>
  `<div style="background-color:${SURFACE};padding:${big ? 22 : 12}px 16px;border-radius:6px;border:1px dashed ${ACCENT};font-family:monospace;font-size:${big ? 26 : 15}px;font-weight:700;letter-spacing:${big ? 2 : 0}px;color:${NAVY};word-break:break-all;text-align:center;">${text}</div>`;

/**
 * Full-width-on-mobile button. Background lives on the <td> and the anchor is display:block, so
 * its padding is absorbed inside the cell — an inline-block anchor with width:100% overflows by
 * its padding in mail clients (no border-box) and runs off the right edge on phones.
 */
export const emailButton = (
  { label, href }: EmailButton,
  opts: { variant?: "solid" | "outline"; color?: string } = {}
) => {
  const color = opts.color ?? ACCENT;
  const outline = opts.variant === "outline";
  return `<table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:8px 0;">
    <tr><td align="center">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="width:100%;max-width:280px;">
        <tr>
          <td align="center" ${outline ? `style="border:2px solid ${color};border-radius:4px;"` : `bgcolor="${color}" style="background-color:${color};border-radius:4px;"`}>
            <a href="${escapeHtml(href)}" style="display:block;padding:${outline ? 13 : 15}px 20px;color:${outline ? color : "#ffffff"};text-decoration:none;font-weight:700;text-transform:uppercase;letter-spacing:0.12em;font-size:12px;text-align:center;">${escapeHtml(label)}</a>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>`;
};

/** Label/value rows (admin notifications, details). Values must already be escaped. */
export const emailRows = (rows: Array<[string, string]>) =>
  rows
    .map(
      ([label, value]) => `${emailLabel(escapeHtml(label))}
      <p style="margin:0 0 16px 0;font-size:15px;color:${NAVY};font-weight:600;word-break:break-word;">${value}</p>`
    )
    .join("");

/**
 * Wraps email body HTML in the Axiom One Research branded chrome:
 * RUO top bar, deep navy header, warm stone outer canvas, off-white/white card body,
 * and deep navy footer with research-use disclaimer.
 */
export function emailLayout(opts: {
  title: string;
  bodyHtml: string;
  button?: EmailButton;
  heroImage?: string | null;
}): string {
  const { title, bodyHtml, button, heroImage } = opts;

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="color-scheme" content="light" />
    <title>${escapeHtml(title)}</title>
  </head>
  <body style="margin:0;padding:0;background-color:${CANVAS};font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:${CANVAS};padding:36px 16px;">
      <tr>
        <td align="center">
          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background-color:#ffffff;border:1px solid #1E293B;border-radius:12px;overflow:hidden;box-shadow:0 20px 48px rgba(0,0,0,0.45);">

            <!-- Top RUO Announcement Strip -->
            <tr>
              <td bgcolor="#040812" style="background-color:#040812;background-image:linear-gradient(#040812,#040812);padding:9px 20px;text-align:center;border-bottom:1px solid rgba(37,99,235,0.35);">
                <p style="margin:0;font-size:10px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:${SKY_LIGHT};">
                  For Research Use Only &nbsp;&bull;&nbsp; Not for Human Consumption
                </p>
              </td>
            </tr>

            <!-- Header -->
            <tr>
              <td bgcolor="${NAVY}" style="background-color:${NAVY};background-image:linear-gradient(${NAVY},${NAVY});padding:28px 32px 26px 32px;text-align:center;border-bottom:3px solid ${ACCENT};">
                <a href="${SITE_URL}" target="_blank" style="text-decoration:none;display:inline-block;">
                  <img src="${LOGO_URL}" alt="${escapeHtml(BRAND_NAME)}" width="54" height="54" style="width:54px;height:54px;object-fit:contain;border-radius:10px;display:block;margin:0 auto 12px auto;border:1px solid rgba(96,165,250,0.32);" />
                  <span style="display:block;font-size:19px;font-weight:800;letter-spacing:0.2em;color:#ffffff;text-transform:uppercase;line-height:1.1;">AXIOM ONE</span>
                  <span style="display:block;font-size:9px;font-weight:700;letter-spacing:0.26em;color:${SKY};text-transform:uppercase;margin-top:5px;">Research Peptides</span>
                </a>
                <div style="margin-top:14px;">
                  <span style="display:inline-block;padding:4px 12px;border-radius:999px;border:1px solid rgba(96,165,250,0.32);background-color:rgba(37,99,235,0.16);font-size:9px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:${SKY_LIGHT};">
                    US Lab Tested &nbsp;&middot;&nbsp; &ge;99% Purity
                  </span>
                </div>
              </td>
            </tr>
            ${
              heroImage
                ? `<tr>
              <td style="padding:0;background-color:${NAVY};">
                <img src="${escapeHtml(heroImage)}" alt="${escapeHtml(title)}" width="600" style="width:100%;height:auto;display:block;border-bottom:3px solid ${ACCENT};" />
              </td>
            </tr>`
                : ""
            }

            <!-- Content -->
            <tr>
              <td style="padding:36px 32px;color:#334155;font-size:15px;line-height:1.65;background-color:#ffffff;">
                ${bodyHtml}
                ${button ? `<div style="margin-top:28px;">${emailButton(button)}</div>` : ""}
              </td>
            </tr>

            <!-- Signature & Midnight Obsidian-Navy Footer -->
            <tr>
              <td bgcolor="${NAVY}" style="background-color:${NAVY};background-image:linear-gradient(${NAVY},${NAVY});padding:32px 32px;text-align:center;border-top:2px solid ${ACCENT};">
                <p style="margin:0 0 6px 0;font-weight:800;font-size:14px;letter-spacing:0.18em;text-transform:uppercase;">
                  <a href="${SITE_URL}" target="_blank" style="color:#ffffff;text-decoration:none;">${escapeHtml(BRAND_NAME)}</a>
                </p>
                <p style="margin:0 0 12px 0;color:#CBD5E1;font-size:12px;">Research-grade peptides engineered for consistency, purity, and traceability.</p>
                <p style="margin:0 0 20px 0;color:#94A3B8;font-size:12px;">Need help? Reply to this email${SUPPORT_CONTACT_SUFFIX}</p>
                <div style="background-color:${ELEVATED_NAVY};border:1px solid rgba(255,255,255,0.1);border-radius:8px;padding:16px 18px;text-align:left;">
                  <p style="margin:0 0 10px 0;color:#94A3B8;font-size:11px;line-height:1.6;">
                    <strong style="color:${SKY};">Research Use Only Disclaimer:</strong> All products sold by ${escapeHtml(BRAND_NAME)} are intended
                    strictly for laboratory research and educational purposes only. They are not intended for human or animal
                    consumption, and are not approved for medical, diagnostic, or therapeutic applications.
                  </p>
                  <p style="margin:0;color:#64748B;font-size:10px;text-transform:uppercase;letter-spacing:0.08em;">&copy; ${new Date().getFullYear()} <a href="${SITE_URL}" target="_blank" style="color:inherit;text-decoration:none;">${escapeHtml(BRAND_NAME)}</a>. All rights reserved.</p>
                </div>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export { SITE_URL, BRAND_NAME, ACCENT, NAVY, ADMIN_EMAIL };
