import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses, and protects information submitted through this website.`,
  alternates: { canonical: "/privacy" },
};

// TODO: Template language. Have counsel review before launch.
export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="December 2026">
      <p>
        {site.name} respects your privacy. This policy describes the information we collect through this website and
        how it is used.
      </p>
      <h2>Information we collect</h2>
      <p>
        When you submit an inquiry we collect the details you provide: your name, email address, telephone number,
        area of interest, and message. Our hosting provider may also record standard technical information such as
        browser type and pages visited.
      </p>
      <h2>How we use it</h2>
      <p>
        We use inquiry information solely to respond to you and to provide the real estate services you request. We
        do not sell personal information.
      </p>
      <h2>Sharing</h2>
      <p>
        Information is shared only with service providers who help us operate this website and deliver our services,
        or where required by law.
      </p>
      <h2>Your choices</h2>
      <p>
        You may ask us to access, correct, or delete the information you have submitted by contacting us through
        the <a href="/#contact">inquiry form</a>.
      </p>
    </LegalPage>
  );
}
