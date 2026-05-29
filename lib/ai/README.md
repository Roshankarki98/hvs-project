# AI-ready architecture (placeholder)

Future integrations:

- `/api/chat` — RAG over NHIDCL project PDFs and internal BOQ
- `/api/ingest/tender` — webhook from eProcure/NHIDCL RSS
- Vector store keyed by `project.id` from `lib/data/projects.ts`

Do not expose unverified project data to models without `verification` metadata.
