import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms governing use of the ${site.name} website.`,
  alternates: { canonical: "/terms" },
};

// TODO: Template language. Have counsel review before launch.
export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" updated="December 2026">
      <p>By using this website you agree to the following terms.</p>
      <h2>Information only</h2>
      <p>
        Content on this website is provided for general information. It is not an offer to sell or lease, and it is
        not legal, financial, or investment advice. Property details are subject to change, prior sale or lease, and
        withdrawal without notice, and should be independently verified.
      </p>
      <h2>No client relationship</h2>
      <p>
        Submitting an inquiry does not by itself create an agency or advisory relationship with {site.name}. Any
        engagement is established only by written agreement.
      </p>
      <h2>Intellectual property</h2>
      <p>
        The {site.name} name, logo, and website content are the property of {site.name} and may not be reproduced
        without permission.
      </p>
      <h2>Fair housing</h2>
      <p>
        {site.name} supports the principles of the Fair Housing Act and equal opportunity in housing.
      </p>
      <h2>Governing law</h2>
      <p>These terms are governed by the laws of the Commonwealth of Massachusetts.</p>
    </LegalPage>
  );
}
