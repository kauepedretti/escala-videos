// TikTok Yu-Gi-Oh 14 — Heraldic Beast: os animais dos brasões (2D canvas, sem logo)
const W = 1080, H = 1920, PI = Math.PI;
const GREEN = '#3CFF7A', BLUE = '#9cc8ff', RED = '#ff5a3c';
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a, b, x) => { const s = clamp((x - a) / (b - a)); return s * s * (3 - 2 * s); };
const eo = s => 1 - Math.pow(1 - s, 3);
const lerp = (a, b, s) => a + (b - a) * s;
const out = document.getElementById('out'), ctx = out.getContext('2d');

const IMG = {};
const CR = { 'armorial-de-zurique-1': 'Armorial de Zurique, c. 1340 · manuscrito', 'armorial-de-zurique-2': 'Armorial de Zurique, c. 1340 · manuscrito', 'armorial-manuscrito-3': 'brasão em manuscrito medieval',
 'elmo-medieval': 'elmo medieval fechado · foto real', 'mon-tokugawa-aoi': 'mon do clã Tokugawa · brasão japonês',
 'brasao-inglaterra-tres-leoes': 'brasão da Inglaterra: três leões', 'bandeira-real-inglaterra-tres-leoes': 'estandarte real da Inglaterra',
 'brasao-reino-unido-leao-unicornio-esculpido-1': 'brasão real esculpido: leão e unicórnio · foto real', 'brasao-reino-unido-leao-unicornio-esculpido-2': 'brasão real esculpido: leão e unicórnio · foto real',
 'aguia-bicefala-bizantina': 'águia de duas cabeças bizantina · obra antiga', 'bandeira-albania': 'bandeira da Albânia',
 'anfisbena-bestiario-1': 'anfisbena num bestiário medieval', 'anfisbena-bestiario-2': 'anfisbena num bestiário medieval',
 'basileia-fonte-do-basilisco': 'fonte do basilisco, Basileia, Suíça · foto real', 'yale-de-beaufort-1': 'yales de Beaufort · Cambridge, foto real', 'yale-de-beaufort-2': 'yale de Beaufort segurando o brasão · foto real',
 'boke-of-saint-albans-1486': 'Boke of Saint Albans, 1486 · livro impresso', 'brasao-zaanstad-baleias': 'brasão de Zaanstad, com duas baleias',
 'oost-e-westzaandam-brasoes-gravura': 'brasões antigos de Oostzaandam e Westzaandam · gravura',
 'castelo-conwy-bandeira': 'bandeira do País de Gales · foto', 'bandeira-pais-de-gales-2': 'bandeira do País de Gales', 'brasao-scrope-azul-faixa-dourada': 'brasão dos Scrope: azul com faixa dourada', 'arvore-genealogica-manuscrito': 'árvore genealógica · manuscrito medieval', 'marcas-de-cadencia-tabela': 'marcas de cadência · gravura antiga', 'marcas-de-cadencia-filhos': 'marcas de cadência: uma para cada filho · esquema' };
