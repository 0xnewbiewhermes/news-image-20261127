import { HERO_STORIES, MINI_STORIES, REGIONS } from './data.ts';
import type { HeroStory, MiniStory } from './data.ts';

export function renderHeroArt(artId: HeroStory['artId']): string {
  switch (artId) {
    case 'ukraine-drones':
      return `<svg viewBox="0 0 356 74" width="100%" height="74" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="155 Russian Drones Over Ukraine">
        <defs>
          <linearGradient id="uaSky" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#EFF6FF"/>
            <stop offset="100%" stop-color="#DBEAFE"/>
          </linearGradient>
        </defs>
        <rect width="356" height="74" rx="4" fill="url(#uaSky)" stroke="#93C5FD" stroke-width="1"/>
        <path d="M14 68 A64 64 0 0 1 142 68" fill="none" stroke="#2563EB" stroke-width="1.8" stroke-dasharray="4 3"/>
        <path d="M34 68 A44 44 0 0 1 122 68" fill="none" stroke="#3B82F6" stroke-width="1.5" opacity="0.7"/>
        <path d="M54 68 A24 24 0 0 1 102 68" fill="#2563EB" fill-opacity="0.18" stroke="#1D4ED8" stroke-width="1.4"/>
        <path d="M20 68 V54 H29 V68 M37 68 V58 H47 V68 M112 68 V55 H122 V68 M128 68 V59 H138 V68" fill="#1E3A8A" opacity="0.78"/>
        <polygon points="168,15 148,21 156,25 152,30" fill="#0F172A"/>
        <polygon points="136,11 118,17 126,20 122,25" fill="#334155"/>
        <polygon points="174,34 157,40 164,43 160,48" fill="#0F172A"/>
        <line x1="78" y1="66" x2="126" y2="23" stroke="#EAB308" stroke-width="2.2" stroke-dasharray="3 2"/>
        <polygon points="126,16 129,21 135,21 130,25 132,30 126,27 121,30 123,25 118,21 124,21" fill="#FACC15" stroke="#DC2626" stroke-width="1"/>
        <rect x="190" y="6" width="158" height="62" rx="4" fill="#FFFFFF" stroke="#1D4ED8" stroke-width="2"/>
        <rect x="190" y="6" width="158" height="7" rx="2" fill="#2563EB"/>
        <rect x="190" y="13" width="158" height="5" fill="#FACC15"/>
        <text x="269" y="40" text-anchor="middle" fill="#0F172A" font-family="Arial,sans-serif" font-size="21" font-weight="900">155 DRONES</text>
        <text x="269" y="52.5" text-anchor="middle" fill="#B91C1C" font-family="Arial,sans-serif" font-size="9.6" font-weight="900">110 DOWNED BY KYIV</text>
        <text x="269" y="63.5" text-anchor="middle" fill="#1E3A8A" font-family="Arial,sans-serif" font-size="9" font-weight="900">27 SITES HIT OVERNIGHT</text>
      </svg>`;

    case 'pacific-archer':
      return `<svg viewBox="0 0 288 74" width="100%" height="74" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gulf of Oman Maritime Claim">
        <defs>
          <linearGradient id="skyOman" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#DBEAFE"/>
            <stop offset="56%" stop-color="#FEF3C7"/>
            <stop offset="57%" stop-color="#0284C7"/>
            <stop offset="100%" stop-color="#0369A1"/>
          </linearGradient>
        </defs>
        <rect width="288" height="74" rx="4" fill="url(#skyOman)"/>
        <path d="M0 50 Q18 46 36 50 T72 50 T108 50 T144 50 T180 50 T216 50 T252 50 T288 50" fill="none" stroke="#BAE6FD" stroke-width="1.5" opacity="0.7"/>
        <line x1="148" y1="6" x2="148" y2="68" stroke="#64748B" stroke-width="1.8" stroke-dasharray="5 3"/>
        <rect x="154" y="6" width="128" height="14" rx="2" fill="#334155"/>
        <text x="218" y="15.8" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-size="8.4" font-weight="900">GULF OF OMAN · MARITIME</text>
        <path d="M16 48 L134 48 L144 37 L102 37 L98 31 L50 31 L46 37 L16 37 Z" fill="#1E293B"/>
        <rect x="18" y="43.5" width="117" height="4.5" fill="#DC2626"/>
        <rect x="24" y="23" width="16" height="14" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.2"/>
        <rect x="28" y="26" width="8" height="4" fill="#0F172A"/>
        <rect x="55" y="30" width="16" height="7" fill="#475569"/>
        <rect x="77" y="30" width="16" height="7" fill="#475569"/>
        <path d="M74 8 L94 13 L74 18 L79 13 Z" fill="#0F172A"/>
        <line x1="76" y1="14" x2="28" y2="38" stroke="#DC2626" stroke-width="1.5" stroke-dasharray="3 2"/>
        <circle cx="24" cy="43" r="11" fill="#EF4444" fill-opacity="0.35" stroke="#DC2626" stroke-width="1.6"/>
        <polygon points="24,34 28,40 35,39 30,44 32,51 24,47 17,51 19,44 14,39 21,40" fill="#FACC15" stroke="#DC2626" stroke-width="1"/>
        <rect x="154" y="24" width="128" height="44" rx="4" fill="#FFFFFF" stroke="#991B1B" stroke-width="1.8"/>
        <text x="218" y="42" text-anchor="middle" fill="#991B1B" font-family="Arial,sans-serif" font-size="14.5" font-weight="900">SHIP DISABLED</text>
        <text x="218" y="53.5" text-anchor="middle" fill="#0F172A" font-family="Arial,sans-serif" font-size="8.8" font-weight="900">US MILITARY CLAIM</text>
        <text x="218" y="63.5" text-anchor="middle" fill="#334155" font-family="Arial,sans-serif" font-size="8.4" font-weight="900">CREW REPORTED SAFE</text>
      </svg>`;

    case 'china-surge':
      return `<svg viewBox="0 0 288 74" width="100%" height="74" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="China Stock Market Surge">
        <defs>
          <linearGradient id="cnBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#F5F3FF"/>
            <stop offset="100%" stop-color="#EDE9FE"/>
          </linearGradient>
        </defs>
        <rect width="288" height="74" rx="4" fill="url(#cnBg)" stroke="#C4B5FD" stroke-width="1"/>
        <path d="M10 19H146 M10 37H146 M10 55H146" stroke="#DDD6FE" stroke-width="1"/>
        <rect x="12" y="48" width="20" height="15" rx="2" fill="#94A3B8"/>
        <rect x="38" y="39" width="20" height="24" rx="2" fill="#7C3AED"/>
        <rect x="64" y="29" width="20" height="34" rx="2" fill="#6D28D9"/>
        <rect x="90" y="18" width="20" height="45" rx="2" fill="#059669"/>
        <rect x="116" y="8" width="24" height="55" rx="2" fill="#DC2626"/>
        <polyline points="14,44 52,35 88,20 132,8" fill="none" stroke="#111827" stroke-width="2.4" stroke-linecap="round"/>
        <polygon points="134,7 124,8 130,16" fill="#111827"/>
        <text x="76" y="71" text-anchor="middle" fill="#4C1D95" font-family="Arial,sans-serif" font-size="8" font-weight="900">STATE COUNCIL PLEDGE</text>
        <rect x="152" y="6" width="130" height="62" rx="4" fill="#FFFFFF" stroke="#6D28D9" stroke-width="1.8"/>
        <rect x="152" y="6" width="130" height="14" rx="2" fill="#6D28D9"/>
        <text x="217" y="16" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-size="8.6" font-weight="900">BIGGEST SINCE 2024</text>
        <text x="217" y="40.5" text-anchor="middle" fill="#047857" font-family="Arial,sans-serif" font-size="22.5" font-weight="900">+4.2%</text>
        <text x="217" y="52.5" text-anchor="middle" fill="#0F172A" font-family="Arial,sans-serif" font-size="9.4" font-weight="900">CHINA CSI 300</text>
        <text x="217" y="63" text-anchor="middle" fill="#4C1D95" font-family="Arial,sans-serif" font-size="8.4" font-weight="900">STATE LIQUIDITY BID</text>
      </svg>`;
  }
}

