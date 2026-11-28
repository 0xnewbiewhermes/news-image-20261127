export type RegionCode =
  | 'EUR'
  | 'MEA'
  | 'NAM'
  | 'AFR'
  | 'SEA'
  | 'EAS'
  | 'SAS'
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
  artId: 'ukraine-drones' | 'pacific-archer' | 'china-surge';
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
    | 'un-hunger'
    | 'germany-budget'
    | 'wallst-bf'
    | 'mexico-dea'
    | 'kenya-court'
    | 'nvidia-sea'
    | 'nz-hung'
    | 'india-labels';
  mapX: number;
  mapY: number;
}

export interface BriefStory {
  id: number;
  region: RegionCode;
  beat: string;
  location: string;
  headline: string;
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
  EUR: { code: 'EUR', name: 'Europe', short: 'Europe', color: '#1D4ED8', tint: '#EFF6FF' },
  MEA: { code: 'MEA', name: 'Middle East', short: 'Mid East', color: '#B91C1C', tint: '#FEF2F2' },
  NAM: { code: 'NAM', name: 'N. America', short: 'N. Amer', color: '#0F766E', tint: '#F0FDFA' },
  AFR: { code: 'AFR', name: 'Africa', short: 'Africa', color: '#B45309', tint: '#FFFBEB' },
  SEA: { code: 'SEA', name: 'SE Asia', short: 'SE Asia', color: '#047857', tint: '#ECFDF5' },
  EAS: { code: 'EAS', name: 'East Asia', short: 'E. Asia', color: '#6D28D9', tint: '#F5F3FF' },
  SAS: { code: 'SAS', name: 'South Asia', short: 'S. Asia', color: '#C2410C', tint: '#FFF7ED' },
  OCE: { code: 'OCE', name: 'Oceania', short: 'Oceania', color: '#0369A1', tint: '#F0F9FF' },
  LAT: { code: 'LAT', name: 'Latin America', short: 'LatAm', color: '#A21CAF', tint: '#FDF4FF' },
  GLB: { code: 'GLB', name: 'Global', short: 'Global', color: '#334155', tint: '#F8FAFC' },
};

export const REGION_ORDER: RegionCode[] = [
  'EUR',
  'MEA',
  'NAM',
  'AFR',
  'SEA',
  'EAS',
  'SAS',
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
    desc: 'Gov, court, UN, official body',
  },
  CONFIRMED: {
    label: 'CONFIRMED',
    bg: '#065F46',
    fg: '#FFFFFF',
    desc: 'Multi-wire corroborated',
  },
  REPORTED: {
    label: 'REPORTED',
    bg: '#92400E',
    fg: '#FFFFFF',
    desc: 'Named outlet or military report',
  },
  CLAIM: {
    label: 'CLAIM',
    bg: '#991B1B',
    fg: '#FFFFFF',
    desc: 'Disputed single-side claim',
  },
};

export const HERO_STORIES: HeroStory[] = [
  {
    id: 1,
    region: 'EUR',
    beat: 'War & Defense',
    location: 'Ukraine',
    headline: 'Ukraine Says Russia Fired 155 Drones Overnight',
    summary:
      'Kyiv Air Force says Russia launched 155 strike and decoy drones overnight; 110 were shot down, strikes hit 27 sites, and decoys fell.',
    whyItMatters:
      'Faster jet-powered drones add winter strain to Ukraine power grid.',
    source: 'Ukr. Air Force / Interfax',
    status: 'REPORTED',
    artId: 'ukraine-drones',
    mapX: 211,
    mapY: 40,
  },
  {
    id: 2,
    region: 'MEA',
    beat: 'Maritime',
    location: 'Gulf of Oman',
    headline: 'US Claims Strike Disabled Ship Off Iran',
    summary:
      'CENTCOM says US aircraft disabled a Palau-flagged cargo ship leaving an Iranian port; crew reported safe; Tehran has not confirmed.',
    whyItMatters:
      'Signals active US military enforcement of the Iran maritime blockade.',
    source: 'CENTCOM / AP',
    status: 'CLAIM',
    artId: 'pacific-archer',
    mapX: 238,
    mapY: 65,
  },
  {
    id: 3,
    region: 'EAS',
    beat: 'Markets',
    location: 'Beijing / Shanghai',
    headline: 'China Stocks Surge +4.2% on State Pledge',
    summary:
      'After a midday State Council pledge backing Central Huijin liquidity, China CSI 300 jumped +4.2% in its biggest rally since Oct 2024.',
    whyItMatters:
      'Strongest Beijing market support step in two years amid tariff strain.',
    source: 'Reuters / CNA',
    status: 'CONFIRMED',
    artId: 'china-surge',
    mapX: 298,
    mapY: 54,
  },
];

