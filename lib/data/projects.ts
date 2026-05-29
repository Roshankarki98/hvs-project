import type { HighwayProject } from "@/lib/types";

const PUBLIC_STATUS_SOURCE =
  "https://www.nhidcl.com/en/current-status/manipur";

export const majorProjects: HighwayProject[] = [
  {
    id: "nh-202-pkg-6",
    name: "Marrem Khullen to Jessami — NH-202 (Package-6)",
    highway: "NH-202 · Imphal–Ukhrul–Jessami Economic Corridor",
    packageCode: "Package-6 · Bharatmala Pariyojana · EPC",
    lengthKm: 44.48,
    costCr: 554.66,
    physicalProgress: 23,
    financialProgress: 21,
    status: "ongoing",
    awardDate: "31 March 2023",
    appointedDate: "08 December 2024",
    originalCompletion: "07 December 2026",
    likelyCompletion: "02 August 2027",
    location: "Manipur",
    client: "Government of India",
    projectAuthority: "NHIDCL",
    mode: "EPC · 2-lane with earthen shoulder",
    verification: "verified",
    source: "Public project records",
    sourceUrl: PUBLIC_STATUS_SOURCE,
    image:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1200&q=85",
  },
  {
    id: "nh-29-pkg-7",
    name: "Jessami to Laynen Bridge — NH-29 (Package-7)",
    highway: "NH-29 · Imphal–Ukhrul–Jessami Economic Corridor",
    packageCode: "Package-7 · Bharatmala Pariyojana · EPC",
    lengthKm: 11.01,
    costCr: 164.89,
    physicalProgress: 24,
    financialProgress: 21,
    status: "ongoing",
    awardDate: "31 March 2023",
    appointedDate: "24 December 2024",
    originalCompletion: "26 June 2026",
    likelyCompletion: "07 February 2027",
    location: "Manipur",
    client: "Government of India",
    projectAuthority: "NHIDCL",
    mode: "EPC · 2-lane with earthen shoulder",
    verification: "verified",
    source: "Public project records",
    sourceUrl: PUBLIC_STATUS_SOURCE,
    image:
      "https://images.unsplash.com/photo-1590644365607-1c4a519a7fd0?w=1200&q=85",
  },
  {
    id: "nh-202-pkg-2-completed",
    name: "Akash Bridge to Jessami — NH-202 (Pkg-II Manipur)",
    highway: "NH-202 · Nagaland–Manipur corridor",
    packageCode: "Pkg-II Manipur · Bharatmala · EPC",
    lengthKm: 14.72,
    costCr: 152.11,
    physicalProgress: 100,
    financialProgress: 98,
    status: "completed",
    awardDate: "21 June 2022",
    appointedDate: "20 February 2023",
    originalCompletion: "19 February 2025",
    actualCompletion: "20 March 2025",
    location: "Manipur",
    client: "Government of India",
    projectAuthority: "NHIDCL",
    mode: "EPC · 2-laning with hard shoulder",
    verification: "verified",
    source: "Public project records",
    sourceUrl: PUBLIC_STATUS_SOURCE,
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&q=85",
  },
];

export const ongoingProjects = majorProjects.filter(
  (p) => p.status === "ongoing"
);
export const completedProjects = majorProjects.filter(
  (p) => p.status === "completed"
);
