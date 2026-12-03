// Ep. 85 — Todas as estrelas do universo espremidas (esquema, fora de escala onde indicado)
const scene = new THREE.Scene(); scene.add(starPoints(5000, 3000, 1.3, 851));
const CX = W / 2, CY = 770, GOLD = '#ffd27a', SKY = '#8fc4ff', PINK = '#ff9ad0';
function dot(x, y, r, c, a, blur) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = c; if (blur) { ctx.shadowColor = c; ctx.shadowBlur = blur; } ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * PI); ctx.fill(); ctx.restore(); }
const NOTE = (s, a) => txt(s, W - 60, 1760, { size: 22, font: 'JB', weight: 500, color: 'rgba(255,255,255,0.55)', align: 'right', alpha: a });
const ST = Array.from({ length: 900 }, (_, i) => { const an = i * 2.399963, r = Math.sqrt((i + 0.5) / 900); return [Math.cos(an) * r, Math.sin(an) * r, i % 5 === 0 ? '#ffd9a0' : i % 3 ? '#ffffff' : '#bcd6ff']; });
function stars(a, t, R, k) { if (a <= 0) return; ST.forEach(([x, y, c], i) => { const r = lerp(R, 70, k); dot(CX + x * r, CY + y * r, 2.6 + 1.5 * k, c, a * (0.6 + 0.4 * k)); }); }
function sun(x, y, r, a) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; const g = ctx.createRadialGradient(x, y, r * 0.2, x, y, r * 2.2); g.addColorStop(0, '#fff3c0'); g.addColorStop(0.35, '#ffb03a'); g.addColorStop(1, 'rgba(255,120,20,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 2.2, 0, 2 * PI); ctx.fill(); ctx.restore(); }
window.renderAt = function (t) {
  camera.position.set(0, 0, 10); camera.lookAt(0, 0, -1); camera.rotation.z = t * 0.003; camera.updateMatrixWorld(); renderer.render(scene, camera); composite(0.45);
  { const a = win(t, 0, 21.0, 0.4); if (a > 0) { const kc = eio(ss(16.3, 20.6, t)); stars(a, t, 380, kc);
    if (t > 3.7 && t < 11.5) { const n = Math.round(23 * ss(4.4, 8.4, t)); txt('2' + '0'.repeat(n), CX, 1080 - 80, { size: n > 14 ? 40 : 56, font: 'JB', weight: 700, color: GOLD, alpha: win(t, 3.8, 11.4, 0.3) }); if (t > 9) txt('2 × 10²³ estrelas', CX, 1060, { size: 40, weight: 700, color: '#fff', alpha: win(t, 9.1, 11.4, 0.3) }); }
    if (t > 11.5 && t < 16.2) { ctx.save(); ctx.globalAlpha = a * win(t, 11.7, 16.1, 0.3); ctx.strokeStyle = SKY; ctx.lineWidth = 3; ctx.setLineDash([12, 10]); ctx.beginPath(); ctx.arc(CX, CY, 400, 0, 2 * PI); ctx.stroke(); ctx.restore(); txt('93 bilhões de anos-luz', CX, 1240 - 220 + 20, { size: 40, weight: 700, color: SKY, alpha: a * win(t, 12.2, 16.1, 0.3) }); }
    if (t > 19.0) txt('sem espaço vazio', CX, 1020, { size: 40, weight: 700, color: GOLD, alpha: a * ss(19.2, 19.6, t) }); } }
  { const a = win(t, 21.0, 26.5, 0.4); if (a > 0) { const R = 230; ctx.save(); ctx.globalAlpha = a; const g = ctx.createRadialGradient(CX, CY, 10, CX, CY, R); g.addColorStop(0, '#fff8d8'); g.addColorStop(0.7, '#ffcf6a'); g.addColorStop(1, '#ff9a3a'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(CX, CY, R, 0, 2 * PI); ctx.fill(); ctx.restore();
    for (let i = 0; i < 160; i++) { const an = i * 2.4, r = Math.sqrt(i / 160) * R * 0.95; dot(CX + Math.cos(an) * r, CY + Math.sin(an) * r, 7, 'rgba(255,255,255,0.35)', a); }
    ruler({ x: CX, y: CY }, { x: CX + R, y: CY }, '', a, ss(23.2, 24.2, t), 0, '#2a1a00'); txt('~4 anos-luz', CX, CY - 60, { size: 52, weight: 700, color: '#5a2a00', alpha: a * ss(23.6, 24.0, t) }); txt('de raio', CX, CY + 60, { size: 32, weight: 700, color: '#5a2a00', alpha: a * ss(23.8, 24.2, t) }); } }
  { const a = win(t, 26.5, 38.7, 0.4); if (a > 0) { const R = 290, k = ss(26.8, 28.2, t); ctx.save(); ctx.globalAlpha = a * 0.25; ctx.fillStyle = GOLD; ctx.beginPath(); ctx.arc(CX, CY, R, 0, 2 * PI); ctx.fill(); ctx.restore(); ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = GOLD; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(CX, CY, R, 0, 2 * PI); ctx.stroke(); ctx.restore();
    sun(CX, CY, 22, a); txt('Sol', CX, CY + 60, { size: 30, weight: 700, color: GOLD, alpha: a }); const px = CX + R * Math.cos(-0.5), py = CY + R * Math.sin(-0.5); dot(px, py, 10, '#ff7a5a', a * ss(28.4, 28.8, t), 16); txt('Proxima Centauri', px - 20, py - 34, { size: 28, weight: 700, color: '#ff9a8a', align: 'right', alpha: a * ss(28.6, 29.0, t) });
    line([[CX, CY], [lerp(CX, px, k), lerp(CY, py, k)]], a, '#fff', 3); txt('4,2 anos-luz', CX + 140, CY - 40, { size: 32, weight: 700, color: '#fff', alpha: a * ss(29.0, 29.4, t) });
    txt('todas as estrelas de todas as galáxias', CX, CY + 190, { size: 30, weight: 700, color: GOLD, alpha: a * ss(35.0, 35.4, t) }); } }
  { const a = win(t, 38.7, DURATION + 1, 0.4); if (a > 0) { ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = SKY; ctx.lineWidth = 3; ctx.setLineDash([12, 10]); ctx.beginPath(); ctx.arc(CX, CY, 400 * ss(38.7, 39.6, t), 0, 2 * PI); ctx.stroke(); ctx.restore(); dot(CX, CY, 3, GOLD, a, 12);
    txt('todas as estrelas (fora de escala: seria invisível)', CX, CY + 40, { size: 22, font: 'JB', weight: 500, color: GOLD, alpha: a * ss(39.0, 39.4, t) * (1 - ss(40.4, 40.8, t)) }); } }
  const st = [[0, 'E SE A GENTE', 'espremesse as estrelas?', GOLD, 80], [3.7, 'QUANTAS SÃO', '~200 sextilhões', GOLD, 90], [11.5, 'ESPALHADAS', 'no universo observável', SKY, 84], [16.2, 'AGORA JUNTA', 'uma colada na outra', GOLD, 84],
    [21.0, 'SOBRARIA', 'uma bola de estrelas', GOLD, 90], [26.5, '4 ANOS-LUZ', 'até a vizinha', '#ff9a8a', 96], [38.7, 'TODO O RESTO', 'é vazio', SKY, 100]];
  let cur = null; st.forEach(s => { if (t >= s[0]) cur = s; }); if (cur) hud(cur[1], cur[2], win(t, 0.1, DURATION, 0.3), cur[3], cur[4]);
  NOTE('esquema · cada estrela contada do tamanho do Sol', t < DURATION ? 1 : 0);
  ending(t, DURATION + 5, DURATION + 6, DURATION + 7, '');
  captions(t);
  return out.toDataURL('image/jpeg', 0.92);
};
