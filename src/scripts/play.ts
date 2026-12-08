// Top-down grid world. Legend:
// T tree · . grass · - path · # fenced garden (4×3) · A–F building body (4×3) · a–f its door · S sign · P spawn
// Sprites: Kenney Tiny Town / Tiny Dungeon (CC0), 12×11 sheets of 16px tiles.
const MAP = [
  'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
  'T..............................T',
  'T..AAAA.......BBBB.......CCCC..T',
  'T..AAAA.......BBBB.......CCCC..T',
  'T..AAaA.......BBbB.......CCcC..T',
  'T....-..........-..........-...T',
  'T....-----------------------...T',
  'T...............-..............T',
  'T..####.........-.........TTT..T',
  'T..####.........-.........TTT..T',
  'T..####......S.P-..............T',
  'T...............-..............T',
  'T..............................T',
  'T..DDDD.......EEEE.......FFFF..T',
  'T..DDDD.......EEEE.......FFFF..T',
  'T..DDdD.......EEeE.......FFfF..T',
  'T....-..........-..........-...T',
  'T....-----------------------...T',
  'T..............................T',
  'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
];
const W = MAP[0].length;
const H = MAP.length;
console.assert(MAP.every((r) => r.length === W), 'MAP rows must be equal length');

const TILE = 16;
const STEP_MS = 150;
const PLAYER = 85;
import { blip, toast } from './game';

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

type Building = { id: string; name: string; section: string; npc: string; sprite: number };
const buildings: Building[] = (window as any).__BUILDINGS__;

// Each keeper stands one tile right of, and one below, their door.
const npcs = buildings.map((b) => {
  const y = MAP.findIndex((r) => r.includes(b.id.toLowerCase()));
  return { ...b, x: MAP[y].indexOf(b.id.toLowerCase()) + 1, y: y + 1 };
});
console.assert(npcs.every((n) => MAP[n.y][n.x] === '.'), 'NPCs must stand on grass');

const at = (x: number, y: number) => MAP[y]?.[x] ?? 'T';
const npcAt = (x: number, y: number) => npcs.find((n) => n.x === x && n.y === y);
const solid = (x: number, y: number) => 'T#S'.includes(at(x, y)) || /[A-Fa-f]/.test(at(x, y)) || !!npcAt(x, y);
/** Who/what the player can talk to on a tile: a building id, 'S' for the sign, or undefined. */
function talkTarget(x: number, y: number) {
  const c = at(x, y);
  if (c === 'S') return 'S';
  if (/[a-f]/.test(c)) return c.toUpperCase();
  return npcAt(x, y)?.id;
}

// ── State ──
const spawnY = MAP.findIndex((r) => r.includes('P'));
const player = { x: MAP[spawnY].indexOf('P'), y: spawnY, fx: 0, fy: 1, px: 0, py: 0, moving: 0, from: { x: 0, y: 0 } };
player.px = player.x; player.py = player.y;
const held = new Set<string>();
let tapped: string | undefined; // buffers a tap released before the next frame
const DIRS: Record<string, [number, number]> = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
const KEYS: Record<string, string> = {
  ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down',
  ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right',
};

// ── Conversation ──
const $ = (id: string) => document.getElementById(id)!;
const play = $('play');
const talk = $('talk');
const portrait = $('portrait');
const nameEl = $('talk-name');
const pageEl = $('talk-page');
const countEl = $('talk-count');
const nextEl = $('talk-next');
const more = $('more') as HTMLAnchorElement;

// ── Progress: which keepers the visitor has talked to (persists across visits) ──
const explored = $('explored');
const visited = new Set<string>(JSON.parse(localStorage.getItem('visited') ?? '[]'));
const renderExplored = () => {
  explored.textContent = `Explored ${visited.size}/${npcs.length}`;
  explored.classList.toggle('done', visited.size === npcs.length);
};
function visit(id: string) {
  if (visited.has(id)) return;
  visited.add(id);
  localStorage.setItem('visited', JSON.stringify([...visited]));
  renderExplored();
  if (visited.size === npcs.length) toast('🏆', 'Quest complete', 'You met everyone in town!');
}
renderExplored();

