/** Single source of truth for institutional facts. Only confirmed information lives here. */
const whatsappNumber = "2347043955397"; // 07043955397 in international format (Nigeria, +234)

export const site = {
  name: "CDMIT",
  tagline: "Learn. Build. Lead.",
  legalName: "CDM INSTITUTE OF TECHNOLOGY LIMITED",
  registrationNumber: "8663908",
  description:
    "CDM Institute of Technology (CDMIT) offers technology and professional development programmes for students, graduates, professionals and entrepreneurs, and technology education for young learners.",
} as const;

/** Production URL. Override with NEXT_PUBLIC_SITE_URL for staging or preview deployments. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://cdmit.com.ng").replace(/\/$/, "");

export const contact = {
  email: "info@cdmit.com.ng",
  phoneDisplay: "07043955397",
  phoneHref: "tel:+2347043955397",
  linkedin: "https://www.linkedin.com/company/cdm-institute-of-technology/",
  tiktokHandle: "@officialcdmit",
  tiktok: "https://www.tiktok.com/@officialcdmit",
} as const;

export const whatsappUrl = (text?: string) =>
  `https://wa.me/${whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const registrationLine = `${site.legalName} · Company Registration No. ${site.registrationNumber}`;

/** Confirmed institutional statements, reused wherever they apply. */
export const statements = {
  certificate:
    "Successful participants receive a Certificate of Completion issued by CDM Institute of Technology (CDMIT).",
  practicalExperience:
    "Eligible learners may access practical experience and internship opportunities through CDMIT’s professional and industry network, subject to programme requirements, performance and placement availability.",
  delivery:
    "CDMIT offers online and remote learning, alongside hybrid training opportunities within Lagos. Delivery arrangements vary by programme and may be tailored to learners’ needs.",
  durationRange:
    "Programme lengths vary by subject and learning requirements, from approximately two weeks to six months.",
  deliveryShort: "Online, remote and hybrid (Lagos)",
} as const;

export const divisions = {
  professional: { label: "Professional Development", href: "/professional" },
  "young-learners": { label: "Young Learners", href: "/young-learners" },
} as const;
