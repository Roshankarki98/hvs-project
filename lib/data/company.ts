import type { CompanyInfo, HistoryMilestone, StatItem } from "@/lib/types";

export const company: CompanyInfo = {
  legalName: "H V S Construction Materials Private Limited",
  tradeName: "HVS Construction Materials Pvt Ltd",
  shortName: "HVS Construction",
  tagline:
    "Independent infrastructure engineering from the heart of Northeast India.",
  heroStatement:
    "Highway construction · EPC execution · Bridge & road works · Since 1996",
  cin: "U51909MN1996PTC004901",
  gstin: "14AABCH3081Q1ZD",
  incorporated: "15 November 1996",
  status: "Active (Unlisted)",
  registeredAddress:
    "Patsoi Part I, New Cachar Road, Imphal, Manipur — 795001",
  principalAddress:
    "Patsoi Part I N.C. Road, Imphal West, Manipur — 795113",
  location: "Imphal, Manipur, India",
  emailOfficial: "hvs_construction@rediffmail.com",
  phone: "Contact via inquiry form",
  managingDirector: "Huidrom Vikramjit Singh",
  directors: [
    "Huidrom Vikramjit Singh (Managing Director)",
    "Huidrom Bigyanjit Singh (Director)",
    "Jamini Huidrom Devi (Director)",
  ],
  description:
    "HVS Construction Materials is an independent civil infrastructure company headquartered in Imphal, Manipur. Since 1996, we have built our reputation on highway engineering, road and bridge execution, and disciplined EPC delivery across some of India's most challenging terrain. We are contractors and builders — not a government agency — partnering with central and state authorities when public infrastructure programs require proven execution capability.",
  mission:
    "Deliver safe, durable infrastructure that connects communities and accelerates economic growth across Manipur and the Northeast — through engineering excellence, responsible site operations, and long-term investment in people and equipment.",
  vision:
    "To be the most trusted independent infrastructure brand in Northeast India — recognised for execution quality, regional expertise, and integrity on every kilometer we build.",
  nicActivity:
    "Construction and maintenance of motorways, streets, roads, highways, bridges, tunnels and subways (NIC 42101).",
  sources: [
    {
      label: "MCA / Corporate Registry (CIN)",
      url: "https://www.thecompanycheck.com/company/h-v-s-construction-materials-private-limited/U51909MN1996PTC004901",
    },
    {
      label: "GST Registration Portal",
      url: "https://www.gst.gov.in",
    },
    {
      label: "Public Highway Project Records (Manipur)",
      url: "https://www.nhidcl.com/en/current-status/manipur",
    },
  ],
};

export const companyHistory: HistoryMilestone[] = [
  {
    year: "1996",
    title: "Founded in Imphal",
    description:
      "H V S Construction Materials Private Limited incorporated in Manipur — beginning a journey in civil construction, road works, and infrastructure materials.",
    verification: "public_record",
  },
  {
    year: "2000s",
    title: "Regional civil works expansion",
    description:
      "Growth in road maintenance, land development, drainage, and pavement construction across Manipur — building core execution teams and local supply relationships.",
    verification: "public_record",
  },
  {
    year: "2017",
    title: "GST registration & manufacturing",
    description:
      "Formal GST registration under works contract and factory/manufacturing categories — strengthening integrated materials supply for infrastructure projects.",
    verification: "public_record",
  },
  {
    year: "2022–2025",
    title: "Major highway corridor delivery",
    description:
      "Execution and completion of large-scale Bharatmala EPC packages along NH-202 and NH-29 — including the Akash Bridge–Jessami corridor (completed March 2025).",
    verification: "verified",
  },
  {
    year: "Today",
    title: "Active EPC operations",
    description:
      "HVS continues multi-package highway execution across Manipur hill districts — mobilising engineering teams, machinery, and QA systems for long-horizon public infrastructure programs.",
    verification: "verified",
  },
];

export const verifiedStats: StatItem[] = [
  {
    value: 29,
    suffix: "+",
    label: "Years of Experience",
    verification: "public_record",
    note: "Incorporated 15 November 1996",
  },
  {
    value: 70.21,
    suffix: " KM",
    label: "Highway Kilometres",
    verification: "verified",
    note: "Publicly listed active & completed packages",
  },
  {
    value: 871.66,
    suffix: " Cr",
    label: "Infrastructure Portfolio",
    verification: "verified",
    note: "Aggregate published project costs",
  },
  {
    value: 3,
    suffix: "",
    label: "Major EPC Packages",
    verification: "verified",
    note: "Ongoing & completed corridor works",
  },
];

export const illustrativeStats: StatItem[] = [
  {
    value: "EPC",
    label: "Delivery Model",
    verification: "verified",
    note: "Engineering · Procurement · Construction",
  },
  {
    value: 28,
    suffix: "",
    label: "Professional Team",
    verification: "public_record",
    note: "Per public corporate profiles",
  },
  {
    value: "1996",
    label: "Established",
    verification: "public_record",
    note: "Imphal, Manipur headquarters",
  },
];

export const achievements = [
  {
    title: "Independent EPC Contractor",
    description:
      "HVS executes government highway programs as an independent contractor — bringing engineering, equipment, and workforce to public infrastructure delivery.",
    verification: "verified" as const,
  },
  {
    title: "Hill Corridor Expertise",
    description:
      "Proven delivery across NH-202 and NH-29 alignments — earthwork, paving, and drainage in demanding Northeast terrain and monsoon conditions.",
    verification: "verified" as const,
  },
  {
    title: "Bridge & Highway Integration",
    description:
      "Combined road and bridge package execution including Jessami–Laynen bridge section and Akash Bridge–Jessami completed corridor.",
    verification: "verified" as const,
  },
  {
    title: "Materials & Manufacturing",
    description:
      "Vertically aligned construction materials capability supporting project schedules — reflected in GST works contract and manufacturing registrations.",
    verification: "public_record" as const,
  },
];

export const leadership = [
  {
    name: "Huidrom Vikramjit Singh",
    role: "Managing Director",
    verification: "public_record" as const,
  },
  {
    name: "Huidrom Bigyanjit Singh",
    role: "Director",
    verification: "public_record" as const,
  },
  {
    name: "Jamini Huidrom Devi",
    role: "Director",
    verification: "public_record" as const,
  },
];

export const corporateFacts = [
  { label: "CIN", value: company.cin, verification: "verified" as const },
  { label: "GSTIN", value: company.gstin, verification: "verified" as const },
  {
    label: "GST Registration",
    value: "01 July 2017 · Active",
    verification: "public_record" as const,
  },
  {
    label: "Business Activities",
    value: "Works Contract · Factory / Manufacturing",
    verification: "public_record" as const,
  },
  {
    label: "Authorized Capital",
    value: "₹1.50 Crore",
    verification: "public_record" as const,
  },
  {
    label: "Paid-up Capital",
    value: "₹95.90 Lakh",
    verification: "public_record" as const,
  },
];
