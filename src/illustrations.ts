import { HERO_STORIES, MINI_STORIES, REGIONS } from './data.ts';
import type { HeroStory, MiniStory } from './data.ts';

export function renderHeroArt(artId: HeroStory['artId']): string {
  switch (artId) {
    case 'eu-summit':
      return `<svg viewBox="0 0 310 74" width="100%" height="74" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="EU Summit Deadlock">
        <defs>
          <linearGradient id="euBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#0B1E49"/>
            <stop offset="100%" stop-color="#1E3A8A"/>
          </linearGradient>
        </defs>
        <rect width="310" height="74" rx="4" fill="url(#euBg)"/>
        <path d="M0 24H310 M0 50H310 M82 0V74 M228 0V74" stroke="#60A5FA" stroke-opacity="0.16" stroke-width="1"/>
        <!-- EU 12-star ring -->
        <g transform="translate(46,37)">
          <circle r="23" fill="#0F2557" stroke="#FACC15" stroke-width="1.2" stroke-dasharray="3 3"/>
          <circle cx="0" cy="-17" r="2.3" fill="#FACC15"/>
          <circle cx="12" cy="-12" r="2.3" fill="#FACC15"/>
          <circle cx="17" cy="0" r="2.3" fill="#FACC15"/>
          <circle cx="12" cy="12" r="2.3" fill="#FACC15"/>
          <circle cx="0" cy="17" r="2.3" fill="#FACC15"/>
          <circle cx="-12" cy="12" r="2.3" fill="#FACC15"/>
          <circle cx="-17" cy="0" r="2.3" fill="#FACC15"/>
          <circle cx="-12" cy="-12" r="2.3" fill="#FACC15"/>
          <text x="0" y="4.5" text-anchor="middle" fill="#FFFFFF" font-family="Georgia,serif" font-size="11.5" font-weight="800">EU 27</text>
        </g>
        <!-- Broken negotiation bridge -->
        <path d="M77 38 H123" stroke="#93C5FD" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M161 38 H194" stroke="#FDE047" stroke-width="3.2" stroke-linecap="round"/>
        <!-- Deadlock badge -->
        <circle cx="142" cy="36" r="15" fill="#DC2626" stroke="#FFFFFF" stroke-width="2"/>
        <path d="M136 30 L148 42 M148 30 L136 42" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round"/>
        <text x="142" y="64" text-anchor="middle" fill="#BFDBFE" font-family="system-ui,sans-serif" font-size="7.4" font-weight="800" letter-spacing="0.4">12+ HR DEADLOCK</text>
        <!-- Ukraine €45B card -->
        <rect x="196" y="10" width="104" height="54" rx="4" fill="#091533" stroke="#FACC15" stroke-width="1.5"/>
        <rect x="196" y="10" width="104" height="8" rx="2" fill="#2563EB"/>
        <rect x="196" y="18" width="104" height="6" fill="#FACC15"/>
        <text x="248" y="43" text-anchor="middle" fill="#FFFFFF" font-family="system-ui,sans-serif" font-size="19" font-weight="900">€45B</text>
        <text x="248" y="56.5" text-anchor="middle" fill="#FDE047" font-family="system-ui,sans-serif" font-size="7.6" font-weight="800" letter-spacing="0.4">STALLED · DEC 17–18</text>
      </svg>`;

    case 'pacific-archer':
      return `<svg viewBox="0 0 310 74" width="100%" height="74" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gulf of Oman Blockade Strike">
        <defs>
          <linearGradient id="seaBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#191628"/>
            <stop offset="56%" stop-color="#3F1D2B"/>
            <stop offset="57%" stop-color="#0C2D48"/>
            <stop offset="100%" stop-color="#061726"/>
          </linearGradient>
        </defs>
        <rect width="310" height="74" rx="4" fill="url(#seaBg)"/>
        <!-- Sea waves -->
        <path d="M0 49 Q15 46 30 49 T60 49 T90 49 T120 49 T150 49 T180 49 T210 49 T240 49 T270 49 T310 49" fill="none" stroke="#38BDF8" stroke-opacity="0.38" stroke-width="1.3"/>
        <path d="M0 61 Q20 58 40 61 T80 61 T120 61 T160 61 T200 61 T240 61 T280 61 T310 61" fill="none" stroke="#38BDF8" stroke-opacity="0.24" stroke-width="1.1"/>
        <!-- Blockade dashed line -->
        <line x1="170" y1="6" x2="170" y2="68" stroke="#F87171" stroke-width="1.6" stroke-dasharray="4 3"/>
        <text x="175" y="14.5" fill="#FCA5A5" font-family="system-ui,sans-serif" font-size="7.2" font-weight="800" letter-spacing="0.4">US BLOCKADE LINE</text>
        <!-- Bulk carrier hull -->
        <path d="M32 47 L154 47 L164 37 L122 37 L118 31 L64 31 L60 37 L32 37 Z" fill="#CBD5E1"/>
        <rect x="40" y="23" width="17" height="14" fill="#F8FAFC"/>
        <rect x="44" y="26" width="9" height="4.5" fill="#0F172A"/>
        <rect x="72" y="30" width="15" height="7" fill="#64748B"/>
        <rect x="92" y="30" width="15" height="7" fill="#64748B"/>
        <!-- Stern hit flash + targeting reticle -->
        <circle cx="38" cy="42" r="12" fill="#EF4444" fill-opacity="0.32" stroke="#EF4444" stroke-width="1.5"/>
        <path d="M38 27 V34 M38 50 V57 M23 42 H30 M46 42 H53" stroke="#FDE047" stroke-width="1.6"/>
        <polygon points="38,34 41,39 47,38 43,43 45,48 38,45 32,48 34,43 30,38 36,39" fill="#FACC15"/>
        <!-- Aircraft silhouette overhead -->
        <path d="M88 12 L106 16 L88 20 L92 16 Z" fill="#F8FAFC"/>
        <line x1="90" y1="17" x2="43" y2="39" stroke="#FDE047" stroke-width="1.2" stroke-dasharray="2.5 2"/>
        <!-- Callout box -->
        <rect x="192" y="21" width="108" height="43" rx="4" fill="#450A0A" stroke="#F87171" stroke-width="1.4"/>
        <text x="246" y="36.5" text-anchor="middle" fill="#FFFFFF" font-family="system-ui,sans-serif" font-size="13" font-weight="900">DISABLED</text>
        <text x="246" y="48.5" text-anchor="middle" fill="#FCA5A5" font-family="system-ui,sans-serif" font-size="7.4" font-weight="800">M/V PACIFIC ARCHER</text>
        <text x="246" y="58.5" text-anchor="middle" fill="#E2E8F0" font-family="system-ui,sans-serif" font-size="6.8" font-weight="700">STERN HIT · CREW SAFE</text>
      </svg>`;

    case 'cloud-one':
      return `<svg viewBox="0 0 310 74" width="100%" height="74" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="USAF Cloud One Cyber Breach">
        <defs>
          <linearGradient id="cybBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#052A2D"/>
            <stop offset="100%" stop-color="#0F172A"/>
          </linearGradient>
        </defs>
        <rect width="310" height="74" rx="4" fill="url(#cybBg)"/>
        <!-- Circuit traces -->
        <path d="M12 18 H56 L66 28 H94 M12 56 H62 L72 44 H94 M176 37 H196" fill="none" stroke="#14B8A6" stroke-opacity="0.5" stroke-width="1.5"/>
        <circle cx="12" cy="18" r="2.8" fill="#2DD4BF"/>
        <circle cx="12" cy="56" r="2.8" fill="#2DD4BF"/>
        <!-- USAF jet silhouette -->
        <path d="M22 37 L42 32 L46 22 L51 32 L67 34.5 L67 39.5 L51 42 L46 52 L42 42 Z" fill="#99F6E4"/>
        <!-- Breached Cloud icon -->
        <path d="M108 51 H164 C172 51 178 46 178 38 C178 31 173 26 166 25 C164 16 155 10 145 10 C134 10 125 17 123 26 C113 26 106 33 106 42 C106 47 108 51 108 51 Z" fill="#0F766E" stroke="#5EEAD4" stroke-width="1.8"/>
        <polygon points="146,16 134,35 144,35 138,52 155,31 145,31" fill="#EF4444" stroke="#FFFFFF" stroke-width="1.1"/>
        <text x="142" y="66" text-anchor="middle" fill="#99F6E4" font-family="monospace" font-size="8" font-weight="800">USAF CLOUD ONE</text>
        <!-- Callout box -->
        <rect x="194" y="12" width="106" height="50" rx="4" fill="#1E293B" stroke="#EF4444" stroke-width="1.5"/>
        <rect x="202" y="19" width="90" height="16" rx="2.5" fill="#DC2626"/>
        <text x="247" y="30.5" text-anchor="middle" fill="#FFFFFF" font-family="system-ui,sans-serif" font-size="10.5" font-weight="900" letter-spacing="0.5">BREACHED</text>
        <text x="247" y="45.5" text-anchor="middle" fill="#F8FAFC" font-family="system-ui,sans-serif" font-size="7.5" font-weight="800">TACTICAL &amp; LOGISTICS</text>
        <text x="247" y="55.5" text-anchor="middle" fill="#CBD5E1" font-family="system-ui,sans-serif" font-size="6.8" font-weight="700">MIGRATIONS DISRUPTED</text>
      </svg>`;
  }
}

