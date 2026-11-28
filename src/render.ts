import {
  BRIEF_STORIES,
  CERTAINTY_META,
  DATE_CHECK,
  HERO_STORIES,
  MINI_STORIES,
  REGION_ORDER,
  REGIONS,
  UTC_TIMELINE,
  computeMetrics,
} from './data.ts';
import type { BriefStory, CertaintyLevel } from './data.ts';
import { renderHeroArt, renderMiniArt, renderWorldMap } from './illustrations.ts';

function esc(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function renderStatusBadge(status: CertaintyLevel, compact = false): string {
  const m = CERTAINTY_META[status];
  return `<span class="badge ${compact ? 'badge-sm' : ''}" style="background:${m.bg};color:${m.fg}">${m.label}</span>`;
}

function renderBriefItem(item: BriefStory): string {
  const reg = REGIONS[item.region];
  return `<div class="brief-row" data-story-id="${item.id}">
    <span class="brief-num" style="background:${reg.color}">${item.id}</span>
    <span class="brief-text">
      <b class="brief-loc" style="color:${reg.color}">${esc(item.location)}:</b>
      <span class="brief-head">${esc(item.headline)}</span>
      <span class="brief-src">(${esc(item.source)})</span>
    </span>
    ${renderStatusBadge(item.status, true)}
  </div>`;
}

export function renderBroadsheetHtml(): string {
  const metrics = computeMetrics();
  const half = Math.ceil(BRIEF_STORIES.length / 2);
  const leftBriefs = BRIEF_STORIES.slice(0, half);
  const rightBriefs = BRIEF_STORIES.slice(half);

  const regionSegments = REGION_ORDER.map((code) => {
    const count = metrics.countsByRegion[code];
    const meta = REGIONS[code];
    const flexGrow = Math.max(count + 2.1, 3.6);
    return `<div class="reg-seg" style="flex:${flexGrow};background:${meta.color}">
      <span class="reg-code">${meta.short}</span><span class="reg-cnt">${count}</span>
    </div>`;
  }).join('');

  const utcStops = UTC_TIMELINE.map((stop) => {
    const reg = REGIONS[stop.region];
    return `<div class="utc-stop">
      <div class="utc-head">
        <span class="utc-dot" style="background:${reg.color}"></span>
        <span class="utc-time">${esc(stop.time)}</span>
        <span class="utc-place">· ${esc(stop.place)}</span>
      </div>
      <div class="utc-label">${esc(stop.label)}</div>
    </div>`;
  }).join('');

  const heroCards = HERO_STORIES.map((story, idx) => {
    const reg = REGIONS[story.region];
    const isLead = idx === 0;
    return `<article class="hero-card ${isLead ? 'hero-primary' : ''}" style="border-top-color:${reg.color}" data-story-id="${story.id}">
      <div class="card-kicker">
        <span class="pin-pill" style="background:${reg.color}">${story.id}</span>
        ${isLead ? '<span class="lead-pill">TOP STORY</span>' : ''}
        <span class="kicker-text" style="color:${reg.color}">${esc(reg.name.toUpperCase())} · ${esc(story.location.toUpperCase())}</span>
        ${renderStatusBadge(story.status)}
      </div>
      <div class="hero-art">${renderHeroArt(story.artId)}</div>
      <h2 class="hero-headline ${isLead ? 'hero-headline-primary' : ''}">${esc(story.headline)}</h2>
      <p class="hero-summary">${esc(story.summary)}</p>
      <div class="hero-why">
        <span class="why-tag">WHY IT MATTERS:</span> ${esc(story.whyItMatters)}
      </div>
      <div class="hero-foot">
        <span class="beat-tag">${esc(story.beat)}</span>
        <span class="source-tag">Source: ${esc(story.source)}</span>
      </div>
    </article>`;
  }).join('');

  const miniCards = MINI_STORIES.map((story) => {
    const reg = REGIONS[story.region];
    return `<article class="mini-card" style="border-top-color:${reg.color}" data-story-id="${story.id}">
      <div class="mini-top">
        <span class="pin-mini" style="background:${reg.color}">${story.id}</span>
        <span class="mini-loc" style="color:${reg.color}">${esc(story.location)}</span>
        ${renderStatusBadge(story.status, true)}
      </div>
      <div class="mini-art">${renderMiniArt(story.artId)}</div>
      <h3 class="mini-headline">${esc(story.headline)}</h3>
      <p class="mini-fact">${esc(story.fact)}</p>
      <div class="mini-foot">
        <span class="mini-beat">${esc(story.beat)}</span>
        <span class="mini-src">${esc(story.source)}</span>
      </div>
    </article>`;
  }).join('');

  const mapLegend = [...HERO_STORIES, ...MINI_STORIES]
    .map((s) => {
      const reg = REGIONS[s.region];
      return `<span class="map-key-item">
        <span class="map-key-num" style="background:${reg.color}">${s.id}</span>
        <span class="map-key-txt">${esc(s.location)}</span>
      </span>`;
    })
    .join('');

  const certaintyLegend = (['OFFICIAL', 'CONFIRMED', 'REPORTED', 'CLAIM'] as CertaintyLevel[])
    .map((lvl) => {
      const m = CERTAINTY_META[lvl];
      return `<div class="cert-item">
        <span class="badge badge-sm" style="background:${m.bg};color:${m.fg}">${m.label}</span>
        <span class="cert-desc">${esc(m.desc)}</span>
      </div>`;
    })
    .join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8"/>
<title>Friday 27 November 2026 — World News Broadsheet</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1024px;
    height: 1024px;
    overflow: hidden;
    background: #F6F2E8;
    color: #0F172A;
    font-family: Arial, 'Segoe UI', Helvetica, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .page {
    width: 1024px;
    height: 1024px;
    padding: 5.5px 9px;
    display: flex;
    flex-direction: column;
    gap: 3px;
    background: #F6F2E8;
    border: 2px solid #0F172A;
  }

  /* === TOP ZONE (ULTRA-SHARP AT 300x300 & 1024x1024) === */
  .masthead {
    display: flex;
    flex-direction: column;
    border-bottom: 2.5px solid #0F172A;
    padding-bottom: 2.5px;
  }
  .mast-top {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    font-size: 9px;
    font-weight: 800;
    letter-spacing: 0.45px;
    text-transform: uppercase;
    color: #334155;
  }
  .mast-tag { color: #B91C1C; }
  .mast-title-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
  }
  .mast-title {
    font-family: Georgia, 'Times New Roman', serif;
    font-size: 42px;
    line-height: 0.94;
    font-weight: 900;
    letter-spacing: -0.6px;
    color: #0F172A;
    text-transform: uppercase;
  }
  .mast-stamp {
    background: #0F172A;
    color: #FACC15;
    border: 2px solid #B91C1C;
    border-radius: 3px;
    padding: 3px 10px;
    text-align: center;
    line-height: 1.06;
    flex-shrink: 0;
  }
  .mast-stamp-top { font-size: 7.8px; font-weight: 800; letter-spacing: 0.4px; color: #F1F5F9; }
  .mast-stamp-main { font-size: 14px; font-weight: 900; color: #FACC15; }
  .mast-sub {
    font-size: 10.6px;
    font-weight: 800;
    color: #0F172A;
    margin-top: 2px;
    line-height: 1.14;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .mast-sub b { color: #B91C1C; }

  /* 6 KPI BOXES (23px ARIAL BLACK LINING NUMERALS) */
  .kpi-row { display: grid; grid-template-columns: repeat(6, 1fr); gap: 5px; }
  .kpi-box {
    background: #FFFFFF;
    border: 1.4px solid #64748B;
    border-top: 4px solid #0F172A;
    border-radius: 3px;
    padding: 2px 6px;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
  .kpi-val {
    font-family: Arial, sans-serif;
    font-size: 23px;
    font-weight: 900;
    line-height: 1.02;
    color: #0F172A;
    letter-spacing: -0.6px;
  }
  .kpi-lbl {
    font-size: 8.3px;
    font-weight: 900;
    text-transform: uppercase;
    color: #0F172A;
    margin-top: 1px;
    white-space: nowrap;
  }
  .kpi-sub {
    font-size: 8px;
    color: #334155;
    font-weight: 700;
    white-space: nowrap;
  }

  /* REGION BAR (HIGH-CONTRAST WHITE NUMERAL PILLS) */
  .reg-bar-wrap { display: flex; align-items: center; gap: 5px; }
  .reg-bar-lbl {
    font-size: 8.2px;
    font-weight: 900;
    color: #0F172A;
    text-transform: uppercase;
    white-space: nowrap;
  }
  .reg-bar {
    flex: 1;
    display: flex;
    height: 20px;
    border-radius: 3px;
    overflow: hidden;
    border: 1.4px solid #0F172A;
  }
  .reg-seg {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 3px;
    color: #FFFFFF;
    font-size: 8.3px;
    font-weight: 800;
    border-right: 1px solid rgba(255,255,255,0.55);
    white-space: nowrap;
  }
  .reg-seg:last-child { border-right: none; }
  .reg-cnt {
    background: #FFFFFF;
    color: #0F172A;
    padding: 0 3.5px;
    border-radius: 2px;
    font-size: 8.6px;
    font-weight: 900;
    line-height: 1.25;
  }
  .reg-sum {
    background: #0F172A;
    color: #FACC15;
    font-size: 8.6px;
    font-weight: 900;
    padding: 2px 6px;
    border-radius: 3px;
    white-space: nowrap;
  }

  /* UTC TIMELINE (4 WIDE CRISP 9px STOPS — ZERO CRYPTIC ABBREVIATIONS!) */
  .utc-strip {
    display: grid;
    grid-template-columns: 64px repeat(4, 1fr);
    gap: 6px;
    background: #FFFFFF;
    color: #0F172A;
    border: 1.3px solid #0F172A;
    border-left: 5px solid #B91C1C;
    border-radius: 3px;
    padding: 2.5px 7px;
    align-items: center;
  }
  .utc-title {
    font-size: 8.2px;
    font-weight: 900;
    color: #991B1B;
    line-height: 1.08;
    border-right: 1px solid #CBD5E1;
    padding-right: 5px;
  }
  .utc-stop {
    display: flex;
    flex-direction: column;
    gap: 0.5px;
    border-right: 1px solid #E2E8F0;
    padding-right: 6px;
    min-width: 0;
  }
  .utc-stop:last-child { border-right: none; padding-right: 0; }
  .utc-head { display: flex; align-items: center; gap: 3.5px; white-space: nowrap; }
  .utc-dot { width: 6.5px; height: 6.5px; border-radius: 50%; flex-shrink: 0; }
  .utc-time { color: #0F172A; font-size: 8.8px; font-weight: 900; }
  .utc-place { color: #334155; font-size: 8.4px; font-weight: 800; overflow: hidden; text-overflow: ellipsis; }
  .utc-label {
    font-size: 8.8px;
    color: #0F172A;
    font-weight: 800;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* SECTION HEADERS */
  .sec-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1.5px solid #0F172A;
    padding-bottom: 1px;
  }
  .sec-title {
    font-size: 9.2px;
    font-weight: 900;
    letter-spacing: 0.35px;
    text-transform: uppercase;
    color: #0F172A;
  }
  .sec-note { font-size: 8px; font-weight: 700; color: #334155; }

  /* FULL-WORD EPISTEMIC BADGES */
  .badge {
    font-size: 6.9px;
    font-weight: 800;
    padding: 1px 4px;
    border-radius: 2px;
    letter-spacing: 0.15px;
    text-transform: uppercase;
    white-space: nowrap;
    line-height: 1.15;
    flex-shrink: 0;
  }
  .badge-sm { font-size: 6.3px; padding: 0.8px 3.5px; }

  /* === HERO ZONE (CLEAR #1 DOMINANT LEAD + BIG 15–17px HEADLINES!) === */
  .hero-grid { display: grid; grid-template-columns: 1.26fr 1fr 1fr; gap: 6px; }
  .hero-card {
    background: #FFFFFF;
    border: 1.3px solid #94A3B8;
    border-top: 4px solid #1D4ED8;
    border-radius: 3px;
    padding: 4px 6px 3px 6px;
    display: flex;
    flex-direction: column;
    gap: 2.2px;
    min-width: 0;
  }
  .hero-primary {
    border: 1.8px solid #1E3A8A;
    border-top: 5px solid #1D4ED8;
    background: #F4F8FF;
  }
  .lead-pill {
    background: #1E3A8A;
    color: #FACC15;
    font-size: 6.8px;
    font-weight: 900;
    padding: 1px 4px;
    border-radius: 2px;
    letter-spacing: 0.2px;
    flex-shrink: 0;
  }
  .card-kicker { display: flex; align-items: center; gap: 4px; }
  .pin-pill {
    width: 16px;
    height: 16px;
    border-radius: 50%;
    color: #FFFFFF;
    font-size: 9px;
    font-weight: 900;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  .kicker-text {
    font-size: 8.2px;
    font-weight: 900;
    letter-spacing: 0.2px;
    flex: 1;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .hero-art { width: 100%; height: 74px; line-height: 0; }
  .hero-headline {
    font-family: Arial, sans-serif;
    font-size: 14.8px;
    font-weight: 900;
    line-height: 1.08;
    color: #0F172A;
    letter-spacing: -0.35px;
  }
  .hero-headline-primary {
    font-size: 16.8px;
    color: #0B1938;
  }
  .hero-summary { font-size: 9px; line-height: 1.18; color: #1E293B; font-weight: 500; }
  .hero-why {
    background: #FEF3C7;
    border-left: 3px solid #D97706;
    padding: 2px 5px;
    font-size: 8.2px;
    line-height: 1.15;
    color: #1C1917;
    font-weight: 600;
  }
  .why-tag { font-weight: 900; color: #92400E; }
  .hero-foot {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 7.8px;
    color: #334155;
    font-weight: 800;
    border-top: 1px solid #E2E8F0;
    padding-top: 1.5px;
    margin-top: auto;
  }
  .beat-tag { text-transform: uppercase; }

  /* === MINI ZONE (4x2 = 8 WIDER CARDS ACROSS ALL 6 CONTINENTS!) === */
  .mini-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 5px; }
  .mini-card {
    background: #FFFFFF;
    border: 1.2px solid #94A3B8;
    border-top: 3px solid #0F766E;
    border-radius: 3px;
    padding: 3px 5px 2.5px 5px;
    display: flex;
    flex-direction: column;
    gap: 1.8px;
    min-width: 0;
  }
  .mini-top { display: flex; align-items: center; gap: 3px; }
  .pin-mini {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    color: #FFFFFF;
    font-size: 8.2px;
    font-weight: 900;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  .mini-loc {
    font-size: 8.1px;
    font-weight: 900;
    text-transform: uppercase;
    flex: 1;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .mini-art { width: 100%; height: 42px; line-height: 0; }
  .mini-headline {
    font-family: Arial, sans-serif;
    font-size: 10.6px;
    font-weight: 900;
    line-height: 1.22;
    color: #0F172A;
    letter-spacing: -0.25px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .mini-fact {
    font-size: 8.4px;
    line-height: 1.14;
    color: #1E293B;
    font-weight: 500;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .mini-foot {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 4px;
    font-size: 7.6px;
    font-weight: 800;
    color: #334155;
    border-top: 0.8px solid #E2E8F0;
    padding-top: 1.5px;
    margin-top: auto;
  }
  .mini-beat { text-transform: uppercase; }

  /* === BOTTOM ZONE: MAP + 2-COLUMN SINGLE-LINE 9.1px LIST (13+13 = 26) === */
  .bottom-zone {
    display: grid;
    grid-template-columns: 260px 1fr;
    gap: 7px;
    flex: 1;
    min-height: 0;
  }
  .map-panel {
    background: #FFFFFF;
    border: 1.2px solid #94A3B8;
    border-radius: 3px;
    padding: 3.5px 5px;
    display: flex;
    flex-direction: column;
    gap: 2.5px;
  }
  .map-box {
    width: 100%;
    line-height: 0;
    background: #DCEAF7;
    border: 1px solid #64748B;
    border-radius: 3px;
    overflow: hidden;
  }
  .map-key { display: flex; flex-wrap: wrap; gap: 2.5px 5.5px; padding-top: 1.5px; }
  .map-key-item { display: inline-flex; align-items: center; gap: 2.5px; }
  .map-key-num {
    width: 13px;
    height: 13px;
    border-radius: 50%;
    color: #FFFFFF;
    font-size: 7.6px;
    font-weight: 900;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  .map-key-txt { font-size: 7.9px; font-weight: 800; color: #0F172A; white-space: nowrap; }
  .map-caption {
    font-size: 7.8px;
    color: #1E293B;
    line-height: 1.22;
    border-top: 1px solid #CBD5E1;
    padding-top: 2.5px;
    margin-top: auto;
  }

  .briefs-panel {
    background: #FFFFFF;
    border: 1.2px solid #94A3B8;
    border-radius: 3px;
    padding: 3.5px 6px;
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-height: 0;
  }
  .briefs-cols {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 9px;
    flex: 1;
    min-height: 0;
  }
  .briefs-col { display: flex; flex-direction: column; justify-content: space-between; }
  .brief-row {
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 1.2px 0;
    border-bottom: 0.7px dotted #CBD5E1;
    min-width: 0;
  }
  .brief-row:last-child { border-bottom: none; padding-bottom: 0; }
  .brief-num {
    min-width: 15.5px;
    height: 14px;
    border-radius: 2px;
    color: #FFFFFF;
    font-size: 8px;
    font-weight: 900;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  .brief-text {
    flex: 1;
    min-width: 0;
    font-size: 9.1px;
    line-height: 1.14;
    color: #0F172A;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .brief-loc { font-weight: 900; }
  .brief-head { font-weight: 700; color: #0F172A; }
  .brief-src { font-weight: 700; color: #475569; font-size: 8.2px; }

  /* === FOOTER: HOW SURE + DATE CHECK === */
  .footer {
    display: grid;
    grid-template-columns: 356px 1fr;
    gap: 7px;
    border-top: 2px solid #0F172A;
    padding-top: 2.5px;
  }
  .foot-box {
    background: #EFECE2;
    border: 1px solid #94A3B8;
    border-radius: 3px;
    padding: 2px 6px;
    display: flex;
    flex-direction: column;
    gap: 1.5px;
  }
  .foot-title {
    font-size: 8px;
    font-weight: 900;
    letter-spacing: 0.3px;
    text-transform: uppercase;
    color: #0F172A;
  }
  .cert-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5px 5px; }
  .cert-item { display: flex; align-items: center; gap: 3px; min-width: 0; }
  .cert-desc {
    font-size: 7.6px;
    color: #0F172A;
    font-weight: 700;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .datecheck-box {
    background: #FEF2F2;
    border: 1.2px solid #FCA5A5;
    border-left: 4px solid #B91C1C;
  }
  .dc-line {
    font-size: 8px;
    line-height: 1.2;
    color: #0F172A;
    font-weight: 700;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .dc-line b { color: #991B1B; font-weight: 900; }
</style>
</head>
<body>
  <main class="page" id="broadsheet">
    <!-- TOP ZONE -->
    <header class="masthead">
      <div class="mast-top">
        <span class="mast-tag">THE WORLD IN ONE DAY · FRIDAY EDITION</span>
        <span>00:00–23:59 UTC · ${metrics.totalStories} STORIES · ${metrics.activeRegions} REGIONS · ${metrics.totalBeats} BEATS</span>
      </div>
      <div class="mast-title-row">
        <h1 class="mast-title">Friday 27 November 2026</h1>
        <div class="mast-stamp">
          <div class="mast-stamp-top">WORLD DISPATCH</div>
          <div class="mast-stamp-main">27 NOV · UTC</div>
        </div>
      </div>
      <p class="mast-sub">
        <b>Ukraine Says Russia Fired 155 Drones</b> · US Claims Ship Strike Off Iran · China CSI 300 +4.2% · UN Warns 16 Hunger Hotspots · Germany €556B Budget
      </p>
    </header>

    <section class="kpi-row" aria-label="Key day indicators">
      <div class="kpi-box" style="border-top-color:#0F172A">
        <div class="kpi-val">${metrics.totalStories}</div>
        <div class="kpi-lbl">Fri 27 Nov Stories</div>
        <div class="kpi-sub">100% single-day UTC</div>
      </div>
      <div class="kpi-box" style="border-top-color:#1D4ED8">
        <div class="kpi-val">155</div>
        <div class="kpi-lbl">Russian Drones</div>
        <div class="kpi-sub">110 downed overnight</div>
      </div>
      <div class="kpi-box" style="border-top-color:#6D28D9">
        <div class="kpi-val">+4.2%</div>
        <div class="kpi-lbl">China CSI 300</div>
        <div class="kpi-sub">State liquidity pledge</div>
      </div>
      <div class="kpi-box" style="border-top-color:#B45309">
        <div class="kpi-val">16</div>
        <div class="kpi-lbl">UN Hunger Hotspots</div>
        <div class="kpi-sub">Up from 13 · Sudan risk</div>
      </div>
      <div class="kpi-box" style="border-top-color:#1E3A8A">
        <div class="kpi-val">€556B</div>
        <div class="kpi-lbl">German 2027 Budget</div>
        <div class="kpi-sub">Bundestag 316-260 vote</div>
      </div>
      <div class="kpi-box" style="border-top-color:#047857">
        <div class="kpi-val">$13.4B</div>
        <div class="kpi-lbl">Black Friday Est.</div>
        <div class="kpi-sub">Adobe US online forecast</div>
      </div>
    </section>

    <section class="reg-bar-wrap" aria-label="Stories per region">
      <span class="reg-bar-lbl">By region</span>
      <div class="reg-bar">${regionSegments}</div>
      <span class="reg-sum">TOTAL = ${metrics.totalStories}</span>
    </section>

    <section class="utc-strip" aria-label="The day in UTC">
      <div class="utc-title">THE DAY<br/>IN UTC</div>
      ${utcStops}
    </section>

    <!-- HERO ZONE -->
    <div class="sec-bar">
      <span class="sec-title">Lead Stories · Friday 27 November 2026</span>
      <span class="sec-note">Pins 1–3 on map · Editorial scenes, attributed facts &amp; significance</span>
    </div>
    <section class="hero-grid">${heroCards}</section>

    <!-- MINI ZONE (4x2) -->
    <div class="sec-bar">
      <span class="sec-title">Global Visual Dispatch · 8 Key Stories Across All Continents</span>
      <span class="sec-note">Pins 4–11 on map · Hunger, budget, markets, LatAm, justice, AI, elections &amp; health</span>
    </div>
    <section class="mini-grid">${miniCards}</section>

    <!-- BOTTOM ZONE -->
    <section class="bottom-zone">
      <aside class="map-panel">
        <div class="sec-bar">
          <span class="sec-title">Where It Happened</span>
          <span class="sec-note">11 Mapped Leads</span>
        </div>
        <div class="map-box">${renderWorldMap()}</div>
        <div class="map-key">${mapLegend}</div>
        <div class="map-caption">
          <b>Exact total (${metrics.totalStories}):</b> Europe ${metrics.countsByRegion.EUR}, Mid East ${metrics.countsByRegion.MEA}, N. Amer ${metrics.countsByRegion.NAM}, Africa ${metrics.countsByRegion.AFR}, SE Asia ${metrics.countsByRegion.SEA}, E. Asia ${metrics.countsByRegion.EAS}, S. Asia ${metrics.countsByRegion.SAS}, Oceania ${metrics.countsByRegion.OCE}, LatAm ${metrics.countsByRegion.LAT}, Global ${metrics.countsByRegion.GLB}.
        </div>
      </aside>

      <div class="briefs-panel">
        <div class="sec-bar">
          <span class="sec-title">Also on Friday 27 November (12–${metrics.totalStories})</span>
          <span class="sec-note">${metrics.briefCount} additional dated stories · Location, fact, source &amp; status</span>
        </div>
        <div class="briefs-cols">
          <div class="briefs-col">${leftBriefs.map(renderBriefItem).join('')}</div>
          <div class="briefs-col">${rightBriefs.map(renderBriefItem).join('')}</div>
        </div>
      </div>
    </section>

    <!-- FOOTER -->
    <footer class="footer">
      <div class="foot-box">
        <div class="foot-title">How Sure · Source Certainty Key</div>
        <div class="cert-grid">${certaintyLegend}</div>
      </div>
      <div class="foot-box datecheck-box">
        <div class="foot-title">Date Check · Adjacent-Day Stories Deliberately Excluded</div>
        <div class="dc-line"><b>Thu 26 Nov &amp; earlier:</b> ${esc(DATE_CHECK.excludedPrev)}</div>
        <div class="dc-line"><b>Sat 28 Nov &amp; later:</b> ${esc(DATE_CHECK.excludedNext)}</div>
      </div>
    </footer>
  </main>
</body>
</html>`;
}
