import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { contact, site } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How CDM Institute of Technology (CDMIT) collects, uses and protects personal information.",
};

const sections: { title: string; body: React.ReactNode }[] = [
  {
    title: "Who we are",
    body: (
      <p>
        This website is operated by {site.legalName} (“CDMIT”), Company Registration No. {site.registrationNumber}. You can
        contact us about this policy at <a className="text-link underline underline-offset-4" href={`mailto:${contact.email}`}>{contact.email}</a>.
      </p>
    ),
  },
  {
    title: "Information we collect",
    body: (
      <ul className="list-disc space-y-2 pl-5">
        <li><strong>Enquiry form:</strong> name, email address, phone or WhatsApp number, topic and message.</li>
        <li><strong>Professional application:</strong> name, email address, phone or WhatsApp number, country, age group, chosen programme and, optionally, your background.</li>
        <li><strong>Children’s registration:</strong> the parent or guardian’s name, relationship to the child, email address, phone or WhatsApp number and country, plus the child’s first name, age group and chosen programme.</li>
        <li><strong>Newsletter:</strong> first name, email address and, optionally, your areas of interest.</li>
      </ul>
    ),
  },
  {
    title: "Children’s information",
    body: (
      <p>
        Registration for children is completed by a parent or legal guardian. We ask only for the child’s first name and
        age group, and we do not show children’s information publicly on this website.
      </p>
    ),
  },
  {
    title: "How we use your information",
    body: (
      <ul className="list-disc space-y-2 pl-5">
        <li>To respond to enquiries and to process applications and registrations.</li>
        <li>To contact you about the programme or request you submitted.</li>
        <li>If you subscribe to The Opportunity Drop by CDMIT, to send you email updates and promotional information about technology opportunities, career development, scholarships, learning programmes and emerging technologies.</li>
      </ul>
    ),
  },
  {
    title: "Newsletter and your choices",
    body: (
      <p>
        We add you to the newsletter only when you tick the consent box on the newsletter form. Submitting another form on
        this website does not subscribe you. You can unsubscribe at any time using the unsubscribe link in our emails, or by
        writing to {contact.email}.
      </p>
    ),
  },
  {
    title: "Service providers",
    body: (
      <p>
        We use trusted services to run this website and handle submissions: Netlify (website hosting and form collection),
        Make.com (workflow automation) and Microsoft Excel (record keeping). Your information passes through these services
        only so that we can handle your request. We do not use your information for any other purpose described here.
      </p>
    ),
  },
  {
    title: "Your rights",
    body: (
      <p>
        You can ask us to tell you what information we hold about you, to correct it, or to delete it, by emailing{" "}
        {contact.email}. We will respond as soon as we reasonably can.
      </p>
    ),
  },
  {
    title: "Changes to this policy",
    body: <p>We may update this policy from time to time. The date below shows when it was last changed.</p>,
  },
];

export default function PrivacyPage() {
  return (
    <Container className="max-w-3xl py-14 md:py-20">
      <h1 className="text-h1">Privacy Policy</h1>
      <div className="mt-10 space-y-10">
        {sections.map((s) => (
          <section key={s.title}>
            <h2 className="text-h3 mb-3">{s.title}</h2>
            <div className="space-y-3 text-lg text-ink-muted">{s.body}</div>
          </section>
        ))}
      </div>
      <p className="mt-12 text-sm text-ink-muted">Last updated: 29 December 2026</p>
    </Container>
  );
}