export function renderMiniArt(artId: MiniStory['artId']): string {
  switch (artId) {
    case 'un-hunger':
      return `<svg viewBox="0 0 232 42" width="100%" height="42" xmlns="http://www.w3.org/2000/svg">
        <rect width="232" height="42" rx="3" fill="#FFFBEB" stroke="#FCD34D" stroke-width="1"/>
        <path d="M14 23 H58 C56 33 47 37 36 37 C25 37 16 33 14 23 Z" fill="#B45309"/>
        <polygon points="36,5 48,20 24,20" fill="#DC2626" stroke="#FFFFFF" stroke-width="1.2"/>
        <text x="36" y="18" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-size="10.5" font-weight="900">!</text>
        <rect x="68" y="5" width="157" height="32" rx="3" fill="#FFFFFF" stroke="#B45309" stroke-width="1.5"/>
        <text x="146" y="20.5" text-anchor="middle" fill="#991B1B" font-family="Arial,sans-serif" font-size="14" font-weight="900">16 HOTSPOTS</text>
        <text x="146" y="32" text-anchor="middle" fill="#0F172A" font-family="Arial,sans-serif" font-size="8.6" font-weight="900">UP FROM 13 · UN REPORT</text>
      </svg>`;

    case 'germany-budget':
      return `<svg viewBox="0 0 232 42" width="100%" height="42" xmlns="http://www.w3.org/2000/svg">
        <rect width="232" height="42" rx="3" fill="#EFF6FF" stroke="#93C5FD" stroke-width="1"/>
        <!-- Bundestag dome + German tricolor bar -->
        <path d="M16 33 H68 V24 H16 Z" fill="#1E3A8A"/>
        <path d="M26 24 A16 14 0 0 1 58 24 Z" fill="#3B82F6" stroke="#1E3A8A" stroke-width="1.3"/>
        <rect x="20" y="34" width="44" height="2.2" fill="#0F172A"/>
        <rect x="20" y="36.2" width="44" height="2.2" fill="#DC2626"/>
        <rect x="20" y="38.4" width="44" height="2.2" fill="#FACC15"/>
        <rect x="76" y="5" width="149" height="32" rx="3" fill="#FFFFFF" stroke="#1D4ED8" stroke-width="1.5"/>
        <text x="150" y="20.5" text-anchor="middle" fill="#0F172A" font-family="Arial,sans-serif" font-size="14.5" font-weight="900">€556B BUDGET</text>
        <text x="150" y="32" text-anchor="middle" fill="#1D4ED8" font-family="Arial,sans-serif" font-size="8.6" font-weight="900">BUNDESTAG 316-260 VOTE</text>
      </svg>`;

    case 'wallst-bf':
      return `<svg viewBox="0 0 232 42" width="100%" height="42" xmlns="http://www.w3.org/2000/svg">
        <rect width="232" height="42" rx="3" fill="#ECFDF5" stroke="#A7F3D0" stroke-width="1"/>
        <polyline points="10,33 25,27 40,30 55,17 69,20 84,8" fill="none" stroke="#059669" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <polygon points="85,7 76,8 84,16" fill="#059669"/>
        <rect x="94" y="5" width="131" height="32" rx="3" fill="#FFFFFF" stroke="#047857" stroke-width="1.5"/>
        <text x="159" y="20.5" text-anchor="middle" fill="#065F46" font-family="Arial,sans-serif" font-size="14.5" font-weight="900">$13.4B EST.</text>
        <text x="159" y="32" text-anchor="middle" fill="#0F172A" font-family="Arial,sans-serif" font-size="9.4" font-weight="900">WALL ST +1.6%</text>
      </svg>`;

    case 'mexico-dea':
      return `<svg viewBox="0 0 232 42" width="100%" height="42" xmlns="http://www.w3.org/2000/svg">
        <rect width="232" height="42" rx="3" fill="#FDF4FF" stroke="#E879F9" stroke-width="1"/>
        <!-- Diplomatic protest document + Mexico tricolor accent -->
        <rect x="12" y="7" width="44" height="28" rx="3" fill="#FFFFFF" stroke="#A21CAF" stroke-width="1.5"/>
        <rect x="12" y="7" width="14" height="6" rx="1" fill="#059669"/>
        <rect x="26" y="7" width="16" height="6" fill="#FFFFFF"/>
        <rect x="42" y="7" width="14" height="6" rx="1" fill="#DC2626"/>
        <line x1="18" y1="19" x2="50" y2="19" stroke="#334155" stroke-width="2"/>
        <line x1="18" y1="25" x2="44" y2="25" stroke="#64748B" stroke-width="1.8"/>
        <circle cx="62" cy="21" r="9.5" fill="#A21CAF" stroke="#FFFFFF" stroke-width="1.4"/>
        <text x="62" y="25" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-size="11.5" font-weight="900">!</text>
        <rect x="78" y="5" width="147" height="32" rx="3" fill="#FFFFFF" stroke="#A21CAF" stroke-width="1.5"/>
        <text x="151" y="20.5" text-anchor="middle" fill="#86198F" font-family="Arial,sans-serif" font-size="13.5" font-weight="900">US-MEXICO ROW</text>
        <text x="151" y="32" text-anchor="middle" fill="#0F172A" font-family="Arial,sans-serif" font-size="8.6" font-weight="900">DEA CARTEL TIP LINES</text>
      </svg>`;

    case 'kenya-court':
      return `<svg viewBox="0 0 232 42" width="100%" height="42" xmlns="http://www.w3.org/2000/svg">
        <rect width="232" height="42" rx="3" fill="#FFFBEB" stroke="#FCD34D" stroke-width="1"/>
        <rect x="16" y="31" width="52" height="5" rx="2" fill="#78350F"/>
        <g transform="translate(42,18) rotate(-32)">
          <rect x="-14" y="-7" width="28" height="12" rx="2.5" fill="#B45309" stroke="#78350F" stroke-width="1.3"/>
          <rect x="-2.5" y="5" width="5" height="16" rx="1.5" fill="#92400E"/>
        </g>
        <rect x="78" y="5" width="147" height="32" rx="3" fill="#FFFFFF" stroke="#B45309" stroke-width="1.5"/>
        <text x="151" y="20.5" text-anchor="middle" fill="#991B1B" font-family="Arial,sans-serif" font-size="14" font-weight="900">123 COUNTS</text>
        <text x="151" y="32" text-anchor="middle" fill="#0F172A" font-family="Arial,sans-serif" font-size="8.6" font-weight="900">GUILTY VERDICT · KENYA</text>
      </svg>`;

    case 'nvidia-sea':
      return `<svg viewBox="0 0 232 42" width="100%" height="42" xmlns="http://www.w3.org/2000/svg">
        <rect width="232" height="42" rx="3" fill="#ECFDF5" stroke="#A7F3D0" stroke-width="1"/>
        <rect x="14" y="8" width="26" height="26" rx="3" fill="#047857" stroke="#064E3B" stroke-width="1.4"/>
        <rect x="20.5" y="14.5" width="13" height="13" fill="#A7F3D0"/>
        <path d="M8 14 H14 M8 21 H14 M8 28 H14 M40 14 H46 M40 21 H46 M40 28 H46" stroke="#047857" stroke-width="1.8"/>
        <circle cx="61" cy="21" r="10" fill="#DC2626" stroke="#FFFFFF" stroke-width="1.5"/>
        <line x1="55" y1="21" x2="67" y2="21" stroke="#FFFFFF" stroke-width="3"/>
        <rect x="80" y="5" width="145" height="32" rx="3" fill="#FFFFFF" stroke="#047857" stroke-width="1.5"/>
        <text x="152" y="20.5" text-anchor="middle" fill="#065F46" font-family="Arial,sans-serif" font-size="13.8" font-weight="900">AI HALT · 4 SEA</text>
        <text x="152" y="32" text-anchor="middle" fill="#0F172A" font-family="Arial,sans-serif" font-size="8.6" font-weight="900">MY · SG · TH · ID</text>
      </svg>`;

    case 'nz-hung':
      return `<svg viewBox="0 0 232 42" width="100%" height="42" xmlns="http://www.w3.org/2000/svg">
        <rect width="232" height="42" rx="3" fill="#F0F9FF" stroke="#BAE6FD" stroke-width="1"/>
        <path d="M14,35 A32,32 0 0,1 46,8" fill="none" stroke="#0284C7" stroke-width="8"/>
        <path d="M46,8 A32,32 0 0,1 78,35" fill="none" stroke="#DC2626" stroke-width="8"/>
        <circle cx="46" cy="9" r="4.5" fill="#FACC15" stroke="#0F172A" stroke-width="1.3"/>
        <line x1="46" y1="3" x2="46" y2="37" stroke="#0F172A" stroke-dasharray="2.5 2" stroke-width="1.2"/>
        <rect x="88" y="5" width="137" height="32" rx="3" fill="#FFFFFF" stroke="#0369A1" stroke-width="1.5"/>
        <text x="156" y="20.5" text-anchor="middle" fill="#0369A1" font-family="Arial,sans-serif" font-size="14.5" font-weight="900">65 / 130 SEATS</text>
        <text x="156" y="32" text-anchor="middle" fill="#0F172A" font-family="Arial,sans-serif" font-size="8.8" font-weight="900">ONE SHORT OF 66</text>
      </svg>`;

    case 'india-labels':
      return `<svg viewBox="0 0 232 42" width="100%" height="42" xmlns="http://www.w3.org/2000/svg">
        <rect width="232" height="42" rx="3" fill="#FFF7ED" stroke="#FDBA74" stroke-width="1"/>
        <rect x="12" y="6" width="34" height="30" rx="3" fill="#FED7AA" stroke="#C2410C" stroke-width="1.4"/>
        <polygon points="29,10 40,31 18,31" fill="#DC2626" stroke="#FFFFFF" stroke-width="1.2"/>
        <text x="29" y="28" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-size="11.5" font-weight="900">!</text>
        <text x="64" y="17" text-anchor="middle" fill="#9A3412" font-family="Arial,sans-serif" font-size="8.4" font-weight="900">SUGAR</text>
        <text x="64" y="27" text-anchor="middle" fill="#9A3412" font-family="Arial,sans-serif" font-size="8.4" font-weight="900">FAT</text>
        <text x="64" y="37" text-anchor="middle" fill="#9A3412" font-family="Arial,sans-serif" font-size="8.4" font-weight="900">SALT</text>
        <rect x="84" y="5" width="141" height="32" rx="3" fill="#FFFFFF" stroke="#C2410C" stroke-width="1.5"/>
        <text x="154" y="20.5" text-anchor="middle" fill="#B91C1C" font-family="Arial,sans-serif" font-size="14" font-weight="900">RED LABELS</text>
        <text x="154" y="32" text-anchor="middle" fill="#0F172A" font-family="Arial,sans-serif" font-size="8.5" font-weight="900">10-WEEK COURT ORDER</text>
      </svg>`;
  }
}

