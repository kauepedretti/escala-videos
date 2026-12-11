// TikTok Yu-Gi-Oh 01 — Cartas do Sistema Solar (2D canvas, sem logo, sem vinheta do Instagram)
const W = 1080, H = 1920, PI = Math.PI;
const GREEN = '#3CFF7A', BLUE = '#9cc8ff', RED = '#ff5a3c';
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a, b, x) => { const s = clamp((x - a) / (b - a)); return s * s * (3 - 2 * s); };
const eo = s => 1 - Math.pow(1 - s, 3);
const lerp = (a, b, s) => a + (b - a) * s;
const out = document.getElementById('out'), ctx = out.getContext('2d');

// ---------- imagens ----------
const IMG = {};
const PHOTOS = ['sol', 'mercurio', 'venus', 'terra', 'olimpo', 'jupiter', 'saturno', 'urano', 'netuno', 'plutao', 'sgra'];
const CARDS = ['sun', 'mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto', 'darkhole'];
function load(key, src) { return new Promise(r => { const i = new Image(); i.onload = () => { IMG[key] = i; r(); }; i.onerror = () => r(); i.src = src; }); }

// ---------- segmentos ----------
const SEG = [
 { k: 'intro', a: 0, b: 8.29 },
 { k: 'sun', a: 8.29, b: 20.16, name: 'THE SUPREMACY SUN', chips: 'NÍVEL 10 · ATK 3000 · DEF 3000', photo: 'sol', cred: 'foto real · NASA/SDO',
   facts: [[10.6, '3000 ATK', 'o maior ataque das 10 cartas'], [14.58, '99,8%', 'da massa do Sistema Solar']] },
 { k: 'mercury', a: 20.16, b: 26.55, name: 'THE TRIPPER MERCURY', chips: 'NÍVEL 8 · ATK 2000 · ÁGUA', photo: 'mercurio', photoMode: 'cover', cred: 'superfície real de Mercúrio · NASA/MESSENGER',
   facts: [[21.58, 'O MENOR', 'e o mais perto do Sol'], [24.12, '88 DIAS', 'para dar uma volta no Sol']] },
 { k: 'venus', a: 26.55, b: 35.71, name: 'SPLENDID VENUS', chips: 'NÍVEL 8 · ATK 2800 · LUZ', photo: 'venus', cred: 'foto real · NASA/Mariner 10',
   bars: { t: 28.3, title: 'EM DIAS TERRESTRES', rows: [['1 DIA (girar)', 243, GREEN, 30.34], ['1 ANO (volta no Sol)', 225, '#ffffff', 32.87]], max: 250, unit: ' dias' } },
 { k: 'earth', a: 35.71, b: 42.5, name: 'ELEMENTAL HERO TERRA FIRMA', chips: 'NÍVEL 8 · ATK 2500 · TERRA', photo: 'terra', cred: 'foto real · NASA (Blue Marble 2012)',
   zoom: [38.58, 40.6], facts: [[38.58, 'A TERRA', 'aparece atrás dele, na arte'], [40.78, 'O HERÓI', 'a única com cara de herói']] },
 { k: 'mars', a: 42.5, b: 53.3, name: 'THE BLAZING MARS', chips: 'NÍVEL 8 · ATK 2600 · FOGO', photo: 'olimpo', photoMode: 'cover', cred: 'foto real · Monte Olimpo · NASA/Viking',
   facts: [[43.93, 'FOGO', 'atributo da carta']],
   bars: { t: 49.62, title: 'ALTURA', rows: [['MONTE OLIMPO (Marte)', 22, GREEN, 49.62], ['EVEREST (Terra)', 8.8, '#ffffff', 50.6]], max: 24, unit: ' km', approx: true } },
 { k: 'jupiter', a: 53.3, b: 62.96, name: 'THE GRAND JUPITER', chips: 'NÍVEL 8 · ATK 2500 · TREVAS', photo: 'jupiter', cred: 'foto real · NASA/Voyager 1',
   facts: [[56.05, '1.300+', 'Terras cabem dentro dele']],
   bars: { t: 59.01, title: 'ATAQUE DA CARTA', rows: [['THE GRAND JUPITER', 2500, '#ffffff', 59.01], ['SPLENDID VENUS', 2800, GREEN, 61.57]], max: 3000, unit: ' ATK', noApprox: true } },
 { k: 'saturn', a: 62.96, b: 68.91, name: 'THE BIG SATURN', chips: 'NÍVEL 8 · ATK 2800 · MÁQUINA', photo: 'saturno', cred: 'foto real · NASA/Voyager 1',
   facts: [[64.28, 'MÁQUINA', 'tipo da carta'], [66.26, '0,69 g/cm³', 'menos denso que a água (1 g/cm³)']] },
 { k: 'uranus', a: 68.91, b: 76.9, name: 'THE DESPAIR URANUS', chips: 'NÍVEL 8 · ATK 2900 · PEDRA', photo: 'urano', cred: 'foto real · NASA/Voyager 2',
   facts: [[70.54, 'PEDRA × GELO', 'a carta é pedra; Urano é gigante de gelo'], [74.69, '98°', 'de inclinação do eixo']], tilt: 73.61 },
 { k: 'neptune', a: 76.9, b: 87.68, name: 'THE TYRANT NEPTUNE', chips: 'NÍVEL 10 · ATK 0 · DEF 0', photo: 'netuno', cred: 'foto real · NASA/Voyager 2',
   facts: [[78.35, 'NÍVEL 10', 'igual ao Sol'], [80.1, 'ATK 0', 'copia o ATK do monstro oferecido'], [83.7, '2.000+ km/h', 'ventos de Netuno']] },
 { k: 'pluto', a: 87.68, b: 93.79, name: 'THE SUPPRESSION PLUTO', chips: 'NÍVEL 8 · ATK 2600 · TREVAS', photo: 'plutao', cred: 'foto real · NASA/New Horizons',
   facts: [[89.14, '2006', 'Plutão deixou de ser planeta (IAU)'], [92.0, 'NA CARTA', 'continua sendo planeta']] },
 { k: 'darkhole', a: 93.79, b: 107.14, name: 'DARK HOLE', chips: 'CARTA MÁGICA', photo: 'sgra', photoFrom: 97.52, cred: 'imagem real · Sagitário A* · EHT/ESO',
   facts: [[95.23, 'TODOS', 'os monstros do campo são destruídos'], [104.7, '4 MILHÕES', 'de vezes a massa do Sol']] },
 { k: 'final', a: 107.14, b: 110.9 },
 { k: 'cta', a: 110.9, b: DURATION },
];

