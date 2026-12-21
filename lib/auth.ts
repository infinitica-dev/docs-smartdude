export type TeamRole = 'sde' | 'ai' | 'qa' | 'advisor' | 'master';

export interface RoleConfig {
  id: TeamRole;
  name: string;
  badge: string;
  description: string;
  color: string;
  /** Allowed /docs path prefixes. ['*'] means unrestricted. */
  allowedPaths: string[];
  /** Where to land after login */
  defaultRedirect: string;
}

export const TEAM_ROLES: Record<TeamRole, RoleConfig> = {
  /**
   * master — Joshua & Tino: unrestricted full access
   */
  master: {
    id: 'master',
    name: 'Full Access',
    badge: 'Full Access',
    description: 'Joshua (Founding Director) & Tino (System Architect) — Full unconstrained platform visibility',
    color: '#10b981',
    allowedPaths: ['*'],
    defaultRedirect: '/docs',
  },

  /**
   * sde — Product Engineering team
   * Access: their role playbook, architecture, adr, api, database, ops, production, security, KB
   * Blocked: AI team playbook, QA playbook, planning
   */
  sde: {
    id: 'sde',
    name: 'Product Engineering',
    badge: 'Product Eng',
    description: 'Product Engineering team — Vishal V (Lead), Vishal Bharath (SDE-I), Prasad (SDE-II, EXORA), Yeshwanth (EXORA)',
    color: '#3b82f6',
    allowedPaths: [
      '/docs/roles/sde',
      '/docs/adr',
      '/docs/api',
      '/docs/architecture',
      '/docs/database',
      '/docs/knowledge-base',
      '/docs/operations',
      '/docs/prd',
      '/docs/production',
      '/docs/security',
    ],
    defaultRedirect: '/docs',
  },

  /**
   * ai — AI & Data Engineering team
   * Access: their role playbook, architecture (AI sections), adr, api, KB, operations
   * Blocked: SDE playbook, QA playbook, planning, database internals, production
   */
  ai: {
    id: 'ai',
    name: 'AI & Data Engineering',
    badge: 'AI & Data Eng',
    description: 'AI & Data Engineering team — Prithiv (Lead), Vishal G, Aashithaa, Shaad (Applied AI, EXORA), Vedika (Data Ops Intern)',
    color: '#a855f7',
    allowedPaths: [
      '/docs/roles/ai',
      '/docs/adr',
      '/docs/api',
      '/docs/architecture/ai-architecture',
      '/docs/architecture/voice-and-scheduler-agents',
      '/docs/architecture/work-trial-and-github',
      '/docs/architecture/rubrics-and-scoring',
      '/docs/architecture/release-scope-vs-baseline',
      '/docs/architecture/providers-and-adapters',
      '/docs/architecture/design-principles',
      '/docs/architecture/system-architecture',
      '/docs/architecture/frameworks-and-versions',
      '/docs/prd',
      '/docs/database',
      '/docs/knowledge-base',
      '/docs/operations',
    ],
    defaultRedirect: '/docs',
  },

  /**
   * qa — Quality Assurance team
   * Access: their role playbook, KB, operations, api reference
   * Blocked: Architecture internals, DB, production, security internals, SDE/AI playbooks
   */
  qa: {
    id: 'qa',
    name: 'Quality Assurance',
    badge: 'QA Team',
    description: 'Quality Assurance team — Thiganth (Dev Intern), Rajakumaran (QA Intern)',
    color: '#eab308',
    allowedPaths: [
      '/docs/roles/qa',
      '/docs/prd',
      '/docs/api',
      '/docs/knowledge-base',
      '/docs/operations/branching-and-environments',
      '/docs/operations/dev-setup',
      '/docs/operations/incident-response',
      '/docs/operations/onboarding',
      '/docs/operations/qa-sop',
    ],
    defaultRedirect: '/docs',
  },

  /**
   * advisor — currently no credentials issued
   * Access: PRD, knowledge-base, planning — high-level strategic view only
   * Blocked: all technical internals, source code docs, architecture deep-dives
   */
  advisor: {
    id: 'advisor',
    name: 'Advisor',
    badge: 'Advisor',
    description: 'Strategic Advisor role (no credentials currently issued) with access to PRD, knowledge-base and planning',
    color: '#f97316',
    allowedPaths: [
      '/docs/prd',
      '/docs/knowledge-base',
      '/docs/planning',
    ],
    defaultRedirect: '/docs',
  },
};

export const AUTH_COOKIE_NAME = 'sd_docs_role';

/**
 * Returns true if the given role is permitted to access the given pathname.
 * This is intentionally a pure function — safe to call in middleware.
 */
export function isPathAllowedForRole(pathname: string, role: TeamRole): boolean {
  const conf = TEAM_ROLES[role];
  if (!conf) return false;
  if (conf.allowedPaths[0] === '*') return true;

  // Strip trailing slash for comparison
  const clean = pathname.replace(/\/$/, '') || '/';

  if (clean === '/docs' || clean === '/api/search') return true;

  return conf.allowedPaths.some((prefix) => {
    const p = prefix.replace(/\/$/, '');
    return clean === p || clean.startsWith(p + '/');
  });
}

