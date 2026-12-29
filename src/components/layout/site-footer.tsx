import Link from "next/link";
import { LinkedInIcon, TikTokIcon, WhatsAppIcon } from "@/components/brand/icons";
import { Logo } from "@/components/brand/logo";
import { Container } from "@/components/layout/container";
import { NewsletterForm } from "@/components/newsletter/newsletter-form";
import { contact, site, whatsappUrl } from "@/data/site";

const linkCls = "inline-flex items-center gap-2 hover:text-link";

export function SiteFooter() {
  return (
    <footer className="border-t border-ink bg-paper-deep py-14">
      <Container>
      <section aria-labelledby="footer-news" className="mb-14 grid gap-8 border-b border-line pb-14 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-5">
          <p className="text-eyebrow text-ink-muted">Newsletter</p>
          <h2 id="footer-news" className="text-h3 mt-3 uppercase">The Opportunity Drop by CDMIT</h2>
          <p className="mt-3 text-ink-muted">
            Stay informed about technology opportunities, career development, scholarships, learning programmes and
            emerging technologies that could help you move forward.
          </p>
        </div>
        <div className="md:col-span-7"><NewsletterForm variant="footer" /></div>
      </section>
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo className="w-44" />
          <p className="mt-8 text-sm text-ink-muted">{site.legalName}</p>
          <p className="text-sm text-ink-muted">Company Registration No. {site.registrationNumber}</p>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className="text-eyebrow mb-4 text-ink-muted">Explore</p>
          <ul className="space-y-3 text-sm">
            <li><Link className="hover:text-link" href="/professional">Professional Development</Link></li>
            <li><Link className="hover:text-link" href="/professional/programmes">Professional programmes</Link></li>
            <li><Link className="hover:text-link" href="/young-learners">Young Learners</Link></li>
            <li><Link className="hover:text-link" href="/enrol">Enrol</Link></li>
            <li><Link className="hover:text-link" href="/contact">Contact</Link></li>
            <li><Link className="hover:text-link" href="/privacy">Privacy Policy</Link></li>
          </ul>
        </nav>
        <div className="md:col-span-4">
          <p className="text-eyebrow mb-4 text-ink-muted">Contact</p>
          <ul className="space-y-3 text-sm">
            <li><a className={linkCls} href={`mailto:${contact.email}`}>{contact.email}</a></li>
            <li>
              <a className={linkCls} href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="size-4" /> WhatsApp {contact.phoneDisplay}
              </a>
            </li>
            <li><a className={linkCls} href={contact.phoneHref}>Call {contact.phoneDisplay}</a></li>
            <li>
              <a className={linkCls} href={contact.linkedin} target="_blank" rel="noopener noreferrer">
                <LinkedInIcon className="size-4" /> LinkedIn
              </a>
            </li>
            <li>
              <a className={linkCls} href={contact.tiktok} target="_blank" rel="noopener noreferrer">
                <TikTokIcon className="size-4" /> TikTok {contact.tiktokHandle}
              </a>
            </li>
          </ul>
        </div>
      </div>
      </Container>
    </footer>
  );
}
