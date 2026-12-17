// TikTok Yu-Gi-Oh 13 — Noble Knight: o Rei Arthur existiu? (2D canvas, sem logo)
const W = 1080, H = 1920, PI = Math.PI;
const GREEN = '#3CFF7A', BLUE = '#9cc8ff', RED = '#ff5a3c';
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a, b, x) => { const s = clamp((x - a) / (b - a)); return s * s * (3 - 2 * s); };
const eo = s => 1 - Math.pow(1 - s, 3);
const lerp = (a, b, s) => a + (b - a) * s;
const out = document.getElementById('out'), ctx = out.getContext('2d');

const IMG = {};
const CARDS = ['noble-knight-artorigus','artorigus-king-of-the-noble-knights','sacred-noble-knight-of-king-artorigus','noble-knight-medraut','noble-arms-caliburn','noble-arms-excaliburn','noble-arms-clarent',
 'noble-knight-gawayn','noble-arms-gallatin','ignoble-knight-of-black-laundsallyn','ignoble-knight-of-high-laundsallyn','noble-arms-arfeudutyr','noble-knight-gwalchavad','heritage-of-the-chalice','noble-knight-peredur',
 'noble-knight-iyvanne','noble-knight-drystan','isolde-two-tales-of-the-noble-knights','noble-knight-custennin','noble-knight-bedwyr','noble-knight-borz','noble-knight-eachtar','noble-knight-pellinore','noble-knight-brothers',
 'gwenhwyfar-queen-of-noble-arms','morgan-the-enchantress-of-avalon','lady-of-the-lake','merlin','noble-knights-of-the-round-table','avalon','noble-knight-joan'];
function load(key, src) { return new Promise(r => { const i = new Image(); i.onload = () => { IMG[key] = i; r(); }; i.onerror = () => { console.log('falta ' + src); r(); }; i.src = src; }); }
const CR = { hb: 'Historia Brittonum · manuscrito Harley 3859, British Library', annales: 'Annales Cambriae · manuscrito Harley 3859, British Library',
 hrb1: 'Historia Regum Britanniae, de Geoffrey de Monmouth · manuscrito medieval', hrb2: 'Historia Regum Britanniae · manuscrito medieval',
 gawain1: 'Sir Gawain e o Cavaleiro Verde · manuscrito do séc. XIV', gawain2: 'o Cavaleiro Verde diante de Arthur · manuscrito do séc. XIV',
 graal1: 'cena da busca do Graal · manuscrito medieval', graal2: 'cena de cavaleiros · manuscrito medieval',
 tristao: 'Pedra de Tristão, Fowey, Cornualha · foto real', tavola: 'Távola Redonda de Winchester · foto real', glaston: 'abadia de Glastonbury, local do "túmulo de Arthur" · foto real',
 cruz: 'a cruz de chumbo · gravura de William Camden, 1607', dama: 'a Dama do Lago · ilustração antiga', joana: "Joana d'Arc · miniatura do séc. XV", camden: 'Britannia, de William Camden · gravura de William Hole', 'arthur-espada-na-pedra': 'Arthur tira a espada da pedra · ilustração antiga', 'bedivere-excalibur-beardsley': 'Bedivere devolve a Excalibur ao lago · Beardsley, 1893', 'guinevere-william-morris-1858': 'Guinevere · William Morris, 1858', 'arthur-tapecaria-nove-herois': 'Rei Arthur · tapeçaria dos Nove Heróis, c. 1400', 'tavola-graal-manuscrito-1470': 'a Távola Redonda e o Graal · manuscrito, c. 1470', 'tavola-graal-visao-manuscrito': 'a visão do Graal na Távola · manuscrito medieval', 'lancelot-manuscrito': 'Lancelot · manuscrito medieval', 'merlin-manuscrito': 'Merlin · manuscrito medieval', 'morgana-sandys-1864': 'Morgana · Frederick Sandys, 1864', 'perceval-chretien-manuscrito': 'Perceval, de Chrétien de Troyes · manuscrito', 'tristao-isolda-mural': 'Tristão e Isolda · pintura medieval', 'tristao-isolda-manuscrito': 'Tristão e Isolda · manuscrito medieval', 'winchester-castelo': 'Great Hall do castelo de Winchester · foto real', 'tavola-winchester-great-hall': 'a Távola Redonda no Great Hall, Winchester · foto real', 'arthur-mordred-gravura': 'Arthur e Mordred em Camlann · gravura antiga' };
const PHOTOS = Object.keys(CR);
const ph = (t, k) => [t, k, CR[k]];
const nm = k => k.toUpperCase().replace(/-/g, ' ').replace('NOBLE ARMS ', 'NOBLE ARMS - ').replace('ARTORIGUS KING', 'ARTORIGUS, KING').replace('GWENHWYFAR QUEEN', 'GWENHWYFAR, QUEEN')
 .replace('MORGAN THE', 'MORGAN, THE').replace('ISOLDE TWO', 'ISOLDE, TWO');
