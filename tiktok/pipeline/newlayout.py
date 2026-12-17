import sys,re
f=sys.argv[1]; s=open(f).read()
NEW='''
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
'''
s=s.replace("function intro(t, a) {",NEW+"\nfunction intro(t, a) {",1)
old_card_multi="if (kin * kout > 0) card(c[1], CX - (1 - ck) * 60, CY, CW, a * ck * kin * kout, 1); });"
s=s.replace(old_card_multi,"if (kin * kout > 0) card(c[1], (sg.bg ? (W - CW) / 2 : CX) - (1 - ck) * 60, CY, CW, a * ck * kin * kout, 1); });")
s=s.replace("else card(sg.k, CX - (1 - ck) * 60, CY, CW, a * ck, 1);","else card(sg.k, (sg.bg ? (W - CW) / 2 : CX) - (1 - ck) * 60, CY, CW, a * ck, 1);")
s=re.sub(r"photoSwitch\(sg, t, a, 520, 500, 520, 560, sg\.photoMode \|\| 'contain'\);","if (!sg.bg) framePhotos(sg, t, a);",s)
s=s.replace("      hud({ ...sg, name: nm","      if (sg.bg) bgPhotos(sg, t, a);\n      hud({ ...sg, name: nm",1)
# photoOnly: tela cheia com movimento
s=s.replace("photoSwitch(sg, t, a, 60, 450, 960, 640, 'cover');","eachPhoto(sg, t, a, (img, al, p) => panImg(img, 60, 420, 960, 760, p, al, 24));")
for k in ['framePhotos(sg, t, a)','bgPhotos(sg, t, a)','panImg(img, 60, 420']: assert k in s,k
open(f,'w').write(s)
