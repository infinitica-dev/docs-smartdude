export type TeamRole = 'sde' | 'ai' | 'qa' | 'advisor' | 'master';

export const TEAM_ROLES: Record<TeamRole, { badge: string }> = {
  sde: { badge: 'Product Eng' },
  ai: { badge: 'AI & Data Eng' },
  qa: { badge: 'QA Team' },
  advisor: { badge: 'Advisor' },
  master: { badge: 'Full Access' },
};
