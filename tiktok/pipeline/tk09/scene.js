// TikTok Yu-Gi-Oh 09 — Chronomaly: real, fraude e lenda (2D canvas, sem logo, sem vinheta do Instagram)
const W = 1080, H = 1920, PI = Math.PI;
const GREEN = '#3CFF7A', BLUE = '#9cc8ff', RED = '#ff5a3c';
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a, b, x) => { const s = clamp((x - a) / (b - a)); return s * s * (3 - 2 * s); };
const eo = s => 1 - Math.pow(1 - s, 3);
const lerp = (a, b, s) => a + (b - a) * s;
const out = document.getElementById('out'), ctx = out.getContext('2d');

const IMG = {};
const PHOTOS = ['nebra','olmeca','moai','moai2','dogu','pakal','sol','teoti','tula','quimbaya','donzela','esfinge','esperanza','magalhaes','catal','machu','baalbek','stonehenge','ishtar','caveira','acambaro','ica','tabua'];
const CARDS = ['nebra-disk','colossal-head','moai','moai-carrier','mud-golem','mayan-machine','sol-monolith','aztec-mask-golem','tula-guardian','golden-jet','crystal-bones','winged-sphinx','esperanza-glyph','magella-globe','n36-chateau-huyuk','n33-machu-mech','temple-trilithon','stonehenge-methods','city-babylon','gordian-knot','crystal-skull','acambaro-figures','cabrera-trebuchet','tuspa-rocket','n6-atlandis','nc6-chaos-atlandis','vimana','pyramid-eye-tablet','crystal-chrononaut'];
function load(key, src) { return new Promise(r => { const i = new Image(); i.onload = () => { IMG[key] = i; r(); }; i.onerror = () => { console.log('falta ' + src); r(); }; i.src = src; }); }
const CR = { nebra: 'Disco de Nebra · Alemanha, ~3.600 anos', olmeca: 'cabeça colossal olmeca · México', moai: 'moais · Rapa Nui (Ilha de Páscoa)', moai2: 'moais · Rapa Nui (Ilha de Páscoa)',
 dogu: 'dogū shakōki · Japão antigo', pakal: 'tampa do túmulo de Pakal · réplica', sol: 'Pedra do Sol asteca · Museu Nacional de Antropologia, México', teoti: 'Pirâmide do Sol · Teotihuacan, México',
 tula: 'Atlantes de Tula · México', quimbaya: '"avião" quimbaya de ouro · Colômbia', donzela: '"Donzela de Cristal" · caverna Actun Tunichil Muknal, Belize', esfinge: 'Grande Esfinge e pirâmide · Gizé, Egito',
 esperanza: 'Pedra Esperanza · foto de 1909', magalhaes: 'Fernão de Magalhães · retrato', catal: 'Çatalhöyük · Turquia', machu: 'Machu Picchu · Peru', baalbek: 'bloco megalítico de Baalbek · Líbano',
 stonehenge: 'Stonehenge · Inglaterra', ishtar: 'Portão de Ishtar, da Babilônia · Museu Pergamon, Berlim', caveira: 'caveira de cristal · Museu Britânico', acambaro: 'figuras de Acámbaro · México',
 ica: 'pedra de Ica · Peru', tabua: 'Tábua de Esmeralda · manuscrito árabe', none: '' };
const ph = (t, k) => [t, k, CR[k]];
const NM = { 'n36-chateau-huyuk': 'NUMBER 36: CHRONOMALY CHATEAU HUYUK', 'n33-machu-mech': 'NUMBER 33: CHRONOMALY MACHU MECH', 'n6-atlandis': 'NUMBER 6: CHRONOMALY ATLANDIS',
 'nc6-chaos-atlandis': 'NUMBER C6: CHRONOMALY CHAOS ATLANDIS', 'temple-trilithon': 'CHRONOMALY TEMPLE - TRILITHON' };
