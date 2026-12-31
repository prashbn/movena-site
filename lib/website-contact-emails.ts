import type { LegacySource } from "./routes.ts";
import { siteConfig } from "./site-config.ts";

function emailLink(email: string): string {
  return `<a href="mailto:${email}">${email}</a>`;
}

// Only update contact details on the help pages. The privacy policy and terms
// carry the right addresses in their approved text, so they are never rewritten.
export function rewriteWebsiteContactEmails(
  markup: string,
  source: LegacySource,
): string {
  const general = emailLink(siteConfig.email);
  const privacy = emailLink(siteConfig.privacyEmail);
  const support = emailLink(siteConfig.supportEmail);

  switch (source) {
    case "help/index.html":
      return markup
        .replace(
          `<li><strong>Privacy and legal:</strong> ${general} — your personal information, access, correction or deletion requests.</li>`,
          `<li><strong>Privacy:</strong> ${privacy} — your personal information, access, correction or deletion requests.</li>\n        <li><strong>General legal enquiries:</strong> ${general}</li>`,
        )
        .replace(
          `To access, correct or delete your personal information, email ${general}.`,
          `To access, correct or delete your personal information, email ${privacy}.`,
        );
    case "help/ai-assistants/index.html":
      return markup.replace(
        `Questions? Write to ${support}.`,
        `Questions? Write to ${privacy}.`,
      );
    default:
      return markup;
  }
}