// ---------- fundo ----------
const BG = document.createElement('canvas'); BG.width = W; BG.height = H;
{ const b = BG.getContext('2d'); b.fillStyle = '#000'; b.fillRect(0, 0, W, H);
  let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 900; i++) { const x = r() * W, y = r() * H, a = 0.15 + 0.6 * Math.pow(r(), 3), z = r() < 0.06 ? 2 : 1.1; b.globalAlpha = a; b.fillStyle = '#fff'; b.beginPath(); b.arc(x, y, z, 0, 2 * PI); b.fill(); }
  b.globalAlpha = 1; const g = b.createLinearGradient(0, 0, 0, 700); g.addColorStop(0, 'rgba(0,0,0,0.85)'); g.addColorStop(1, 'rgba(0,0,0,0)'); b.fillStyle = g; b.fillRect(0, 0, W, 700);
  const v = b.createRadialGradient(W / 2, H * 0.45, H * 0.25, W / 2, H * 0.45, H * 0.8); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.7)'); b.fillStyle = v; b.fillRect(0, 0, W, H); }

// ---------- utilidades ----------
function txt(s, x, y, o = {}) {
  const { size = 40, font = 'SG', weight = 700, color = '#fff', align = 'center', alpha = 1, ls = 0, stroke = false, shadow = true } = o;
  if (alpha <= 0 || !s) return; ctx.save(); ctx.globalAlpha = alpha; ctx.font = `${weight} ${size}px ${font}`; ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = 'middle';
  if (ls) ctx.letterSpacing = ls + 'px';
  if (stroke) { ctx.lineJoin = 'round'; ctx.lineWidth = size * 0.2; ctx.strokeStyle = 'rgba(0,0,0,0.85)'; ctx.strokeText(s, x, y); }
  if (shadow) { ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 18; }
  ctx.fillText(s, x, y); ctx.restore();
}
function fitSize(s, size, maxW, weight = 700, font = 'SG') { ctx.font = `${weight} ${size}px ${font}`; const w = ctx.measureText(s).width; return w > maxW ? size * maxW / w : size; }
function rrect(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function drawImg(img, x, y, w, h, mode = 'contain', alpha = 1, radius = 0) {
  if (!img || alpha <= 0) return; ctx.save(); ctx.globalAlpha = alpha;
  const ir = img.width / img.height, br = w / h; let dw, dh;
  if ((mode === 'cover') === (ir > br)) { dh = h; dw = h * ir; } else { dw = w; dh = w / ir; }
  if (radius || mode === 'cover') { rrect(x, y, w, h, radius || 24); ctx.clip(); }
  ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh); ctx.restore();
}
function note(lines, alpha) { if (alpha <= 0) return; lines.forEach((l, i) => txt(l, W - 50, 1760 - (lines.length - 1 - i) * 32, { size: 22, font: 'JB', weight: 500, align: 'right', color: 'rgba(255,255,255,0.55)', alpha, shadow: false })); }

