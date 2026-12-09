# Changelog

All notable changes to the **SmartDude Product & Engineering Knowledge Base** are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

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

