import type { Capability } from "@/lib/types";

export const capabilities: Capability[] = [
  {
    title: "Highway Engineering & EPC",
    description:
      "End-to-end execution of national highway corridors — earthwork, drainage, pavement, and quality systems for 2-lane and improved carriageways across challenging Northeast terrain.",
    icon: "highway",
    verification: "verified",
  },
  {
    title: "Road & Pavement Works",
    description:
      "Road maintenance, land development, drainage networks, and pavement construction — core civil disciplines reflected in public company registrations since 1996.",
    icon: "road",
    verification: "public_record",
  },
  {
    title: "Bridge & Corridor Structures",
    description:
      "Bridge approaches, corridor connectivity, and structural works including Jessami–Laynen bridge section delivery on NH-29.",
    icon: "bridge",
    verification: "verified",
  },
  {
    title: "Workforce & Site Operations",
    description:
      "Disciplined site management, QA/QC processes, and skilled teams mobilised for multi-year EPC packages in remote hill districts.",
    icon: "workforce",
    verification: "illustrative",
  },
  {
    title: "Construction Materials",
    description:
      "In-house materials and manufacturing capability supporting project timelines — aligned with GST Factory/Manufacturing registration.",
    icon: "brick",
    verification: "public_record",
  },
  {
    title: "Heavy Machinery & Fleet",
    description:
      "Integrated fleet for grading, paving, compaction, and haulage — enabling continuous operations across extended highway alignments.",
    icon: "machinery",
    verification: "illustrative",
  },
];

export const machinery = [
  {
    name: "Motor Graders & Dozers",
    category: "Earthwork",
    note: "Hill corridor cutting & profiling",
    verification: "illustrative" as const,
  },
  {
    name: "Hydraulic Excavators",
    category: "Excavation",
    note: "Rock & soil excavation in NE terrain",
    verification: "illustrative" as const,
  },
  {
    name: "Asphalt Pavers",
    category: "Paving",
    note: "Carriageway surfacing at scale",
    verification: "illustrative" as const,
  },
  {
    name: "Compactors & Rollers",
    category: "Compaction",
    note: "Sub-base & pavement layers",
    verification: "illustrative" as const,
  },
  {
    name: "Tipper & Haulage Fleet",
    category: "Logistics",
    note: "Aggregate & spoil movement",
    verification: "illustrative" as const,
  },
  {
    name: "Concrete Batching",
    category: "Structures",
    note: "Drains, structures & bridge works",
    verification: "illustrative" as const,
  },
  {
    name: "Crane & Lifting",
    category: "Bridge",
    note: "Structural assembly",
    verification: "illustrative" as const,
  },
  {
    name: "Materials Production",
    category: "Manufacturing",
    note: "Bricks & construction materials",
    verification: "public_record" as const,
  },
];

export const oxygenVertical = {
  title:"Medical Oxygen Supply",
  verification: "illustrative" as const,
 disclaimer: 
             "Medical oxygen cylinder supply supports healthcare facilities across Manipur. Contact HVS directly for service availability and operational details.",

      capabilities: [
              "Medical oxygen cylinder supply",
              "Healthcare facility support",
              "Healthcare logistics across Manipur",
        ],
        illustrativeFacts: [
          { label: "Supply Model", value: "Cylinder Distribution", unit: "" },
          { label: "Service Type", value: "Medical Oxygen Supply", unit: "" },
          { label: "Coverage", value: "Manipur", unit: "" },
          { label: "Support", value: "Healthcare Facilities", unit: "" },
        ],
};

export const brickVertical = {
  title: "Brick & Building Materials Manufacturing",
  verification: "illustrative" as const,
  disclaimer:
    "GST records include Factory/Manufacturing. Production volumes shown are illustrative until confirmed by HVS.",
  illustrativeFacts: [
    { label: "Product Range", value: "Fly ash / clay bricks", unit: "" },
    { label: "Primary Use", value: "Infrastructure & civil", unit: "" },
    { label: "Quality", value: "ISI-marked", unit: "(target)" },
    { label: "Supply", value: "Project & bulk", unit: "" },
  ],
};