// card slot: x 60..480 (w 420, h 612), y 470
const CX = 60, CY = 470, CW = 420, CH = 612;
function card(key, x, y, w, alpha, scale = 1) {
  if (alpha <= 0) return; const h = w * 86 / 59; ctx.save(); ctx.globalAlpha = alpha;
  ctx.translate(x + w / 2, y + h / 2); ctx.scale(scale, scale); ctx.translate(-w / 2, -h / 2);
  const img = IMG['card-' + key];
  ctx.shadowColor = 'rgba(60,255,122,0.35)'; ctx.shadowBlur = 40;
  if (img) { rrect(0, 0, w, h, w * 0.03); ctx.fillStyle = '#000'; ctx.fill(); ctx.shadowBlur = 0; rrect(0, 0, w, h, w * 0.03); ctx.clip(); ctx.drawImage(img, 0, 0, w, h); }
  else { ctx.shadowBlur = 0; rrect(0, 0, w, h, w * 0.04); ctx.fillStyle = 'rgba(20,30,24,0.85)'; ctx.fill(); ctx.setLineDash([14, 10]); ctx.lineWidth = 4; ctx.strokeStyle = GREEN; ctx.stroke(); ctx.setLineDash([]);
    ctx.globalAlpha = alpha; ctx.fillStyle = GREEN; ctx.font = `700 ${w * 0.08}px SG`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('CARTA', w / 2, h / 2 - w * 0.06);
    ctx.font = `500 ${w * 0.05}px JB`; ctx.fillStyle = '#fff'; ctx.fillText(key.toUpperCase(), w / 2, h / 2 + w * 0.06); }
  ctx.restore();
}

