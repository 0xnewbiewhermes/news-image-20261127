import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { computeMetrics } from './data.ts';
import { renderBroadsheetHtml } from './render.ts';

const ROOT = join(import.meta.dirname, '..');
const TMP_DIR = join(ROOT, '.tmp');
const HTML_PATH = join(TMP_DIR, 'broadsheet.html');
const TELEMETRY_HTML_PATH = join(TMP_DIR, 'telemetry.html');
const PREVIEW_HTML_PATH = join(TMP_DIR, 'preview300.html');
const PNG_PATH = join(ROOT, 'entry.png');
const PREVIEW_300_PATH = join(TMP_DIR, 'preview-300.png');

function findEdge(): string {
  const candidates = [
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  ];
  for (const p of candidates) {
    if (existsSync(p)) return p;
  }
  throw new Error('Microsoft Edge not found for headless rendering');
}

function readPngDimensions(pngPath: string): { width: number; height: number; bytes: number } {
  const buf = readFileSync(pngPath);
  const sig = buf.subarray(0, 8).toString('hex');
  if (sig !== '89504e470d0a1a0a') {
    throw new Error(`Invalid PNG signature: ${sig}`);
  }
  const width = buf.readUInt32BE(16);
  const height = buf.readUInt32BE(20);
  return { width, height, bytes: buf.length };
}

function runSpatialTelemetry(edgePath: string, html: string) {
  const probeScript = `<script>
    window.addEventListener('DOMContentLoaded', () => {
      const page = document.getElementById('broadsheet');
      const pageRect = page.getBoundingClientRect();
      const issues = [];
      const cards = document.querySelectorAll('.hero-card, .mini-card, .brief-row, .kpi-box, .foot-box, .map-panel, .briefs-panel');
      for (const el of cards) {
        const r = el.getBoundingClientRect();
        if (r.right > 1024.5 || r.bottom > 1024.5 || r.left < -0.5 || r.top < -0.5) {
          issues.push({ type: 'out-of-bounds', cls: el.className, id: el.dataset.storyId || '', rect: { l: +r.left.toFixed(1), t: +r.top.toFixed(1), r: +r.right.toFixed(1), b: +r.bottom.toFixed(1) } });
        }
        if (el.scrollHeight > el.clientHeight + 1.5) {
          issues.push({ type: 'vertical-overflow', cls: el.className, id: el.dataset.storyId || '', scrollH: el.scrollHeight, clientH: el.clientHeight });
        }
      }
      const truncated = [];
      const textEls = document.querySelectorAll('.mast-sub, .brief-line1, .brief-fact, .dc-line, .utc-label, .mini-loc, .mini-headline, .mini-fact, .kicker-text, .map-key-txt, .cert-desc');
      for (const el of textEls) {
        if (el.scrollWidth > el.clientWidth + 1.5) {
          truncated.push({ cls: el.className, text: el.textContent.trim().slice(0, 80), scrollW: el.scrollWidth, clientW: el.clientWidth });
        }
      }
      const report = {
        pageScrollW: page.scrollWidth,
        pageScrollH: page.scrollHeight,
        pageRect: { w: +pageRect.width.toFixed(1), h: +pageRect.height.toFixed(1) },
        issueCount: issues.length,
        truncatedCount: truncated.length,
        issues,
        truncated,
      };
      const pre = document.createElement('pre');
      pre.id = 'telemetry-json';
      pre.textContent = JSON.stringify(report);
      document.body.appendChild(pre);
    });
  </script>`;

  const instrumented = html.replace('</body>', `${probeScript}</body>`);
  writeFileSync(TELEMETRY_HTML_PATH, instrumented, 'utf8');

  const dom = execFileSync(
    edgePath,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      '--window-size=1024,1024',
      '--force-device-scale-factor=1',
      '--dump-dom',
      pathToFileURL(TELEMETRY_HTML_PATH).href,
    ],
    { encoding: 'utf8', maxBuffer: 20 * 1024 * 1024 }
  );

  const match = dom.match(/<pre id="telemetry-json">([\s\S]*?)<\/pre>/);
  if (!match) {
    throw new Error('Could not extract telemetry JSON from DOM');
  }
  const decoded = match[1]
    .replaceAll('&quot;', '"')
    .replaceAll('&amp;', '&')
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>');
  return JSON.parse(decoded);
}

function render300Preview(edgePath: string) {
  const pngUrl = pathToFileURL(PNG_PATH).href;
  const html = `<!DOCTYPE html><html><head><style>*{margin:0;padding:0}html,body{width:300px;height:300px;overflow:hidden}img{width:300px;height:300px;display:block;image-rendering:high-quality}</style></head><body><img src="${pngUrl}"/></body></html>`;
  writeFileSync(PREVIEW_HTML_PATH, html, 'utf8');
  execFileSync(edgePath, [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--hide-scrollbars',
    '--window-size=300,300',
    '--force-device-scale-factor=1',
    `--screenshot=${PREVIEW_300_PATH}`,
    pathToFileURL(PREVIEW_HTML_PATH).href,
  ]);
}

function main() {
  mkdirSync(TMP_DIR, { recursive: true });
  const metrics = computeMetrics();
  const html = renderBroadsheetHtml();
  writeFileSync(HTML_PATH, html, 'utf8');

  const edgePath = findEdge();
  execFileSync(edgePath, [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--hide-scrollbars',
    '--window-size=1024,1024',
    '--force-device-scale-factor=1',
    `--screenshot=${PNG_PATH}`,
    pathToFileURL(HTML_PATH).href,
  ]);

  const dims = readPngDimensions(PNG_PATH);
  const sizeKb = (dims.bytes / 1024).toFixed(1);
  if (dims.width !== 1024 || dims.height !== 1024) {
    throw new Error(`Unexpected PNG dimensions: ${dims.width}x${dims.height}`);
  }
  if (dims.bytes > 1048576) {
    throw new Error(`PNG exceeds 1 MiB limit: ${dims.bytes} bytes`);
  }

  render300Preview(edgePath);
  const telemetry = runSpatialTelemetry(edgePath, html);
  writeFileSync(join(TMP_DIR, 'telemetry.json'), JSON.stringify(telemetry, null, 2), 'utf8');

  console.log(
    JSON.stringify(
      {
        metrics,
        png: { width: dims.width, height: dims.height, bytes: dims.bytes, sizeKb: `${sizeKb} KB` },
        preview300Bytes: statSync(PREVIEW_300_PATH).size,
        telemetrySummary: {
          pageScrollW: telemetry.pageScrollW,
          pageScrollH: telemetry.pageScrollH,
          issueCount: telemetry.issueCount,
          truncatedCount: telemetry.truncatedCount,
          issues: telemetry.issues,
          truncated: telemetry.truncated,
        },
      },
      null,
      2
    )
  );
}

main();
