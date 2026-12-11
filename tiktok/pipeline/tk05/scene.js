// TikTok Yu-Gi-Oh 05 — Drytron: o céu de verdade (2D canvas, sem logo, sem vinheta do Instagram)
const W = 1080, H = 1920, PI = Math.PI;
const GREEN = '#3CFF7A', BLUE = '#9cc8ff', RED = '#ff5a3c';
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a, b, x) => { const s = clamp((x - a) / (b - a)); return s * s * (3 - 2 * s); };
const eo = s => 1 - Math.pow(1 - s, 3);
const lerp = (a, b, s) => a + (b - a) * s;
const out = document.getElementById('out'), ctx = out.getContext('2d');

const IMG = {};
const PHOTOS = ['aurora','chuva-meteoros','cometa-giacobini-2','draco-cabeca','draco-ceu','draco-mapa-2','draco-mapa-starwalk','fafnir-entalhe-hylestad-2','grande-carro-polaris-foto','james-bradley','ladon-hercules','meteoro-camera','nova-real-gk-persei','nu-draconis','piramides','quadrans-muralis-mapa','thuban-nasa'];
const CARDS = ['meteonis-drytron','thuban','eclipse','rastaban','eltanin','altais','aldhibah','nu2','mu-beta-fafnir','fafnir-campo','nova','asterism','ursatron-alpha','flagship-ursatron','ursarctic-drytron','meteor-shower','draconids','quadrantids','da-draconids','meteoroa'];
function load(key, src) { return new Promise(r => { const i = new Image(); i.onload = () => { IMG[key] = i; r(); }; i.onerror = () => { console.log('falhou ' + src); r(); }; i.src = src; }); }

const CR = {
 'draco-ceu': 'constelação do Dragão · foto real', 'draco-mapa-starwalk': 'mapa do Dragão · ilustração', 'draco-mapa-2': 'mapa do Dragão · ilustração',
 'ladon-hercules': 'Hércules e Ladon · gravura antiga · mito', 'piramides': 'pirâmides de Gizé, Egito', 'grande-carro-polaris-foto': 'Ursa Maior e Ursa Menor · foto real (astrobackyard.com)',
 'thuban-nasa': 'Thuban · visualização da NASA (ilustração)', 'draco-cabeca': 'cabeça do Dragão · mapa', 'james-bradley': 'James Bradley · pintura de Thomas Hudson',
 'nu-draconis': 'Nu Draconis · foto de telescópio', 'fafnir-entalhe-hylestad-2': 'Sigurd mata Fafnir · igreja de Hylestad, Noruega, séc. XII',
 'nova-real-gk-persei': 'GK Persei, nova de 1901 · NASA/Chandra', 'chuva-meteoros': 'chuva de meteoros', 'cometa-giacobini-2': 'cometa 21P/Giacobini-Zinner · Moscou, 2018',
 'quadrans-muralis-mapa': 'Quadrans Muralis · mapa', 'meteoro-camera': 'meteoro registrado por câmera', 'aurora': 'aurora boreal · foto real' };
