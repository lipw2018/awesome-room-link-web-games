#!/usr/bin/env node
/**
 * Zero-dependency CLI to inspect iframe embedding policies (X-Frame-Options,
 * CSP frame-ancestors) and WebGL multi-threading isolation headers (COOP/COEP)
 * for HTML5 / WebGL / Godot / Unity browser games.
 *
 * Usage:
 *   node scripts/check-iframe-policy.mjs https://skribbl.io https://slowroads.io
 */

const DEFAULT_TARGETS = [
  'https://skribbl.io',
  'https://krunker.io',
  'https://slowroads.io',
  'https://townscaper.com',
];

const urls = process.argv.slice(2).length ? process.argv.slice(2) : DEFAULT_TARGETS;

function extractFrameAncestors(csp) {
  if (!csp) return null;
  const match = csp
    .split(';')
    .map((d) => d.trim())
    .find((d) => d.toLowerCase().startsWith('frame-ancestors'));
  return match || null;
}

function classifyPolicy({ xfo, frameAncestors }) {
  const xfoUpper = (xfo || '').toUpperCase();
  const faLower = (frameAncestors || '').toLowerCase();
  if (
    xfoUpper.includes('DENY') ||
    xfoUpper.includes('SAMEORIGIN') ||
    faLower.includes("'none'") ||
    faLower.includes("'self'")
  ) {
    return 'Directory Profile Only (Blocks 3rd-party iframe)';
  }
  return 'Embeddable or Custom Origin Allowlist';
}

console.log('| URL | HTTP | X-Frame-Options | CSP frame-ancestors | COOP / COEP (SharedArrayBuffer) | Recommendation |');
console.log('|---|---:|---|---|---|---|');

for (const rawUrl of urls) {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000);
    const res = await fetch(rawUrl, {
      method: 'GET',
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        'user-agent': 'awesome-room-link-web-games-header-checker/1.0',
      },
    });
    clearTimeout(timer);

    const xfo = res.headers.get('x-frame-options') || '—';
    const csp = res.headers.get('content-security-policy') || '';
    const frameAncestors = extractFrameAncestors(csp) || '—';
    const coop = res.headers.get('cross-origin-opener-policy') || '—';
    const coep = res.headers.get('cross-origin-embedder-policy') || '—';
    const verdict = classifyPolicy({ xfo: xfo === '—' ? '' : xfo, frameAncestors: frameAncestors === '—' ? '' : frameAncestors });

    console.log(
      `| ${rawUrl} | ${res.status} | \`${xfo}\` | \`${frameAncestors}\` | \`${coop}\` / \`${coep}\` | **${verdict}** |`
    );
  } catch (err) {
    console.log(`| ${rawUrl} | ERR | — | — | — | Fetch failed: ${err.message} |`);
  }
}
