import { company } from "@/lib/data";
import { ArrowLeft, BarChart3, Bot, FileText, Settings, Users } from "lucide-react";
import Link from "next/link";

const modules = [
  {
    title: "Project CMS",
    description: "Sync public project feeds & upload site progress galleries",
    icon: BarChart3,
    status: "Planned",
  },
  {
    title: "Tender Ingestion",
    description: "Government tender notice parser with alert rules",
    icon: FileText,
    status: "Planned",
  },
  {
    title: "Inquiry CRM",
    description: "Contact form routing, SLA tracking, assignees",
    icon: Users,
    status: "Planned",
  },
  {
    title: "AI Assistant",
    description: "RAG over tenders, BOQ PDFs, and project correspondence",
    icon: Bot,
    status: "AI-ready hook",
  },
  {
    title: "Site Settings",
    description: "Branding, verification badges, publication workflow",
    icon: Settings,
    status: "Planned",
  },
];

export default function AdminDashboardPage() {
  return (
    <div className="min-h-screen bg-[#040506] text-zinc-100">
      <div className="border-b border-white/10 bg-[#0a0b10]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-orange-400">
              Admin Shell · Preview
            </p>
            <h1 className="font-display mt-1 text-2xl font-bold text-white">
              {company.shortName} Platform
            </h1>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full glass px-5 py-2.5 text-sm font-medium text-zinc-300 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to website
          </Link>
        </div>
      </div>

      <main className="mx-auto max-w-6xl px-6 py-12">
        <p className="max-w-2xl text-sm leading-relaxed text-zinc-500">
          Future-ready dashboard scaffold. No authentication or live data connections
          are configured. Modules below describe the intended architecture for CMS,
          tenders, and AI upgrades.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((mod) => (
            <div
              key={mod.title}
              className="glass-card rounded-2xl p-6 transition-colors hover:border-orange-500/25"
            >
              <mod.icon className="h-8 w-8 text-orange-400" />
              <p className="mt-4 text-[10px] font-bold uppercase tracking-wider text-amber-400/80">
                {mod.status}
              </p>
              <h2 className="font-display mt-2 text-lg font-bold text-white">
                {mod.title}
              </h2>
              <p className="mt-2 text-sm text-zinc-500">{mod.description}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
