import type { Metadata } from "next";
import { Suspense } from "react";
import { LinkedInIcon, TikTokIcon, WhatsAppIcon } from "@/components/brand/icons";
import { EnquiryForm } from "@/components/forms/forms";
import { Container } from "@/components/layout/container";
import { contact, registrationLine, whatsappUrl } from "@/data/site";

export const metadata: Metadata = { title: "Contact", description: "Contact CDMIT by email, WhatsApp, phone, LinkedIn or TikTok, or send an enquiry." };

const row = "flex items-center gap-3 py-4 hover:text-link";

export default function ContactPage() {
  return (
    <Container className="grid gap-14 py-14 md:py-20 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <h1 className="text-h1">Contact</h1>
        <ul className="mt-10 divide-y divide-line border-y border-line">
          <li><a className={row} href={`mailto:${contact.email}`}>{contact.email}</a></li>
          <li><a className={row} href={whatsappUrl()} target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="size-5" /> WhatsApp {contact.phoneDisplay}</a></li>
          <li><a className={row} href={contact.phoneHref}>Call {contact.phoneDisplay}</a></li>
          <li><a className={row} href={contact.linkedin} target="_blank" rel="noopener noreferrer"><LinkedInIcon className="size-5" /> LinkedIn</a></li>
          <li><a className={row} href={contact.tiktok} target="_blank" rel="noopener noreferrer"><TikTokIcon className="size-5" /> TikTok {contact.tiktokHandle}</a></li>
        </ul>
        <p className="mt-8 text-sm text-ink-muted">{registrationLine}</p>
      </div>
      <div className="lg:col-span-7"><Suspense><EnquiryForm /></Suspense></div>
    </Container>
  );
}