export const MINI_STORIES: MiniStory[] = [
  {
    id: 4,
    region: 'AFR',
    beat: 'Humanitarian',
    location: 'Sudan / Global',
    headline: 'UN Warns of 16 Hunger Hotspots',
    fact: 'FAO & WFP cite Sudan famine risk; aid funding falls.',
    source: 'UN FAO / WFP',
    status: 'OFFICIAL',
    artId: 'un-hunger',
    mapX: 210,
    mapY: 75,
  },
  {
    id: 5,
    region: 'EUR',
    beat: 'Economy',
    location: 'Berlin',
    headline: 'Germany Passes €556B 2027 Budget',
    fact: 'Bundestag votes 316-260; €140B defense & €11.6B Ukraine.',
    source: 'Reuters / DW',
    status: 'OFFICIAL',
    artId: 'germany-budget',
    mapX: 192,
    mapY: 38,
  },
  {
    id: 6,
    region: 'NAM',
    beat: 'Markets',
    location: 'New York',
    headline: 'Wall St Rallies on Black Friday',
    fact: 'US stocks rise 1.6%; Adobe projects $13.4B online.',
    source: 'AP / Adobe',
    status: 'CONFIRMED',
    artId: 'wallst-bf',
    mapX: 106,
    mapY: 49,
  },
  {
    id: 7,
    region: 'LAT',
    beat: 'Diplomacy',
    location: 'Mexico City',
    headline: 'Mexico Protests US DEA Tip Lines',
    fact: 'Pres. Sheinbaum files formal note over cartel hotline.',
    source: 'CBS / AP',
    status: 'CONFIRMED',
    artId: 'mexico-dea',
    mapX: 78,
    mapY: 67,
  },
  {
    id: 8,
    region: 'AFR',
    beat: 'Justice',
    location: 'Kenya',
    headline: 'Kenya Convicts Cult Leader',
    fact: 'Paul Mackenzie guilty on first 123 cult death counts.',
    source: 'BBC / AP',
    status: 'OFFICIAL',
    artId: 'kenya-court',
    mapX: 216,
    mapY: 94,
  },
  {
    id: 9,
    region: 'SEA',
    beat: 'Tech & AI',
    location: 'Singapore / KL',
    headline: 'Nvidia Halts AI Servers to SE Asia',
    fact: 'Asks Dell & Supermicro to pause 4 SEA hubs under US curbs.',
    source: 'FT / Reuters',
    status: 'REPORTED',
    artId: 'nvidia-sea',
    mapX: 284,
    mapY: 89,
  },
  {
    id: 10,
    region: 'OCE',
    beat: 'Elections',
    location: 'Wellington',
    headline: 'New Zealand: Hung Parliament',
    fact: 'Luxon coalition one seat short of 66; Opportunity key.',
    source: 'Guardian / AP',
    status: 'OFFICIAL',
    artId: 'nz-hung',
    mapX: 354,
    mapY: 131,
  },
  {
    id: 11,
    region: 'SAS',
    beat: 'Public Health',
    location: 'New Delhi',
    headline: 'India Orders Red Food Labels',
    fact: 'Top court gives 10 wks for sugar, fat & salt warnings.',
    source: 'Reuters / Hindu',
    status: 'OFFICIAL',
    artId: 'india-labels',
    mapX: 257,
    mapY: 61,
  },
];

