export type RegionCode =
  | 'EUR'
  | 'MEA'
  | 'NAM'
  | 'AFR'
  | 'SEA'
  | 'SAS'
  | 'EAS'
  | 'OCE'
  | 'LAT'
  | 'GLB';

export type CertaintyLevel = 'OFFICIAL' | 'CONFIRMED' | 'REPORTED' | 'CLAIM';

export interface RegionMeta {
  code: RegionCode;
  name: string;
  short: string;
  color: string;
  tint: string;
}

export interface HeroStory {
  id: number;
  region: RegionCode;
  beat: string;
  location: string;
  headline: string;
  summary: string;
  whyItMatters: string;
  source: string;
  status: CertaintyLevel;
  artId: 'eu-summit' | 'pacific-archer' | 'cloud-one';
  mapX: number;
  mapY: number;
}

export interface MiniStory {
  id: number;
  region: RegionCode;
  beat: string;
  location: string;
  headline: string;
  fact: string;
  source: string;
  status: CertaintyLevel;
  artId:
    | 'wallst-bf'
    | 'nz-hung'
    | 'kenya-cult'
    | 'nvidia-sea'
    | 'kunar-blast'
    | 'korea-nll'
    | 'venezuela-law'
    | 'algeria-eu'
    | 'who-measles'
    | 'f1-qatar';
  mapX: number;
  mapY: number;
}

export interface BriefStory {
  id: number;
  region: RegionCode;
  beat: string;
  location: string;
  headline: string;
  fact: string;
  source: string;
  status: CertaintyLevel;
}

export interface UtcMilestone {
  time: string;
  place: string;
  label: string;
  region: RegionCode;
}

export const REGIONS: Record<RegionCode, RegionMeta> = {
  EUR: { code: 'EUR', name: 'Europe', short: 'EUR', color: '#1D4ED8', tint: '#EFF6FF' },
  MEA: { code: 'MEA', name: 'Middle East', short: 'MEA', color: '#B91C1C', tint: '#FEF2F2' },
  NAM: { code: 'NAM', name: 'N. America', short: 'NAM', color: '#0F766E', tint: '#F0FDFA' },
  AFR: { code: 'AFR', name: 'Africa', short: 'AFR', color: '#B45309', tint: '#FFFBEB' },
  SEA: { code: 'SEA', name: 'SE Asia', short: 'SEA', color: '#047857', tint: '#ECFDF5' },
  SAS: { code: 'SAS', name: 'South Asia', short: 'SAS', color: '#C2410C', tint: '#FFF7ED' },
  EAS: { code: 'EAS', name: 'East Asia', short: 'EAS', color: '#6D28D9', tint: '#F5F3FF' },
  OCE: { code: 'OCE', name: 'Oceania', short: 'OCE', color: '#0369A1', tint: '#F0F9FF' },
  LAT: { code: 'LAT', name: 'Latin America', short: 'LAT', color: '#A21CAF', tint: '#FDF4FF' },
  GLB: { code: 'GLB', name: 'Global', short: 'GLB', color: '#334155', tint: '#F8FAFC' },
};

export const REGION_ORDER: RegionCode[] = [
  'EUR',
  'MEA',
  'NAM',
  'AFR',
  'SEA',
  'SAS',
  'EAS',
  'OCE',
  'LAT',
  'GLB',
];

export const CERTAINTY_META: Record<
  CertaintyLevel,
  { label: string; bg: string; fg: string; desc: string }
> = {
  OFFICIAL: {
    label: 'OFFICIAL',
    bg: '#1E3A8A',
    fg: '#FFFFFF',
    desc: 'Gov / court / UN / military record',
  },
  CONFIRMED: {
    label: 'CONFIRMED',
    bg: '#065F46',
    fg: '#FFFFFF',
    desc: 'Multi-wire corroborated facts',
  },
  REPORTED: {
    label: 'REPORTED',
    bg: '#92400E',
    fg: '#FFFFFF',
    desc: 'Named outlet / think-tank scoop',
  },
  CLAIM: {
    label: 'CLAIM',
    bg: '#991B1B',
    fg: '#FFFFFF',
    desc: 'Single-party claim, unverified',
  },
};

