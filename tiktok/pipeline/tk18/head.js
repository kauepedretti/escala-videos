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
const CR = {"visconti-morgan2": "tarô Visconti-Sforza, séc. XV · foto real", "visconti-morgan": "tarô Visconti-Sforza, séc. XV · Morgan Library", "visconti-louco": "o Louco · tarô Visconti-Sforza, séc. XV", "rws1": "tarô Rider-Waite-Smith · V&A, Londres", "rws2": "tarô Rider-Waite-Smith · V&A, Londres", "rws4": "tarô Rider-Waite-Smith · V&A, Londres", "gebelin1": "Antoine Court de Gébelin · gravura antiga", "gebelin2": "Le Monde primitif, 1781 · Court de Gébelin", "gebelin4": "Le Monde primitif, 1781 · Court de Gébelin"};
const PHOTOS = Object.keys(CR);
const CARDS = ["af-0-the-fool", "af-i-the-magician", "af-iii-the-empress", "af-iv-the-emperor", "af-vi-the-lovers", "af-vii-the-chariot", "af-viii-the-strength", "af-xii-the-hanged-man", "af-xiv-temperance", "af-xv-the-fiend", "af-xviii-the-moon", "af-xix-the-sun", "af-xxi-the-world"];
const NM = {"af-0-the-fool": "ARCANA FORCE 0 - THE FOOL", "af-i-the-magician": "ARCANA FORCE I - THE MAGICIAN", "af-iii-the-empress": "ARCANA FORCE III - THE EMPRESS", "af-iv-the-emperor": "ARCANA FORCE IV - THE EMPEROR", "af-vi-the-lovers": "ARCANA FORCE VI - THE LOVERS", "af-vii-the-chariot": "ARCANA FORCE VII - THE CHARIOT", "af-viii-the-strength": "ARCANA FORCE VIII - THE STRENGTH", "af-xii-the-hanged-man": "ARCANA FORCE XII - THE HANGED MAN", "af-xiv-temperance": "ARCANA FORCE XIV - TEMPERANCE", "af-xv-the-fiend": "ARCANA FORCE XV - THE FIEND", "af-xviii-the-moon": "ARCANA FORCE XVIII - THE MOON", "af-xix-the-sun": "ARCANA FORCE XIX - THE SUN", "af-xxi-the-world": "ARCANA FORCE XXI - THE WORLD"};
const nm = k => NM[k] || k.toUpperCase().replace(/-/g, " ");
const SEG = [
{ k: 'intro', a: 0, b: 9.75 },
{ k: 'jogo', a: 9.75, b: 22.17, title: 'O TARÔ NASCEU COMO JOGO', photos: [ph(9.75, 'visconti-morgan2'), ph(16.53, 'visconti-morgan')], facts: [[9.75, 'SÉCULO XV', 'norte da Itália'], [14.08, 'UM JOGO', 'de cartas'], [16.53, 'VISCONTI-SFORZA', 'para os duques de Milão']] },
S('af-0-the-fool', 22.17, 25.25, 'O LOUCO', [ph(22.17, 'visconti-louco')], [[24.33, 'O LOUCO', '']]),
S('af-i-the-magician', 25.25, 28.24, 'O MAGO', [ph(25.25, 'visconti-morgan')], [[26.4, 'O MAGO', '']]),
multi([[28.24, 'af-iii-the-empress'], [30.5, 'af-iv-the-emperor']], 41.99, 'IMPERATRIZ E IMPERADOR', [ph(28.24, 'visconti-morgan2'), ph(34.94, 'rws1')], [[32.94, 'IMPERATRIZ E IMPERADOR', ''], [35.66, 'ARCANOS MAIORES', ''], [38.65, '22 CARTAS', 'do 0 ao 21']]),
multi([[41.99, 'af-vi-the-lovers'], [44.38, 'af-vii-the-chariot'], [46.6, 'af-viii-the-strength']], 51.71, 'ENAMORADOS, CARRO, FORÇA', [ph(41.99, 'rws2')], [[48.99, 'OS ENAMORADOS', 'o Carro e a Força']]),
S('af-xii-the-hanged-man', 51.71, 55.26, 'O ENFORCADO', [ph(51.71, 'rws4')], [[54.12, 'O ENFORCADO', '']]),
S('af-xiv-temperance', 55.26, 58.71, 'A TEMPERANÇA', [ph(55.26, 'rws2')], [[56.82, 'A TEMPERANÇA', '']]),
S('af-xv-the-fiend', 58.71, 62.86, 'O DIABO', [ph(58.71, 'rws1')], [[61.16, 'O DIABO', 'no tarô']]),
multi([[62.86, 'af-xviii-the-moon'], [65.21, 'af-xix-the-sun'], [67.6, 'af-xxi-the-world']], 73.78, 'LUA, SOL E MUNDO', [ph(62.86, 'rws1')], [[70.24, 'LUA, SOL E MUNDO', ''], [72.45, 'O MUNDO', 'a última carta']]),
{ k: 'gebelin', a: 73.78, b: 85.40, title: 'ADIVINHAÇÃO? SÓ EM 1781', photos: [ph(73.78, 'gebelin2'), ph(78.71, 'gebelin1'), ph(80.87, 'gebelin4')], facts: [[73.78, '1781', 'a moda da adivinhação'], [79.83, 'COURT DE GÉBELIN', ''], [80.87, '"VEIO DO EGITO"', ''], [83.54, 'SEM PROVA', 'nenhuma']] },
{ k: 'pamela', a: 85.40, b: 92.47, title: 'O TARÔ MAIS USADO HOJE', photos: [ph(85.40, 'rws4')], facts: [[85.40, 'PAMELA COLMAN SMITH', 'desenhou as cartas'], [89.63, 'LONDRES', 'começo do século XX']] },
{ k: 'moeda', a: 92.47, b: 100.35, title: 'A MOEDA', photos: [ph(92.47, 'rws2')], facts: [[95.75, 'DE PÉ OU INVERTIDA', 'significados diferentes']] },
{ k: 'final', a: 100.35, b: 104.24 },
{ k: 'cta', a: 104.24, b: DURATION },
];
