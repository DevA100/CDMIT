"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/professional", label: "Professional Development" },
  { href: "/young-learners", label: "Young Learners" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader({ enrolHref }: { enrolHref: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const link = (href: string) =>
    cn("py-2 text-[0.9375rem] font-medium hover:text-link", pathname.startsWith(href) && "underline decoration-accent decoration-2 underline-offset-8");

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
      <Container className="flex h-20 items-center justify-between gap-6">
        <Link href="/" aria-label="CDMIT home"><Logo priority className="w-36" /></Link>
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className={link(n.href)} aria-current={pathname.startsWith(n.href) ? "page" : undefined}>
              {n.label}
            </Link>
          ))}
          <Button asChild size="sm"><Link href={enrolHref}>Enrol now</Link></Button>
        </nav>
        <button type="button" className="grid size-11 place-items-center md:hidden" aria-expanded={open}
          aria-controls="mobile-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((o) => !o)}>
          {open ? <X /> : <Menu />}
        </button>
      </Container>
      {open && (
        <nav id="mobile-nav" aria-label="Primary" className="border-t border-line bg-paper md:hidden">
          <Container className="flex flex-col py-4">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="border-b border-line py-4 text-lg font-medium">
                {n.label}
              </Link>
            ))}
            <Button asChild size="lg" className="mt-6"><Link href={enrolHref} onClick={() => setOpen(false)}>Enrol now</Link></Button>
          </Container>
        </nav>
      )}
    </header>
  );
}
