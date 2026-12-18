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
const CR = { 'osiris-estatua': 'estátua de Osíris · foto real', 'obelisco-templo-luxor': 'obelisco na entrada do templo de Luxor · foto real', 'obelisco-latrao-roma': 'obelisco de Latrão, Roma · foto real',
 'obelisco-inacabado-assua-1': 'obelisco inacabado, Assuã · foto real', 'obelisco-inacabado-assua-2': 'obelisco inacabado, Assuã · foto real',
 'ra-barca-solar-pintura': 'barca solar de Rá · pintura de túmulo', 'ra-horakhty-estela': 'Rá-Horakhty · estela egípcia', 'ra-horakhty-tumulo': 'Rá-Horakhty com o disco solar · pintura de túmulo' };
const PHOTOS = Object.keys(CR);
const CARDS = ['slifer-the-sky-dragon','obelisk-the-tormentor','the-winged-dragon-of-ra','holactie-the-creator-of-light'];
function load(key, src) { return new Promise(r => { const i = new Image(); i.onload = () => { IMG[key] = i; r(); }; i.onerror = () => { console.log('falta ' + src); r(); }; i.src = src; }); }
const nm = k => k.toUpperCase().replace(/-/g, ' ').replace('HOLACTIE THE', 'HOLACTIE, THE');
const SEG = [
 { k: 'intro', a: 0, b: 7.40 },
 S('slifer-the-sky-dragon', 7.40, 28.56, 'OSÍRIS', [ph(7.40, 'osiris-estatua')],
   [[9.43, 'DRAGÃO CELESTE DE OSÍRIS', 'o nome japonês'], [13.26, 'OSÍRIS', 'deus dos mortos e da ressurreição'], [16.21, 'MORTO POR SETH', 'o irmão'], [18.72, 'VOLTOU À VIDA', 'para reinar no mundo dos mortos'], [21.72, 'SLIFER', 'homenagem a Roger Slifer, da dublagem']]),
 S('obelisk-the-tormentor', 28.56, 60.88, 'OBELISCO', [ph(28.56, 'obelisco-templo-luxor'), ph(45.62, 'obelisco-latrao-roma'), ph(55.02, 'obelisco-inacabado-assua-1'), ph(58.87, 'obelisco-inacabado-assua-2')],
   [[30.32, 'SOLDADO DIVINO DE OBELISCO', 'o nome japonês'], [33.96, '4 LADOS', 'uma pedra só'], [36.88, 'PONTA DE PIRÂMIDE', ''], [40.24, 'EM PARES', 'na entrada dos templos'], [43.89, 'CULTO DO SOL', ''], [45.62, 'LEVADOS PARA ROMA', 'na época dos imperadores'], [50.27, '~32 M', 'o de São João de Latrão'], [55.02, 'ASSUÃ', 'nunca ficou pronto'], [58.87, 'QUEBROU', 'ainda na pedreira']]),
 S('the-winged-dragon-of-ra', 60.88, 74.00, 'RÁ', [ph(60.88, 'ra-horakhty-tumulo'), ph(67.39, 'ra-barca-solar-pintura')],
   [[62.91, 'DRAGÃO ALADO DE RÁ', 'o nome japonês'], [65.67, 'DEUS DO SOL', ''], [67.39, 'DE DIA', 'cruza o céu de barco'], [70.6, 'DE NOITE', 'atravessa o mundo dos mortos']]),
 S('holactie-the-creator-of-light', 74.00, 83.92, 'RÁ + HÓRUS', [ph(74.00, 'ra-horakhty-estela')],
   [[74.00, 'OS TRÊS JUNTOS', ''], [78.42, 'RÁ-HORAKHTY', ''], [80.31, 'RÁ + HÓRUS', 'o deus com cabeça de falcão']]),
 { k: 'final', a: 83.92, b: 88.10 },
 { k: 'cta', a: 88.10, b: DURATION },
];

