import { escapeHtml } from "../escapeHtml";

/**
 * Internal notification sent to the support inbox when a visitor submits the contact form.
 *
 * Deliberately NOT built on `emailLayout`. The shared chrome is customer-facing: it injects a
 * 230 KB logo image, three links to the website, the "Research-grade peptides" tagline and the
 * full Research-Use-Only disclaimer. None of that belongs in a staff notification, and all of it
 * is scored by content filters. Those links are also where the `http://localhost:3000` URLs in
 * the real spam-filed message came from — `emailLayout` builds them from `SITE_URL`, which falls
 * back to localhost whenever NODE_ENV is not "production" (lib/siteUrl.ts).
 *
 * This template therefore contains NO URLs at all — no images, no links, no tracking. There is
 * nothing for the recipient to click, so there is nothing that can point at a development host.
 * Staff reply using the Reply-To header, which the caller sets to the submitter's address.
 *
 * Every other email generator is untouched and still uses `emailLayout`.
 */

const BRAND_NAME = "Axiom One Research";

/**
 * A mail header is a single line. A newline in attacker-controlled text has no business there,
 * and a very long subject gets truncated by clients anyway. Collapse whitespace and cap length.
 */
function sanitiseSubjectFragment(value: string): string {
  return value.replace(/[\r\n]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 150);
}

const LABEL_STYLE =
  "margin:0 0 4px 0;font-size:11px;text-transform:uppercase;letter-spacing:0.12em;color:#64748B;font-weight:700;";
const VALUE_STYLE = "margin:0 0 16px 0;font-size:15px;color:#060B18;font-weight:600;word-break:break-word;";

function field(label: string, value: string): string {
  return `<p style="${LABEL_STYLE}">${escapeHtml(label)}</p>
          <p style="${VALUE_STYLE}">${escapeHtml(value)}</p>`;
}

export function generateContactFormEmail(args: {
  name?: string;
  email: string;
  subject?: string;
  message: string;
}): { subject: string; html: string; text: string } {
  // Subject format preserved exactly as before, with newlines stripped out of the user portion.
  const rawSubject = args.subject ? sanitiseSubjectFragment(args.subject) : "";
  const subject = `[Contact Form] ${rawSubject || "New message"}`;

  const displayName = args.name?.trim() || "Not provided";
  const replyTarget = args.name?.trim() || args.email;

  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="color-scheme" content="light" />
    <title>${escapeHtml(subject)}</title>
  </head>
  <body style="margin:0;padding:0;background-color:#060B18;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#060B18;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#060B18;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background-color:#ffffff;border:1px solid #1E293B;border-radius:12px;overflow:hidden;">
            <tr>
              <td style="background-color:#060B18;padding:20px 28px;border-bottom:3px solid #2563EB;">
                <p style="margin:0;font-size:11px;font-weight:700;letter-spacing:0.18em;text-transform:uppercase;color:#60A5FA;">${escapeHtml(BRAND_NAME)}</p>
                <p style="margin:6px 0 0 0;font-family:Georgia,'Times New Roman',serif;font-size:22px;font-weight:400;color:#ffffff;">New Contact Form Submission</p>
              </td>
            </tr>
            <tr>
              <td style="padding:28px;background-color:#ffffff;">
                ${field("Name", displayName)}
                ${field("Email", args.email)}
                ${args.subject ? field("Subject", args.subject) : ""}
                <p style="${LABEL_STYLE}">Message</p>
                <div style="background-color:#F8FAFC;border:1px solid #E2E8F0;border-left:4px solid #2563EB;border-radius:0 8px 8px 0;padding:16px 18px;margin:0 0 20px 0;">
                  <p style="margin:0;font-size:15px;color:#334155;line-height:1.65;white-space:pre-wrap;">${escapeHtml(
                    args.message
                  )}</p>
                </div>
                <p style="margin:0;padding-top:16px;border-top:1px solid #E2E8F0;font-size:13px;color:#64748B;line-height:1.6;">
                  Reply to this email to respond to ${escapeHtml(replyTarget)} directly.
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  // Plain-text alternative. Previously the adapter transmitted `text: ""` on every send, because
  // nothing in the codebase ever supplied one — an empty body part is a recognised spam signal.
  const text = [
    `${BRAND_NAME} - new contact form submission`,
    "",
    `Name:    ${displayName}`,
    `Email:   ${args.email}`,
    ...(args.subject ? [`Subject: ${args.subject}`] : []),
    "",
    "Message:",
    args.message,
    "",
    `Reply to this email to respond to ${replyTarget} directly.`,
  ].join("\n");

  return { subject, html, text };
}
