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
    <div class="brief-body">
      <div class="brief-line1">
        <span class="brief-loc" style="color:${reg.color}">${esc(item.location)}:</span>
        <span class="brief-head">${esc(item.headline)}</span>
      </div>
      <div class="brief-line2">
        <span class="brief-fact">${esc(item.fact)} <em class="brief-src">(${esc(item.source)})</em></span>
        ${renderStatusBadge(item.status, true)}
      </div>
    </div>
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
    const flexGrow = Math.max(count, 1.5);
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
        <span class="utc-place">${esc(stop.place)}</span>
      </div>
      <div class="utc-label">${esc(stop.label)}</div>
    </div>`;
  }).join('');

  const heroCards = HERO_STORIES.map((story) => {
    const reg = REGIONS[story.region];
    return `<article class="hero-card" style="border-top-color:${reg.color}" data-story-id="${story.id}">
      <div class="card-kicker">
        <span class="pin-pill" style="background:${reg.color}">${story.id}</span>
        <span class="kicker-text" style="color:${reg.color}">${esc(reg.name.toUpperCase())} · ${esc(story.location.toUpperCase())}</span>
        ${renderStatusBadge(story.status)}
      </div>
      <div class="hero-art">${renderHeroArt(story.artId)}</div>
      <h2 class="hero-headline">${esc(story.headline)}</h2>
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
    color: #111318;
    font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .page {
    width: 1024px;
    height: 1024px;
    padding: 7px 9px 7px 9px;
    display: flex;
    flex-direction: column;
    gap: 4.5px;
    background: #F6F2E8;
    border: 2px solid #18181B;
  }

  /* === TOP ZONE (SUPER-SHARP AT 300x300) === */
  .masthead {
    display: flex;
    flex-direction: column;
    border-bottom: 2.5px solid #111318;
    padding-bottom: 3.5px;
  }
  .mast-top {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    font-size: 8.4px;
    font-weight: 800;
    letter-spacing: 0.85px;
    text-transform: uppercase;
    color: #475569;
    margin-bottom: 1px;
  }
  .mast-tag {
    color: #B91C1C;
    font-weight: 900;
  }
  .mast-title-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
  }
  .mast-title {
    font-family: Georgia, 'Times New Roman', serif;
    font-size: 40px;
    line-height: 0.98;
    font-weight: 900;
    letter-spacing: -0.7px;
    color: #0F172A;
    text-transform: uppercase;
  }
  .mast-stamp {
    background: #111827;
    color: #FACC15;
    border: 1.5px solid #B91C1C;
    border-radius: 3px;
    padding: 3px 8px;
    text-align: center;
    line-height: 1.1;
    flex-shrink: 0;
  }
  .mast-stamp-top {
    font-size: 7.4px;
    font-weight: 800;
    letter-spacing: 0.8px;
    color: #E2E8F0;
    text-transform: uppercase;
  }
  .mast-stamp-main {
    font-size: 13px;
    font-weight: 900;
    letter-spacing: 0.4px;
    color: #FACC15;
  }
  .mast-sub {
    font-size: 10.4px;
    font-weight: 700;
    color: #1E293B;
    margin-top: 2px;
    line-height: 1.18;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .mast-sub b { color: #B91C1C; }

  /* 6 KPI BOXES */
  .kpi-row {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    gap: 5px;
  }
  .kpi-box {
    background: #FFFFFF;
    border: 1.3px solid #94A3B8;
    border-top: 3.5px solid #0F172A;
    border-radius: 3px;
    padding: 2.5px 6px;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
  .kpi-val {
    font-family: 'Segoe UI', system-ui, sans-serif;
    font-size: 20.5px;
    font-weight: 900;
    line-height: 1.02;
    color: #0F172A;
    letter-spacing: -0.6px;
  }
  .kpi-lbl {
    font-size: 7.4px;
    font-weight: 900;
    text-transform: uppercase;
    color: #1E293B;
    letter-spacing: 0.3px;
    margin-top: 1px;
    white-space: nowrap;
  }
  .kpi-sub {
    font-size: 6.7px;
    color: #475569;
    font-weight: 700;
    white-space: nowrap;
  }

  /* REGION DISTRIBUTION BAR */
  .reg-bar-wrap {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .reg-bar-lbl {
    font-size: 7.4px;
    font-weight: 900;
    letter-spacing: 0.5px;
    color: #334155;
    text-transform: uppercase;
    white-space: nowrap;
  }
  .reg-bar {
    flex: 1;
    display: flex;
    height: 15.5px;
    border-radius: 3px;
    overflow: hidden;
    border: 1px solid #0F172A;
  }
  .reg-seg {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 2.5px;
    color: #FFFFFF;
    font-size: 7.4px;
    font-weight: 800;
    border-right: 1px solid rgba(255,255,255,0.35);
    white-space: nowrap;
  }
  .reg-seg:last-child { border-right: none; }
  .reg-cnt {
    background: rgba(0,0,0,0.3);
    padding: 0 3px;
    border-radius: 2px;
    font-size: 7.2px;
  }

  /* UTC TIMELINE */
  .utc-strip {
    display: grid;
    grid-template-columns: 74px repeat(6, 1fr);
    gap: 4px;
    background: #111827;
    color: #F8FAFC;
    border-radius: 3px;
    padding: 3px 6px;
    align-items: center;
  }
  .utc-title {
    font-size: 7.5px;
    font-weight: 900;
    letter-spacing: 0.5px;
    color: #FACC15;
    line-height: 1.12;
    border-right: 1px solid #334155;
    padding-right: 5px;
  }
  .utc-stop {
    display: flex;
    flex-direction: column;
    gap: 0.5px;
    border-right: 1px solid #1F2937;
    padding-right: 4px;
    min-width: 0;
  }
  .utc-stop:last-child { border-right: none; padding-right: 0; }
  .utc-head {
    display: flex;
    align-items: center;
    gap: 3px;
    font-size: 7px;
    font-weight: 800;
    white-space: nowrap;
  }
  .utc-dot { width: 5.5px; height: 5.5px; border-radius: 50%; flex-shrink: 0; }
  .utc-time { color: #FDE047; font-family: monospace; font-size: 7.4px; }
  .utc-place { color: #CBD5E1; font-size: 6.7px; overflow: hidden; text-overflow: ellipsis; }
  .utc-label {
    font-size: 6.9px;
    color: #F8FAFC;
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* SECTION HEADERS */
  .sec-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1.5px solid #1E293B;
    padding-bottom: 1px;
  }
  .sec-title {
    font-size: 8.5px;
    font-weight: 900;
    letter-spacing: 0.75px;
    text-transform: uppercase;
    color: #0F172A;
  }
  .sec-note {
    font-size: 7.2px;
    font-weight: 700;
    color: #475569;
  }

  /* BADGES (FULL WORDS EVERYWHERE) */
  .badge {
    font-size: 6.2px;
    font-weight: 900;
    padding: 1px 4px;
    border-radius: 2px;
    letter-spacing: 0.3px;
    text-transform: uppercase;
    white-space: nowrap;
    line-height: 1.15;
    flex-shrink: 0;
  }
  .badge-sm {
    font-size: 5.4px;
    padding: 0.8px 3px;
    letter-spacing: 0.2px;
  }

  /* === HERO ZONE (3 LEAD CARDS) === */
  .hero-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 6px;
  }
  .hero-card {
    background: #FFFFFF;
    border: 1px solid #CBD5E1;
    border-top: 3.5px solid #1D4ED8;
    border-radius: 3px;
    padding: 4.5px 6px 4px 6px;
    display: flex;
    flex-direction: column;
    gap: 2.8px;
    min-width: 0;
  }
  .card-kicker {
    display: flex;
    align-items: center;
    gap: 4px;
  }
  .pin-pill {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    color: #FFFFFF;
    font-size: 8px;
    font-weight: 900;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  .kicker-text {
    font-size: 7.5px;
    font-weight: 900;
    letter-spacing: 0.35px;
    flex: 1;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .hero-art {
    width: 100%;
    height: 74px;
    line-height: 0;
  }
  .hero-headline {
    font-family: Georgia, 'Times New Roman', serif;
    font-size: 13px;
    font-weight: 900;
    line-height: 1.1;
    color: #0F172A;
  }
  .hero-summary {
    font-size: 8.1px;
    line-height: 1.22;
    color: #1E293B;
  }
  .hero-why {
    background: #FEF3C7;
    border-left: 2.5px solid #D97706;
    padding: 2.5px 5px;
    font-size: 7.5px;
    line-height: 1.18;
    color: #1C1917;
  }
  .why-tag {
    font-weight: 900;
    color: #92400E;
    letter-spacing: 0.2px;
  }
  .hero-foot {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 7px;
    color: #475569;
    font-weight: 700;
    border-top: 1px solid #E2E8F0;
    padding-top: 2px;
    margin-top: auto;
  }
  .beat-tag {
    text-transform: uppercase;
    letter-spacing: 0.3px;
    color: #334155;
  }

  /* === MINI ZONE (5x2 = 10 ILLUSTRATED CARDS) === */
  .mini-grid {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 5px;
  }
  .mini-card {
    background: #FFFFFF;
    border: 1px solid #CBD5E1;
    border-top: 2.5px solid #0F766E;
    border-radius: 3px;
    padding: 3.5px 4.5px 3px 4.5px;
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }
  .mini-top {
    display: flex;
    align-items: center;
    gap: 3px;
  }
  .pin-mini {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    color: #FFFFFF;
    font-size: 7px;
    font-weight: 900;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  .mini-loc {
    font-size: 6.9px;
    font-weight: 900;
    text-transform: uppercase;
    flex: 1;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .mini-art {
    width: 100%;
    height: 44px;
    line-height: 0;
  }
  .mini-headline {
    font-family: Georgia, 'Times New Roman', serif;
    font-size: 9.2px;
    font-weight: 900;
    line-height: 1.1;
    min-height: 20.5px;
    color: #0F172A;
  }
  .mini-fact {
    font-size: 7.3px;
    line-height: 1.16;
    color: #334155;
  }
  .mini-foot {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 3px;
    font-size: 6.3px;
    font-weight: 700;
    color: #64748B;
    border-top: 0.7px solid #E2E8F0;
    padding-top: 1.5px;
    margin-top: auto;
  }
  .mini-beat {
    text-transform: uppercase;
    color: #475569;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .mini-src {
    white-space: nowrap;
    flex-shrink: 0;
  }

  /* === BOTTOM ZONE: MAP + 2-COLUMN NUMBERED LIST === */
  .bottom-zone {
    display: grid;
    grid-template-columns: 326px 1fr;
    gap: 7px;
    flex: 1;
    min-height: 0;
  }
  .map-panel {
    background: #FFFFFF;
    border: 1px solid #CBD5E1;
    border-radius: 3px;
    padding: 4px 5px;
    display: flex;
    flex-direction: column;
    gap: 3px;
  }
  .map-box {
    width: 100%;
    line-height: 0;
    background: #DCEAF7;
    border: 1px solid #94A3B8;
    border-radius: 3px;
    overflow: hidden;
  }
  .map-key {
    display: flex;
    flex-wrap: wrap;
    gap: 2.5px 5px;
    padding-top: 2px;
  }
  .map-key-item {
    display: inline-flex;
    align-items: center;
    gap: 2.5px;
  }
  .map-key-num {
    width: 11px;
    height: 11px;
    border-radius: 50%;
    color: #FFFFFF;
    font-size: 6.5px;
    font-weight: 900;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  .map-key-txt {
    font-size: 6.6px;
    font-weight: 700;
    color: #1E293B;
    white-space: nowrap;
  }
  .map-caption {
    font-size: 6.7px;
    color: #334155;
    line-height: 1.24;
    border-top: 1px solid #E2E8F0;
    padding-top: 2.5px;
    margin-top: auto;
  }

  .briefs-panel {
    background: #FFFFFF;
    border: 1px solid #CBD5E1;
    border-radius: 3px;
    padding: 4px 6px;
    display: flex;
    flex-direction: column;
    gap: 2.5px;
    min-height: 0;
  }
  .briefs-cols {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
    flex: 1;
    min-height: 0;
  }
  .briefs-col {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .brief-row {
    display: flex;
    align-items: flex-start;
    gap: 4px;
    padding-bottom: 1.2px;
    border-bottom: 0.7px dotted #CBD5E1;
  }
  .brief-row:last-child { border-bottom: none; padding-bottom: 0; }
  .brief-num {
    min-width: 13px;
    height: 13px;
    border-radius: 2px;
    color: #FFFFFF;
    font-size: 6.8px;
    font-weight: 900;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    margin-top: 1px;
  }
  .brief-body {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 0.5px;
  }
  .brief-line1 {
    font-size: 7.5px;
    line-height: 1.1;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .brief-loc { font-weight: 900; }
  .brief-head { font-weight: 800; color: #0F172A; }
  .brief-line2 {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 4px;
    font-size: 6.7px;
    line-height: 1.1;
    color: #334155;
  }
  .brief-fact {
    flex: 1;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .brief-src {
    font-style: normal;
    font-weight: 700;
    color: #64748B;
  }

  /* === FOOTER: HOW SURE + DATE CHECK === */
  .footer {
    display: grid;
    grid-template-columns: 326px 1fr;
    gap: 7px;
    border-top: 2px solid #111318;
    padding-top: 3.5px;
  }
  .foot-box {
    background: #EFECE2;
    border: 1px solid #CBD5E1;
    border-radius: 3px;
    padding: 3px 6px;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .foot-title {
    font-size: 7.2px;
    font-weight: 900;
    letter-spacing: 0.6px;
    text-transform: uppercase;
    color: #0F172A;
  }
  .cert-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2px 5px;
  }
  .cert-item {
    display: flex;
    align-items: center;
    gap: 3px;
    min-width: 0;
  }
  .cert-desc {
    font-size: 6.6px;
    color: #1E293B;
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .datecheck-box {
    background: #FEF2F2;
    border: 1px solid #FECACA;
    border-left: 3.5px solid #B91C1C;
  }
  .dc-line {
    font-size: 7px;
    line-height: 1.24;
    color: #1E293B;
    font-weight: 600;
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
        <span class="mast-tag">THE WORLD IN ONE DAY · PURE FRIDAY EDITION</span>
        <span>00:00–23:59 UTC · ${metrics.totalStories} VERIFIED STORIES · ${metrics.activeRegions} REGIONS · ${metrics.totalBeats} BEATS</span>
      </div>
      <div class="mast-title-row">
        <h1 class="mast-title">Friday 27 November 2026</h1>
        <div class="mast-stamp">
          <div class="mast-stamp-top">WORLD DISPATCH</div>
          <div class="mast-stamp-main">27 NOV · UTC</div>
        </div>
      </div>
      <p class="mast-sub">
        <b>EU €45B Ukraine Loan Stalls in Brussels</b> · US Disables Iran-Blockade Ship · USAF Cloud One Breached · Wall St &amp; $13.4B Black Friday Surge · NZ Hung Parliament
      </p>
    </header>

    <section class="kpi-row" aria-label="Key day indicators">
      <div class="kpi-box" style="border-top-color:#0F172A">
        <div class="kpi-val">${metrics.totalStories}</div>
        <div class="kpi-lbl">Verified Stories</div>
        <div class="kpi-sub">100% Fri 27 Nov UTC</div>
      </div>
      <div class="kpi-box" style="border-top-color:#1D4ED8">
        <div class="kpi-val">${metrics.activeRegions} / ${metrics.totalBeats}</div>
        <div class="kpi-lbl">Regions / Beats</div>
        <div class="kpi-sub">All inhabited continents</div>
      </div>
      <div class="kpi-box" style="border-top-color:#B91C1C">
        <div class="kpi-val">€45B</div>
        <div class="kpi-lbl">EU Ukraine Loan</div>
        <div class="kpi-sub">Delayed to Dec 17–18</div>
      </div>
      <div class="kpi-box" style="border-top-color:#047857">
        <div class="kpi-val">$13.4B</div>
        <div class="kpi-lbl">US Black Friday</div>
        <div class="kpi-sub">Adobe online forecast</div>
      </div>
      <div class="kpi-box" style="border-top-color:#0F766E">
        <div class="kpi-val">+1.60%</div>
        <div class="kpi-lbl">S&amp;P 500 Close</div>
        <div class="kpi-sub">7,297 · Gold +2.9%</div>
      </div>
      <div class="kpi-box" style="border-top-color:#0369A1">
        <div class="kpi-val">65 / 130</div>
        <div class="kpi-lbl">NZ Final Tally</div>
        <div class="kpi-sub">Hung parliament · 1 short</div>
      </div>
    </section>

    <section class="reg-bar-wrap" aria-label="Stories per region">
      <span class="reg-bar-lbl">Stories by region</span>
      <div class="reg-bar">${regionSegments}</div>
    </section>

    <section class="utc-strip" aria-label="The day in UTC">
      <div class="utc-title">THE DAY<br/>IN UTC</div>
      ${utcStops}
    </section>

    <!-- HERO ZONE -->
    <div class="sec-bar">
      <span class="sec-title">Lead Stories · Friday 27 November 2026</span>
      <span class="sec-note">Pins 1–3 on map · Vector illustrations + editorial significance</span>
    </div>
    <section class="hero-grid">${heroCards}</section>

    <!-- MINI ZONE -->
    <div class="sec-bar">
      <span class="sec-title">Global Dispatch · 10 Key Visual Briefs Across Continents</span>
      <span class="sec-note">Pins 4–13 on map · Politics, markets, justice, tech, health &amp; sport</span>
    </div>
    <section class="mini-grid">${miniCards}</section>

    <!-- BOTTOM ZONE -->
    <section class="bottom-zone">
      <aside class="map-panel">
        <div class="sec-bar">
          <span class="sec-title">Where It Happened</span>
          <span class="sec-note">13 Mapped Leads</span>
        </div>
        <div class="map-box">${renderWorldMap()}</div>
        <div class="map-key">${mapLegend}</div>
        <div class="map-caption">
          <b>Global balance:</b> ${metrics.totalStories} strictly date-filtered stories across ${metrics.activeRegions} regions (EUR ${metrics.countsByRegion.EUR}, NAM ${metrics.countsByRegion.NAM}, AFR ${metrics.countsByRegion.AFR}, MEA ${metrics.countsByRegion.MEA}, SEA ${metrics.countsByRegion.SEA}, SAS ${metrics.countsByRegion.SAS}, EAS ${metrics.countsByRegion.EAS}, OCE ${metrics.countsByRegion.OCE}, LAT ${metrics.countsByRegion.LAT}, GLB ${metrics.countsByRegion.GLB}).
        </div>
      </aside>

      <div class="briefs-panel">
        <div class="sec-bar">
          <span class="sec-title">Also on Friday 27 November (14–${metrics.totalStories})</span>
          <span class="sec-note">${metrics.briefCount} additional verified stories · Location, fact, source &amp; certainty</span>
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
        <div class="foot-title">How Sure · Epistemic Source Key</div>
        <div class="cert-grid">${certaintyLegend}</div>
      </div>
      <div class="foot-box datecheck-box">
        <div class="foot-title">Date Check · Adjacent-Day Stories Deliberately Excluded</div>
        <div class="dc-line"><b>Thu 26 Nov &amp; earlier (excluded):</b> ${esc(DATE_CHECK.excludedPrev)}</div>
        <div class="dc-line"><b>Sat 28 Nov &amp; later (excluded):</b> ${esc(DATE_CHECK.excludedNext)}</div>
      </div>
    </footer>
  </main>
</body>
</html>`;
}
