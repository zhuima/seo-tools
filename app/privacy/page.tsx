import Link from "next/link";
import { origin } from "@/app/lib/catalog";
import { metadataFor, Schema, website, breadcrumbs } from "@/app/lib/seo";

export const metadata = metadataFor("Privacy policy | Awesome SEO Tools",
  "Read the privacy policy for the Awesome SEO Tools directory, including information collection and contact details for questions about the site.", "/privacy");

export default function Privacy() {
  return (
    <section>
      <Schema nodes={[
        breadcrumbs([["Home", "/"], ["Privacy policy", "/privacy"]]),
        { "@type": "WebPage", "@id": origin + "/privacy", url: origin + "/privacy", name: "Privacy policy for Awesome SEO Tools",
          inLanguage: "en", isPartOf: { "@id": website["@id"] }, breadcrumb: { "@id": origin + "/privacy#breadcrumb" } },
      ]} />
      <div className="site-shell md:py-6 lg:py-8">
        <h1 className="mb-6 text-center text-3xl font-bold text-orange-500">
          Privacy policy for Awesome SEO Tools
        </h1>
        <p className="mb-6 text-neutral-700">
          last updated: May 27, 2024
        </p>
        <p className="mb-6 text-neutral-700">
          This Privacy Policy describes our policies and procedures for
          collecting, using, and disclosing your information when you use the
          Service, and informs you about your privacy rights and how the law
          protects you.
        </p>
        <p className="mb-6 text-neutral-700">
          We use your personal data to provide and improve the Service. By using
          the Service, you agree to the collection and use of information in
          accordance with this Privacy Policy. This Privacy Policy was created
          with the help of the Free Privacy Policy Generator.
        </p>
        <h2 className="mb-4 text-2xl font-bold">
          1. About Information Collection
        </h2>{" "}
        <p className="mb-6 text-neutral-700">
          {" "}
          This site does not collect any personal information.{" "}
        </p>{" "}
        <h2 className="mb-4 text-2xl font-bold">2. Contact Us</h2>{" "}
        <p className="mb-6 text-neutral-700">
          {" "}
          By visiting this page on our website:{" "}
          <Link href="https://tally.so/r/w7WWja">Feedback</Link>{" "}
        </p>
      </div>
    </section>
  );
}
