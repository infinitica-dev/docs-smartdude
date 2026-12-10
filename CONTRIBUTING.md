# Contributing to the SmartDude Knowledge Base

Welcome to the internal contributor guide for the **SmartDude Product & Engineering Knowledge Base**.

This repository is the **Single Source of Truth (SSOT)** for SmartDude (smartdude.ai). Versioned PRD PDFs are ingested into this knowledge base, which is the source of truth; requirements themselves are not versioned. To maintain high engineering standards and prevent documentation drift, documentation is managed collaboratively across all Team Leads through a strict Pull Request workflow.

---

## 1. Domain Ownership Directory

| Area | Lead Owner | Focus Areas |
|---|---|---|
| **Primary Architecture, QA & Releases** | **Tino** (`@brittytino`) | Platform architecture and ADRs, `packages/contracts`, QA automation direction, AWS infrastructure (Terraform), CI/CD, governance, final PR approval, and versioned releases. |
| **Core Backend & Database** | **Vishal V** | `apps/api` (NestJS on Fastify), Postgres 16 schema and RLS (`packages/db`, Drizzle), jobs, matching, shortlists, CRM and invoices. |
| **AI Systems & Voice** | **Prithivi** | `services/ai`, `services/voice` (LiveKit Agents), the scheduler agent, rubrics, scoring, evals and fairness rules. |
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
- `docs/prithivi-rubric-scoring`
- `docs/tino-aws-fargate-infra`
- `docs/qa-dat-qat-protocols`

### Step 2: Commit Messages
Follow Conventional Commits:
- `docs(api): document shortlist endpoints and consent checks`
- `docs(voice): describe fitment interview reconnection rules`
- `docs(infra): document ECS Fargate services for api and ai`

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
  No card moves to the next stage without a Super admin approval (PRD D1).
</Callout>
```
Types: `info`, `warn`, `error`.

#### Cards & Card Grids
```tsx
<Cards>
  <Card
    title="Ops Board & Approvals"
    href="/docs/architecture/ops-board-and-approvals"
    description="The Ops board and Super admin approval gates."
  />
</Cards>
```

#### Tabs
```tsx
<Tabs items={['API', 'Workers']}>
  <Tab value="API">NestJS on Fastify (`apps/api`).</Tab>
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