const ph = (t, k) => [t, k, CR[k]];
const MON = 'MONSTRO · MÁQUINA · LUZ';
// ---------- segmentos ----------
const SEG = [
 { k: 'intro', a: 0, b: 10.64 },
 { k: 'ladon', a: 10.64, b: 18.55, title: 'O DRAGÃO DO CÉU', photos: [ph(10.64, 'ladon-hercules'), ph(16.25, 'draco-ceu')],
   facts: [[10.64, 'LADON', 'guardava as maçãs de ouro'], [14.2, 'HÉRCULES', 'matou o dragão'], [16.25, 'HERA', 'colocou ele no céu']] },
 { k: 'meteonis-drytron', a: 18.55, b: 26.07, name: 'METEONIS DRYTRON', chips: 'MAGIA DE RITUAL', photos: [ph(18.55, 'draco-mapa-starwalk')],
   facts: [[20.06, 'RITUAL', 'a magia que invoca os grandes Drytron'], [21.61, 'METEORO + DRACONIS', '"do Dragão", em latim']] },
 { k: 'thuban', a: 26.07, b: 39.99, name: 'DRYTRON ALPHA THUBAN', chips: MON, photos: [ph(26.07, 'piramides'), ph(32.72, 'grande-carro-polaris-foto')],
   facts: [[27.87, 'ESTRELA POLAR', 'quando o Egito construía as pirâmides'], [30.6, '~5.000 ANOS', 'atrás'], [32.72, 'POLARIS', 'a estrela polar de hoje'], [36.16, '~20.000 ANOS', 'e Thuban volta a ser a polar']] },
 { k: 'eclipse', a: 39.99, b: 50.95, name: 'DRYTRON ECLIPSE', chips: 'MAGIA', photos: [ph(39.99, 'thuban-nasa')],
   facts: [[41.51, 'ECLIPSE', 'escondido no Thuban'], [43.62, '2020 · NASA', 'satélite TESS'], [46.0, 'PAR DE ESTRELAS', 'uma passa na frente da outra'], [48.9, '51 DIAS', 'uma volta']] },
 { k: 'rastaban', a: 50.95, b: 57.85, name: 'DRYTRON BETA RASTABAN', chips: MON, photos: [ph(50.95, 'draco-cabeca')],
   facts: [[52.80, 'CABEÇA DA SERPENTE', 'o nome, em árabe'], [55.59, 'NA CABEÇA', 'do Dragão']] },
 { k: 'eltanin', a: 57.85, b: 71.37, name: 'DRYTRON GAMMA ELTANIN', chips: MON, photos: [ph(57.85, 'draco-cabeca'), ph(61.92, 'james-bradley')],
   facts: [[59.66, 'A MAIS BRILHANTE', 'do Dragão'], [61.92, '1728', 'James Bradley mede a estrela'], [68.30, 'A TERRA SE MOVE', 'em volta do Sol: a prova']] },
 { k: 'altais', a: 71.37, b: 84.91, name: 'DELTA ALTAIS · ZETA ALDHIBAH', chips: MON, cards: [[71.37, 'altais'], [73.1, 'aldhibah'], [74.99, 'altais'], [77.58, 'aldhibah']], photos: [ph(71.37, 'draco-mapa-2')],
   facts: [[74.99, 'O BODE', 'Altais, em árabe'], [77.58, 'AS HIENAS', 'Aldhibah, em árabe'], [82.91, 'POLO DA ÓRBITA', 'da Terra, entre as duas']] },
 { k: 'nu2', a: 84.91, b: 93.43, name: 'DRYTRON NU II', chips: MON, photos: [ph(84.91, 'nu-draconis')],
   facts: [[86.55, 'QUASE GÊMEAS', 'duas estrelas'], [89.66, 'A OLHO NU', 'parecem uma só'], [91.47, 'BINÓCULO', 'viram duas']] },
 { k: 'fafnir', a: 93.43, b: 111.78, name: 'DRYTRON MU BETA FAFNIR', names: [[95.3, 'DRYTRON FAFNIR'], [97.53, 'DRYTRON MU BETA FAFNIR']], chips: 'MONSTRO XYZ · MAGIA DE CAMPO', cards: [[93.43, 'mu-beta-fafnir'], [95.3, 'fafnir-campo'], [97.53, 'mu-beta-fafnir']], photos: [ph(93.43, 'fafnir-entalhe-hylestad-2')],
   facts: [[97.53, 'μβ = 42', 'em grego'], [100.14, 'FAFNIR', 'nome oficial de 42 Draconis'], [103.81, '2015 · ORBITAR', 'nome dado ao planeta'], [107.46, '2025', 'o planeta não existia']] },
 { k: 'nova', a: 111.78, b: 123.31, name: 'DRYTRON NOVA', chips: 'MAGIA', photos: [ph(111.78, 'nova-real-gk-persei')],
   facts: [[113.08, 'ESTRELA NOVA', 'o que o nome quer dizer'], [116.25, 'ESTRELA MORTA', 'na verdade'], [117.55, 'ANÃ BRANCA', 'puxa gás de uma vizinha'], [120.28, 'EXPLODE EM BRILHO', 'e apaga devagar']] },
 { k: 'asterism', a: 123.31, b: 134.66, name: 'DRYTRON ASTERISM', chips: 'MAGIA', photos: [ph(123.31, 'grande-carro-polaris-foto')],
   facts: [[124.91, 'ASTERISMO', 'desenho de estrelas não oficial'], [128.90, 'GRANDE CARRO', 'dentro da Ursa Maior'], [132.66, 'OS URSOS', 'entram em cena']] },
 { k: 'ursa', a: 134.66, b: 157.71, name: 'ULTIMATE BRIGHT KNIGHT URSATRON ALPHA', names: [[137.03, 'ULTIMATE FLAGSHIP URSATRON'], [139.3, 'URSARCTIC DRYTRON'], [153.9, 'ULTIMATE BRIGHT KNIGHT URSATRON ALPHA']], chips: 'DRYTRON + URSARCTIC',
   cards: [[134.66, 'ursatron-alpha'], [137.03, 'flagship-ursatron'], [139.3, 'ursarctic-drytron'], [153.9, 'ursatron-alpha']], photos: [ph(134.66, 'grande-carro-polaris-foto')],
   facts: [[141.23, 'DRYTRON + URSOS', 'do deck Ursarctic'], [146.18, 'POLARIS', 'fica na Ursa Menor'], [149.85, 'ANTES × AGORA', 'Thuban × Polaris'], [153.90, 'THUBAN + URSO', 'o Ursatron Alpha']] },
 { k: 'meteor-shower', a: 157.71, b: 167.69, name: 'DRYTRON METEOR SHOWER', chips: 'ARMADILHA', photos: [ph(157.71, 'chuva-meteoros')],
   facts: [[159.33, 'CHUVA DE METEOROS', 'poeira de cometa ou asteroide'], [165.02, '3 CHUVAS', 'de verdade no deck']] },
 { k: 'draconids', a: 167.69, b: 180.46, name: 'DRYTRON METEONIS DRACONIDS', chips: 'RITUAL · ATK 4000', photos: [ph(167.69, 'draco-ceu'), ph(174.35, 'cometa-giacobini-2')],
   facts: [[170.04, 'ATK 4000', ''], [171.69, 'OUTUBRO', 'as Dracônidas vêm do Dragão'], [174.35, 'GIACOBINI-ZINNER', 'o cometa de origem'], [176.66, '1933', 'milhares por hora']] },
 { k: 'quadrantids', a: 180.46, b: 195.73, name: 'DRYTRON METEONIS QUADRANTIDS', chips: 'RITUAL · ATK 4000', photos: [ph(180.46, 'quadrans-muralis-mapa')],
   facts: [[182.88, 'QUADRANTE MURAL', 'constelação que não existe mais'], [187.99, '1922', 'saiu da lista oficial'], [191.16, 'ASTEROIDE', 'ao que tudo indica, não um cometa']] },
 { k: 'da-draconids', a: 195.73, b: 208.07, name: 'DRYTRON METEONIS DA DRACONIDS', chips: 'RITUAL · ATK 5000', photos: [ph(195.73, 'meteoro-camera')],
   facts: [[198.40, 'ATK 5000', 'o mais forte'], [201.28, 'DEZEMBRO ALFA', 'o que "DA" quer dizer'], [203.72, 'SÓ POR CÂMERAS', 'descoberta no Japão']] },
 { k: 'meteoroa', a: 208.07, b: 215.20, name: 'METEOROA DRYTRON', chips: 'ARMADILHA', photos: [ph(208.07, 'aurora')],
   facts: [[209.71, 'METEORO + AURORA', 'o nome em japonês'], [213.05, 'PERTO DOS POLOS', 'onde aparece a aurora']] },
 { k: 'final', a: 215.20, b: 218.08 },
 { k: 'cta', a: 218.08, b: DURATION },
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
    const c = CAPS[i], next = CAPS[i + 1] ? CAPS[i + 1].s : AUDIO_END; const end = Math.min(c.e + 0.6, next - 0.03);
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


function curPhoto(sg, t) { let p = sg.photos[0]; for (const q of sg.photos) if (t >= q[0]) p = q; return p; }
function photoSwitch(sg, t, a, x, y, w, h, mode) {
  // crossfade entre as fotos do segmento
  sg.photos.forEach((p, i) => {
    const nx = sg.photos[i + 1]; const kin = i === 0 ? eo(clamp((t - sg.a) / 0.5)) : ss(p[0] - 0.1, p[0] + 0.4, t);
    const kout = nx ? 1 - ss(nx[0] - 0.1, nx[0] + 0.4, t) : 1; const al = a * kin * kout; if (al <= 0) return;
    const z = 1 + 0.05 * clamp((t - p[0]) / Math.max(1, (nx ? nx[0] : sg.b) - p[0]));
    const ww = w * z, hh = h * z;
    if (mode === 'cover') drawImg(IMG[p[1]], x, y, w, h, 'cover', al, 24);
    else drawImg(IMG[p[1]], x + (w - ww) / 2, y + (h - hh) / 2, ww, hh, 'contain', al);
  });
}

function intro(t, a) {
  const kIn = eo(clamp(t / 0.5));
  txt('YU-GI-OH', W / 2, 215, { size: 34, font: 'JB', weight: 500, color: GREEN, alpha: a * kIn, ls: 6 });
  txt('DRYTRON', W / 2, 290, { size: 96, alpha: a * kIn });
  const fan = ['thuban', 'rastaban', 'eltanin', 'altais', 'aldhibah', 'nu2'];
  const fOut = 1 - ss(6.1, 6.6, t);
  fan.forEach((key, i) => { const k = eo(clamp((t - 0.3 - i * 0.12) / 0.45)); if (k <= 0) return;
    const n = fan.length, ang = (i - (n - 1) / 2) * 0.17, w = 250, h = w * 86 / 59;
    ctx.save(); ctx.translate(W / 2, 1180); ctx.rotate(ang * k); ctx.translate(-w / 2, -h - 330 + (1 - k) * 80); card(key, 0, 0, w, a * k * fOut); ctx.restore(); });
  const mk = eo(clamp((t - 3.47) / 0.4)) * fOut;
  txt('MÁQUINAS-DRAGÃO', W / 2, 1160, { size: 76, alpha: a * eo(clamp((t - 1.0) / 0.4)) * (1 - ss(3.2, 3.5, t)), stroke: true });
  txt('DO CÉU', W / 2, 1160, { size: 84, alpha: a * mk, stroke: true });
  txt('DE VERDADE', W / 2, 1250, { size: 84, color: GREEN, alpha: a * eo(clamp((t - 4.2) / 0.4)) * fOut, stroke: true });
  const pk = eo(clamp((t - 6.4) / 0.5));
  drawImg(IMG['draco-ceu'], 60, 420, 960, 700, 'cover', a * pk, 24);
  txt('CONSTELAÇÃO DO DRAGÃO', W / 2, 1200, { size: 64, color: GREEN, alpha: a * eo(clamp((t - 8.3) / 0.4)), stroke: true });
  note(t < 6.4 ? ['cartas: © Konami / Kazuki Takahashi'] : [CR['draco-ceu']], a);
}
function photoOnly(sg, t, a) {
  const k = eo(clamp((t - sg.a) / 0.45));
  txt(sg.title, W / 2, 300 - (1 - k) * 20, { size: 64, alpha: a * k });
  photoSwitch(sg, t, a, 60, 450, 960, 640, 'cover');
  factBlock(sg, t, a);
  note([curPhoto(sg, t)[2]], a);
}
function finalGrid(t, a) {
  const T0 = 215.20;
  txt('VINTE CARTAS', W / 2, 260, { size: 64, alpha: a * eo(clamp((t - T0) / 0.4)) });
  txt('UM DRAGÃO NO CÉU', W / 2, 340, { size: 64, color: GREEN, alpha: a * eo(clamp((t - T0 - 1.0) / 0.4)) });
  const w = 140, h = w * 86 / 59, gap = 14;
  CARDS.forEach((key, i) => { const row = Math.floor(i / 5), col = i % 5;
    const x = W / 2 - (5 * w + 4 * gap) / 2 + col * (w + gap), y = 420 + row * (h + 14);
    const k = eo(clamp((t - T0 - i * 0.05) / 0.4)); card(key, x, y + (1 - k) * 40, w, a * k); });
  note(['cartas: © Konami / Kazuki Takahashi'], a);
}
function cta(t, a) {
  const T0 = 218.08, k = eo(clamp((t - T0) / 0.5));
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
    else if (sg.k === 'cta') cta(t, ss(sg.a, sg.a + 0.3, t) * (1 - ss(DURATION - 0.5, DURATION, t)));
    else if (sg.title) photoOnly(sg, t, a);
    else {
      let nm = sg.name; if (sg.names) for (const q of sg.names) if (t >= q[0]) nm = q[1];
      hud({ ...sg, name: nm, a: sg.a }, t, a);
      const ck = eo(clamp((t - sg.a) / 0.5));
      if (sg.cards) sg.cards.forEach((c, i) => { const nx = sg.cards[i + 1]; const kin = i === 0 ? 1 : ss(c[0] - 0.05, c[0] + 0.3, t); const kout = nx ? 1 - ss(nx[0] - 0.05, nx[0] + 0.3, t) : 1;
        if (kin * kout > 0) card(c[1], CX - (1 - ck) * 60, CY, CW, a * ck * kin * kout, 1); });
      else card(sg.k, CX - (1 - ck) * 60, CY, CW, a * ck, 1);
      photoSwitch(sg, t, a, 520, 500, 520, 560, sg.photoMode || 'contain');
      factBlock(sg, t, a);
      note([curPhoto(sg, t)[2], 'carta: © Konami / Kazuki Takahashi'], a);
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