let pages: Element[] = [];
let pageIdx = 0;
let talkingTo: (typeof npcs)[number] | undefined;
let typing: { timer: number; finish: () => void } | undefined;
const talking = () => talk.classList.contains('show');

/** Reveal an element's text character by character, keeping its markup (links, bold) intact. */
function typeOut(el: HTMLElement) {
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const nodes: [Text, string][] = [];
  while (walker.nextNode()) nodes.push([walker.currentNode as Text, walker.currentNode.nodeValue ?? '']);
  const finish = () => {
    clearInterval(typing?.timer);
    nodes.forEach(([n, full]) => { n.nodeValue = full; });
    typing = undefined;
    nextEl.classList.add('on');
  };
  if (reduced) return finish();
  nodes.forEach(([n]) => { n.nodeValue = ''; });
  let ni = 0;
  let ci = 0;
  nextEl.classList.remove('on');
  typing = {
    finish,
    timer: window.setInterval(() => {
      for (let k = 0; k < 3; k++) { // 3 chars per tick
        while (ni < nodes.length && ci >= nodes[ni][1].length) { ni++; ci = 0; }
        if (ni >= nodes.length) return finish();
        nodes[ni][0].nodeValue = nodes[ni][1].slice(0, ++ci);
      }
      blip(1200, 0.02);
    }, 22),
  };
}

function showPage() {
  pageEl.replaceChildren(pages[pageIdx].cloneNode(true));
  countEl.textContent = `${pageIdx + 1}/${pages.length}`;
  typeOut(pageEl);
}

function openTalk(id: string) {
  const tpl = document.getElementById(`t-${id}`) as HTMLTemplateElement | null;
  if (!tpl) return;
  talkingTo = npcs.find((n) => n.id === id);
  pages = [...tpl.content.querySelectorAll('.page')];
  pageIdx = 0;
  nameEl.textContent = talkingTo ? `${talkingTo.npc.toUpperCase()} · ${talkingTo.name.split(' · ')[0]}` : 'SIGNPOST';
  portrait.classList.toggle('sign', !talkingTo);
  portrait.textContent = talkingTo ? '' : '📜';
  if (talkingTo) {
    portrait.style.setProperty('--col', String(talkingTo.sprite % 12));
    portrait.style.setProperty('--row', String(Math.floor(talkingTo.sprite / 12)));
  }
  more.hidden = !talkingTo;
  if (talkingTo) more.href = `/#${talkingTo.section}`;
  held.clear();
  tapped = undefined;
  talk.classList.add('show');
  play.classList.add('talking');
  blip(660, 0.08);
  showPage();
  if (talkingTo) visit(talkingTo.id);
}

function closeTalk() {
  if (typing) { clearInterval(typing.timer); typing = undefined; }
  talk.classList.remove('show');
  play.classList.remove('talking');
  talkingTo = undefined;
}

function advance() {
  if (typing) return typing.finish(); // first press completes the line
  if (++pageIdx < pages.length) { blip(880, 0.05); showPage(); }
  else { blip(440, 0.08); closeTalk(); }
}

function interact() {
  if (talking()) return advance();
  const id = talkTarget(player.x + player.fx, player.y + player.fy);
  if (id) openTalk(id);
}

// ── Input ──
addEventListener('keydown', (e) => {
  if (KEYS[e.code]) {
    e.preventDefault();
    if (!talking()) { held.add(KEYS[e.code]); tapped = KEYS[e.code]; }
  } else if (['KeyE', 'Space', 'Enter'].includes(e.code) && !(e.target instanceof Element && e.target.closest('a, button'))) {
    e.preventDefault();
    if (!e.repeat) interact();
  } else if (e.code === 'Escape') closeTalk();
});
addEventListener('keyup', (e) => { if (KEYS[e.code]) held.delete(KEYS[e.code]); });
addEventListener('blur', () => held.clear());
talk.addEventListener('click', (e) => { if (!(e.target as Element).closest('a')) advance(); });

document.querySelectorAll<HTMLButtonElement>('[data-dir]').forEach((b) => {
  const d = b.dataset.dir!;
  b.addEventListener('pointerdown', (e) => { e.preventDefault(); if (!talking()) { held.add(d); tapped = d; } });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => b.addEventListener(ev, () => held.delete(d)));
});
document.querySelector('[data-act]')?.addEventListener('click', interact);

