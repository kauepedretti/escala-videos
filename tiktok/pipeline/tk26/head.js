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
const CR = {};
const PHOTOS = [];
const CARDS = ["shiranui-spiritmaster", "shiranui-samurai", "shiranui-solitaire", "shiranui-spectralsword", "shiranui-spectralsword-shade", "shiranui-squire", "shiranui-smith", "shiranui-swordmaster", "shiranui-samuraisaga", "shiranui-shogunsaga", "shiranui-sunsaga", "shiranui-swordsaga", "shiranui-style-synthesis", "shiranui-gmg-story", "shiranui-gmg-saga"];
const NM = {"shiranui-gmg-story": "GHOST MEETS GIRL - A SHIRANUI'S STORY", "shiranui-gmg-saga": "GHOST MEETS GIRL - A MASTERFUL MAYAKASHI SHIRANUI SAGA"};
const nm = k => NM[k] || k.toUpperCase().replace(/-/g, " ");
const SEG = [
{ k: 'intro', a: 0, b: 9.66 },
multi([[9.66, 'shiranui-spectralsword'], [16.31, 'shiranui-spectralsword-shade'], [22.52, 'shiranui-style-synthesis']], 27.63, 'FOGO DESCONHECIDO', [], [[9.66, '不知火', 'fogo desconhecido'], [12.38, 'NOITES SEM LUA', 'fim do 7º mês lunar'], [16.31, 'KYUSHU', 'luzes avermelhadas no mar'], [22.52, 'MAR DE SHIRANUI', 'outro nome do Mar de Yatsushiro']], { solo: true }),
multi([[27.63, 'shiranui-spiritmaster'], [36.85, 'shiranui-samuraisaga'], [43.09, 'shiranui-sunsaga']], 49.07, 'O MESTRE DO FOGO', [], [[28.6, 'O MESTRE DO FOGO', ''], [32.23, 'FOGOS-PAIS', '1 ou 2 luzes'], [36.85, 'FOGOS-FILHOS', 'centenas de luzes'], [45.31, 'COMO O DECK', 'que revive os monstros']], { solo: true }),
multi([[49.07, 'shiranui-shogunsaga'], [57.93, 'shiranui-swordsaga']], 65.25, 'A LENDA', [], [[50.42, 'IMPERADOR KEIKŌ', 'usou as luzes como guia'], [60.95, 'NINGUÉM SABIA', ''], [63.20, 'O FOGO QUE', 'ninguém conhece']], { solo: true }),
multi([[65.25, 'shiranui-gmg-story'], [70.38, 'shiranui-samurai'], [72.6, 'shiranui-solitaire']], 77.31, 'FANTASMAS', [], [[65.25, 'FANTASMA', 'sinal dos deuses ou yokai'], [70.38, 'MORTOS-VIVOS', 'almas que brilham no escuro']], { solo: true }),
multi([[77.31, 'shiranui-smith'], [86.16, 'shiranui-swordmaster'], [92.71, 'shiranui-squire'], [98.31, 'shiranui-gmg-saga']], 103.59, 'A CIÊNCIA', [], [[79.53, 'MARÉ BAIXA ~6 M', 'um lamaçal enorme'], [86.16, 'FAIXAS QUENTES E FRIAS', 'no ar'], [89.27, 'A LUZ SE DOBRA', ''], [92.71, 'MIRAGEM', 'das lanternas dos barcos'], [98.31, '1942', 'teste com faróis de carro']], { solo: true }),
{ k: 'final', a: 103.59, b: 106.82 },
{ k: 'cta', a: 106.82, b: DURATION },
];
