# SmartDude Documentation

The Product & Engineering Knowledge Base for **SmartDude** (smartdude.ai), a Talent-as-a-Service platform that supplies Indian companies with vetted, AI-native engineers on demand. Built with [Fumadocs](https://fumadocs.dev) on Next.js.

## What is documented

| Section | Path | Contents |
|---|---|---|
| Knowledge Base | `content/docs/knowledge-base` | Plain-language manual: product, journeys, matching, fees, ops, compliance, FAQ, glossary |
| Product Requirements | `content/docs/prd` | The MMP PRD as spec pages: FR-1 to FR-11, acceptance criteria, NFRs, metrics, decisions, contract drafts |
| Architecture | `content/docs/architecture` | Architecture v1.0: modular monolith plus AI services, principles P1-P10, state machines, infrastructure |
| Database, API, Security, Production | `content/docs/{database,api,security,production}` | Logical data model and RLS, API conventions, threat model, release runbook |
| Operations, Planning, Roles, ADR | `content/docs/{operations,planning,roles,adr}` | Governance, release history, QA SOP, delivery plan, team playbooks, decisions |

## Run locally

```bash
pnpm install
pnpm dev      # http://localhost:3002
pnpm build    # production build; verifies every MDX page compiles
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) and the governance page at `/docs/operations/knowledge-base-governance`. Releases are recorded in [CHANGELOG.md](CHANGELOG.md).
