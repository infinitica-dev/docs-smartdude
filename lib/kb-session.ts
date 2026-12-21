import { createHmac, timingSafeEqual } from 'node:crypto';
import { TEAM_ROLES, type TeamRole } from './auth';

export const KB_SESSION_COOKIE = 'sd_docs_kb_session';
export const KB_SESSION_MAX_AGE = 60 * 60 * 24 * 7;

const passkeyGroups = {
  master: ['JOSHUA_PASSWORD', 'TINO_PASSWORD'],
  sde: ['VISHALV_PASSWORD', 'VISHALBHARATH_PASSWORD', 'PRASAD_PASSWORD', 'YESHWANTH_PASSWORD'],
  ai: ['PRITHIV_PASSWORD', 'VISHALG_PASSWORD', 'AASHITHAA_PASSWORD', 'SHAAD_PASSWORD', 'VEDIKA_PASSWORD'],
  qa: ['THIGANTH_PASSWORD', 'RAJAKUMARAN_PASSWORD'],
} as const satisfies Partial<Record<TeamRole, readonly string[]>>;

function sessionSecret() {
  const secret = process.env.DOCS_KB_SESSION_SECRET;
  return secret && Buffer.byteLength(secret) >= 32 ? secret : null;
}

export function isKbSessionConfigured() {
  return Boolean(sessionSecret()) &&
    Object.values(passkeyGroups).flat().some(key => Boolean(process.env[key]?.trim()));
}

export function getKbRoleForPasskey(passkey: string): TeamRole | null {
  const candidate = Buffer.from(passkey.trim());
  if (!candidate.length) return null;

  let matchedRole: TeamRole | null = null;
  for (const [role, keys] of Object.entries(passkeyGroups)) {
    for (const key of keys) {
      const configured = Buffer.from(process.env[key]?.trim() ?? '');
      if (configured.length !== candidate.length || !timingSafeEqual(configured, candidate)) continue;
      // One passkey must have one authorization scope.
      if (matchedRole && matchedRole !== role) return null;
      matchedRole = role as TeamRole;
    }
  }
  return matchedRole;
}

function signature(value: string, secret: string) {
  return createHmac('sha256', secret).update(value).digest('base64url');
}

export function issueKbSession(role: TeamRole) {
  const secret = sessionSecret();
  if (!secret) return null;

  const expires = Math.floor(Date.now() / 1000) + KB_SESSION_MAX_AGE;
  const payload = `${role}.${expires}`;
  return `${payload}.${signature(payload, secret)}`;
}

export function readKbSession(value: string | undefined): TeamRole | null {
  const secret = sessionSecret();
  if (!value || !secret) return null;

  const parts = value.split('.');
  if (parts.length !== 3) return null;
  const [role, rawExpiry, mac] = parts;
  const expiry = Number(rawExpiry);
  if (!Object.hasOwn(TEAM_ROLES, role) || !Number.isSafeInteger(expiry) || expiry <= Date.now() / 1000) return null;

  const provided = Buffer.from(mac);
  const expected = Buffer.from(signature(`${role}.${rawExpiry}`, secret));
  if (provided.length !== expected.length || !timingSafeEqual(provided, expected)) return null;
  return role as TeamRole;
}