// ---------- legendas (46 px, abaixo do centro) ----------
function parseCap(text) {
  const toks = []; const re = /\*\{([^|}]*)\|([^}]*)\}\*|\{([^|}]*)\|([^}]*)\}|(\S+)/g; let m;
  while ((m = re.exec(text))) {
    if (m[1] !== undefined) m[1].split(' ').forEach((d, i, a) => toks.push({ d, w: m[2].length / a.length, hl: true }));
    else if (m[3] !== undefined) m[3].split(' ').forEach((d, i, a) => toks.push({ d, w: m[4].length / a.length, hl: false }));
    else { const hl = /^\*.*\*$/.test(m[5]); const d = m[5].replace(/^\*|\*$/g, ''); toks.push({ d, w: d.length, hl }); }
  }
  return toks;
}
const CAPS = P.map(([s, e, text]) => ({ s, e, toks: parseCap(text) }));
const capL = {};
function capLayout(i) {
  if (capL[i]) return capL[i]; const c = CAPS[i]; ctx.font = '700 46px SG'; const sp = ctx.measureText(' ').width;
  const lines = [[]]; let w = 0;
  for (const t of c.toks) { t.ww = ctx.measureText(t.d).width; if (w + t.ww > 900 && lines[lines.length - 1].length) { lines.push([]); w = 0; } lines[lines.length - 1].push(t); w += t.ww + sp; }
  const tot = c.toks.reduce((a, t) => a + t.w, 0); let acc = 0; const items = [];
  lines.forEach((ln, li) => { const lw = ln.reduce((a, t) => a + t.ww, 0) + sp * (ln.length - 1); let x = W / 2 - lw / 2;
    for (const t of ln) { items.push({ ...t, x, li, t0: c.s + (c.e - c.s) * (acc / tot) * 0.95 }); acc += t.w; x += t.ww + sp; } });
  return capL[i] = { items, n: lines.length };
}
function captions(t) {
  for (let i = 0; i < CAPS.length; i++) {
    const c = CAPS[i], next = CAPS[i + 1] ? CAPS[i + 1].s : AUDIO_END + 0.2; const end = Math.min(c.e + 0.6, next - 0.03);
    if (t < c.s - 0.05 || t > end) continue; const fade = 1 - ss(end - 0.12, end, t); const L = capLayout(i); const y0 = 1420 - (L.n - 1) * 29;
    for (const it of L.items) { const k = eo(clamp((t - it.t0) / 0.14)); if (k <= 0) continue;
      txt(it.d, it.x, y0 + it.li * 58 + (1 - k) * 10, { size: 46, align: 'left', alpha: k * fade, color: it.hl ? GREEN : '#fff', stroke: true }); }
  }
}

// ---------- blocos ----------
function hud(sg, t, a) {
  const k = eo(clamp((t - sg.a) / 0.45));
  const s = fitSize(sg.name, 64, 960);
  txt(sg.name, W / 2, 300 - (1 - k) * 20, { size: s, alpha: a * k });
  ctx.save(); ctx.font = '500 28px JB'; ctx.letterSpacing = '3px'; const cw = ctx.measureText(sg.chips).width + 48; ctx.restore();
  ctx.save(); ctx.globalAlpha = a * k * 0.9; rrect(W / 2 - cw / 2, 360, cw, 52, 26); ctx.strokeStyle = GREEN; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
  txt(sg.chips, W / 2, 387, { size: 28, font: 'JB', weight: 500, color: GREEN, alpha: a * k, ls: 3, shadow: false });
}
function photoBlock(sg, t, a) {
  const from = sg.photoFrom || sg.a; const k = eo(clamp((t - from) / 0.5)); if (k <= 0) return;
  const x = 520, y = 500, w = 520, h = 560;
  if (sg.photoMode === 'cover') drawImg(IMG[sg.photo], x, y + 30, w, h - 60, 'cover', a * k, 24);
  else { const z = 1 + 0.04 * clamp((t - from) / (sg.b - from)); const ww = w * z, hh = h * z; drawImg(IMG[sg.photo], x + (w - ww) / 2, y + (h - hh) / 2, ww, hh, 'contain', a * k); }
  if (sg.tilt !== undefined) tiltSchematic(t, a, x + w / 2, y + h / 2, sg.tilt);
}
function tiltSchematic(t, a, cx, cy, t0) {
  const k = eo(clamp((t - t0) / 0.8)); if (k <= 0) return; ctx.save(); ctx.globalAlpha = a * k; ctx.translate(cx, cy);
  // linha da órbita (horizontal) e eixo inclinado 98° em relação à perpendicular da órbita
  ctx.setLineDash([10, 10]); ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, -300); ctx.lineTo(0, 300); ctx.stroke(); ctx.setLineDash([]);
  const ang = 98 * PI / 180 * k; ctx.rotate(ang); ctx.strokeStyle = GREEN; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, -265); ctx.lineTo(0, 265); ctx.stroke(); ctx.rotate(-ang);
  ctx.strokeStyle = GREEN; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, 120, -PI / 2, -PI / 2 + ang); ctx.stroke(); ctx.restore();
  txt(Math.round(98 * k) + '°', cx + 150, cy - 160, { size: 54, color: GREEN, alpha: a * k, stroke: true });
}
function factBlock(sg, t, a) {
  if (!sg.facts) return; let cur = null, idx = -1;
  sg.facts.forEach((f, i) => { if (t >= f[0]) { cur = f; idx = i; } }); if (!cur) return;
  if (sg.bars && t >= sg.bars.t) return;
  const k = eo(clamp((t - cur[0]) / 0.35)); const s = fitSize(cur[1], 84, 940);
  txt(cur[1], W / 2, 1150 + (1 - k) * 14, { size: s, color: GREEN, alpha: a * k, stroke: true });
  txt(cur[2], W / 2, 1222, { size: 30, weight: 500, alpha: a * k * 0.9 });
}
function barsBlock(sg, t, a) {
  const B = sg.bars; if (!B || t < B.t) return; const k0 = eo(clamp((t - B.t) / 0.3));
  txt(B.title, 80, 1105, { size: 24, font: 'JB', weight: 500, align: 'left', color: 'rgba(255,255,255,0.7)', alpha: a * k0, ls: 3, shadow: false });
  B.rows.forEach(([lab, v, col, t1], i) => {
    const k = eo(clamp((t - t1) / 0.7)); if (k <= 0) return; const y = 1140 + i * 78, x = 80, full = 700, w = full * v / B.max * k;
    txt(lab, x, y + 4, { size: 26, weight: 500, align: 'left', alpha: a * k, shadow: false });
    ctx.save(); ctx.globalAlpha = a * k; rrect(x, y + 24, Math.max(6, w), 28, 14); ctx.fillStyle = col; ctx.fill(); ctx.restore();
    const val = (B.approx ? '~' : '') + v.toLocaleString('pt-BR') + B.unit;
    txt(val, x + w + 20, y + 38, { size: 34, align: 'left', color: col, alpha: a * k, stroke: true });
  });
}