// ── Movement (one tile per step, interpolated) ──
function update(now: number) {
  if (player.moving) {
    const t = Math.min(1, (now - player.moving) / STEP_MS);
    player.px = player.from.x + (player.x - player.from.x) * t;
    player.py = player.from.y + (player.y - player.from.y) * t;
    if (t < 1) return;
    player.moving = 0;
  }
  const dir = [...held].pop() ?? tapped;
  tapped = undefined;
  if (!dir) return;
  const [dx, dy] = DIRS[dir];
  player.fx = dx; player.fy = dy;
  if (solid(player.x + dx, player.y + dy)) return;
  blip(player.x % 2 ? 180 : 150, 0.03); // footstep, alternating feet
  player.from = { x: player.x, y: player.y };
  player.x += dx; player.y += dy;
  player.moving = now;
}

// ── Rendering ──
const canvas = $('world') as HTMLCanvasElement;
const ctx = canvas.getContext('2d')!;
let scale = 3;

function resize() {
  const dpr = devicePixelRatio || 1;
  canvas.width = Math.round(innerWidth * dpr);
  canvas.height = Math.round(innerHeight * dpr);
  // Integer scale keeps pixels crisp; aim for ~14 tiles across the short side.
  scale = Math.max(2, Math.round(Math.min(canvas.width, canvas.height) / (TILE * 14)));
  ctx.imageSmoothingEnabled = false;
}
addEventListener('resize', resize);
resize();

const load = (src: string) => new Promise<HTMLImageElement>((ok, fail) => {
  const img = new Image();
  img.onload = () => ok(img);
  img.onerror = fail;
  img.src = src;
});
let town: HTMLImageElement;
let dungeon: HTMLImageElement;
const spr = (img: HTMLImageElement, id: number, x: number, y: number, s: number) =>
  ctx.drawImage(img, (id % 12) * TILE, Math.floor(id / 12) * TILE, TILE, TILE, x, y, s, s);
/** Draw a character sprite, mirrored when `flip` (sheet sprites face right). */
function actor(id: number, x: number, y: number, s: number, flip: boolean) {
  if (!flip) return spr(dungeon, id, x, y, s);
  ctx.save();
  ctx.translate(x + s, y);
  ctx.scale(-1, 1);
  spr(dungeon, id, 0, 0, s);
  ctx.restore();
}

// 4×3 blocks: rows are roof, roof, wall (door at column 2, matching the MAP).
const RED = [[52, 53, 53, 54], [64, 65, 65, 66], [72, 84, 85, 75]];
const STONE = [[48, 49, 49, 50], [60, 61, 61, 62], [76, 88, 89, 79]];
const STYLE: Record<string, number[][]> = { A: RED, B: STONE, C: RED, D: STONE, E: STONE, F: RED };
const GARDEN = [[44, 45, 45, 46], [56, 29, 5, 58], [68, 69, 69, 70]];

// Top-left corner of every multi-tile block, keyed by its letter.
const origin: Record<string, [number, number]> = {};
MAP.forEach((r, y) => [...r].forEach((c, x) => {
  const k = c === '#' ? c : c.toUpperCase();
  if ((k === '#' || STYLE[k]) && !origin[k]) origin[k] = [x, y];
}));

const hash = (x: number, y: number) => (x * 73856093) ^ (y * 19349663);
function drawTile(c: string, x: number, y: number, dx: number, dy: number, s: number) {
  const h = Math.abs(hash(x, y));
  spr(town, h % 5 === 0 ? 1 : h % 29 === 0 ? 2 : 0, dx, dy, s); // grass under everything
  const block = c === '#' ? GARDEN : STYLE[c.toUpperCase()];
  if (block) {
    const [ox, oy] = origin[c === '#' ? '#' : c.toUpperCase()];
    return spr(town, block[y - oy][x - ox], dx, dy, s);
  }
  if (c === '-') spr(town, 39, dx, dy, s);
  else if (c === 'S') spr(town, 83, dx, dy, s);
  else if (c === 'T') spr(town, x > 0 && y > 0 && x < W - 1 && y < H - 1 ? [3, 15, 27][h % 3] : [16, 28][h % 2], dx, dy, s);
}

