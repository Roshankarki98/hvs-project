import type {
  EngineeringPillar,
  ExecutionDiscipline,
  RegionalImpactPoint,
} from "@/lib/types";

export const engineeringPillars: EngineeringPillar[] = [
  {
    title: "Design-to-Execution Discipline",
    description:
      "EPC methodology integrating survey, design compliance, procurement, and site execution — maintaining schedule and quality across multi-year packages.",
    icon: "epc",
  },
  {
    title: "QA/QC & Safety Systems",
    description:
      "Structured quality assurance, material testing protocols, and site safety leadership appropriate for national highway standards and IRC guidance.",
    icon: "quality",
  },
  {
    title: "Terrain Engineering",
    description:
      "Specialised approaches for hill slopes, drainage, and monsoon resilience — core to Northeast highway delivery where geology and climate demand adaptive engineering.",
    icon: "terrain",
  },
  {
    title: "Progress & Cost Control",
    description:
      "Rigorous project controls tracking physical and financial progress — transparent reporting aligned with government program requirements on public works.",
    icon: "control",
  },
];

export const executionDisciplines: ExecutionDiscipline[] = [
  {
    title: "Highway & Corridor Works",
    subtitle: "National highway EPC",
    description:
      "Widening, improvement, and 2-lane carriageway construction on strategic corridors — including Imphal–Ukhrul–Jessami economic corridor packages across NH-202 and NH-29.",
    highlights: [
      "Earthwork & grading in hill terrain",
      "Drainage & cross-drainage systems",
      "Asphalt & pavement layers",
      "Road furniture & safety features",
    ],
    image:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1200&q=85",
    icon: "highway",
  },
  {
    title: "Road & Pavement Execution",
    subtitle: "State & district networks",
    description:
      "Road maintenance, land development, and pavement works — foundational civil capabilities registered since incorporation and applied across Manipur infrastructure programs.",
    highlights: [
      "Sub-base & base course preparation",
      "Bituminous & concrete pavements",
      "Shoulder & embankment works",
      "Utility coordination",
    ],
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&q=85",
    icon: "road",
  },
  {
    title: "Bridge & Structural Works",
    subtitle: "Connectivity structures",
    description:
      "Bridge approaches, corridor structures, and hard-shoulder carriageways — including Jessami–Laynen bridge section and completed Akash Bridge–Jessami package.",
    highlights: [
      "Bridge approach embankments",
      "Structural coordination",
      "Hard shoulder carriageways",
      "Retaining & protection works",
    ],
    image:
      "https://images.unsplash.com/photo-1513828583688-c52646db42f3?w=1200&q=85",
    icon: "bridge",
  },
];

export const regionalImpact: RegionalImpactPoint[] = [
  {
    title: "Manipur Connectivity",
    description:
      "HVS highway works directly support trade, healthcare access, and district connectivity across Manipur's hill and valley regions.",
    metric: "70+ km corridors",
  },
  {
    title: "Cross-Border Linkages",
    description:
      "Completed and ongoing packages strengthen Nagaland–Manipur movement along NH-202 — reducing isolation for border communities.",
    metric: "NH-202 · NH-29",
  },
  {
    title: "Local Employment",
    description:
      "Multi-year EPC operations generate skilled and semi-skilled employment, subcontractor opportunities, and materials demand within the state economy.",
    metric: "29+ years local presence",
  },
  {
    title: "Bharatmala Participation",
    description:
      "HVS contributes to national Bharatmala Pariyojana objectives as an executing contractor on government-awarded EPC packages — not as a program owner.",
    metric: "₹870+ Cr portfolio",
  },
];

export const brandPillars = [
  "Independent infrastructure company",
  "Highway & EPC specialist",
  "Northeast terrain expertise",
  "Machinery-backed execution",
  "Workforce & engineering depth",
  "Since 1996 · Imphal headquarters",
];