const S = (k, a, b, chips, photos, facts, extra = {}) => Object.assign({ k, a, b, name: nm(k), chips, photos, facts }, extra);
const multi = (list, b, chips, photos, facts, extra = {}) => S(list[0][1], list[0][0], b, chips, photos, facts, Object.assign({ names: list.slice(1).map(([t, k]) => [t, nm(k)]), cards: list }, extra));
const SEG = [
 { k: 'intro', a: 0, b: 8.65 },
 { k: 'existiu', a: 8.65, b: 11.66, title: 'O REI ARTHUR EXISTIU?', photos: [ph(8.65, 'arthur-tapecaria-nove-herois')], facts: [[8.65, 'EXISTIU?', '']] },
 multi([[11.66, 'noble-knight-artorigus'], [13.42, 'artorigus-king-of-the-noble-knights'], [16.14, 'sacred-noble-knight-of-king-artorigus']], 34.17, 'REI ARTHUR',
   [ph(11.66, 'arthur-tapecaria-nove-herois'), ph(16.14, 'arthur-espada-na-pedra'), ph(20.23, 'hb'), ph(29.98, 'hrb2')], [[18.92, 'REI ARTHUR', ''], [20.23, '~830', 'primeira menção'], [22.9, '12 BATALHAS', ''], [25.7, '960 HOMENS', 'sozinho, diz o texto'], [29.98, 'LENDA', 'para a maioria dos historiadores']]),
 S('noble-knight-medraut', 34.17, 49.85, 'MORDRED', [ph(34.17, 'annales'), ph(42.05, 'arthur-mordred-gravura')], [[35.78, 'MORDRED', ''], [36.86, '537', 'anais do País de Gales'], [42.05, 'CAMLANN', 'Arthur e Medraut caíram'], [45.39, 'NÃO DIZ', 'que lutaram entre si'], [47.98, 'A TRAIÇÃO', 'veio depois']]),
 multi([[49.85, 'noble-arms-caliburn'], [58.17, 'noble-arms-excaliburn'], [63.94, 'noble-arms-clarent']], 71.19, 'AS ESPADAS',
   [ph(49.85, 'arthur-espada-na-pedra'), ph(55.95, 'hrb1'), ph(58.17, 'dama'), ph(63.94, 'arthur-mordred-gravura')], [[51.94, '1136', 'um escritor dá o nome'], [55.95, 'CALEDFWLCH', 'em galês'], [59.18, 'EXCALIBUR', 'nas versões francesas'], [63.94, 'CLARENT', 'espada de cerimônia'], [67.89, 'MORDRED ROUBA', 'num poema inglês']]),
 multi([[71.19, 'noble-knight-gawayn'], [76.93, 'noble-arms-gallatin']], 79.94, 'GAWAIN', [ph(71.19, 'gawain1'), ph(73.47, 'gawain2')],
   [[72.59, 'GAWAIN', ''], [73.47, 'ATÉ O MEIO-DIA', 'a força dele cresce'], [76.93, 'GALLATIN', 'a espada de Gawain']]),
 multi([[79.94, 'ignoble-knight-of-black-laundsallyn'], [81.9, 'ignoble-knight-of-high-laundsallyn'], [85.39, 'noble-arms-arfeudutyr']], 91.07, 'LANCELOT', [ph(79.94, 'lancelot-manuscrito')],
   [[84.19, 'LANCELOT', ''], [85.39, 'ARFEUDUTYR', 'a espada dele'], [88.37, 'SÓ EM OBRAS MODERNAS', 'esse nome']]),
 multi([[91.07, 'noble-knight-gwalchavad'], [97.14, 'heritage-of-the-chalice'], [100.23, 'noble-knight-peredur']], 106.78, 'O GRAAL', [ph(91.07, 'graal1'), ph(93.59, 'tavola-graal-visao-manuscrito'), ph(100.23, 'perceval-chretien-manuscrito')],
   [[92.8, 'GALAHAD', 'filho de Lancelot'], [93.59, 'SANTO GRAAL', 'ele encontra'], [97.14, 'O GRAAL', ''], [101.75, 'PERCIVAL', 'o primeiro herói do Graal'], [102.53, 'FIM DO SÉC. XII', 'numa história francesa']]),
 S('noble-knight-iyvanne', 106.78, 118.28, 'YWAIN', [ph(106.78, 'tavola-graal-manuscrito-1470')], [[108.24, 'YWAIN', ''], [109.15, 'REI DE VERDADE', ''], [110.99, 'OWAIN', 'filho de Urien'], [113.04, 'RHEGED', 'norte da Grã-Bretanha'], [115.56, '~595', 'morreu']], { bg: true }),
 multi([[118.28, 'noble-knight-drystan'], [120.56, 'isolde-two-tales-of-the-noble-knights']], 134.64, 'TRISTÃO E ISOLDA', [ph(118.28, 'tristao-isolda-manuscrito'), ph(124.26, 'tristao'), ph(130.59, 'tristao-isolda-mural')],
   [[119.74, 'TRISTÃO', ''], [123.26, 'ISOLDA', ''], [124.26, 'PEDRA DO SÉC. VI', 'na Cornualha'], [126.85, 'DRUSTANUS', 'filho de Cunomorus'], [130.59, 'TRISTÃO E MARCOS?', 'muita gente liga os nomes']]),
 multi([[134.64, 'noble-knight-custennin'], [136.22, 'noble-knight-bedwyr'], [136.84, 'noble-knight-borz'], [137.58, 'noble-knight-eachtar'], [138.34, 'noble-knight-pellinore'], [139.3, 'noble-knight-brothers']], 147.71, 'CAVALEIROS DA LENDA',
   [ph(134.64, 'tavola-graal-manuscrito-1470'), ph(136.22, 'bedivere-excalibur-beardsley'), ph(139.3, 'graal2')], [[140.64, 'CONSTANTINO', ''], [141.55, 'BEDIVERE', ''], [142.3, 'BORS', ''], [143.05, 'HEITOR', ''], [143.78, 'PELLINORE', ''], [144.6, 'IRMÃOS DE GAWAIN', ''], [145.72, 'TODOS DA LENDA', '']]),
 multi([[147.71, 'gwenhwyfar-queen-of-noble-arms'], [152.04, 'morgan-the-enchantress-of-avalon'], [155.30, 'lady-of-the-lake']], 159.16, 'RAINHA E FEITICEIRAS', [ph(147.71, 'guinevere-william-morris-1858'), ph(152.04, 'morgana-sandys-1864'), ph(155.30, 'dama')],
   [[150.26, 'GUINEVERE', 'em galês: Gwenhwyfar'], [154.24, 'MORGANA', ''], [156.55, 'DAMA DO LAGO', 'entrega a Excalibur']]),
 S('merlin', 159.16, 167.18, 'MERLIN', [ph(159.16, 'merlin-manuscrito'), ph(163.88, 'annales')], [[159.98, '573', 'nos anais galeses'], [163.88, 'ENLOUQUECEU', 'numa batalha']]),
 S('noble-knights-of-the-round-table', 167.18, 181.92, 'TÁVOLA REDONDA', [ph(167.18, 'tavola-winchester-great-hall'), ph(173.27, 'tavola'), ph(176.57, 'winchester-castelo')],
   [[169.34, 'WINCHESTER', 'Inglaterra'], [173.27, '5,5 M', 'mais de 1 tonelada'], [176.57, 'SÉC. XIII', 'a madeira'], [178.6, 'HENRIQUE VIII', 'o rosto do rei pintado']]),
 S('avalon', 181.92, 195.67, 'AVALON', [ph(181.92, 'glaston'), ph(188.64, 'cruz')],
   [[182.96, '1191', ''], [184.52, 'GLASTONBURY', 'monges anunciam o túmulo'], [188.64, 'AQUI JAZ O REI ARTHUR', 'na ilha de Avalon'], [193.19, 'FALSA', 'é o que se considera hoje']]),
 S('noble-knight-joan', 195.67, 207.30, "JOANA D'ARC", [ph(195.67, 'joana')], [[195.67, 'NÃO É LENDA', ''], [198.03, "JOANA D'ARC", 'existiu de verdade'], [200.59, '1431', 'queimada, com ~19 anos'], [204.61, '1920', 'virou santa']]),
 { k: 'final', a: 207.30, b: 212.34 },
 { k: 'cta', a: 212.34, b: DURATION },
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
  txt('NOBLE KNIGHT', W / 2, 290, { size: 96, alpha: a * kIn });
  const fan = ['noble-knight-artorigus','noble-knight-medraut','noble-knight-gawayn','ignoble-knight-of-black-laundsallyn','noble-knight-gwalchavad','noble-knight-drystan','noble-knight-joan'];
  fan.forEach((key, i) => { const k = eo(clamp((t - 0.3 - i * 0.12) / 0.45)); if (k <= 0) return;
    const n = fan.length, ang = (i - (n - 1) / 2) * 0.15, w = 240, h = w * 86 / 59;
    ctx.save(); ctx.translate(W / 2, 1180); ctx.rotate(ang * k); ctx.translate(-w / 2, -h - 330 + (1 - k) * 80); card(key, 0, 0, w, a * k); ctx.restore(); });
  txt('A TÁVOLA REDONDA', W / 2, 1130, { size: 84, alpha: a * eo(clamp((t - 0.9) / 0.4)), stroke: true });
  txt('COM NOMES EM GALÊS', W / 2, 1220, { size: 64, color: GREEN, alpha: a * eo(clamp((t - 1.6) / 0.4)), stroke: true });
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
  txt('UMA LENDA, UM REI TALVEZ INVENTADO', W / 2, 260, { size: fitSize('UMA LENDA, UM REI TALVEZ INVENTADO', 60, 980), alpha: a * eo(clamp((t - T0) / 0.4)) });
  txt('E UMA CAVALEIRA DE VERDADE', W / 2, 340, { size: fitSize('E UMA CAVALEIRA DE VERDADE', 60, 980), color: GREEN, alpha: a * eo(clamp((t - T0 - 1.2) / 0.4)) });
  const w = 112, h = w * 86 / 59, gap = 10, PER = 7;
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
