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
const CR = {"piramide": "pirâmides de Gizé, Egito · foto real", "esfinge": "a Grande Esfinge de Gizé · foto real", "esfinge2": "a Grande Esfinge de Gizé · foto real", "anubis": "Anúbis · tesouro de Tutancâmon, Museu Egípcio", "anubis2": "Anúbis · tesouro de Tutancâmon, Museu Egípcio", "bastet": "gata de Bastet em bronze · Museu Britânico", "bastet2": "gata de Bastet em bronze · Museu Britânico", "khufu": "Quéops, o faraó da Grande Pirâmide · estatueta de marfim, Museu Egípcio"};
const PHOTOS = Object.keys(CR);
const CARDS = ["triamid-fortress", "triamid-cruiser", "triamid-kingolem", "triamid-sphinx", "triamid-hunter", "triamid-dancer", "triamid-master"];
const NM = {};
const nm = k => NM[k] || k.toUpperCase().replace(/-/g, " ");
const SEG = [
{ k: 'intro', a: 0, b: 8.56 },
multi([[8.56, 'triamid-fortress'], [9.91, 'triamid-cruiser'], [11.2, 'triamid-kingolem']], 31.09, 'A PIRÂMIDE', [ph(8.56, 'piramide')], [[12.70, 'A PIRÂMIDE', ''], [13.83, '146 METROS', 'a Grande Pirâmide de Gizé'], [18.09, 'QUASE 4 MIL ANOS', 'a mais alta do mundo'], [22.60, 'NORTE, SUL, LESTE, OESTE', ''], [28.48, 'ERRO < 0,1°', '']]),
S('triamid-sphinx', 31.09, 41.89, 'ESFINGE', [ph(31.09, 'esfinge2'), ph(35.72, 'esfinge')], [[33.49, 'LEÃO + HUMANO', ''], [35.72, '73 METROS', 'esculpida na rocha']]),
S('triamid-hunter', 41.89, 49.69, 'ANÚBIS', [ph(41.89, 'anubis2'), ph(46.11, 'anubis')], [[43.19, 'ANÚBIS', 'cabeça de chacal'], [46.11, 'DEUS DA MUMIFICAÇÃO', 'protegia os mortos']]),
S('triamid-dancer', 49.69, 58.90, 'BASTET', [ph(49.69, 'bastet'), ph(54.64, 'bastet')], [[51.08, 'BASTET', 'cabeça de gato'], [54.64, 'GATOS MUMIFICADOS', 'aos milhares']]),
S('triamid-master', 58.90, 63.2, 'O FARAÓ', [ph(58.90, 'khufu')], [[60.30, 'O FARAÓ', 'enterrado na pirâmide']]),
{ k: 'final', a: 63.2, b: 65.95 },
{ k: 'cta', a: 65.95, b: DURATION },
];