function intro(t, a) {
  // gancho no centro (2,5 s), depois o título sobe
  const up = eo(clamp((t - 2.6) / 0.6));
  const y = lerp(880, 300, up), s1 = lerp(96, 60, up);
  txt('YU-GI-OH', W / 2, y - lerp(110, 62, up), { size: lerp(54, 34, up), font: 'JB', weight: 500, color: GREEN, alpha: a * eo(clamp(t / 0.4)), ls: 6 });
  txt('CARTAS COM NOME', W / 2, y, { size: s1, alpha: a * eo(clamp(t / 0.4)) });
  txt('DE PLANETA', W / 2, y + lerp(100, 64, up), { size: s1, color: GREEN, alpha: a * eo(clamp((t - 0.6) / 0.4)) });
  // fileira do Sistema Solar (esquema fora de escala, fotos reais)
  const row = [['sol', 210], ['mercurio', 52], ['venus', 80], ['terra', 82], ['olimpo', 62], ['jupiter', 150], ['saturno', 130], ['urano', 96], ['netuno', 94], ['plutao', 46]];
  const k = clamp((t - 2.84) / 2.2); if (k <= 0) return;
  const totalW = row.reduce((a, r) => a + r[1], 0) + 14 * (row.length - 1); const sc = 1000 / totalW; let x = 40; const cy = 760;
  row.forEach(([key, d0], i) => { const d = d0 * sc; const ki = eo(clamp(k * row.length - i)); const img = IMG[key];
    if (img && ki > 0) { ctx.save(); ctx.globalAlpha = a * ki; ctx.beginPath(); ctx.arc(x + d / 2, cy, d / 2, 0, 2 * PI); ctx.clip();
      const r = img.width / img.height; const dh = d * (key === 'olimpo' || key === 'jupiter' || key === 'saturno' ? 1.6 : 1.02); ctx.drawImage(img, x + d / 2 - dh * r / 2, cy - dh / 2, dh * r, dh); ctx.restore();
      if (key === 'plutao') { const pk = ss(4.87, 5.2, t); ring(x + d / 2, cy, d / 2 + 10, a * pk * (0.6 + 0.4 * Math.sin(t * 8))); } }
    x += d + 14; });
  // buraco negro
  const bk = eo(clamp((t - 5.75) / 0.6)); if (bk > 0 && IMG.sgra) { ctx.save(); ctx.globalAlpha = a * bk; ctx.beginPath(); ctx.arc(W / 2, 1035, 95, 0, 2 * PI); ctx.clip(); ctx.drawImage(IMG.sgra, W / 2 - 120, 1035 - 120, 240, 240); ctx.restore();
    txt('+ 1 BURACO NEGRO', W / 2, 1170, { size: 38, color: GREEN, alpha: a * bk, stroke: true }); }
  note(['esquema ilustrativo · fora de escala', 'fotos reais: NASA · EHT/ESO'], a * ss(2.9, 3.3, t));
}
function ring(x, y, r, alpha, color = GREEN, lw = 4) { if (alpha <= 0) return; ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * PI); ctx.stroke(); ctx.restore(); }