// Map coordinates on 360x180 equirectangular projection: x = (lon + 180), y = (90 - lat)
export const HERO_STORIES: HeroStory[] = [
  {
    id: 1,
    region: 'EUR',
    beat: 'Diplomacy',
    location: 'Brussels',
    headline: 'EU Summit Collapses; €45B Ukraine Loan Stalled',
    summary:
      'After 12+ hrs of deadlock ending early Fri 27 Nov, EU leaders failed to agree on the 2028–34 budget or €45B Ukraine aid for 2027, scrapping Day 2.',
    whyItMatters:
      'Leaves Kyiv facing a 2027 financing gap until EU leaders reconvene Dec 17–18.',
    source: 'PBS / Al Jazeera',
    status: 'CONFIRMED',
    artId: 'eu-summit',
    mapX: 184,
    mapY: 39,
  },
  {
    id: 2,
    region: 'MEA',
    beat: 'Maritime Defense',
    location: 'Gulf of Oman',
    headline: 'US Confirms Strike Disabling Blockade Ship Off Iran',
    summary:
      'CENTCOM confirmed a US aircraft fired on the stern of Palau-flagged M/V Pacific Archer after it tried to breach the Iran port blockade; crew unharmed.',
    whyItMatters:
      'First merchant vessel disabled by US fire since Tehran vowed to defy the blockade.',
    source: 'CENTCOM / AP',
    status: 'OFFICIAL',
    artId: 'pacific-archer',
    mapX: 238,
    mapY: 65,
  },
  {
    id: 3,
    region: 'NAM',
    beat: 'Cybersecurity',
    location: 'Washington',
    headline: 'Hackers Breach US Air Force Cloud One Platform',
    summary:
      'Reuters revealed an intrusion into USAF’s flagship tactical and logistics cloud discovered during a system upgrade, disrupting cloud migrations.',
    whyItMatters:
      'Exposes critical US defense logistics systems amid escalating state cyber threats.',
    source: 'Reuters / AF Times',
    status: 'REPORTED',
    artId: 'cloud-one',
    mapX: 103,
    mapY: 51,
  },
];

export const MINI_STORIES: MiniStory[] = [
  {
    id: 4,
    region: 'NAM',
    beat: 'Markets & Retail',
    location: 'New York',
    headline: 'Wall St Surges; Black Friday Hits $13B+',
    fact: 'S&P +1.60% (7,297), Nasdaq +2.31%; Adobe sees $13.0–13.4B.',
    source: 'WashPost / Adobe',
    status: 'CONFIRMED',
    artId: 'wallst-bf',
    mapX: 106,
    mapY: 49,
  },
  {
    id: 5,
    region: 'OCE',
    beat: 'Elections',
    location: 'Wellington',
    headline: 'NZ Final Count Yields Hung Parliament',
    fact: 'Luxon bloc ends at 65/130 seats; Opportunity (7) kingmaker.',
    source: 'Guardian / CNA',
    status: 'OFFICIAL',
    artId: 'nz-hung',
    mapX: 354,
    mapY: 131,
  },
  {
    id: 6,
    region: 'AFR',
    beat: 'Justice',
    location: 'Mombasa',
    headline: 'Kenya Convicts Cult Leader Over 123 Deaths',
    fact: 'Court finds Paul Mackenzie guilty of Shakahola manslaughter.',
    source: 'WSLS / Court',
    status: 'OFFICIAL',
    artId: 'kenya-cult',
    mapX: 220,
    mapY: 94,
  },
  {
    id: 7,
    region: 'SEA',
    beat: 'Tech & AI',
    location: 'Singapore / KL',
    headline: 'Nvidia Halts AI Server Shipments to 4 SEA States',
    fact: 'Dell & Supermicro pause MY, SG, TH & ID orders on US rules.',
    source: 'FT / TechCrunch',
    status: 'REPORTED',
    artId: 'nvidia-sea',
    mapX: 284,
    mapY: 89,
  },
  {
    id: 8,
    region: 'SAS',
    beat: 'Disasters',
    location: 'Kunar, AFG',
    headline: 'Mining Depot Blast Near Afghan School Kills 7',
    fact: 'Explosion near Asadabad middle school injures ~100 pupils.',
    source: 'CNN / Amu TV',
    status: 'REPORTED',
    artId: 'kunar-blast',
    mapX: 251,
    mapY: 55,
  },
  {
    id: 9,
    region: 'EAS',
    beat: 'Diplomacy',
    location: 'East Sea / NLL',
    headline: 'S. Korea Repatriates 6 N. Korean Crew; 1 Defects',
    fact: 'Rescued off Ulleungdo; 6 return across NLL via UN Command.',
    source: 'Japan Times',
    status: 'OFFICIAL',
    artId: 'korea-nll',
    mapX: 311,
    mapY: 52,
  },
  {
    id: 10,
    region: 'LAT',
    beat: 'Governance',
    location: 'Caracas',
    headline: 'Venezuela to Repeal 2024 Opposition Ban',
    fact: 'Assembly chief Jorge Rodríguez moves to scrap office-ban law.',
    source: 'Al Jazeera',
    status: 'OFFICIAL',
    artId: 'venezuela-law',
    mapX: 113,
    mapY: 80,
  },
  {
    id: 11,
    region: 'AFR',
    beat: 'Trade Policy',
    location: 'Algiers',
    headline: 'Algeria Demands Overhaul of $1T EU Trade Pact',
    fact: 'FM Attaf cites $1T trade since 2005 vs $15B EU investment.',
    source: 'APS / Xinhua',
    status: 'OFFICIAL',
    artId: 'algeria-eu',
    mapX: 183,
    mapY: 53,
  },
  {
    id: 12,
    region: 'GLB',
    beat: 'Public Health',
    location: 'Geneva / WHO',
    headline: 'WHO Strips US, Mexico, Bolivia Measles Status',
    fact: 'Three nations lose elimination status after renewed outbreaks.',
    source: 'WHO / Global',
    status: 'OFFICIAL',
    artId: 'who-measles',
    mapX: 186,
    mapY: 44,
  },
  {
    id: 13,
    region: 'GLB',
    beat: 'Sports',
    location: 'Lusail, Qatar',
    headline: 'F1 Champ Antonelli Sweeps Qatar Practice',
    fact: 'Tops FP1 & FP2; Spurs & Hawks clinch NBA Cup knockouts.',
    source: 'F1 / CBS Sports',
    status: 'OFFICIAL',
    artId: 'f1-qatar',
    mapX: 231,
    mapY: 64,
  },
];

