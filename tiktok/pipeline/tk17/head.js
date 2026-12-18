const W = 1080, H = 1920, PI = Math.PI;
const GREEN = '#3CFF7A', BLUE = '#9cc8ff', RED = '#ff5a3c';
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a, b, x) => { const s = clamp((x - a) / (b - a)); return s * s * (3 - 2 * s); };
const eo = s => 1 - Math.pow(1 - s, 3);
const lerp = (a, b, s) => a + (b - a) * s;
const out = document.getElementById('out'), ctx = out.getContext('2d');
const IMG = {};
function load(key, src) { return new Promise(r => { const i = new Image(); i.onload = () => { IMG[key] = i; r(); }; i.onerror = () => { console.log('falta ' + src); r(); }; i.src = src; }); }
const ph = (t, k) => [t, k, CR[k]];
const S = (k, a, b, chips, photos, facts, extra = {}) => Object.assign({ k, a, b, name: nm(k), chips, photos, facts }, extra);
const multi = (list, b, chips, photos, facts, extra = {}) => S(list[0][1], list[0][0], b, chips, photos, facts, Object.assign({ names: list.slice(1).map(([t, k]) => [t, nm(k)]), cards: list }, extra));
const CR = {"amazonomaquia-vaso": "amazonas em batalha · vaso grego antigo", "aquiles-pentesileia-exekias": "Aquiles e Pentesileia · ânfora de Exéquias, Museu Britânico", "amazona-calca-vaso": "amazona de calça · vaso grego antigo", "kurgan-escavacao": "escavação de um kurgan cita · foto real", "cita-guerreira-esqueleto": "guerreira cita enterrada com armas · foto real", "devitsa-calathus": "adorno de cabeça de ouro · Devitsa, Rússia, 2019"};
const PHOTOS = Object.keys(CR);
const CARDS = ["amazoness-queen", "amazoness-empress", "amazoness-princess", "amazoness-archer", "amazoness-archers", "amazoness-swords-woman", "amazoness-paladin", "amazoness-tiger", "amazoness-baby-tiger"];
const NM = {};
const nm = k => NM[k] || k.toUpperCase().replace(/-/g, " ");
const SEG = [
{ k: 'intro', a: 0, b: 9.93 },
{ k: 'gregos', a: 9.93, b: 21.82, title: 'AS AMAZONAS DOS GREGOS', photos: [ph(9.93, 'amazonomaquia-vaso'), ph(17.83, 'aquiles-pentesileia-exekias')], facts: [[9.93, 'MAR NEGRO', 'onde viviam, no mito'], [14.41, 'HÉRCULES', 'e o cinto de Hipólita'], [17.83, 'AQUILES × PENTESILEIA', 'na guerra de Troia']] },
multi([[21.82, 'amazoness-queen'], [23.03, 'amazoness-empress'], [24.3, 'amazoness-princess']], 37.43, 'AS RAINHAS', [ph(21.82, 'amazonomaquia-vaso'), ph(29.91, 'kurgan-escavacao')], [[25.88, 'AS RAINHAS', ''], [27.10, 'C. 450 A.C.', ''], [29.91, 'HERÓDOTO', 'e os citas'], [33.17, 'NÔMADES A CAVALO', ''], [34.80, 'LUTAVAM', 'ao lado dos homens']]),
multi([[37.43, 'amazoness-archer'], [38.8, 'amazoness-archers']], 54.71, 'AS ARQUEIRAS', [ph(37.43, 'kurgan-escavacao'), ph(45.81, 'cita-guerreira-esqueleto')], [[41.43, 'A ARQUEOLOGIA', 'confirmou'], [43.32, 'KURGANS', 'os túmulos dos citas'], [45.81, 'CENTENAS', 'enterradas com armas'], [52.38, 'MARCAS DE BATALHA', 'nos ossos']]),
multi([[54.71, 'amazoness-swords-woman'], [56.2, 'amazoness-paladin']], 67.44, 'AS ESPADACHINS', [ph(54.71, 'cita-guerreira-esqueleto')], [[59.13, 'REGISTRADAS COMO HOMENS', 'só por causa das armas'], [64.08, 'ERAM MULHERES', 'mostraram os exames']]),
multi([[67.44, 'amazoness-tiger'], [68.9, 'amazoness-baby-tiger']], 77.77, 'OS BICHOS', [ph(67.44, 'amazona-calca-vaso')], [[71.97, 'A CAVALO E DE CALÇA', 'na arte grega'], [76.41, 'ROUPA DE QUEM MONTAVA', '']]),
{ k: 'devitsa', a: 77.77, b: 89.11, title: 'RÚSSIA, 2019', photos: [ph(77.77, 'devitsa-calathus'), ph(82.0, 'kurgan-escavacao'), ph(86.12, 'devitsa-calathus')], facts: [[78.98, '4 MULHERES CITAS', 'de 3 gerações'], [83.99, 'A MAIS NOVA', 'uns 12 anos'], [86.12, 'ADORNO DE CABEÇA', 'de ouro']] },
{ k: 'final', a: 89.11, b: 92.20 },
{ k: 'cta', a: 92.20, b: DURATION },
];