export function renderMiniArt(artId: MiniStory['artId']): string {
  switch (artId) {
    case 'wallst-bf':
      return `<svg viewBox="0 0 184 44" width="100%" height="44" xmlns="http://www.w3.org/2000/svg">
        <rect width="184" height="44" rx="3" fill="#064E3B"/>
        <polyline points="8,35 28,29 44,32 64,19 82,22 100,9" fill="none" stroke="#34D399" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        <polygon points="100,9 92,9 100,17" fill="#34D399"/>
        <rect x="108" y="6" width="70" height="32" rx="3" fill="#022C22" stroke="#34D399" stroke-width="1.1"/>
        <text x="143" y="21" text-anchor="middle" fill="#FFFFFF" font-family="system-ui,sans-serif" font-size="12.5" font-weight="900">$13.4B</text>
        <text x="143" y="33" text-anchor="middle" fill="#6EE7B7" font-family="system-ui,sans-serif" font-size="7.2" font-weight="800">S&amp;P +1.60%</text>
      </svg>`;

    case 'nz-hung':
      return `<svg viewBox="0 0 184 44" width="100%" height="44" xmlns="http://www.w3.org/2000/svg">
        <rect width="184" height="44" rx="3" fill="#0C4A6E"/>
        <path d="M16,37 A32,32 0 0,1 48,8" fill="none" stroke="#38BDF8" stroke-width="8"/>
        <path d="M48,8 A32,32 0 0,1 80,37" fill="none" stroke="#F87171" stroke-width="8"/>
        <circle cx="48" cy="10" r="5" fill="#FACC15" stroke="#0C4A6E" stroke-width="1.2"/>
        <line x1="48" y1="4" x2="48" y2="39" stroke="#FFFFFF" stroke-dasharray="2 2" stroke-width="1"/>
        <rect x="90" y="6" width="88" height="32" rx="3" fill="#082F49" stroke="#FACC15" stroke-width="1.1"/>
        <text x="134" y="21" text-anchor="middle" fill="#FFFFFF" font-family="system-ui,sans-serif" font-size="12.5" font-weight="900">65 / 130</text>
        <text x="134" y="33" text-anchor="middle" fill="#FDE047" font-family="system-ui,sans-serif" font-size="7.1" font-weight="800">1 SHORT · HUNG</text>
      </svg>`;

    case 'kenya-cult':
      return `<svg viewBox="0 0 184 44" width="100%" height="44" xmlns="http://www.w3.org/2000/svg">
        <rect width="184" height="44" rx="3" fill="#451A03"/>
        <g transform="translate(36,21) rotate(-25)">
          <rect x="-13" y="-8" width="26" height="10" rx="2" fill="#F59E0B"/>
          <rect x="-2.2" y="2" width="4.4" height="18" rx="1" fill="#FDE68A"/>
        </g>
        <rect x="18" y="34" width="40" height="4.5" rx="1" fill="#B45309"/>
        <rect x="72" y="6" width="106" height="32" rx="3" fill="#291002" stroke="#F59E0B" stroke-width="1.1"/>
        <text x="125" y="21" text-anchor="middle" fill="#FFFFFF" font-family="system-ui,sans-serif" font-size="11.5" font-weight="900">GUILTY · 123</text>
        <text x="125" y="33" text-anchor="middle" fill="#FCD34D" font-family="system-ui,sans-serif" font-size="7" font-weight="800">SHAKAHOLA VERDICT</text>
      </svg>`;

    case 'nvidia-sea':
      return `<svg viewBox="0 0 184 44" width="100%" height="44" xmlns="http://www.w3.org/2000/svg">
        <rect width="184" height="44" rx="3" fill="#064E3B"/>
        <rect x="16" y="10" width="26" height="24" rx="2.5" fill="#10B981" stroke="#A7F3D0" stroke-width="1.4"/>
        <rect x="23" y="16" width="12" height="12" fill="#022C22"/>
        <path d="M10 15 H16 M10 22 H16 M10 29 H16 M42 15 H48 M42 22 H48 M42 29 H48" stroke="#A7F3D0" stroke-width="1.5"/>
        <circle cx="52" cy="22" r="10" fill="#DC2626" stroke="#FFFFFF" stroke-width="1.3"/>
        <line x1="46.5" y1="22" x2="57.5" y2="22" stroke="#FFFFFF" stroke-width="2.6"/>
        <rect x="68" y="6" width="110" height="32" rx="3" fill="#022C22" stroke="#34D399" stroke-width="1.1"/>
        <text x="123" y="21" text-anchor="middle" fill="#FFFFFF" font-family="system-ui,sans-serif" font-size="11.2" font-weight="900">HALT · 4 SEA</text>
        <text x="123" y="33" text-anchor="middle" fill="#6EE7B7" font-family="system-ui,sans-serif" font-size="7" font-weight="800">MY · SG · TH · ID</text>
      </svg>`;

    case 'kunar-blast':
      return `<svg viewBox="0 0 184 44" width="100%" height="44" xmlns="http://www.w3.org/2000/svg">
        <rect width="184" height="44" rx="3" fill="#431407"/>
        <rect x="11" y="20" width="34" height="17" fill="#FED7AA"/>
        <polygon points="8,20 28,9 48,20" fill="#EA580C"/>
        <rect x="24" y="26" width="8" height="11" fill="#7C2D12"/>
        <polygon points="57,12 60,19 68,17 63,23 69,29 60,28 57,35 54,28 46,29 52,23 47,17 55,19" fill="#EF4444" stroke="#FDE047" stroke-width="1.1"/>
        <rect x="74" y="6" width="104" height="32" rx="3" fill="#2A0C04" stroke="#FB923C" stroke-width="1.1"/>
        <text x="126" y="21" text-anchor="middle" fill="#FFFFFF" font-family="system-ui,sans-serif" font-size="11.2" font-weight="900">7 DEAD · ~100</text>
        <text x="126" y="33" text-anchor="middle" fill="#FDBA74" font-family="system-ui,sans-serif" font-size="6.9" font-weight="800">KUNAR SCHOOL BLAST</text>
      </svg>`;

    case 'korea-nll':
      return `<svg viewBox="0 0 184 44" width="100%" height="44" xmlns="http://www.w3.org/2000/svg">
        <rect width="184" height="44" rx="3" fill="#2E1065"/>
        <line x1="8" y1="22" x2="72" y2="22" stroke="#F87171" stroke-width="1.5" stroke-dasharray="4 2"/>
        <text x="10" y="15.5" fill="#C4B5FD" font-family="system-ui,sans-serif" font-size="7.4" font-weight="800">N ↑ 6 RETURN</text>
        <text x="10" y="35.5" fill="#93C5FD" font-family="system-ui,sans-serif" font-size="7.4" font-weight="800">S ↓ 1 DEFECTS</text>
        <rect x="76" y="6" width="102" height="32" rx="3" fill="#1E0B44" stroke="#A78BFA" stroke-width="1.1"/>
        <text x="127" y="21" text-anchor="middle" fill="#FFFFFF" font-family="system-ui,sans-serif" font-size="11" font-weight="900">6 REP. / 1 DEF.</text>
        <text x="127" y="33" text-anchor="middle" fill="#DDD6FE" font-family="system-ui,sans-serif" font-size="7" font-weight="800">EAST SEA · NLL</text>
      </svg>`;

    case 'venezuela-law':
      return `<svg viewBox="0 0 184 44" width="100%" height="44" xmlns="http://www.w3.org/2000/svg">
        <rect width="184" height="44" rx="3" fill="#4A044E"/>
        <rect x="14" y="8" width="34" height="28" rx="2.5" fill="#FAE8FF"/>
        <line x1="20" y1="15" x2="42" y2="15" stroke="#86198F" stroke-width="2.2"/>
        <line x1="20" y1="22" x2="42" y2="22" stroke="#86198F" stroke-width="2.2"/>
        <line x1="20" y1="29" x2="35" y2="29" stroke="#86198F" stroke-width="2.2"/>
        <line x1="11" y1="34" x2="51" y2="10" stroke="#EF4444" stroke-width="3"/>
        <rect x="60" y="6" width="118" height="32" rx="3" fill="#2E0231" stroke="#E879F9" stroke-width="1.1"/>
        <text x="119" y="21" text-anchor="middle" fill="#FFFFFF" font-family="system-ui,sans-serif" font-size="10.8" font-weight="900">2024 BAN REPEAL</text>
        <text x="119" y="33" text-anchor="middle" fill="#F5D0FE" font-family="system-ui,sans-serif" font-size="7" font-weight="800">CARACAS ASSEMBLY</text>
      </svg>`;

    case 'algeria-eu':
      return `<svg viewBox="0 0 184 44" width="100%" height="44" xmlns="http://www.w3.org/2000/svg">
        <rect width="184" height="44" rx="3" fill="#451A03"/>
        <rect x="13" y="8" width="17" height="29" rx="1.5" fill="#F59E0B"/>
        <text x="21.5" y="26" text-anchor="middle" fill="#1C1917" font-family="system-ui,sans-serif" font-size="7.4" font-weight="900">$1T</text>
        <rect x="37" y="28" width="17" height="9" rx="1.5" fill="#60A5FA"/>
        <text x="45.5" y="24" text-anchor="middle" fill="#BFDBFE" font-family="system-ui,sans-serif" font-size="6.8" font-weight="800">$15B</text>
        <rect x="62" y="6" width="116" height="32" rx="3" fill="#291002" stroke="#FBBF24" stroke-width="1.1"/>
        <text x="120" y="21" text-anchor="middle" fill="#FFFFFF" font-family="system-ui,sans-serif" font-size="11.2" font-weight="900">$1T vs $15B</text>
        <text x="120" y="33" text-anchor="middle" fill="#FDE68A" font-family="system-ui,sans-serif" font-size="7" font-weight="800">ALGERIA–EU PACT</text>
      </svg>`;

    case 'who-measles':
      return `<svg viewBox="0 0 184 44" width="100%" height="44" xmlns="http://www.w3.org/2000/svg">
        <rect width="184" height="44" rx="3" fill="#1E293B"/>
        <path d="M29 7 L46 12 V24 C46 32 37.5 37 29 39 C20.5 37 12 32 12 24 V12 Z" fill="#DC2626" stroke="#FCA5A5" stroke-width="1.3"/>
        <rect x="26.5" y="15" width="5" height="14" fill="#FFFFFF"/>
        <rect x="22" y="19.5" width="14" height="5" fill="#FFFFFF"/>
        <rect x="56" y="6" width="122" height="32" rx="3" fill="#0F172A" stroke="#F87171" stroke-width="1.1"/>
        <text x="117" y="21" text-anchor="middle" fill="#FFFFFF" font-family="system-ui,sans-serif" font-size="10.8" font-weight="900">STATUS REVOKED</text>
        <text x="117" y="33" text-anchor="middle" fill="#FCA5A5" font-family="system-ui,sans-serif" font-size="6.9" font-weight="800">US · MEXICO · BOLIVIA</text>
      </svg>`;

    case 'f1-qatar':
      return `<svg viewBox="0 0 184 44" width="100%" height="44" xmlns="http://www.w3.org/2000/svg">
        <rect width="184" height="44" rx="3" fill="#0F172A"/>
        <g transform="translate(9,8)">
          <rect x="0" y="0" width="7" height="7" fill="#FFFFFF"/>
          <rect x="7" y="0" width="7" height="7" fill="#334155"/>
          <rect x="14" y="0" width="7" height="7" fill="#FFFFFF"/>
          <rect x="0" y="7" width="7" height="7" fill="#334155"/>
          <rect x="7" y="7" width="7" height="7" fill="#FFFFFF"/>
          <rect x="14" y="7" width="7" height="7" fill="#334155"/>
          <rect x="0" y="14" width="7" height="7" fill="#FFFFFF"/>
          <rect x="7" y="14" width="7" height="7" fill="#334155"/>
          <rect x="14" y="14" width="7" height="7" fill="#FFFFFF"/>
          <rect x="0" y="21" width="7" height="7" fill="#334155"/>
          <rect x="7" y="21" width="7" height="7" fill="#FFFFFF"/>
          <rect x="14" y="21" width="7" height="7" fill="#334155"/>
        </g>
        <line x1="35" y1="17" x2="55" y2="17" stroke="#2DD4BF" stroke-width="2.4" stroke-linecap="round"/>
        <line x1="39" y1="26" x2="57" y2="26" stroke="#38BDF8" stroke-width="2.4" stroke-linecap="round"/>
        <rect x="62" y="6" width="116" height="32" rx="3" fill="#1E293B" stroke="#2DD4BF" stroke-width="1.1"/>
        <text x="120" y="21" text-anchor="middle" fill="#FFFFFF" font-family="system-ui,sans-serif" font-size="11.2" font-weight="900">P1 FP1 &amp; FP2</text>
        <text x="120" y="33" text-anchor="middle" fill="#5EEAD4" font-family="system-ui,sans-serif" font-size="6.9" font-weight="800">QATAR F1 · NBA CUP</text>
      </svg>`;
  }
}