export const BRIEF_STORIES: BriefStory[] = [
  {
    id: 12,
    region: 'EUR',
    beat: 'Diplomacy',
    location: 'Brussels',
    headline: 'EU summit ends early Fri; €45B loan stalls',
    source: 'PBS/AJ',
    status: 'CONFIRMED',
  },
  {
    id: 13,
    region: 'EUR',
    beat: 'Economy',
    location: 'Paris',
    headline: 'France Q3 GDP cut to -0.2% on exports',
    source: 'INSEE',
    status: 'OFFICIAL',
  },
  {
    id: 14,
    region: 'EUR',
    beat: 'War & Defense',
    location: 'Stockholm',
    headline: 'Five NATO allies sign $6B CV90 deal',
    source: 'Reuters',
    status: 'OFFICIAL',
  },
  {
    id: 15,
    region: 'EUR',
    beat: 'War & Defense',
    location: 'London',
    headline: 'UK contacts 100,000 reserve veterans',
    source: 'BBC',
    status: 'OFFICIAL',
  },
  {
    id: 16,
    region: 'EUR',
    beat: 'Security',
    location: 'London',
    headline: 'IISS warns Russian sabotage up 16%',
    source: 'Guardian',
    status: 'REPORTED',
  },
  {
    id: 17,
    region: 'MEA',
    beat: 'War & Defense',
    location: 'Gaza',
    headline: 'Strike kills 2 MSF guards; IDF disputes',
    source: 'AP/Rtrs',
    status: 'CONFIRMED',
  },
  {
    id: 18,
    region: 'MEA',
    beat: 'Diplomacy',
    location: 'Kuwait',
    headline: 'Blames Iran for hit; Tehran denies',
    source: 'Reuters',
    status: 'CLAIM',
  },
  {
    id: 19,
    region: 'MEA',
    beat: 'Diplomacy',
    location: 'Beirut',
    headline: 'Lebanon proposes 2027 UNIFIL extension',
    source: 'Reuters',
    status: 'OFFICIAL',
  },
  {
    id: 20,
    region: 'NAM',
    beat: 'Cybersecurity',
    location: 'Washington',
    headline: 'Hackers breach USAF Cloud One system',
    source: 'Reuters',
    status: 'REPORTED',
  },
  {
    id: 21,
    region: 'NAM',
    beat: 'Law & Rights',
    location: 'Ottawa',
    headline: 'Top court backs Quebec secular law',
    source: 'AP',
    status: 'OFFICIAL',
  },
  {
    id: 22,
    region: 'NAM',
    beat: 'Weather & Disasters',
    location: 'Virginia',
    headline: 'Storm floods trigger power emergency',
    source: 'AP',
    status: 'OFFICIAL',
  },
  {
    id: 23,
    region: 'NAM',
    beat: 'Tech & AI',
    location: 'California',
    headline: 'OpenAI countersues Apple on AI secrets',
    source: 'Guardian',
    status: 'REPORTED',
  },
  {
    id: 24,
    region: 'AFR',
    beat: 'Biotech',
    location: 'Uganda',
    headline: 'Starts Africa Ebola mRNA vaccine trial',
    source: 'Xinhua',
    status: 'OFFICIAL',
  },
  {
    id: 25,
    region: 'AFR',
    beat: 'Security',
    location: 'DR Congo',
    headline: 'Uganda begins 2-week troop pullout',
    source: 'Anadolu',
    status: 'REPORTED',
  },
  {
    id: 26,
    region: 'AFR',
    beat: 'Trade',
    location: 'Algiers',
    headline: 'Algeria seeks EU trade pact overhaul',
    source: 'Xinhua',
    status: 'OFFICIAL',
  },
  {
    id: 27,
    region: 'SEA',
    beat: 'Energy',
    location: 'Jakarta',
    headline: 'Indonesia weighs fuel price hike ($27B)',
    source: 'Reuters',
    status: 'REPORTED',
  },
  {
    id: 28,
    region: 'SEA',
    beat: 'Environment',
    location: 'Hanoi',
    headline: 'Mekong summits open; river cleanup',
    source: 'CNA',
    status: 'REPORTED',
  },
  {
    id: 29,
    region: 'EAS',
    beat: 'Sport',
    location: 'Japan',
    headline: 'US skater Malinin sets 114.81 world record',
    source: 'AP',
    status: 'OFFICIAL',
  },
  {
    id: 30,
    region: 'EAS',
    beat: 'Diplomacy',
    location: 'East Sea',
    headline: 'S. Korea returns 6 N. Koreans; 1 stays',
    source: 'J. Times',
    status: 'OFFICIAL',
  },
  {
    id: 31,
    region: 'EAS',
    beat: 'Trade',
    location: 'Tokyo',
    headline: 'Japan protests US 15% tariff plan',
    source: 'Reuters',
    status: 'REPORTED',
  },
  {
    id: 32,
    region: 'SAS',
    beat: 'Weather & Disasters',
    location: 'Afghanistan',
    headline: 'Kunar blast kills 7, hurts ~100',
    source: 'CNN',
    status: 'REPORTED',
  },
  {
    id: 33,
    region: 'SAS',
    beat: 'Security',
    location: 'Dhaka',
    headline: 'Bangladesh deploys 100+ border platoons',
    source: 'Hindu',
    status: 'REPORTED',
  },
  {
    id: 34,
    region: 'OCE',
    beat: 'Energy',
    location: 'Australia',
    headline: 'Passes 20% domestic gas reserve law',
    source: 'Reuters',
    status: 'OFFICIAL',
  },
  {
    id: 35,
    region: 'LAT',
    beat: 'Labor',
    location: 'Peru',
    headline: '15-nation ILO living-wage summit ends',
    source: 'ILO',
    status: 'OFFICIAL',
  },
  {
    id: 36,
    region: 'GLB',
    beat: 'Public Health',
    location: 'Geneva',
    headline: 'WHO strips US, Mexico & Bolivia measles status',
    source: 'WHO',
    status: 'OFFICIAL',
  },
  {
    id: 37,
    region: 'GLB',
    beat: 'Sport',
    location: 'Uzbekistan',
    headline: 'World Boxing Cup opens, 30 nations',
    source: 'W. Boxing',
    status: 'OFFICIAL',
  },
];

