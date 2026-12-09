# Contributing to the SmartDude Knowledge Base

Welcome to the internal contributor guide for the **SmartDude Product & Engineering Knowledge Base**.

This repository is the **Single Source of Truth (SSOT)** for SmartDude (smartdude.ai), the Talent-as-a-Service platform described in the PRD. To maintain high engineering standards and prevent documentation drift, documentation is managed collaboratively across all Team Leads through a strict Pull Request workflow.

---

## 1. Domain Ownership Directory

| Area | Lead Owner | Focus Areas |
|---|---|---|
| **Primary Architecture, QA & Releases** | **Tino** (`@brittytino`) | Platform architecture and ADRs, `packages/contracts`, QA automation direction, AWS infrastructure (Terraform), CI/CD, governance, final PR approval, and versioned releases. |
| **Core Backend & Database** | **Vishal V** | `apps/api` (NestJS on Fastify), Postgres 16 schema and RLS (`packages/db`, Drizzle), matching, placements and Razorpay billing. |
| **AI Systems, Voice & Gateway** | **Prithivi** | `services/ai`, `services/voice` (LiveKit Agents), `apps/gateway`, scoring, evals and fairness rules. |
| **QA Team & Test Execution** | **Thiganth & Raja** *(QA Team, led by Tino)* | DAT/QAT testing execution, acceptance-criteria test matrices, RLS isolation suites, accessibility and load tests. |

Ownership of areas not listed (for example `apps/web`) is proposed and confirmed in `/docs/operations/team`.

---

## 2. Local Development Setup

Prerequisites:
- Node.js 22
- pnpm 9 or later

```bash
# 1. Clone the repository
git clone https://github.com/infinitica-org/smartdude-docs.git
cd smartdude-docs

# 2. Install dependencies
pnpm install

# 3. Start local development server (runs on port 3002)
pnpm dev

# 4. Run production build verification
pnpm build
```

---

## 3. Pull Request Workflow

All documentation changes must be submitted via Pull Requests. Direct commits to `main` are restricted.

### Step 1: Branch Naming Convention
Branches must be created from the latest `main` using the following prefix convention:
- `docs/<lead-name>-<feature-topic>`

Examples:
- `docs/vishal-database-rls-sync`
- `docs/prithivi-trial-gateway-token-budget`
- `docs/tino-aws-fargate-infra`
- `docs/qa-dat-qat-protocols`

### Step 2: Commit Messages
Follow Conventional Commits:
- `docs(api): document shortlist endpoints and consent checks`
- `docs(voice): describe session Q&A interviewer reconnection rules`
- `docs(infra): document ECS Fargate services for gateway and ai`

### Step 3: Open PR & Request Review
- Open a PR targeting `main`.
- The repository's PR template will automatically populate. Complete all checklist items.
- Tag **Tino** (`@brittytino`) for primary review and merge.

---

## 4. Documentation Standards & Style Guide

### 1. Frontmatter
Every `.mdx` file must begin with YAML frontmatter containing `title` and `description`:
```yaml
---
title: "Document Title"
description: "Concise one-sentence summary of the page purpose."
---
```

### 2. Role Badges
Directly below the frontmatter, specify the relevant role badge:
```tsx
<RoleBadge roles={["sde", "ai", "qa", "mgmt"]} />
```
Available roles:
- `sde`: Software Development Engineers
- `ai`: AI & Evaluator Engineers
- `qa`: Quality Assurance & Automation Engineers
- `mgmt`: Product & Engineering Management

### 3. Navigation Index (`meta.json`)
When creating a new `.mdx` file in any directory under `content/docs/`, you **must** register the file slug in the corresponding `meta.json` file. For example:
```json
{
  "title": "Architecture",
  "pages": [
    "system-architecture",
    "monorepo-and-packages",
    "design-principles"
  ]
}
```

### 4. Interactive Components
Fumadocs provides rich UI components you can embed in any document:

#### Callouts
```tsx
<Callout type="warn">
  No API accepts a typed fee, GST or refund amount (design principle P2).
</Callout>
```
Types: `info`, `warn`, `error`.

#### Cards & Card Grids
```tsx
<Cards>
  <Card
    title="Work Trial & Gateway"
    href="/docs/architecture/work-trial-and-gateway"
    description="Codespaces trial isolation and the AI gateway with virtual keys."
  />
</Cards>
```

#### Tabs
```tsx
<Tabs items={['API', 'Gateway', 'Workers']}>
  <Tab value="API">NestJS on Fastify (`apps/api`).</Tab>
  <Tab value="Gateway">Fastify AI proxy (`apps/gateway`).</Tab>
  <Tab value="Workers">Consume Redis BullMQ queues (`apps/workers`).</Tab>
</Tabs>
```

#### Mermaid Diagrams
Standard Mermaid code fences render automatically:
````markdown
```mermaid
flowchart LR
    Client --> API --> DB
```
````

---

## 5. Review SLA & Quality Checklist

Before requesting review from Tino:
- [ ] Local build (`pnpm build`) completes with zero errors.
- [ ] All internal links (`/docs/...`) are verified and resolve.
- [ ] Design principles P1-P10 and the PRD requirement IDs (FR-x, AC-x) are respected and cited.
- [ ] Code examples match actual implementation in `infinitica-org/smartdude`.
