// TikTok Yu-Gi-Oh 02 — D/D/D: os reis do Reiji Akaba (2D canvas, sem logo, sem vinheta do Instagram)
const W = 1080, H = 1920, PI = Math.PI;
const GREEN = '#3CFF7A', BLUE = '#9cc8ff', RED = '#ff5a3c';
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a, b, x) => { const s = clamp((x - a) / (b - a)); return s * s * (3 - 2 * s); };
const eo = s => 1 - Math.pow(1 - s, 3);
const lerp = (a, b, s) => a + (b - a) * s;
const out = document.getElementById('out'), ctx = out.getContext('2d');

// ---------- imagens ----------
const IMG = {};
const PHOTOS = ['gilgamesh', 'darius', 'leonidas', 'alexander', 'caesar', 'arthur', 'genghis', 'tell', 'joana'];
const CARDS = ['gilgamesh', 'darius', 'leonidas', 'alexander', 'caesar', 'pendragon', 'genghis', 'tell', 'darc'];
const EXTRA = ['alfred', 'apocalypse', 'siegfried', 'laplace', 'deus', 'armageddon'];
function load(key, src) { return new Promise(r => { const i = new Image(); i.onload = () => { IMG[key] = i; r(); }; i.onerror = () => { console.log('falhou ' + src); r(); }; i.src = src; }); }