export const BRIEF_STORIES: BriefStory[] = [
  {
    id: 14,
    region: 'EUR',
    beat: 'Defense',
    location: 'London',
    headline: 'UK MoD contacts 100,000 reserve veterans',
    fact: 'Largest Cold War-era readiness check ahead of NATO drills.',
    source: 'CNA',
    status: 'OFFICIAL',
  },
  {
    id: 15,
    region: 'EUR',
    beat: 'Security',
    location: 'London / EU',
    headline: 'IISS: Russian sabotage in Europe rose 16%',
    fact: 'Warns explosive plots on rail & grids risk mass casualties.',
    source: 'Guardian / IISS',
    status: 'REPORTED',
  },
  {
    id: 16,
    region: 'EUR',
    beat: 'Defense Tech',
    location: 'Kyiv',
    headline: 'Ukraine claims Blysk laser downed jet drone',
    fact: 'Brave1 cites 4kW combat first; not ready for mass rollout.',
    source: 'Brave1 / Guard.',
    status: 'CLAIM',
  },
  {
    id: 17,
    region: 'EUR',
    beat: 'Geopolitics',
    location: 'Kyiv',
    headline: 'Zelenskyy slams calling Putin a "friend"',
    fact: 'Urges US pressure on Moscow ahead of winter grid attacks.',
    source: 'Guardian / MPR',
    status: 'OFFICIAL',
  },
  {
    id: 18,
    region: 'MEA',
    beat: 'Humanitarian Law',
    location: 'Gaza City',
    headline: 'Israeli strike kills 2 MSF clinic guards',
    fact: 'Near Shifa Hospital; MSF outraged, IDF alleges Hamas link.',
    source: 'TOI / AJ',
    status: 'CONFIRMED',
  },
  {
    id: 19,
    region: 'MEA',
    beat: 'Diplomacy',
    location: 'Kuwait City',
    headline: 'Kuwait summons Iran envoy over drone hit',
    fact: 'Protests fatal strike on 2 Italian techs; Tehran denies role.',
    source: "L'Orient",
    status: 'OFFICIAL',
  },
  {
    id: 20,
    region: 'MEA',
    beat: 'Peacekeeping',
    location: 'Beirut',
    headline: 'Lebanon proposes 2027 UNIFIL extension',
    fact: 'PM Salam seeks demining & escort role during drawdown.',
    source: "L'Orient / ITV",
    status: 'OFFICIAL',
  },
  {
    id: 21,
    region: 'MEA',
    beat: 'Civil Society',
    location: 'Damascus',
    headline: 'Syria opens "Liberation Season 2026"',
    fact: 'Marks 2nd anniversary of offensive that toppled Assad.',
    source: 'New Arab',
    status: 'CONFIRMED',
  },
  {
    id: 22,
    region: 'NAM',
    beat: 'AI Litigation',
    location: 'California',
    headline: 'OpenAI countersues Apple over AI secrets',
    fact: 'Federal filing alleges trade-secret theft & talent trapping.',
    source: 'Guardian / AJ',
    status: 'CONFIRMED',
  },
  {
    id: 23,
    region: 'NAM',
    beat: 'Diplomacy',
    location: 'Mexico City',
    headline: 'Mexico protests US DEA cartel tip lines',
    fact: 'Pres. Sheinbaum files note calling tip lines "interference".',
    source: 'CBS / MND',
    status: 'OFFICIAL',
  },
  {
    id: 24,
    region: 'NAM',
    beat: 'Civil Protests',
    location: 'San Juan, PR',
    headline: 'Thousands march in Puerto Rico Outrage Day',
    fact: 'Protesters rally over record power rates & living costs.',
    source: 'Al Jazeera',
    status: 'CONFIRMED',
  },
  {
    id: 25,
    region: 'NAM',
    beat: 'Labor Rights',
    location: 'Delta, BC',
    headline: 'Amazon enters 1st union Black Friday in N.A.',
    fact: 'Unifor Local 114 contract covers BC fulfillment hub peak.',
    source: 'Newswire CA',
    status: 'OFFICIAL',
  },
  {
    id: 26,
    region: 'GLB',
    beat: 'Commodities',
    location: 'London / NY',
    headline: 'Gold jumps +2.9% past $3,660/oz',
    fact: 'Rebounds off 15-mo low; LSEG logs $30.57B US equity outflow.',
    source: 'Equiti / LSEG',
    status: 'CONFIRMED',
  },
  {
    id: 27,
    region: 'AFR',
    beat: 'Biotech',
    location: 'Entebbe',
    headline: "Uganda starts Africa's 1st Ebola mRNA trial",
    fact: 'UVRI & Moderna launch Phase I mRNA-1469 Bundibugyo study.',
    source: 'UVRI / Xinhua',
    status: 'OFFICIAL',
  },
  {
    id: 28,
    region: 'AFR',
    beat: 'Defense',
    location: 'Kampala / DRC',
    headline: 'Uganda to pull troops from Lubero in 2 wks',
    fact: 'UPDF to hand eastern DRC town to Congolese army amid rift.',
    source: 'Anadolu',
    status: 'OFFICIAL',
  },
  {
    id: 29,
    region: 'AFR',
    beat: 'Policing',
    location: 'Tshwane, ZA',
    headline: 'S. Africa launches Festive Crime Operation',
    fact: 'SAPS & Home Affairs target violent crime & illegal firearms.',
    source: 'SABC News',
    status: 'OFFICIAL',
  },
  {
    id: 30,
    region: 'AFR',
    beat: 'Elections',
    location: 'Algiers',
    headline: 'Early voting opens in Algeria deep south',
    fact: 'Nomads vote ahead of Nov 28 local polls; Saidal–GSK MOU.',
    source: 'APS',
    status: 'OFFICIAL',
  },
  {
    id: 31,
    region: 'SAS',
    beat: 'Consumer Law',
    location: 'New Delhi',
    headline: 'India top court orders red junk-food labels',
    fact: 'Gives FSSAI 10 wks to draft high-fat, sugar & salt warnings.',
    source: 'Econ. Times',
    status: 'OFFICIAL',
  },
  {
    id: 32,
    region: 'SAS',
    beat: 'Security',
    location: 'Dhaka',
    headline: 'Bangladesh deploys 100+ BGB border platoons',
    fact: 'Security surges over Awami League shutdowns & Hasina bid.',
    source: 'The Hindu',
    status: 'CONFIRMED',
  },
  {
    id: 33,
    region: 'SAS',
    beat: 'Space',
    location: 'Islamabad',
    headline: 'Pakistan PM calls astronaut on Tiangong',
    fact: 'Shehbaz Sharif speaks live with M. Zeeshan Ali in orbit.',
    source: 'AzerNews',
    status: 'OFFICIAL',
  },
  {
    id: 34,
    region: 'SEA',
    beat: 'Energy Policy',
    location: 'Jakarta',
    headline: 'Indonesia weighs 1st fuel hike in 5 years',
    fact: 'Reuters: subsidy bill nears 500T IDR ($27.2B); no decision.',
    source: 'Reuters',
    status: 'REPORTED',
  },
  {
    id: 35,
    region: 'SEA',
    beat: 'Central Banking',
    location: 'Jakarta',
    headline: 'Prabowo addresses Bank Indonesia meeting',
    fact: 'Backs stock-rigging crackdown & tighter state procurement.',
    source: 'Antara',
    status: 'OFFICIAL',
  },
  {
    id: 36,
    region: 'SEA',
    beat: 'Environment',
    location: 'Hanoi / Bangkok',
    headline: 'Mekong leaders arrive; Kok river clean pact',
    fact: 'CLMV/ACMECS delegations land; Thai–Myanmar runoff plan.',
    source: 'VOV / CNA',
    status: 'OFFICIAL',
  },
  {
    id: 37,
    region: 'EAS',
    beat: 'Trade Policy',
    location: 'Tokyo',
    headline: 'Japan calls US 15% Sec. 301 draft regrettable',
    fact: 'Gov’t panel also reviews strict compliance rules for big AI.',
    source: 'Tokyo Brief',
    status: 'OFFICIAL',
  },
  {
    id: 38,
    region: 'EAS',
    beat: 'Elections',
    location: 'Taipei',
    headline: 'Taiwan hits midnight rally cutoff for polls',
    fact: 'Campaign ends before Nov 28 "9-in-1" votes amid PLA drills.',
    source: 'CSIS / AsiaNews',
    status: 'CONFIRMED',
  },
  {
    id: 39,
    region: 'OCE',
    beat: 'Energy Policy',
    location: 'Canberra',
    headline: 'Australia passes 20% domestic gas reserve',
    fact: 'Parliament mandates LNG exporters set aside gas from 2028.',
    source: 'MLQ / Parl.',
    status: 'OFFICIAL',
  },
  {
    id: 40,
    region: 'LAT',
    beat: 'Labor Rights',
    location: 'Lima',
    headline: '15-nation ILO living-wage summit closes',
    fact: 'Regional wage frameworks adopted Nov 27 via social dialogue.',
    source: 'ILO',
    status: 'OFFICIAL',
  },
  {
    id: 41,
    region: 'OCE',
    beat: 'Defense',
    location: 'Suva / Canberra',
    headline: 'Australia–Fiji Vuvale defence pact in force',
    fact: 'Mutual Pacific security alliance enters force Fri 27 Nov.',
    source: 'Islands Bus.',
    status: 'OFFICIAL',
  },
];