const PHOTOS = Object.keys(CR);
const CARDS = ['heraldic-beast-leo','heraldic-beast-unicorn','heraldic-beast-gryphon','heraldic-beast-twin-headed-eagle','heraldic-beast-amphisbaena','heraldic-beast-basilisk','heraldic-beast-eale','heraldic-beast-berners-falcon','heraldic-beast-stad-whale','heraldic-beast-aberconway','number69-heraldry-crest','number8-heraldic-king-genom-heritage','number18-heraldry-patriarch'];
function load(key, src) { return new Promise(r => { const i = new Image(); i.onload = () => { IMG[key] = i; r(); }; i.onerror = () => { console.log('falta ' + src); r(); }; i.src = src; }); }
const ph = (t, k) => [t, k, CR[k]];
const NM = { 'number69-heraldry-crest': 'NUMBER 69: HERALDRY CREST', 'number8-heraldic-king-genom-heritage': 'NUMBER 8: HERALDIC KING GENOM-HERITAGE', 'number18-heraldry-patriarch': 'NUMBER 18: HERALDRY PATRIARCH' };
const nm = k => NM[k] || k.toUpperCase().replace(/-/g, ' ').replace('TWIN HEADED', 'TWIN-HEADED');
const S = (k, a, b, chips, photos, facts, extra = {}) => Object.assign({ k, a, b, name: nm(k), chips, photos, facts }, extra);
const N = t => [t, 'none', ''];
const SEG = [
 { k: 'intro', a: 0, b: 10.45 },
 { k: 'heraldica', a: 10.45, b: 23.20, title: 'A HERÁLDICA', photos: [ph(10.45, 'armorial-de-zurique-1'), ph(13.24, 'elmo-medieval'), ph(19.94, 'armorial-de-zurique-2')],
   facts: [[10.45, 'SÉC. XII', 'nasce na Europa'], [13.24, 'ROSTO ESCONDIDO', 'pelo elmo'], [17.76, 'SÍMBOLOS NO ESCUDO', 'para ser reconhecido'], [19.94, 'BRASÕES DE FAMÍLIA', '']] },
 { k: 'mon', a: 23.20, b: 32.69, title: 'MONSHŌJŪ', photos: [ph(23.20, 'armorial-manuscrito-3'), ph(27.75, 'mon-tokugawa-aoi')],
   facts: [[23.20, 'MONSHŌJŪ', 'o nome em japonês'], [26.32, 'ANIMAL DE BRASÃO', ''], [27.75, 'MON', 'o sistema japonês, na mesma época']] },
 S('heraldic-beast-leo', 32.69, 44.05, 'LEÃO', [ph(32.69, 'brasao-inglaterra-tres-leoes'), ph(40.48, 'bandeira-real-inglaterra-tres-leoes')],
   [[34.36, 'LEÃO', 'o mais comum na heráldica inglesa'], [37.62, '3 LEÕES', 'no brasão da Inglaterra'], [40.48, 'RICARDO CORAÇÃO DE LEÃO', 'fim do séc. XII']]),
 S('heraldic-beast-unicorn', 44.05, 54.50, 'UNICÓRNIO', [ph(44.05, 'brasao-reino-unido-leao-unicornio-esculpido-1'), ph(48.80, 'brasao-reino-unido-leao-unicornio-esculpido-2')],
   [[45.85, 'ESCÓCIA', 'animal nacional'], [48.80, 'LEÃO + UNICÓRNIO', 'brasão real do Reino Unido'], [53.01, 'ACORRENTADO', '']]),
 S('heraldic-beast-gryphon', 54.50, 59.42, 'GRIFO', [ph(54.50, 'armorial-de-zurique-2')], [[56.16, 'GRIFO', ''], [56.99, 'METADE LEÃO', 'metade águia']]),
 S('heraldic-beast-twin-headed-eagle', 59.42, 70.56, 'ÁGUIA DE DUAS CABEÇAS', [ph(59.42, 'aguia-bicefala-bizantina'), ph(67.91, 'bandeira-albania')],
   [[61.60, '2 CABEÇAS', ''], [63.51, 'BIZÂNCIO · SACRO IMPÉRIO', 'e Rússia'], [67.91, 'ALBÂNIA', 'na bandeira até hoje']]),
 S('heraldic-beast-amphisbaena', 70.56, 81.63, 'ANFISBENA', [ph(70.56, 'anfisbena-bestiario-1'), ph(75.40, 'anfisbena-bestiario-2')],
   [[72.56, 'UMA CABEÇA', 'em cada ponta'], [75.40, 'POETA ROMANO', 'Lucano'], [78.16, 'SANGUE DA MEDUSA', 'no deserto da Líbia']]),
 S('heraldic-beast-basilisk', 81.63, 95.39, 'BASILISCO', [ph(81.63, 'anfisbena-bestiario-2'), ph(87.71, 'basileia-fonte-do-basilisco')],
   [[84.58, 'REI DAS SERPENTES', 'matava com o olhar'], [87.71, 'PEQUENO REI', 'em grego'], [90.10, 'BASILEIA', 'segura o brasão desde o séc. XV']]),
 S('heraldic-beast-eale', 95.39, 110.67, 'YALE', [ph(95.39, 'yale-de-beaufort-2'), ph(104.39, 'yale-de-beaufort-1')],
   [[97.80, 'CHIFRES QUE GIRAM', 'para qualquer lado'], [100.68, 'PLÍNIO', 'há quase 2 mil anos'], [104.39, 'MARGARET BEAUFORT', 'mãe de Henrique VII']]),
 S('heraldic-beast-berners-falcon', 110.67, 126.80, 'FALCÃO', [ph(110.67, 'boke-of-saint-albans-1486')],
   [[112.77, 'JULIANA BERNERS', ''], [114.90, '1486', 'falcoaria, caça e heráldica'], [124.51, 'GERIFALTE → REI', 'peregrino → príncipe']]),
 S('heraldic-beast-stad-whale', 126.95, 141.97, 'BALEIA', [ph(126.95, 'brasao-zaanstad-baleias'), ph(134.10, 'oost-e-westzaandam-brasoes-gravura')],
   [[128.58, 'STAD = CIDADE', 'em holandês'], [131.51, 'ZAANSTAD', '2 baleias no brasão'], [134.10, 'CAÇA ÀS BALEIAS', 'séc. XVII e XVIII']]),
 S('heraldic-beast-aberconway', 141.97, 153.66, 'DRAGÃO', [ph(141.97, 'bandeira-pais-de-gales-2'), ph(147.85, 'castelo-conwy-bandeira')],
   [[143.88, 'DRAGÃO', ''], [144.90, 'ABERCONWY', 'antigo nome galês de Conwy'], [150.47, 'DRAGÃO VERMELHO', 'na bandeira do País de Gales']]),
 S('number69-heraldry-crest', 153.66, 158.28, 'O BRASÃO', [ph(153.66, 'armorial-de-zurique-1')], [[156.66, 'O PRÓPRIO BRASÃO', '']]),
 S('number8-heraldic-king-genom-heritage', 158.28, 168.95, 'REI DOS BRASÕES', [ph(158.28, 'arvore-genealogica-manuscrito')], [[161.63, 'REI DOS BRASÕES', ''], [163.16, 'GENOMA + HERANÇA', ''], [165.50, 'HERANÇA DE FAMÍLIA', '']]),
 S('number18-heraldry-patriarch', 168.95, 194.54, 'PATRIARCA', [ph(168.95, 'arvore-genealogica-manuscrito'), ph(174.37, 'marcas-de-cadencia-filhos'), ph(183.46, 'marcas-de-cadencia-tabela'), ph(186.84, 'brasao-scrope-azul-faixa-dourada')],
   [[171.83, 'PATRIARCA', 'o chefe da família'], [174.37, 'UMA MARCA POR FILHO', ''], [177.42, '1º: FAIXA COM PONTAS', ''], [179.71, '2º: LUA CRESCENTE', ''], [181.75, '3º: ESTRELA', ''], [183.46, 'MESMO NOME = DESTRUÍDO', 'o efeito da carta'], [187.71, '1389', 'processo pelo mesmo brasão']]),
 { k: 'final', a: 194.54, b: 199.03 },
 { k: 'cta', a: 199.03, b: DURATION },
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


function curPhoto(sg, t) { if (!sg.photos.length) return [0, '', 'esquema ilustrativo']; let p = sg.photos[0]; for (const q of sg.photos) if (t >= q[0]) p = q; return p; }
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


// ===== layout 17/12: quadro do mesmo tamanho da carta, imagem preenchendo a altura e passeando =====
const FX = 600;
function panImg(img, x, y, w, h, p, alpha, radius = 18) {
  if (!img || alpha <= 0) return; ctx.save(); ctx.globalAlpha = alpha; rrect(x, y, w, h, radius); ctx.clip();
  const ir = img.width / img.height; let dh = h, dw = h * ir, dx, dy;
  if (dw < w) { dw = w; dh = w / ir; dx = x; dy = y - (dh - h) * p; } else { dx = x - (dw - w) * p; dy = y; }
  ctx.drawImage(img, dx, dy, dw, dh); ctx.restore();
}
function pingpong(u) { u = u % 2; return u < 1 ? ss(0, 1, u) : 1 - ss(0, 1, u - 1); }
function eachPhoto(sg, t, a, fn) {
  sg.photos.forEach((p, i) => { if (p[1] === 'none') return;
    const nx = sg.photos[i + 1]; const kin = i === 0 ? eo(clamp((t - sg.a) / 0.5)) : ss(p[0] - 0.1, p[0] + 0.4, t);
    const kout = nx ? 1 - ss(nx[0] - 0.1, nx[0] + 0.4, t) : 1; const al = a * kin * kout; if (al <= 0) return;
    const dur = Math.max(2, (nx ? nx[0] : sg.b) - p[0]); fn(IMG[p[1]], al, pingpong((t - p[0]) / Math.max(3, dur)) ); });
}
function framePhotos(sg, t, a) {
  const k = eo(clamp((t - sg.a) / 0.5));
  ctx.save(); ctx.globalAlpha = a * k; ctx.fillStyle = 'rgba(255,255,255,0.04)'; rrect(FX, CY, CW, CH, 18); ctx.fill(); ctx.restore();
  eachPhoto(sg, t, a, (img, al, p) => panImg(img, FX + (1 - k) * 60, CY, CW, CH, p, al));
  ctx.save(); ctx.globalAlpha = a * k * 0.9; ctx.strokeStyle = 'rgba(60,255,122,0.55)'; ctx.lineWidth = 3; rrect(FX, CY, CW, CH, 18); ctx.stroke(); ctx.restore();
}
function bgPhotos(sg, t, a) {
  eachPhoto(sg, t, a, (img, al, p) => { panImg(img, 0, 0, W, H, p, al * 0.55, 0); });
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(0,0,0,0.55)'); g.addColorStop(0.5, 'rgba(0,0,0,0.25)'); g.addColorStop(1, 'rgba(0,0,0,0.75)');
  ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
}

function intro(t, a) {
  const kIn = eo(clamp(t / 0.5));
  txt('YU-GI-OH', W / 2, 215, { size: 34, font: 'JB', weight: 500, color: GREEN, alpha: a * kIn, ls: 6 });
  txt('HERALDIC BEAST', W / 2, 290, { size: 96, alpha: a * kIn });
  const fan = ['heraldic-beast-leo','heraldic-beast-unicorn','heraldic-beast-twin-headed-eagle','heraldic-beast-basilisk','heraldic-beast-eale','heraldic-beast-stad-whale','heraldic-beast-aberconway'];
  fan.forEach((key, i) => { const k = eo(clamp((t - 0.3 - i * 0.12) / 0.45)); if (k <= 0) return;
    const n = fan.length, ang = (i - (n - 1) / 2) * 0.15, w = 240, h = w * 86 / 59;
    ctx.save(); ctx.translate(W / 2, 1180); ctx.rotate(ang * k); ctx.translate(-w / 2, -h - 330 + (1 - k) * 80); card(key, 0, 0, w, a * k); ctx.restore(); });
  txt('ANIMAIS DE BRASÃO', W / 2, 1130, { size: 84, alpha: a * eo(clamp((t - 0.9) / 0.4)), stroke: true });
  txt('DE REIS, CIDADES E PAÍSES', W / 2, 1220, { size: 64, color: GREEN, alpha: a * eo(clamp((t - 1.6) / 0.4)), stroke: true });
  note(['cartas: © Konami / Kazuki Takahashi'], a);
}
function slit(sg, t, a) {
  const k = eo(clamp((t - sg.slit) / 0.6)); if (k <= 0) return; const bx = 640, sy = 780, scr = 1010, gap = 70;
  ctx.save(); ctx.globalAlpha = a * k;
  ctx.fillStyle = '#fff'; ctx.fillRect(bx - 4, 560, 8, sy - gap - 12 - 560); ctx.fillRect(bx - 4, sy - gap + 12, 8, 2 * gap - 24); ctx.fillRect(bx - 4, sy + gap + 12, 8, 1000 - (sy + gap + 12));
  const ph = (t - sg.slit) * 60;
  ctx.beginPath(); ctx.rect(bx + 4, 560, scr - bx - 4, 440); ctx.clip();
  for (const yy of [sy - gap, sy + gap]) for (let r = (ph % 30); r < 420; r += 30) { ctx.globalAlpha = a * k * 0.55 * (1 - r / 420); ctx.strokeStyle = GREEN; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(bx, yy, r, -PI / 2, PI / 2); ctx.stroke(); }
  ctx.restore(); ctx.save(); ctx.globalAlpha = a * k;
  for (let y = 560; y < 1000; y += 4) { const d1 = Math.hypot(scr - bx, y - (sy - gap)), d2 = Math.hypot(scr - bx, y - (sy + gap)); const I = Math.pow(Math.cos(PI * (d1 - d2) / 30), 2);
    ctx.fillStyle = `rgba(60,255,122,${0.15 + 0.85 * I})`; ctx.fillRect(scr, y, 18, 4); }
  ctx.restore();
  for (let y = 0; y < 4; y++) { ctx.save(); ctx.globalAlpha = a * k * 0.8; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(560 + y * 18, 700); ctx.lineTo(560 + y * 18, 860); ctx.stroke(); ctx.restore(); }
  txt('DUAS FENDAS', 800, 530, { size: 26, font: 'JB', weight: 500, color: 'rgba(255,255,255,0.75)', alpha: a * k, shadow: false });
  txt('esquema ilustrativo', 800, 1035, { size: 24, font: 'JB', weight: 500, color: 'rgba(255,255,255,0.6)', alpha: a * k, shadow: false });
}
function tachy(sg, t, a) {
  const k = eo(clamp((t - sg.tachy) / 0.6)); if (k <= 0) return; const x0 = 560, x1 = 1020;
  [[680, 'LUZ', '#fff', 1], [880, 'TÁQUION', GREEN, 1.6]].forEach(([y, lab, col, sp]) => {
    txt(lab, x0, y - 50, { size: 30, font: 'JB', weight: 500, align: 'left', color: col, alpha: a * k, shadow: false });
    const p = clamp(((t - sg.tachy) * sp) % 2.2 / 2.2);
    ctx.save(); ctx.globalAlpha = a * k * 0.35; ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();
    ctx.globalAlpha = a * k; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x0 + (x1 - x0) * p, y, 14, 0, 2 * PI); ctx.fill(); ctx.restore(); });
  txt('hipotético · esquema', 790, 980, { size: 24, font: 'JB', weight: 500, color: 'rgba(255,255,255,0.6)', alpha: a * k, shadow: false });
}
function photoOnly(sg, t, a) {
  const k = eo(clamp((t - sg.a) / 0.45));
  txt(sg.title, W / 2, 300 - (1 - k) * 20, { size: 64, alpha: a * k });
  eachPhoto(sg, t, a, (img, al, p) => panImg(img, 60, 420, 960, 760, p, al, 24));
  factBlock(sg, t, a);
  note([curPhoto(sg, t)[2]], a);
}
function finalGrid(t, a) {
  const T0 = SEG.find(s => s.k === 'final').a;
  txt('10 ANIMAIS, 3 NÚMEROS', W / 2, 260, { size: 64, alpha: a * eo(clamp((t - T0) / 0.4)) });
  txt('QUASE 900 ANOS DE ESCUDOS', W / 2, 340, { size: fitSize('QUASE 900 ANOS DE ESCUDOS', 60, 980), color: GREEN, alpha: a * eo(clamp((t - T0 - 1.2) / 0.4)) });
  const w = 160, h = w * 86 / 59, gap = 14, PER = 5;
  CARDS.forEach((key, i) => { const row = Math.floor(i / PER), col = i % PER;
    const nr = Math.min(PER, CARDS.length - row * PER); const x = W / 2 - (nr * w + (nr - 1) * gap) / 2 + col * (w + gap), y = 440 + row * (h + 14);
    const k = eo(clamp((t - T0 - i * 0.025) / 0.4)); card(key, x, y + (1 - k) * 40, w, a * k); });
  note(['cartas: © Konami / Kazuki Takahashi'], a);
}
function cta(t, a) {
  const T0 = SEG.find(s => s.k === 'cta').a, k = eo(clamp((t - T0) / 0.5));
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
      let cp = sg.chips; if (sg.chipsAt) for (const q of sg.chipsAt) if (t >= q[0]) cp = q[1];
      if (sg.bg) bgPhotos(sg, t, a);
      hud({ ...sg, name: nm, chips: cp, a: sg.a }, t, a);
      const ck = eo(clamp((t - sg.a) / 0.5));
      if (sg.cards) sg.cards.forEach((c, i) => { const nx = sg.cards[i + 1]; const kin = i === 0 ? 1 : ss(c[0] - 0.05, c[0] + 0.3, t); const kout = nx ? 1 - ss(nx[0] - 0.05, nx[0] + 0.3, t) : 1;
        if (kin * kout > 0) card(c[1], (sg.bg ? (W - CW) / 2 : CX) - (1 - ck) * 60, CY, CW, a * ck * kin * kout, 1); });
      else card(sg.k, (sg.bg ? (W - CW) / 2 : CX) - (1 - ck) * 60, CY, CW, a * ck, 1);
      if (!sg.bg) framePhotos(sg, t, a); if (sg.tachy) tachy(sg, t, a); if (sg.slit) slit(sg, t, a);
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
