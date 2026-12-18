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
const CR = {"musashi": "Miyamoto Musashi · autorretrato, séc. XVII", "gorin-no-sho": "O Livro dos Cinco Anéis · manuscrito", "ganryujima": "Musashi e Kojiro em Ganryujima · estátuas, foto real", "ganryujima2": "Musashi e Kojiro · estátuas em Ganryujima", "yoichi": "Nasu no Yoichi acerta o leque · ukiyo-e", "yoichi2": "Nasu no Yoichi em Yashima · ukiyo-e", "maeda": "Maeda Toshiie · retrato antigo", "gamo": "Gamō Ujisato · retrato antigo", "kirino": "Kirino Toshiaki · foto real, séc. XIX", "honnoji": "templo Honnō-ji, Kyoto · foto real", "honnoji2": "templo Honnō-ji, Kyoto · foto real", "takeda": "Takeda Shingen · retrato antigo", "yoritomo": "Minamoto no Yoritomo · retrato de Jingo-ji", "kansuke": "Yamamoto Kansuke · pintura antiga", "shibata": "Shibata Katsuie · retrato antigo"};
const PHOTOS = Object.keys(CR);
const CARDS = ["the-six-samurai-nisashi", "the-six-samurai-irou", "the-six-samurai-yaichi", "the-six-samurai-yariza", "the-six-samurai-kamon", "the-six-samurai-zanji", "great-shogun-shien", "legendary-six-samurai-kizan", "legendary-six-samurai-shinai", "legendary-six-samurai-mizuho", "legendary-six-samurai-kageki", "enishi-shiens-chancellor"];
const NM = {"the-six-samurai-nisashi": "THE SIX SAMURAI - NISASHI", "the-six-samurai-irou": "THE SIX SAMURAI - IROU", "the-six-samurai-yaichi": "THE SIX SAMURAI - YAICHI", "the-six-samurai-yariza": "THE SIX SAMURAI - YARIZA", "the-six-samurai-kamon": "THE SIX SAMURAI - KAMON", "the-six-samurai-zanji": "THE SIX SAMURAI - ZANJI", "great-shogun-shien": "GREAT SHOGUN SHIEN", "legendary-six-samurai-kizan": "LEGENDARY SIX SAMURAI - KIZAN", "legendary-six-samurai-shinai": "LEGENDARY SIX SAMURAI - SHINAI", "legendary-six-samurai-mizuho": "LEGENDARY SIX SAMURAI - MIZUHO", "legendary-six-samurai-kageki": "LEGENDARY SIX SAMURAI - KAGEKI", "enishi-shiens-chancellor": "ENISHI, SHIEN'S CHANCELLOR"};
const nm = k => NM[k] || k.toUpperCase().replace(/-/g, " ");
const SEG = [
{ k: 'intro', a: 0, b: 8.76 },
S('the-six-samurai-nisashi', 8.76, 23.66, 'MUSASHI', [ph(8.76, 'musashi'), ph(19.06, 'gorin-no-sho')], [[12.40, 'MIYAMOTO MUSASHI', 'o espadachim mais famoso do Japão'], [16.80, 'DUAS ESPADAS', 'o estilo que ele criou'], [19.06, 'O LIVRO DOS CINCO ANÉIS', ''], [21.3, 'MORREU EM 1645', '']]),
S('the-six-samurai-irou', 23.66, 36.53, 'KOJIRO', [ph(23.66, 'ganryujima2'), ph(28.69, 'ganryujima')], [[25.43, 'SASAKI KOJIRO', 'o maior rival de Musashi'], [28.69, '1612', 'duelo numa ilha'], [31.83, 'ATRASADO', 'de propósito'], [34.22, 'ESPADA DE MADEIRA', '']]),
S('the-six-samurai-yaichi', 36.53, 52.81, 'YOICHI', [ph(36.53, 'yoichi2'), ph(43.67, 'yoichi')], [[39.30, 'NASU NO YOICHI', 'o arqueiro'], [40.78, '1185', 'batalha de Yashima'], [43.67, 'UM LEQUE NUM BARCO', ''], [49.85, 'UMA FLECHA SÓ', '']]),
S('the-six-samurai-yariza', 52.81, 58.49, 'MAEDA', [ph(52.81, 'maeda')], [[55.66, 'MAEDA TOSHIIE', 'famoso pela lança']]),
S('the-six-samurai-kamon', 58.49, 61.90, 'GAMŌ', [ph(58.49, 'gamo')], [[60.38, 'GAMŌ UJISATO', '']]),
S('the-six-samurai-zanji', 61.90, 67.00, 'KIRINO', [ph(61.90, 'kirino')], [[63.88, 'KIRINO TOSHIAKI', 'um dos últimos samurais']]),
S('great-shogun-shien', 67.00, 78.51, 'NOBUNAGA', [ph(67.00, 'honnoji'), ph(73.11, 'honnoji2')], [[68.61, 'ODA NOBUNAGA', 'começou a unificação do Japão'], [73.11, '1582', 'traído por um general'], [76.48, 'HONNŌ-JI', 'onde ele morreu']]),
S('legendary-six-samurai-kizan', 78.51, 84.68, 'TAKEDA', [ph(78.51, 'takeda')], [[81.01, 'TAKEDA SHINGEN', 'rival de Uesugi Kenshin']]),
S('legendary-six-samurai-shinai', 84.68, 90.78, 'YORITOMO', [ph(84.68, 'yoritomo')], [[87.12, 'MINAMOTO NO YORITOMO', 'o primeiro xogum de Kamakura']]),
S('legendary-six-samurai-mizuho', 90.78, 99.30, 'MASAKO', [], [[93.39, 'HŌJŌ MASAKO', 'a mulher de Yoritomo'], [95.44, 'A MONJA XOGUM', '']], { solo: true }),
S('legendary-six-samurai-kageki', 99.30, 105.51, 'KANSUKE', [ph(99.30, 'kansuke')], [[101.84, 'YAMAMOTO KANSUKE', 'o estrategista de Takeda']]),
S('enishi-shiens-chancellor', 105.51, 110.49, 'SHIBATA', [ph(105.51, 'shibata')], [[107.62, 'SHIBATA KATSUIE', 'general de Nobunaga']]),
{ k: 'final', a: 110.49, b: 113.86 },
{ k: 'cta', a: 113.86, b: DURATION },
];
