export type VerificationLevel =
  | "verified"
  | "public_record"
  | "illustrative";

export type ProjectStatus = "ongoing" | "completed";

export interface CompanyInfo {
  legalName: string;
  tradeName: string;
  shortName: string;
  tagline: string;
  heroStatement: string;
  cin: string;
  gstin: string;
  incorporated: string;
  status: string;
  registeredAddress: string;
  principalAddress: string;
  location: string;
  emailOfficial: string;
  phone: string;
  managingDirector: string;
  directors: string[];
  description: string;
  mission: string;
  vision: string;
  nicActivity: string;
  sources: { label: string; url: string }[];
}

export interface StatItem {
  value: number | string;
  suffix?: string;
  label: string;
  verification: VerificationLevel;
  note?: string;
}

export interface HighwayProject {
  id: string;
  name: string;
  highway: string;
  packageCode: string;
  lengthKm: number;
  costCr: number;
  physicalProgress: number;
  financialProgress: number;
  status: ProjectStatus;
  awardDate: string;
  appointedDate?: string;
  originalCompletion?: string;
  likelyCompletion?: string;
  actualCompletion?: string;
  location: string;
  /** Primary client — government */
  client: string;
  /** Project authority / implementing agency when applicable */
  projectAuthority?: string;
  mode: string;
  verification: VerificationLevel;
  source: string;
  sourceUrl: string;
  image: string;
}

export interface Capability {
  title: string;
  description: string;
  icon: string;
  verification: VerificationLevel;
}

export interface HistoryMilestone {
  year: string;
  title: string;
  description: string;
  verification: VerificationLevel;
}

export interface EngineeringPillar {
  title: string;
  description: string;
  icon: string;
}

export interface ExecutionDiscipline {
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image: string;
  icon: string;
}

export interface RegionalImpactPoint {
  title: string;
  description: string;
  metric?: string;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  category: string;
  verification: VerificationLevel;
  sourceUrl?: string;
}

export interface CareerRole {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  verification: VerificationLevel;
}

export interface TenderPlaceholder {
  id: string;
  title: string;
  authority: string;
  status: "coming_soon" | "sample";
  note: string;
}
