# Changelog

All notable changes to the **Smartdude Product & Engineering Knowledge Base** are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [Unreleased]

- Added 29 interactive PRD v1.3 flowcharts with text transcripts, source diagrams and QA reference links.
- Added nine proposed screen wireframes and a knowledge base for Product, Engineering and QA.

## [1.3.0] - 2026-12-21

- Replaced the active documentation with Smartdude PRD v1.3, including all 58 sections and 29 diagrams.
- Organized the sidebar around the business overview, candidate, company and super admin journeys, shared controls, acceptance and delivery.
- Archived the v1.1.0 documentation and its source material in [archive/v1.1.0](archive/v1.1.0).

## [1.1.0] - 2026-12-10 (PRD Dec 9 ingest)

### Changed
- **Knowledge base re-based on the PRD dated Dec 9, 2026.** The new PRD is a different release scope from the Dec 7 draft: gated vetting where a Super admin approves every stage move on an Ops board, a community of vetted members, manual government ID review, a work trial in the candidate's own editor handed in as a pull request, a technical interview, job intake and match scoring, a fitment voice interview, a private shortlist link and profile pages for companies, manual invoicing with a payment link, an "I'm Hiring" leads CRM, rubrics with research tickets RT-1 to RT-10, and decisions D1-D18.
- Knowledge Base rewritten as 26 chapters (adds appendix C: what changed since Dec 7). PRD section rewritten as spec pages for BD-1..BD-7 and FR-1 to FR-14 with all acceptance criteria.
- Architecture, ADRs, database, API, security, operations, planning and role playbooks updated. New pages: `architecture/release-scope-vs-baseline`, `architecture/ops-board-and-approvals`, ADR 0005 (release scope) and ADR 0006 (manual invoicing and principle P2), both Proposed pending confirmation.
- **The knowledge base is now the source of truth.** The versioned PRD PDF is ingested into the KB; requirements are not versioned (see governance).

### Moved
- Dec 7 draft items that the Dec 9 PRD does not restate (Persona ID check, live defense, fee engine and guarantee, contract drafts, NFRs, metrics) are kept under `/docs/prd/dec-7-draft` for confirmation.

---

## [1.0.0] - 2026-12-09 (Initial SmartDude release)

### Added
- Knowledge Base: 24 chapters covering the candidate journey, client hiring, matching, placement fee and guarantee, outcomes, the Ops console, security, FAQ, glossary and requirement map.
- Product Requirements (`/docs/prd`): FR-1 to FR-11 including FR-3.0 (Persona ID check) and FR-3A (automatic screening), all acceptance criteria, non-functional requirements, metrics and events, release plan, decisions D1-D11 and the contract drafts.
- Architecture (from SmartDude architecture v1.0): modular monolith plus separate AI services, pnpm + Turborepo monorepo, design principles P1-P10, state machines, AI/voice/trial gateway, money engine, AWS (ap-south-1) infrastructure and provider adapters.
- Database, API, Security, Production, Operations, Planning, Role playbooks and four ADRs.
- **NestJS API runs on Fastify instead of Express** (ADR 0003). No other architecture change since v1.0.

### Notes
- Role-based access paths cover `/docs/prd`; the access cookie is `sd_docs_role` (sign in once again with the same password).