export const UTC_TIMELINE: UtcMilestone[] = [
  { time: '01:00', place: 'Brussels / NZ', label: 'EU talks collapse; NZ 65/130', region: 'EUR' },
  { time: '05:30', place: 'East Sea / JKT', label: '6 N. Koreans returned; BI meet', region: 'EAS' },
  { time: '09:00', place: 'Delhi / Mombasa', label: 'SC food rule; Mackenzie guilty', region: 'AFR' },
  { time: '13:30', place: 'Oman / London', label: 'CENTCOM ship; UK 100k vets', region: 'MEA' },
  { time: '18:00', place: 'NY / Wash.', label: 'S&P +1.6%; Cloud One breach', region: 'NAM' },
  { time: '22:00', place: 'Caracas / Taipei', label: 'Ban repeal; Taiwan cutoff', region: 'LAT' },
];

export const DATE_CHECK = {
  excludedPrev:
    'Macy’s Parade weather delay · Progress 97 ISS dock · Niger 13 guards killed · Egypt Ring Road blast (25 Nov)',
  excludedNext:
    'Taiwan 9-in-1 election day · Algeria main local vote · Mlambo-Ngcuka state funeral · AI cryptography warning',
};

export function computeMetrics() {
  const all = [...HERO_STORIES, ...MINI_STORIES, ...BRIEF_STORIES];
  const countsByRegion: Record<RegionCode, number> = {
    EUR: 0,
    MEA: 0,
    NAM: 0,
    AFR: 0,
    SEA: 0,
    SAS: 0,
    EAS: 0,
    OCE: 0,
    LAT: 0,
    GLB: 0,
  };
  const beats = new Set<string>();
  const ids = new Set<number>();

  for (const item of all) {
    countsByRegion[item.region] += 1;
    beats.add(item.beat);
    if (ids.has(item.id)) {
      throw new Error(`Duplicate story id: ${item.id}`);
    }
    ids.add(item.id);
  }

  const activeRegions = REGION_ORDER.filter((r) => countsByRegion[r] > 0).length;
  return {
    totalStories: all.length,
    illustratedCount: HERO_STORIES.length + MINI_STORIES.length,
    briefCount: BRIEF_STORIES.length,
    activeRegions,
    totalBeats: beats.size,
    countsByRegion,
  };
}
