import React from 'react'

const CORAL      = '#e8552e'
const CORAL_DARK = '#c44426'
const CORAL_BG   = 'rgba(232,85,46,0.09)'
const INK        = '#1a1814'

function TechMark() {
  return (
    <svg viewBox="0 0 40 40" width={36} height={36} fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="nyx-glow" cx="75%" cy="20%" r="55%">
          <stop offset="0%"   stopColor={CORAL} stopOpacity="0.28" />
          <stop offset="100%" stopColor={CORAL} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="2" y="2" width="36" height="36" rx="8" fill={INK} />
      <rect x="2" y="2" width="36" height="36" rx="8" fill="url(#nyx-glow)" />
      <polygon points="20,7 31,13.5 20,20 9,13.5"
        stroke={CORAL} strokeWidth="1.9" strokeLinejoin="round"
        fill={CORAL} fillOpacity="0.18" />
      <polygon points="31,13.5 31,27 20,33.5 20,20"
        stroke={CORAL} strokeWidth="1.9" strokeLinejoin="round"
        fill={CORAL} fillOpacity="0.09" />
      <polygon points="9,13.5 9,27 20,33.5 20,20"
        stroke={CORAL} strokeWidth="1.9" strokeLinejoin="round"
        fill={CORAL} fillOpacity="0.04" />
      <circle cx="9"  cy="27"   r="2.4" fill={CORAL} />
      <circle cx="31" cy="27"   r="2.4" fill={CORAL} />
      <circle cx="20" cy="33.5" r="2.4" fill={CORAL} />
    </svg>
  )
}

export function Logo() {
  return (
    <>
      <style>{`
        /* ═══════════════════════════════════════════════════════
           NyxGen IT — Keystone Admin brand overrides
           Targets: @keystone-6/core admin UI v6.x (Emotion CSS)
           ═══════════════════════════════════════════════════════ */

        /* ── 1. GLOBAL LINKS ───────────────────────────────── */
        /* Override Keystone's default blue (#3b82f6) */
        a { color: ${CORAL} !important; }
        a:hover { color: ${CORAL_DARK} !important; }

        /* ── 2. SIDEBAR / NAV ──────────────────────────────── */
        /* Warm off-white sidebar */
        aside[class*="css-"] { background-color: #FAFAF9 !important; }

        /* Inactive nav links: keep neutral (readable), not coral */
        nav a, aside a { color: #374151 !important; }
        nav a:hover, aside a:hover { color: ${CORAL} !important; }

        /* Active page indicator */
        [aria-current="page"], [aria-current="true"] {
          color: ${CORAL} !important;
          background: ${CORAL_BG} !important;
          border-color: ${CORAL} !important;
        }

        /* ── 3. FOCUS ──────────────────────────────────────── */
        /* Keystone resets outline:none globally; re-apply brand ring */
        *:focus-visible {
          outline: 2px solid ${CORAL} !important;
          outline-offset: 2px !important;
        }
        input:focus, textarea:focus, select:focus {
          outline: 2px solid ${CORAL} !important;
          outline-offset: 0 !important;
          border-color: ${CORAL} !important;
          box-shadow: 0 0 0 3px rgba(232,85,46,0.15) !important;
        }

        /* ── 4. FORM CONTROLS ──────────────────────────────── */
        input[type="checkbox"],
        input[type="radio"] { accent-color: ${CORAL} !important; }

        /* Segmented control (Published / Draft toggle) */
        [role="radio"][aria-checked="true"] {
          background-color: ${CORAL} !important;
          border-color: ${CORAL} !important;
          color: #fff !important;
        }

        /* ── 5. PRIMARY BUTTONS ────────────────────────────── */
        /* Captures: Sign in, Get started (/init), Save changes */
        button[type="submit"] {
          background-color: ${CORAL} !important;
          border-color: ${CORAL} !important;
          color: #fff !important;
        }
        button[type="submit"]:hover:not(:disabled) {
          background-color: ${CORAL_DARK} !important;
          border-color: ${CORAL_DARK} !important;
        }
        button[type="submit"]:disabled { opacity: 0.45 !important; }

        /* ── 6. CREATE ITEM LINK-BUTTONS ───────────────────── */
        /* Keystone renders Create buttons as <a href="…/create"> */
        a[href$="/create"],
        a[href*="/create?"] {
          background-color: ${CORAL} !important;
          border-color: ${CORAL} !important;
          color: #fff !important;
          text-decoration: none !important;
        }
        a[href$="/create"]:hover,
        a[href*="/create?"]:hover {
          background-color: ${CORAL_DARK} !important;
          color: #fff !important;
        }

        /* ── 7. LOADING INDICATOR ──────────────────────────── */
        /* Animated dots use currentColor; parent color drives them */
        [aria-label*="Loading"] { color: ${CORAL} !important; }

        /* ── 8. PAGE HEADER ACCENT ─────────────────────────── */
        header[class*="css-"] {
          border-bottom-color: rgba(232,85,46,0.18) !important;
        }
      `}</style>

      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10, userSelect: 'none' }}>
        <TechMark />
        <span style={{
          fontWeight: 800,
          fontSize: 22,
          letterSpacing: '-0.04em',
          lineHeight: 1,
          color: INK,
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}>
          NyxGen<span style={{ color: CORAL }}>IT</span>
        </span>
      </span>
    </>
  )
}

export default Logo