// ---------- segmentos ----------
const SEG = [
 { k: 'intro', a: 0, b: 10.07 },
 { k: 'gilgamesh', a: 10.07, b: 25.47, name: 'D/D/D ABYSS KING GILGAMESH', chips: 'LINK-2 · ATK 1800 · TREVAS', photo: 'gilgamesh', cred: 'estátua moderna · representação',
   facts: [[12.76, '~4.700 ANOS', 'rei de Uruk, na Mesopotâmia'], [17.52, 'A MAIS ANTIGA', 'obra literária que sobreviveu'], [24.26, 'BILGAMESH', 'nome sumério, usado na carta japonesa']] },
 { k: 'darius', a: 25.47, b: 38.07, name: 'D/D/D STONE KING DARIUS', chips: 'CLASSE 3 · ATK 1900 · TERRA', photo: 'darius', cred: 'relevo de Persépolis · representação',
   facts: [[26.8, 'REI DE PEDRA', 'Stone King'], [30.2, '3 LÍNGUAS', 'persa antigo, elamita e babilônico'], [34.68, 'CUNEIFORME', 'a inscrição de Behistun ajudou a decifrar']] },
 { k: 'leonidas', a: 38.07, b: 52.95, name: 'D/D/D REBEL KING LEONIDAS', chips: 'NÍVEL 7 · ATK 2600 · TREVAS', photo: 'leonidas', cred: 'estátua moderna de Leônidas',
   facts: [[40.59, '480 a.C.', 'Batalha das Termópilas'], [49.96, 'XERXES', 'rei persa, filho de Dario I']],
   bars: { t: 44.11, until: 49.96, title: 'NAS TERMÓPILAS', rows: [['ESPARTANOS', 300, GREEN, 44.11, '300'], ['GREGOS AO TODO', 6500, '#ffffff', 47.42, '6 a 7 mil']], max: 7000 } },
 { k: 'alexander', a: 52.95, b: 62.79, name: 'D/D/D GUST KING ALEXANDER', chips: 'NÍVEL 7 · ATK 2500 · VENTO', photo: 'alexander', cred: 'mosaico romano de Pompeia',
   facts: [[56.97, 'GRÉCIA → ÍNDIA', 'o império de Alexandre'], [59.65, '32 ANOS', 'morreu na Babilônia, em 323 a.C.']] },
 { k: 'caesar', a: 62.79, b: 72.91, name: 'D/D/D WAVE HIGH KING CAESAR', chips: 'CLASSE 6 · ATK 2800 · ÁGUA', photo: 'caesar', cred: 'busto romano antigo',
   facts: [[66.15, '44 a.C.', 'morto por senadores romanos'], [69.0, '23 FACADAS', 'segundo os relatos antigos'], [70.4, 'JULHO', 'vem de Julius, o nome dele']] },
 { k: 'pendragon', a: 72.91, b: 84.95, name: 'D/D/D DRAGON KING PENDRAGON', chips: 'NÍVEL 7 · ATK 2600 · TREVAS', photo: 'arthur', cred: 'tapeçaria medieval · lenda',
   facts: [[75.45, 'UTHER PENDRAGON', 'pai do rei Arthur, na lenda'], [78.88, 'DRAGÃO-CHEFE', '"pendragon", em galês'], [82.62, 'LENDA', 'não há prova de que Arthur existiu']] },
 { k: 'genghis', a: 84.95, b: 96.68, name: 'D/D/D FLAME HIGH KING GENGHIS', chips: 'NÍVEL 8 · ATK 2800 · FOGO', photo: 'genghis', cred: 'retrato do séc. XIV · Museu do Palácio Nacional, Taipé',
   facts: [[87.45, 'TEMUJIN', 'nome da carta no Japão e de Gengis ao nascer'], [91.94, 'O MAIOR', 'império contínuo em terra da história']] },
 { k: 'tell', a: 96.68, b: 108.37, name: 'D/D/D MARKSMAN KING TELL', chips: 'CLASSE 5 · ATK 2300 · TREVAS', photo: 'tell', cred: 'estátua de Altdorf, Suíça (1895) · lenda',
   facts: [[97.95, 'REI ATIRADOR', 'Marksman King'], [100.39, 'A MAÇÃ', 'na cabeça do filho, com uma besta'], [105.37, 'LENDA', 'não há prova de que Tell existiu']] },
 { k: 'darc', a: 108.37, b: 120.87, name: "D/D/D ORACLE KING D'ARC", chips: 'NÍVEL 7 · ATK 2800 · TREVAS', photo: 'joana', cred: 'miniatura do séc. XV · representação',
   facts: [[111.86, 'ADOLESCENTE', 'liderou o exército da França'], [114.3, '19 ANOS', 'queimada em Rouen, em 1431'], [118.45, '1920', 'virou santa']] },
 { k: 'final', a: 120.87, b: 124.22 },
 { k: 'cta', a: 124.22, b: DURATION },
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
    const c = CAPS[i], next = CAPS[i + 1] ? CAPS[i + 1].s : 124.2; const end = Math.min(c.e + 0.6, next - 0.03);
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
  if (sg.bars && t >= sg.bars.t && !(sg.bars.until && t >= sg.bars.until)) return;
  const k = eo(clamp((t - cur[0]) / 0.35)); const s = fitSize(cur[1], 84, 940);
  txt(cur[1], W / 2, 1150 + (1 - k) * 14, { size: s, color: GREEN, alpha: a * k, stroke: true });
  txt(cur[2], W / 2, 1222, { size: 30, weight: 500, alpha: a * k * 0.9 });
}
function barsBlock(sg, t, a) {
  const B = sg.bars; if (!B || t < B.t) return; const k0 = eo(clamp((t - B.t) / 0.3)) * (B.until ? 1 - ss(B.until - 0.25, B.until, t) : 1); a *= (B.until ? 1 - ss(B.until - 0.25, B.until, t) : 1); if (a <= 0) return;
  txt(B.title, 80, 1105, { size: 24, font: 'JB', weight: 500, align: 'left', color: 'rgba(255,255,255,0.7)', alpha: a * k0, ls: 3, shadow: false });
  B.rows.forEach(([lab, v, col, t1, vl], i) => {
    const k = eo(clamp((t - t1) / 0.7)); if (k <= 0) return; const y = 1140 + i * 78, x = 80, full = 700, w = full * v / B.max * k;
    txt(lab, x, y + 4, { size: 26, weight: 500, align: 'left', alpha: a * k, shadow: false });
    ctx.save(); ctx.globalAlpha = a * k; rrect(x, y + 24, Math.max(6, w), 28, 14); ctx.fillStyle = col; ctx.fill(); ctx.restore();
    const val = vl || ((B.approx ? '~' : '') + v.toLocaleString('pt-BR') + (B.unit || ''));
    txt(val, x + w + 20, y + 38, { size: 34, align: 'left', color: col, alpha: a * k, stroke: true });
  });
}