/** Speech bubble with "!" above a tile, bobbing. */
function bubble(cx: number, top: number, now: number) {
  const u = scale;
  const y = top - 12 * u - (Math.floor(now / 300) % 2) * u;
  ctx.fillStyle = '#000';
  ctx.fillRect(cx - 5 * u, y - u, 10 * u, 11 * u);
  ctx.fillStyle = '#fff';
  ctx.fillRect(cx - 4 * u, y, 8 * u, 9 * u);
  ctx.fillRect(cx - u, y + 9 * u, 2 * u, 2 * u); // tail
  ctx.fillStyle = '#e4572e';
  ctx.fillRect(cx - u, y + 1 * u, 2 * u, 4 * u);
  ctx.fillRect(cx - u, y + 6 * u, 2 * u, 2 * u);
}

let startedAt = 0;
function render(now: number) {
  const s = TILE * scale;
  // Camera centered on player, clamped to map edges.
  const camX = Math.max(0, Math.min(player.px * s + s / 2 - canvas.width / 2, W * s - canvas.width));
  const camY = Math.max(0, Math.min(player.py * s + s / 2 - canvas.height / 2, H * s - canvas.height));
  const ox = W * s < canvas.width ? (canvas.width - W * s) / 2 : -camX;
  const oy = H * s < canvas.height ? (canvas.height - H * s) / 2 : -camY;
  const sx = (x: number) => Math.round(ox + x * s);
  const sy = (y: number) => Math.round(oy + y * s);

  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) drawTile(at(x, y), x, y, sx(x), sy(y), s);

  // Building labels
  ctx.font = `${6 * scale}px "Press Start 2P", monospace`;
  ctx.textAlign = 'center';
  for (const b of buildings) {
    const [col, row] = origin[b.id];
    const label = b.name.split(' · ')[0];
    const lx = sx(col + 2);
    const ly = sy(row) - 6 * scale;
    const w = ctx.measureText(label).width + 8 * scale;
    ctx.fillStyle = 'rgba(0,0,0,.65)';
    ctx.fillRect(lx - w / 2, ly - 8 * scale, w, 11 * scale);
    ctx.fillStyle = visited.has(b.id) ? '#6ee7a8' : '#ffcc4d'; // green once talked to
    ctx.fillText(label, lx, ly);
  }

  // NPCs: idle bob, face the player.
  const bob = Math.floor(now / 500) % 2;
  for (const n of npcs) {
    const lift = talkingTo === n ? Math.floor(now / 150) % 2 : bob; // chatter faster while talking
    actor(n.sprite, sx(n.x), sy(n.y) - lift * scale, s, player.x < n.x);
  }

  // Player: hop while walking, mirror when facing left.
  actor(PLAYER, sx(player.px), Math.round(sy(player.py) - (player.moving ? scale * 2 : 0)), s, player.fx < 0);

  // "!" over whatever the player is facing and can talk to.
  if (!talking() && !player.moving) {
    const tx = player.x + player.fx;
    const ty = player.y + player.fy;
    if (talkTarget(tx, ty)) bubble(sx(tx) + s / 2, sy(ty), now);
  }

  // Iris-in transition on start.
  const t = reduced ? 1 : Math.min(1, (now - startedAt) / 900);
  if (t < 1) {
    const r = Math.hypot(canvas.width, canvas.height) * t * t;
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.rect(0, 0, canvas.width, canvas.height);
    ctx.arc(sx(player.px) + s / 2, sy(player.py) + s / 2, r, 0, Math.PI * 2, true);
    ctx.fill('evenodd');
  }
}

function loop(now: number) {
  update(now);
  render(now);
  requestAnimationFrame(loop);
}
Promise.all([load('/play/town.png'), load('/play/dungeon.png'), document.fonts.ready]).then(([t, d]) => {
  town = t;
  dungeon = d;
  $('loading').classList.add('done');
  requestAnimationFrame((now) => { startedAt = now; loop(now); });
});
