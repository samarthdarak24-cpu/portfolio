const fs = require('fs');
const path = require('path');

const covers = [
  { file: 'precedent-cover.svg', title: 'PRECEDENT', sub: 'BRAND GOVERNANCE · AI', c1: '#7c3aed', c2: '#4f46e5', icon: 'shield' },
  { file: 'snackshield-cover.svg', title: 'SNACKSHIELD', sub: 'ANTI-COUNTERFEIT · BLOCKCHAIN', c1: '#dc2626', c2: '#f59e0b', icon: 'shield' },
  { file: 'collab-cover.svg', title: 'COLLAB EDITOR', sub: 'REAL-TIME COLLABORATION', c1: '#2563eb', c2: '#06b6d4', icon: 'doc' },
  { file: 'signalpost-cover.svg', title: 'SIGNALPOST', sub: 'EVIDENCE ENGINE · LLM', c1: '#0f766e', c2: '#14b8a6', icon: 'search' },
  { file: 'sentinel-cover.svg', title: 'SENTINELGUARD', sub: 'IOT · SOLDIER SAFETY', c1: '#334155', c2: '#65a30d', icon: 'radar' },
  { file: 'thermal-cover.svg', title: 'THERMAL SHELTER', sub: 'SIH 51 · PARAMETRIC 3D', c1: '#ea580c', c2: '#facc15', icon: 'sun' },
  { file: 'farmguard-cover.svg', title: 'FARMGUARD', sub: 'CROP MONITORING · AI', c1: '#15803d', c2: '#84cc16', icon: 'leaf' },
  { file: 'farmnexus-cover.svg', title: 'FARMNEXUS', sub: 'AGRI MARKETPLACE · VOICE AI', c1: '#047857', c2: '#22d3ee', icon: 'market' },
  { file: 'odop-cover.svg', title: 'ODOP', sub: 'ONE DISTRICT ONE PRODUCT', c1: '#be185d', c2: '#f472b6', icon: 'shop' },
  { file: 'sarcastic-cover.svg', title: 'SARCASTIC BRO', sub: 'AI CHATBOT', c1: '#7c3aed', c2: '#ec4899', icon: 'chat' },
  { file: 'mobileapp-cover.svg', title: 'FLUTTER APP', sub: 'CROSS-PLATFORM MOBILE', c1: '#0ea5e9', c2: '#6366f1', icon: 'phone' },
  { file: 'heirloom-cover.svg', title: 'HEIRLOOM', sub: 'DIGITAL SUCCESSION PROTOCOL', c1: '#1e3a8a', c2: '#8b5cf6', icon: 'key' },
  { file: 'game-cover.svg', title: 'WEB GAME', sub: 'INTERACTIVE JAVASCRIPT', c1: '#db2777', c2: '#8b5cf6', icon: 'game' },
];

function iconPath(icon) {
  const icons = {
    shield: '<path d="M400 120 l90 32 v70 c0 80 -55 125 -90 142 -35 -17 -90 -62 -90 -142 v-70 z" fill="none" stroke="#fff" stroke-width="5" opacity=".9"/><path d="M362 225 l26 26 50 -58" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>',
    doc: '<rect x="345" y="130" width="110" height="140" rx="8" fill="none" stroke="#fff" stroke-width="5"/><path d="M370 170 h60 M370 195 h60 M370 220 h40" stroke="#fff" stroke-width="5" stroke-linecap="round"/>',
    search: '<circle cx="385" cy="190" r="48" fill="none" stroke="#fff" stroke-width="6"/><path d="M420 225 l50 50" stroke="#fff" stroke-width="10" stroke-linecap="round"/>',
    radar: '<circle cx="400" cy="210" r="35" fill="none" stroke="#fff" stroke-width="4"/><circle cx="400" cy="210" r="70" fill="none" stroke="#fff" stroke-width="4" opacity=".6"/><circle cx="400" cy="210" r="105" fill="none" stroke="#fff" stroke-width="4" opacity=".35"/><circle cx="400" cy="210" r="8" fill="#fff"/>',
    sun: '<circle cx="400" cy="195" r="46" fill="#fff" opacity=".85"/><path d="M400 115 v-25 M400 300 v-25 M320 195 h-25 M505 195 h-25 M344 139 l-18 -18 M474 269 l-18 -18 M456 139 l18 -18 M326 269 l18 -18" stroke="#fff" stroke-width="6" stroke-linecap="round"/>',
    leaf: '<path d="M300 270 Q310 130 500 120 Q490 260 300 270Z" fill="none" stroke="#fff" stroke-width="5"/><path d="M300 270 Q400 190 500 120" fill="none" stroke="#fff" stroke-width="4" opacity=".7"/>',
    market: '<path d="M330 210 h140 l-15 90 h-110 z" fill="none" stroke="#fff" stroke-width="5"/><path d="M355 210 v-30 a45 45 0 0 1 90 0 v30" fill="none" stroke="#fff" stroke-width="5"/>',
    shop: '<path d="M330 200 l15 -60 h110 l15 60" fill="none" stroke="#fff" stroke-width="5"/><rect x="335" y="200" width="130" height="95" fill="none" stroke="#fff" stroke-width="5"/><path d="M370 295 v-50 h60 v50" fill="none" stroke="#fff" stroke-width="5"/>',
    chat: '<rect x="320" y="140" width="160" height="110" rx="18" fill="none" stroke="#fff" stroke-width="5"/><path d="M350 250 l-10 35 45 -35" fill="none" stroke="#fff" stroke-width="5"/><circle cx="365" cy="195" r="7" fill="#fff"/><circle cx="400" cy="195" r="7" fill="#fff"/><circle cx="435" cy="195" r="7" fill="#fff"/>',
    phone: '<rect x="355" y="115" width="90" height="180" rx="16" fill="none" stroke="#fff" stroke-width="5"/><path d="M385 135 h30" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="400" cy="270" r="8" fill="none" stroke="#fff" stroke-width="4"/>',
    key: '<circle cx="370" cy="180" r="38" fill="none" stroke="#fff" stroke-width="6"/><path d="M397 207 l80 80 M450 260 l20 -20 M470 280 l20 -20" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>',
    game: '<rect x="320" y="150" width="160" height="110" rx="14" fill="none" stroke="#fff" stroke-width="5"/><path d="M355 190 h30 M370 175 v30 M435 185 h8 M450 205 h8" stroke="#fff" stroke-width="7" stroke-linecap="round"/>',
  };
  return icons[icon] || icons.shield;
}

covers.forEach(c => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" role="img" aria-label="${c.title} cover">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${c.c1}"/><stop offset="1" stop-color="${c.c2}"/></linearGradient>
    <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></linearGradient>
    <pattern id="dots" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="2" fill="#fff" opacity=".12"/></pattern>
  </defs>
  <rect width="800" height="450" fill="url(#bg)"/>
  <rect width="800" height="450" fill="url(#dots)"/>
  <rect width="800" height="450" fill="url(#fade)"/>
  <g opacity=".95">${iconPath(c.icon)}</g>
  <text x="36" y="392" fill="#fff" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="34" letter-spacing="1">${c.title}</text>
  <text x="38" y="424" fill="#fff" font-family="monospace" font-size="15" opacity=".85" letter-spacing="2">${c.sub}</text>
</svg>`;
  fs.writeFileSync(path.join(__dirname, c.file), svg);
});
console.log('Generated ' + covers.length + ' covers');