function intro(t, a) {
  const kIn = eo(clamp(t / 0.5));
  txt('YU-GI-OH ARC-V', W / 2, 215, { size: 34, font: 'JB', weight: 500, color: GREEN, alpha: a * kIn, ls: 6 });
  txt('REIJI AKABA', W / 2, 290, { size: 76, alpha: a * kIn });
  // Reiji (até 7,2 s), depois o leque de cartas D/D/D
  const rOut = 1 - ss(7.0, 7.5, t);
  if (IMG.reiji) { const z = 1 + 0.03 * clamp(t / 7.5); const w = 560 * z, h = 760 * z; drawImg(IMG.reiji, W / 2 - w / 2, 360 + (760 - h) / 2, w, h, 'contain', a * kIn * rOut); }
  const fan = ['alfred', 'siegfried', 'apocalypse', 'laplace', 'deus', 'armageddon'];
  fan.forEach((key, i) => { const k = eo(clamp((t - 7.22 - i * 0.12) / 0.45)); if (k <= 0) return;
    const n = fan.length, ang = (i - (n - 1) / 2) * 0.17, w = 250, h = w * 86 / 59;
    ctx.save(); ctx.translate(W / 2, 1180); ctx.rotate(ang * k); ctx.translate(-w / 2, -h - 330 + (1 - k) * 80); card(key, 0, 0, w, a * k); ctx.restore(); });
  // D/D/D
  const dk = eo(clamp((t - 2.66) / 0.4)), dOut = 1 - ss(7.0, 7.4, t);
  txt('D/D/D', W / 2, 1200, { size: 130, color: GREEN, alpha: a * dk * dOut, stroke: true });
  txt('DEMÔNIOS DE OUTRA DIMENSÃO', W / 2, 1290, { size: 40, weight: 500, alpha: a * eo(clamp((t - 5.12) / 0.4)) * dOut, stroke: true });
  const rk = eo(clamp((t - 7.4) / 0.4));
  txt('NOME DE REI', W / 2, 1160, { size: 84, alpha: a * rk, stroke: true });
  txt('DE VERDADE', W / 2, 1250, { size: 84, color: GREEN, alpha: a * eo(clamp((t - 8.0) / 0.4)), stroke: true });
  note(t < 7.3 ? ['Reiji Akaba · mangá Yu-Gi-Oh! ARC-V', '© Konami / Kazuki Takahashi'] : ['cartas: © Konami / Kazuki Takahashi'], a);
}
function ring(x, y, r, alpha, color = GREEN, lw = 4) { if (alpha <= 0) return; ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * PI); ctx.stroke(); ctx.restore(); }

function finalGrid(t, a) {
  const T0 = 120.87;
  txt('MAIS DE 4 MIL ANOS', W / 2, 290, { size: 64, alpha: a * eo(clamp((t - T0) / 0.4)) });
  txt('NUM DECK SÓ', W / 2, 370, { size: 64, color: GREEN, alpha: a * eo(clamp((t - T0 - 1.6) / 0.4)) });
  const w = 176, h = w * 86 / 59, gap = 18;
  CARDS.forEach((key, i) => { const row = i < 5 ? 0 : 1, col = row ? i - 5 : i, n = row ? 4 : 5;
    const x = W / 2 - (n * w + (n - 1) * gap) / 2 + col * (w + gap), y = 470 + row * (h + 30);
    const k = eo(clamp((t - T0 - i * 0.12) / 0.4)); card(key, x, y + (1 - k) * 40, w, a * k); });
  txt('~2700 a.C.  →  1431', W / 2, 1110 + 30, { size: 34, font: 'JB', weight: 500, color: 'rgba(255,255,255,0.75)', alpha: a * eo(clamp((t - T0 - 1.2) / 0.4)), shadow: false });
  note(['cartas: © Konami / Kazuki Takahashi'], a);
}
function cta(t, a) {
  const T0 = 124.22, k = eo(clamp((t - T0) / 0.5));
  txt('SIGA PARA MAIS', W / 2, 800, { size: 70, alpha: a * k });
  txt('CURIOSIDADES', W / 2, 890, { size: 70, color: GREEN, alpha: a * k });
  txt('SOBRE SEUS', W / 2, 980, { size: 70, alpha: a * eo(clamp((t - T0 - 0.9) / 0.5)) });
  txt('ANIMES PREFERIDOS', W / 2, 1070, { size: 70, color: GREEN, alpha: a * eo(clamp((t - T0 - 1.8) / 0.5)) });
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
      const extra = [];
      note([...extra, sg.cred, 'carta: © Konami / Kazuki Takahashi'], a);
    }
  }
  captions(t);
  return out.toDataURL('image/jpeg', 0.92);
};
window.prepare = async function () {
  await document.fonts.load('700 46px SG'); await document.fonts.load('500 46px SG'); await document.fonts.load('500 22px JB');
  await Promise.all([...PHOTOS.map(k => load(k, 'img/' + k + '.jpg')), ...[...CARDS, ...EXTRA].map(k => load('card-' + k, 'img/card-' + k + '.png')), load('reiji', 'img/reiji.png')]);
  return Object.keys(IMG);
};
