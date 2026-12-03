'use strict'
// NyxGen IT logo + brand CSS for Keystone admin UI.
// Plain CJS with React.createElement (no JSX, no TypeScript) so Next.js
// can bundle this file without transpilation regardless of import path.
const React = require('react')

const CORAL      = '#e8552e'
const CORAL_DARK = '#c44426'
const INK        = '#1a1814'

const CSS = [
  'a { color: ' + CORAL + ' !important; }',
  'a:hover { color: ' + CORAL_DARK + ' !important; }',
  'nav a, aside a { color: #374151 !important; }',
  'nav a:hover, aside a:hover { color: ' + CORAL + ' !important; }',
  '[aria-current="page"], [aria-current="true"] { color: ' + CORAL + ' !important; background: rgba(232,85,46,0.09) !important; border-color: ' + CORAL + ' !important; }',
  '*:focus-visible { outline: 2px solid ' + CORAL + ' !important; outline-offset: 2px !important; }',
  'input:focus, textarea:focus, select:focus { outline: 2px solid ' + CORAL + ' !important; border-color: ' + CORAL + ' !important; box-shadow: 0 0 0 3px rgba(232,85,46,0.15) !important; }',
  'input[type="checkbox"], input[type="radio"] { accent-color: ' + CORAL + ' !important; }',
  '[role="radio"][aria-checked="true"] { background-color: ' + CORAL + ' !important; border-color: ' + CORAL + ' !important; color: #fff !important; }',
  'button[type="submit"] { background-color: ' + CORAL + ' !important; border-color: ' + CORAL + ' !important; color: #fff !important; }',
  'button[type="submit"]:hover:not(:disabled) { background-color: ' + CORAL_DARK + ' !important; border-color: ' + CORAL_DARK + ' !important; }',
  'button[type="submit"]:disabled { opacity: 0.45 !important; }',
  'a[href$="/create"], a[href*="/create?"] { background-color: ' + CORAL + ' !important; border-color: ' + CORAL + ' !important; color: #fff !important; text-decoration: none !important; }',
  'a[href$="/create"]:hover, a[href*="/create?"]:hover { background-color: ' + CORAL_DARK + ' !important; color: #fff !important; }',
  '[aria-label*="Loading"] { color: ' + CORAL + ' !important; }',
  'aside[class*="css-"] { background-color: #FAFAF9 !important; }',
  'header[class*="css-"] { border-bottom-color: rgba(232,85,46,0.18) !important; }',
].join('\n')

function TechMark() {
  return React.createElement(
    'svg',
    { viewBox: '0 0 40 40', width: 36, height: 36, fill: 'none', 'aria-hidden': 'true' },
    React.createElement('defs', null,
      React.createElement('radialGradient', { id: 'nyx-glow', cx: '75%', cy: '20%', r: '55%' },
        React.createElement('stop', { offset: '0%', stopColor: CORAL, stopOpacity: '0.28' }),
        React.createElement('stop', { offset: '100%', stopColor: CORAL, stopOpacity: '0' })
      )
    ),
    React.createElement('rect', { x: '2', y: '2', width: '36', height: '36', rx: '8', fill: INK }),
    React.createElement('rect', { x: '2', y: '2', width: '36', height: '36', rx: '8', fill: 'url(#nyx-glow)' }),
    React.createElement('polygon', { points: '20,7 31,13.5 20,20 9,13.5', stroke: CORAL, strokeWidth: '1.9', strokeLinejoin: 'round', fill: CORAL, fillOpacity: '0.18' }),
    React.createElement('polygon', { points: '31,13.5 31,27 20,33.5 20,20', stroke: CORAL, strokeWidth: '1.9', strokeLinejoin: 'round', fill: CORAL, fillOpacity: '0.09' }),
    React.createElement('polygon', { points: '9,13.5 9,27 20,33.5 20,20', stroke: CORAL, strokeWidth: '1.9', strokeLinejoin: 'round', fill: CORAL, fillOpacity: '0.04' }),
    React.createElement('circle', { cx: '9',  cy: '27',   r: '2.4', fill: CORAL }),
    React.createElement('circle', { cx: '31', cy: '27',   r: '2.4', fill: CORAL }),
    React.createElement('circle', { cx: '20', cy: '33.5', r: '2.4', fill: CORAL })
  )
}

function Logo() {
  return React.createElement(
    React.Fragment,
    null,
    React.createElement('style', null, CSS),
    React.createElement(
      'span',
      { style: { display: 'inline-flex', alignItems: 'center', gap: 10, userSelect: 'none' } },
      React.createElement(TechMark, null),
      React.createElement(
        'span',
        { style: { fontWeight: 800, fontSize: 22, letterSpacing: '-0.04em', lineHeight: 1, color: INK, fontFamily: 'system-ui,-apple-system,sans-serif' } },
        'NyxGen',
        React.createElement('span', { style: { color: CORAL } }, 'IT')
      )
    )
  )
}

module.exports = Logo
module.exports.default = Logo
module.exports.Logo = Logo
