import type { CareerRole, NewsItem, TenderPlaceholder } from "@/lib/types";

export const newsItems: NewsItem[] = [
  {
    id: "pkg6-award",
    title: "HVS secures major Imphal–Ukhrul–Jessami highway package",
    date: "June 2023",
    excerpt:
      "HVS Construction Materials awarded EPC contract for Marrem Khullen to Jessami on NH-202 — a landmark Bharatmala corridor package in Manipur.",
    category: "Company Milestone",
    verification: "public_record",
    sourceUrl:
      "https://projectxindia.com/2023/06/14/imphal-%C2%96-ukhrul-%C2%96-jessami-economic-corridor-from-km-95-700-to-km-140-180-package-6/",
  },
  {
    id: "corridor-progress",
    title: "HVS advances dual corridor execution in Manipur",
    date: "2024–2026",
    excerpt:
      "HVS teams continue EPC delivery on Package-6 and Package-7 — maintaining progress on critical Imphal–Ukhrul–Jessami connectivity routes.",
    category: "Project Update",
    verification: "verified",
    sourceUrl: "https://www.nhidcl.com/en/current-status/manipur",
  },
  {
    id: "akash-completion",
    title: "HVS delivers Akash Bridge–Jessami highway package",
    date: "March 2025",
    excerpt:
      "14.72 km of 2-laning with hard shoulder completed on NH-202 — strengthening Nagaland–Manipur highway connectivity.",
    category: "Delivery",
    verification: "verified",
    sourceUrl: "https://www.nhidcl.com/en/current-status/manipur",
  },
];

export const careerRoles: CareerRole[] = [
  {
    id: "highway-site",
    title: "Highway Site Engineer",
    department: "EPC Projects",
    location: "Manipur · Site",
    type: "Illustrative posting",
    verification: "illustrative",
  },
  {
    id: "qa-qc",
    title: "QA/QC Engineer",
    department: "Engineering & Quality",
    location: "Imphal / Site",
    type: "Illustrative posting",
    verification: "illustrative",
  },
  {
    id: "plant-op",
    title: "Equipment Operator",
    department: "Machinery & Fleet",
    location: "Imphal West",
    type: "Illustrative posting",
    verification: "illustrative",
  },
];

export const tenderPlaceholders: TenderPlaceholder[] = [
  {
    id: "eprocure",
    title: "National Procurement Alerts",
    authority: "Government of India",
    status: "coming_soon",
    note: "Future HVS module for infrastructure tender monitoring.",
  },
  {
    id: "highway",
    title: "Highway & MoRTH Notices",
    authority: "Central agencies",
    status: "coming_soon",
    note: "Curated public works notices.",
  },
  {
    id: "gem",
    title: "State & GeM Notices",
    authority: "Manipur / NE states",
    status: "sample",
    note: "Platform preview only.",
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "History", href: "#history" },
  { label: "Capability", href: "#capabilities" },
  { label: "Engineering", href: "#engineering" },
  { label: "Projects", href: "#ongoing" },
  { label: "Machinery", href: "#machinery" },
  { label: "Impact", href: "#impact" },
  { label: "Contact", href: "#contact" },
];

export const footerServices = [
  "Highway Engineering & EPC",
  "Road & Pavement Works",
  "Bridge Construction",
  "Heavy Equipment Fleet",
  "Workforce & Site Operations",
  "Construction Materials",
];