export function renderWorldMap(): string {
  const pinned = [...HERO_STORIES, ...MINI_STORIES];

  // Clean non-overlapping offsets for geographically dense clusters
  const pinOffsets: Record<number, { dx: number; dy: number }> = {
    1: { dx: -10, dy: -8 }, // Brussels
    12: { dx: 11, dy: -2 }, // Geneva
    11: { dx: -6, dy: 9 }, // Algiers
    3: { dx: -9, dy: 7 }, // Washington
    4: { dx: 9, dy: -6 }, // New York
    2: { dx: 9, dy: 7 }, // Gulf of Oman
    13: { dx: -10, dy: -6 }, // Lusail, Qatar
  };

  const pinsMarkup = pinned
    .map((story) => {
      const reg = REGIONS[story.region];
      const off = pinOffsets[story.id] ?? { dx: 0, dy: 0 };
      const px = story.mapX + off.dx;
      const py = story.mapY + off.dy;
      const isHero = story.id <= 3;
      const r = isHero ? 7.6 : 6.2;
      const leader =
        off.dx !== 0 || off.dy !== 0
          ? `<line x1="${story.mapX}" y1="${story.mapY}" x2="${px}" y2="${py}" stroke="#0F172A" stroke-width="0.95" opacity="0.72"/>
             <circle cx="${story.mapX}" cy="${story.mapY}" r="1.4" fill="#0F172A"/>`
          : '';
      return `${leader}
        <g transform="translate(${px},${py})">
          <circle r="${r}" fill="${reg.color}" stroke="#FFFFFF" stroke-width="${isHero ? 1.7 : 1.2}"/>
          <text y="${isHero ? 2.9 : 2.5}" text-anchor="middle" fill="#FFFFFF" font-family="system-ui,sans-serif" font-size="${isHero ? 7.6 : 6.8}" font-weight="900">${story.id}</text>
        </g>`;
    })
    .join('');

  return `<svg viewBox="0 0 364 176" width="100%" height="162" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="World news pin map">
    <defs>
      <linearGradient id="oceanGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#DCEAF7"/>
        <stop offset="50%" stop-color="#EBF3FA"/>
        <stop offset="100%" stop-color="#DCEAF7"/>
      </linearGradient>
    </defs>
    <rect x="0" y="0" width="364" height="176" fill="url(#oceanGrad)"/>
    <!-- Equator & subtle graticule -->
    <g stroke="#B8CCE0" stroke-width="0.55" stroke-dasharray="2 2">
      <line x1="0" y1="50" x2="364" y2="50"/>
      <line x1="0" y1="90" x2="364" y2="90" stroke="#94A3B8" stroke-dasharray="4 2"/>
      <line x1="0" y1="130" x2="364" y2="130"/>
      <line x1="90" y1="0" x2="90" y2="176"/>
      <line x1="180" y1="0" x2="180" y2="176"/>
      <line x1="270" y1="0" x2="270" y2="176"/>
    </g>
    <text x="5" y="88" fill="#64748B" font-family="system-ui,sans-serif" font-size="5.5" font-weight="700">0° EQ</text>
    <!-- Crisp cartographic landmasses -->
    <g fill="#D7D1C2" stroke="#8C96A4" stroke-width="0.65" stroke-linejoin="round">
      <!-- North & Central America -->
      <path d="M12,24 L30,20 L52,21 L76,20 L95,24 L108,22 L120,28 L126,37 L116,44 L107,49 L101,57 L97,62 L92,62 L89,67 L84,65 L78,66 L83,74 L91,78 L95,82 L88,83 L80,76 L73,68 L64,62 L57,53 L48,46 L42,38 L30,33 L16,30 Z"/>
      <!-- Cuba / Hispaniola -->
      <path d="M97,68 L107,69 L105,71 L96,70 Z"/>
      <!-- Greenland -->
      <path d="M124,14 L147,13 L156,19 L146,29 L134,31 L126,24 Z"/>
      <!-- South America -->
      <path d="M97,81 L108,78 L119,80 L130,86 L143,94 L146,104 L140,115 L131,126 L121,137 L116,149 L110,148 L107,136 L105,120 L100,104 L95,91 Z"/>
      <!-- Continental Europe + Scandinavia + Iberia + Italy -->
      <path d="M167,49 L174,47 L177,42 L183,38 L188,33 L186,26 L195,21 L204,22 L201,31 L195,35 L204,35 L212,30 L216,38 L212,47 L203,49 L197,52 L193,49 L190,52 L185,48 L178,51 L170,52 Z"/>
      <!-- UK & Ireland -->
      <path d="M172,34 L177,33 L179,40 L173,41 Z"/>
      <path d="M167,36 L171,36 L171,40 L167,40 Z"/>
      <!-- Africa -->
      <path d="M169,56 L181,53 L194,54 L204,58 L213,58 L218,65 L224,74 L232,78 L228,87 L221,96 L218,107 L211,118 L202,126 L195,124 L192,112 L189,99 L186,91 L177,87 L166,82 L162,73 L165,64 Z"/>
      <!-- Madagascar -->
      <path d="M224,105 L229,104 L228,116 L223,115 Z"/>
      <!-- Arabian Peninsula + Asia -->
      <path d="M209,49 L217,45 L214,32 L219,24 L245,20 L278,19 L314,22 L344,27 L340,34 L326,38 L320,45 L311,48 L307,56 L301,62 L292,68 L286,76 L283,84 L278,80 L276,72 L268,68 L260,72 L255,83 L249,73 L244,64 L238,63 L233,69 L224,74 L217,67 L215,58 L209,54 Z"/>
      <!-- Sri Lanka -->
      <path d="M258,83 L261,83 L260,86 L258,86 Z"/>
      <!-- Japan -->
      <path d="M317,45 L324,42 L326,50 L319,56 L316,52 Z"/>
      <!-- Taiwan & Philippines -->
      <path d="M300,66 L303,66 L302,70 L299,69 Z"/>
      <path d="M301,74 L307,75 L307,84 L301,83 Z"/>
      <!-- Indonesia archipelago -->
      <path d="M275,87 L283,93 L289,96 L280,95 L273,89 Z"/>
      <path d="M289,95 L303,96 L303,99 L288,98 Z"/>
      <path d="M292,88 L299,87 L300,93 L292,93 Z"/>
      <path d="M311,93 L325,95 L327,100 L312,98 Z"/>
      <!-- Australia -->
      <path d="M294,109 L309,104 L321,106 L333,115 L331,128 L320,134 L308,131 L296,128 L292,118 Z"/>
      <!-- Tasmania -->
      <path d="M324,136 L328,136 L327,140 L324,139 Z"/>
      <!-- New Zealand (North & South Islands) -->
      <path d="M351,126 L356,125 L356,131 L352,131 Z"/>
      <path d="M347,133 L353,132 L351,139 L346,138 Z"/>
    </g>
    <!-- Pins 1-13 -->
    ${pinsMarkup}
  </svg>`;
}