export function renderWorldMap(): string {
  const pinned = [...HERO_STORIES, ...MINI_STORIES];

  const pinOffsets: Record<number, { dx: number; dy: number }> = {
    1: { dx: 8, dy: -2 },
    5: { dx: -8, dy: 4 },
    8: { dx: 6, dy: 4 },
  };

  const pinsMarkup = pinned
    .map((story) => {
      const reg = REGIONS[story.region];
      const off = pinOffsets[story.id] ?? { dx: 0, dy: 0 };
      const px = story.mapX + off.dx;
      const py = story.mapY + off.dy;
      const isHero = story.id <= 3;
      const r = isHero ? 8.6 : 7.2;
      const leader =
        off.dx !== 0 || off.dy !== 0
          ? `<line x1="${story.mapX}" y1="${story.mapY}" x2="${px}" y2="${py}" stroke="#0F172A" stroke-width="1" opacity="0.75"/>
             <circle cx="${story.mapX}" cy="${story.mapY}" r="1.5" fill="#0F172A"/>`
          : '';
      return `${leader}
        <g transform="translate(${px},${py})">
          <circle r="${r}" fill="${reg.color}" stroke="#FFFFFF" stroke-width="${isHero ? 1.8 : 1.3}"/>
          <text y="${isHero ? 3.2 : 2.7}" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-size="${isHero ? 8.8 : 7.8}" font-weight="900">${story.id}</text>
        </g>`;
    })
    .join('');

  return `<svg viewBox="0 0 364 176" width="100%" height="134" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="World news pin map">
    <defs>
      <linearGradient id="oceanGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#DCEAF7"/>
        <stop offset="50%" stop-color="#EBF3FA"/>
        <stop offset="100%" stop-color="#DCEAF7"/>
      </linearGradient>
    </defs>
    <rect x="0" y="0" width="364" height="176" fill="url(#oceanGrad)"/>
    <g stroke="#B8CCE0" stroke-width="0.55" stroke-dasharray="2 2">
      <line x1="0" y1="50" x2="364" y2="50"/>
      <line x1="0" y1="90" x2="364" y2="90" stroke="#94A3B8" stroke-dasharray="4 2"/>
      <line x1="0" y1="130" x2="364" y2="130"/>
      <line x1="90" y1="0" x2="90" y2="176"/>
      <line x1="180" y1="0" x2="180" y2="176"/>
      <line x1="270" y1="0" x2="270" y2="176"/>
    </g>
    <text x="5" y="88" fill="#475569" font-family="Arial,sans-serif" font-size="6.5" font-weight="800">0° EQ</text>
    <g fill="#D7D1C2" stroke="#788596" stroke-width="0.7" stroke-linejoin="round">
      <path d="M12,24 L30,20 L52,21 L76,20 L95,24 L108,22 L120,28 L126,37 L116,44 L107,49 L101,57 L97,62 L92,62 L89,67 L84,65 L78,66 L83,74 L91,78 L95,82 L88,83 L80,76 L73,68 L64,62 L57,53 L48,46 L42,38 L30,33 L16,30 Z"/>
      <path d="M97,68 L107,69 L105,71 L96,70 Z"/>
      <path d="M124,14 L147,13 L156,19 L146,29 L134,31 L126,24 Z"/>
      <path d="M97,81 L108,78 L119,80 L130,86 L143,94 L146,104 L140,115 L131,126 L121,137 L116,149 L110,148 L107,136 L105,120 L100,104 L95,91 Z"/>
      <path d="M167,49 L174,47 L177,42 L183,38 L188,33 L186,26 L195,21 L204,22 L201,31 L195,35 L204,35 L212,30 L216,38 L212,47 L203,49 L197,52 L193,49 L190,52 L185,48 L178,51 L170,52 Z"/>
      <path d="M172,34 L177,33 L179,40 L173,41 Z"/>
      <path d="M167,36 L171,36 L171,40 L167,40 Z"/>
      <path d="M169,56 L181,53 L194,54 L204,58 L213,58 L218,65 L224,74 L232,78 L228,87 L221,96 L218,107 L211,118 L202,126 L195,124 L192,112 L189,99 L186,91 L177,87 L166,82 L162,73 L165,64 Z"/>
      <path d="M224,105 L229,104 L228,116 L223,115 Z"/>
      <path d="M209,49 L217,45 L214,32 L219,24 L245,20 L278,19 L314,22 L344,27 L340,34 L326,38 L320,45 L311,48 L307,56 L301,62 L292,68 L286,76 L283,84 L278,80 L276,72 L268,68 L260,72 L255,83 L249,73 L244,64 L238,63 L233,69 L224,74 L217,67 L215,58 L209,54 Z"/>
      <path d="M258,83 L261,83 L260,86 L258,86 Z"/>
      <path d="M317,45 L324,42 L326,50 L319,56 L316,52 Z"/>
      <path d="M300,66 L303,66 L302,70 L299,69 Z"/>
      <path d="M301,74 L307,75 L307,84 L301,83 Z"/>
      <path d="M275,87 L283,93 L289,96 L280,95 L273,89 Z"/>
      <path d="M289,95 L303,96 L303,99 L288,98 Z"/>
      <path d="M292,88 L299,87 L300,93 L292,93 Z"/>
      <path d="M311,93 L325,95 L327,100 L312,98 Z"/>
      <path d="M294,109 L309,104 L321,106 L333,115 L331,128 L320,134 L308,131 L296,128 L292,118 Z"/>
      <path d="M324,136 L328,136 L327,140 L324,139 Z"/>
      <path d="M351,126 L356,125 L356,131 L352,131 Z"/>
      <path d="M347,133 L353,132 L351,139 L346,138 Z"/>
    </g>
    ${pinsMarkup}
  </svg>`;
}