const nm = k => NM[k] || ('CHRONOMALY ' + k.toUpperCase().replace(/-/g, ' '));
const S = (k, a, b, chips, photos, facts, extra = {}) => Object.assign({ k, a, b, name: nm(k), chips, photos, facts }, extra);
const pair = (k1, k2, a, b, sw, chips, photos, facts) => S(k1, a, b, chips, photos, facts, { names: [[sw, nm(k2)]], cards: [[a, k1], [sw, k2]] });
const R = 'REAL', F = 'FRAUDE', L = 'LENDA';
const SEG = [
 { k: 'intro', a: 0, b: 12.61 },
 S('nebra-disk', 12.61, 25.94, R, [ph(12.61, 'nebra')], [[14.52, 'BRONZE E OURO', 'Sol, Lua e estrelas'], [19.42, '~3.600 ANOS', ''], [21.82, 'O CÉU MAIS ANTIGO', 'representação concreta']]),
 S('colossal-head', 25.94, 35.07, R, [ph(25.94, 'olmeca')], [[27.81, '17 CABEÇAS', 'de basalto, dos olmecas'], [32.48, '+3 METROS', 'algumas']]),
 pair('moai', 'moai-carrier', 35.07, 48.35, 36.5, R, [ph(35.07, 'moai'), ph(40.79, 'moai2')], [[38.31, '+1.000 MOAIS', 'na Ilha de Páscoa'], [40.79, 'ESTUDO DE 2025', 'levados de pé, "andando"']]),
 S('mud-golem', 48.35, 57.84, R, [ph(48.35, 'dogu')], [[50.87, 'DOGŪ', 'bonecos de barro'], [52.95, 'ÓCULOS DE NEVE?', 'hoje: olho exagerado']]),
 S('mayan-machine', 57.84, 70.40, R, [ph(57.84, 'pakal')], [[59.76, '1952', 'tampa do túmulo de Pakal'], [64.61, 'ASTRONAUTA?', 'não'], [66.27, 'O REI NA MORTE', 'junto à Árvore do Mundo']]),
 S('sol-monolith', 70.40, 82.76, R, [ph(70.40, 'sol')], [[72.31, '~24 TONELADAS', ''], [75.8, '1790', 'achada na Cidade do México'], [79.27, 'NÃO ERA CALENDÁRIO', 'apesar do apelido']]),
 S('aztec-mask-golem', 82.76, 93.75, R, [ph(82.76, 'teoti')], [[86.39, 'JÁ ABANDONADA', 'quando os astecas chegaram'], [91.08, 'TEOTIHUACAN', 'onde os deuses foram criados']]),
 S('tula-guardian', 93.75, 102.56, R, [ph(93.75, 'tula')], [[95.5, 'ATLANTES DE TULA', 'guerreiros toltecas de pedra']]),
 S('golden-jet', 102.56, 112.83, R, [ph(102.56, 'quimbaya')], [[104.3, 'AVIÕES?', 'de ouro, povo quimbaya'], [108.0, 'ANIMAIS', 'peixes, pássaros e insetos']]),
 S('crystal-bones', 112.83, 123.25, R, [ph(112.83, 'donzela')], [[114.71, 'DONZELA DE CRISTAL', 'esqueleto coberto de calcita'], [120.07, 'ERA UM RAPAZ?', 'estudos recentes']]),
 S('winged-sphinx', 123.25, 133.27, R, [ph(123.25, 'esfinge')], [[125.19, '73 METROS', ''], [128.63, 'NA PRÓPRIA ROCHA', 'rosto de Quéfren, provavelmente']]),
 S('esperanza-glyph', 133.27, 142.31, R, [ph(133.27, 'esperanza')], [[137.40, 'CAIU DO CÉU?', 'lenda local'], [139.69, '1909', 'registrada']]),
 S('magella-globe', 142.31, 151.26, R, [ph(142.31, 'magalhaes')], [[144.21, '1ª VOLTA AO MUNDO', ''], [147.48, 'SÓ 18 VOLTARAM', 'Magalhães morreu no caminho']]),
 S('n36-chateau-huyuk', 151.26, 161.50, R, [ph(151.26, 'catal')], [[154.70, '~9 MIL ANOS', 'Çatalhöyük, Turquia'], [158.10, 'SEM RUAS', 'entrada pelo telhado']]),
 S('n33-machu-mech', 161.50, 167.67, R, [ph(161.50, 'machu')], [[164.76, 'SÉCULO XV', 'incas'], [165.66, 'SEM ESPANHÓIS', 'nunca chegaram lá']]),
 S('temple-trilithon', 167.67, 178.07, R, [ph(167.67, 'baalbek')], [[169.82, 'BAALBEK', 'Líbano'], [171.88, '~800 TONELADAS', 'cada bloco']]),
 S('stonehenge-methods', 178.07, 190.93, R, [ph(178.07, 'stonehenge')], [[180.05, '~2500 a.C.', ''], [183.2, 'SOLSTÍCIO', 'alinhado com o nascer do Sol'], [186.34, '+200 KM', 'pedras vindas do País de Gales']]),
 pair('city-babylon', 'gordian-knot', 190.93, 201.97, 196.24, R, [ph(190.93, 'ishtar')], [[192.63, 'BABILÔNIA', 'Mesopotâmia'], [198.04, 'NÓ GÓRDIO', 'cortado por Alexandre · lenda']]),
 S('crystal-skull', 201.97, 211.74, F, [ph(201.97, 'caveira')], [[201.97, 'AS FRAUDES', ''], [205.51, 'FERRAMENTA MODERNA', 'séculos XIX e XX']]),
 S('acambaro-figures', 211.74, 222.77, F, [ph(211.74, 'acambaro')], [[213.88, '33 MIL BONECOS', 'de "dinossauros"'], [217.54, 'FEITOS POR UMA FAMÍLIA', 'vendidos por 1 peso cada']]),
 S('cabrera-trebuchet', 222.77, 233.57, F, [ph(222.77, 'ica')], [[224.78, 'PEDRAS DE ICA', 'humanos e dinossauros'], [228.58, 'ENTALHADAS', 'copiando gibis e revistas']]),
 S('tuspa-rocket', 233.57, 242.19, F, [[233.57, 'none', '']], [[235.39, 'FOGUETE?', 'museu de Istambul'], [239.86, 'SEM PROVA', 'da idade']]),
 pair('n6-atlandis', 'nc6-chaos-atlandis', 242.19, 258.53, 246.64, L, [[242.19, 'none', '']], [[242.19, 'AS LENDAS', ''], [250.03, 'ATLÂNTIDA', ''], [251.07, 'PLATÃO', '~360 a.C., a única fonte']]),
 S('vimana', 258.53, 273.18, L, [[258.53, 'none', '']], [[259.90, 'NAVES', 'dos épicos indianos'], [262.23, 'MANUAL DO SÉC. XX', ''], [265.04, '1974', 'engenheiros: impossíveis']]),
 S('pyramid-eye-tablet', 273.18, 287.83, L, [ph(273.18, 'tabua')], [[275.29, 'TÁBUA DE ESMERALDA', 'Hermes Trismegisto · lenda'], [279.53, 'EM ÁRABE', '+1.000 anos'], [284.99, 'EM CIMA = EMBAIXO', '']]),
 S('crystal-chrononaut', 287.83, 296.74, L, [[287.83, 'none', '']], [[289.92, 'ASTRONAUTAS ANTIGOS', 'teoria'], [294.99, 'SEM PROVA', 'nenhuma']]),
 { k: 'cta', a: 296.74, b: DURATION },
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

function intro(t, a) {
  const kIn = eo(clamp(t / 0.5));
  txt('YU-GI-OH', W / 2, 215, { size: 34, font: 'JB', weight: 500, color: GREEN, alpha: a * kIn, ls: 6 });
  txt('CHRONOMALY', W / 2, 290, { size: 96, alpha: a * kIn });
  const fan = ['nebra-disk', 'moai', 'mayan-machine', 'crystal-skull', 'winged-sphinx', 'n6-atlandis', 'vimana'];
  fan.forEach((key, i) => { const k = eo(clamp((t - 0.3 - i * 0.12) / 0.45)); if (k <= 0) return;
    const n = fan.length, ang = (i - (n - 1) / 2) * 0.15, w = 240, h = w * 86 / 59;
    ctx.save(); ctx.translate(W / 2, 1180); ctx.rotate(ang * k); ctx.translate(-w / 2, -h - 330 + (1 - k) * 80); card(key, 0, 0, w, a * k); ctx.restore(); });
  txt('OOPARTS', W / 2, 1130, { size: 84, alpha: a * eo(clamp((t - 1.2) / 0.4)) * (1 - ss(7.5, 7.8, t)), stroke: true });
  txt('FORA DO SEU TEMPO?', W / 2, 1220, { size: 64, color: GREEN, alpha: a * eo(clamp((t - 3.0) / 0.4)) * (1 - ss(7.5, 7.8, t)), stroke: true });
  ['REAL', 'FRAUDE', 'LENDA'].forEach((s, i) => txt(s, W / 2 + (i - 1) * 300, 1175, { size: 64, color: i === 1 ? '#fff' : GREEN, alpha: a * eo(clamp((t - 8.2 - i * 0.7) / 0.4)), stroke: true }));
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
  photoSwitch(sg, t, a, 60, 450, 960, 640, 'cover');
  factBlock(sg, t, a);
  note([curPhoto(sg, t)[2]], a);
}
function finalGrid(t, a) {
  const T0 = 193.38;
  txt('34 CARTAS', W / 2, 260, { size: fitSize('34 CARTAS', 64, 980), alpha: a * eo(clamp((t - T0) / 0.4)) });
  txt('UMA ROMA INTEIRA NA ARENA', W / 2, 340, { size: fitSize('UMA ROMA INTEIRA NA ARENA', 64, 980), color: GREEN, alpha: a * eo(clamp((t - T0 - 1.0) / 0.4)) });
  const w = 112, h = w * 86 / 59, gap = 10, PER = 7;
  CARDS.forEach((key, i) => { const row = Math.floor(i / PER), col = i % PER;
    const nr = Math.min(PER, CARDS.length - row * PER); const x = W / 2 - (nr * w + (nr - 1) * gap) / 2 + col * (w + gap), y = 420 + row * (h + 10);
    const k = eo(clamp((t - T0 - i * 0.025) / 0.4)); card(key, x, y + (1 - k) * 40, w, a * k); });
  note(['cartas: © Konami / Kazuki Takahashi'], a);
}
function cta(t, a) {
  const T0 = 296.74, k = eo(clamp((t - T0) / 0.5));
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
      hud({ ...sg, name: nm, chips: cp, a: sg.a }, t, a);
      const ck = eo(clamp((t - sg.a) / 0.5));
      if (sg.cards) sg.cards.forEach((c, i) => { const nx = sg.cards[i + 1]; const kin = i === 0 ? 1 : ss(c[0] - 0.05, c[0] + 0.3, t); const kout = nx ? 1 - ss(nx[0] - 0.05, nx[0] + 0.3, t) : 1;
        if (kin * kout > 0) card(c[1], CX - (1 - ck) * 60, CY, CW, a * ck * kin * kout, 1); });
      else card(sg.k, CX - (1 - ck) * 60, CY, CW, a * ck, 1);
      photoSwitch(sg, t, a, 520, 500, 520, 560, sg.photoMode || 'contain'); if (sg.tachy) tachy(sg, t, a); if (sg.slit) slit(sg, t, a);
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
