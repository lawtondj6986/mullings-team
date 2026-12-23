import { site } from "@/lib/site";

export const dynamic = "force-static";

/** Downloadable contact card for the principal. */
export function GET() {
  const [first, ...rest] = site.principal.name.split(" ");
  const digits = site.contact.phone.replace(/\D/g, "");
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${rest.join(" ")};${first};;;`,
    `FN:${site.principal.name}`,
    `ORG:${site.name}`,
    `TITLE:${site.principal.title}`,
    digits ? `TEL;TYPE=WORK,VOICE:+1${digits}` : "",
    site.contact.email ? `EMAIL;TYPE=WORK:${site.contact.email}` : "",
    `ADR;TYPE=WORK:;;${site.location.street};${site.location.city};${site.location.region};${site.location.postalCode};USA`,
    `URL:${site.url}`,
    "END:VCARD",
  ].filter(Boolean);

  return new Response(lines.join("\r\n") + "\r\n", {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": 'attachment; filename="marc-mullings.vcf"',
    },
  });
}