function finalGrid(t, a) {
  txt('TODO O SISTEMA SOLAR', W / 2, 300, { size: 60, alpha: a * eo(clamp((t - 107.2) / 0.4)) });
  txt('NUMA MESA', W / 2, 375, { size: 60, color: GREEN, alpha: a * eo(clamp((t - 109.2) / 0.4)) });
  const w = 150, h = w * 86 / 59, gap = 18;
  CARDS.forEach((key, i) => { const row = i < 6 ? 0 : 1, col = row ? i - 6 : i, n = row ? 5 : 6;
    const x = W / 2 - (n * w + (n - 1) * gap) / 2 + col * (w + gap), y = 520 + row * (h + 30);
    const k = eo(clamp((t - 107.14 - i * 0.12) / 0.4)); card(key, x, y + (1 - k) * 40, w, a * k); });
  note(['cartas: © Konami / Kazuki Takahashi'], a);
}
function cta(t, a) {
  const k = eo(clamp((t - 110.9) / 0.5));
  txt('SIGA PARA MAIS', W / 2, 800, { size: 70, alpha: a * k });
  txt('CURIOSIDADES', W / 2, 890, { size: 70, color: GREEN, alpha: a * k });
  txt('SOBRE SEUS', W / 2, 980, { size: 70, alpha: a * eo(clamp((t - 111.1) / 0.5)) });
  txt('ANIMES PREFERIDOS', W / 2, 1070, { size: 70, color: GREEN, alpha: a * eo(clamp((t - 111.3) / 0.5)) });
}

function segAlpha(sg, t) { return ss(sg.a - 0.05, sg.a + 0.3, t) * (1 - ss(sg.b - 0.25, sg.b + 0.02, t)); }

window.renderAt = function (t) {
  ctx.globalAlpha = 1; ctx.drawImage(BG, 0, 0);
  for (const sg of SEG) {
    if (t < sg.a - 0.1 || t > sg.b + 0.1) continue; const a = segAlpha(sg, t); if (a <= 0) continue;
    if (sg.k === 'intro') intro(t, a);
    else if (sg.k === 'final') finalGrid(t, a);
    else if (sg.k === 'cta') cta(t, sg.k === 'cta' ? ss(sg.a, sg.a + 0.3, t) * (1 - ss(DURATION - 0.5, DURATION, t)) : a);
    else {
      hud(sg, t, a);
      const ck = eo(clamp((t - sg.a) / 0.5)); let sc = 1; if (sg.zoom) sc = 1 + 0.08 * ss(sg.zoom[0], sg.zoom[0] + 0.5, t) * (1 - ss(sg.zoom[1], sg.zoom[1] + 0.5, t));
      card(sg.k, CX - (1 - ck) * 60, CY, CW, a * ck, sc);
      photoBlock(sg, t, a); factBlock(sg, t, a); barsBlock(sg, t, a);
      const extra = (sg.bars && t >= sg.bars.t) || (sg.tilt !== undefined && t >= sg.tilt) ? ['esquema ilustrativo'] : [];
      note([...extra, sg.cred, 'carta: © Konami / Kazuki Takahashi'], a);
    }
  }
  captions(t);
  return out.toDataURL('image/jpeg', 0.92);
};
window.prepare = async function () {
  await document.fonts.load('700 46px SG'); await document.fonts.load('500 46px SG'); await document.fonts.load('500 22px JB');
  await Promise.all([...PHOTOS.map(k => load(k, 'img/' + k + '.jpg')), ...CARDS.map(k => load('card-' + k, 'img/card-' + k + '.png'))]);
  return Object.keys(IMG);
};
