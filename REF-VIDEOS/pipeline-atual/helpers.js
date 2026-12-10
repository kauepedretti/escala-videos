const scene = new THREE.Scene(); scene.add(starPoints(5000, 3000, 1.3, 1291));
const CX = W / 2, GOLD = '#3CFF7A', DIM = 'rgba(255,255,255,0.45)';
const NOTE = (s, a) => txt(s, W - 60, 1760, { size: 22, font: 'JB', weight: 500, color: 'rgba(255,255,255,0.55)', align: 'right', alpha: a });
function ld(k, u) { return new Promise(r => { const i = new Image(); i.onload = () => { IM[k] = i; r(); }; i.onerror = () => r(); i.src = u; }); }
function masc(img, x, y, s, a, t) { if (a <= 0 || !img) return; const b = Math.sin(t * 5) * 6; ctx.save(); ctx.globalAlpha = Math.min(1, a); ctx.drawImage(img, x - s / 2, y - s / 2 + b, s, s); ctx.restore(); }
function card(k, cx, cy, h, a, rot = 0, glow = 28) { const im = IM['c_' + k]; if (!im || a <= 0) return; const w = h * im.width / im.height; ctx.save(); ctx.globalAlpha = Math.min(1, a); ctx.translate(cx, cy); ctx.rotate(rot); ctx.shadowColor = GOLD; ctx.shadowBlur = glow; ctx.drawImage(im, -w / 2, -h / 2, w, h); ctx.restore(); }
function cover(im, x, y, w, h, a, rad = 20, zoom = 1, ox = 0, oy = 0, fit = false) { if (!im || a <= 0) return; if (fit) { const nh = w * im.height / im.width; y = y + (h - nh) / 2; h = nh; } ctx.save(); ctx.globalAlpha = Math.min(1, a); ctx.beginPath(); ctx.roundRect(x, y, w, h, rad); ctx.clip();
  const s = Math.max(w / im.width, h / im.height) * zoom, dw = im.width * s, dh = im.height * s; ctx.drawImage(im, x + (w - dw) / 2 + ox, y + (h - dh) / 2 + oy, dw, dh); ctx.restore();
  ctx.save(); ctx.globalAlpha = Math.min(1, a); ctx.strokeStyle = GOLD; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(x, y, w, h, rad); ctx.stroke(); ctx.restore(); }
function circ(im, x, y, r, a) { if (!im || a <= 0) return; ctx.save(); ctx.globalAlpha = Math.min(1, a); ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * PI); ctx.clip(); const s = Math.max(2 * r / im.width, 2 * r / im.height); ctx.drawImage(im, x - im.width * s / 2, y - im.height * s / 2, im.width * s, im.height * s); ctx.restore(); ring(x, y, r, a, GOLD, 3); }