export const UTC_TIMELINE: UtcMilestone[] = [
  { time: '01:00 UTC', place: 'Wellington & Brussels', label: 'N.Z. hung vote; EU talks end', region: 'OCE' },
  { time: '06:00 UTC', place: 'Kyiv & Beijing', label: '155 drones; China CSI +4.2%', region: 'EAS' },
  { time: '11:00 UTC', place: 'Berlin & Kenya', label: '€556B budget; cult verdict', region: 'EUR' },
  { time: '18:00 UTC', place: 'New York & Ottawa', label: 'Wall St +1.6%; Quebec law upheld', region: 'NAM' },
];

export const DATE_CHECK = {
  excludedPrev:
    'Venezuela ban-repeal plan | Macy’s Parade delay | Progress 97 ISS dock | Cairo tanker blast (25 Nov)',
  excludedNext:
    'Taiwan local polls | Australia Victoria vote | Algeria election day | South Africa state funeral',
};

export function computeMetrics() {
  const all = [...HERO_STORIES, ...MINI_STORIES, ...BRIEF_STORIES];
  const countsByRegion: Record<RegionCode, number> = {
    EUR: 0,
    MEA: 0,
    NAM: 0,
    AFR: 0,
    SEA: 0,
    EAS: 0,
    SAS: 0,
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
