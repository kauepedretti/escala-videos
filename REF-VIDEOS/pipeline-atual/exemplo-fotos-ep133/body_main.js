const IM = {};
const _p = window.prepare;
window.prepare = async () => { await _p(); await Promise.all([...['c1','c2','c3','c4','c5','c6','c7','c8','c9','c10','c11','c12','c13'].map(k => ld(k, 'img/' + k + '.jpg')), ...['feliz','pensando','espanto','orgulhoso','confuso'].map(n => ld('m_'+n,'img/m_'+n+'.png'))]); return true; };
const WH = '#fff';
const PX = 50, PXR = 560, PW = 470, PY = 540, PH = 560;
function lab(s, a) { txt(s, CX, 1215, { size: 26, font: 'JB', weight: 500, color: 'rgba(255,255,255,0.8)', alpha: a, ls: 2 }); }
function sl(s, x, a) { txt(s, x, 1135, { size: 20, font: 'JB', weight: 500, color: 'rgba(255,255,255,0.8)', alpha: a, ls: 1 }); }
function panel(x, y, w, h, a) { ctx.save(); ctx.globalAlpha = Math.min(1, a); ctx.fillStyle = 'rgba(60,255,122,0.07)'; ctx.strokeStyle = WH; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(x, y, w, h, 22); ctx.fill(); ctx.stroke(); ctx.restore(); }
function ph(k, a, tall = true) { cover(IM[k], PX, tall ? PY : PY + 70, PW, tall ? PH : 420, a, 22, 1, 0, 0, false); }
function dot(x, y, r, a, col = GOLD) { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * PI); ctx.fill(); ctx.restore(); }
function rnd2(i) { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }
// grade de células que vão sendo trocadas (esquema ilustrativo)
function cells(x0, y0, cols, rows, sz, t, a, rate) { for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const i = r * cols + c, cx = x0 + c * sz + sz / 2, cy = y0 + r * sz + sz / 2; const ph0 = rnd2(i) * 3, per = 2.2 / rate; const u = ((t + ph0 * per) % per) / per; const fresh = u < 0.25 ? 1 - u / 0.25 : 0;
    ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = fresh > 0 ? GOLD : 'rgba(255,255,255,0.65)'; ctx.lineWidth = 3; ctx.fillStyle = fresh > 0 ? 'rgba(60,255,122,' + (0.25 + 0.5 * fresh) + ')' : 'rgba(255,255,255,0.06)'; ctx.beginPath(); ctx.arc(cx, cy, sz * 0.36, 0, 2 * PI); ctx.fill(); ctx.stroke(); ctx.fillStyle = fresh > 0 ? GOLD : 'rgba(255,255,255,0.5)'; ctx.beginPath(); ctx.arc(cx, cy, sz * 0.12, 0, 2 * PI); ctx.fill(); ctx.restore(); } }
function rbc(x, y, r, a, rot = 0) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(1, 0.55); const g = ctx.createRadialGradient(0, 0, r * 0.1, 0, 0, r); g.addColorStop(0, '#8a1c14'); g.addColorStop(0.45, '#d8362a'); g.addColorStop(1, '#ff6a55'); ctx.fillStyle = g; ctx.strokeStyle = WH; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, r, 0, 2 * PI); ctx.fill(); ctx.stroke(); ctx.restore(); }
function bar(x, y, w, k, a, col = GOLD) { ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = WH; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(x, y, w, 40, 10); ctx.stroke(); ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x, y, Math.max(8, w * k), 40, 10); ctx.fill(); ctx.restore(); }


const GRP=[[0,5.4],[5.4,8.6],[8.6,11.7],[11.7,15.3],[15.3,19.1],[19.1,23.1],[23.1,25.4],[25.4,32.0],[32.0,36.2],[36.2,39.6],[39.6,45.0],[45.0,48.5],[48.5,51.8],[51.8,55.8],[55.8,60.0],[60.0,62.8],[62.8,66.2],[66.2,68.9],[68.9,73.6],[73.6,79.3],[79.3,83.8],[83.8,84.7],[84.7,120]];
const MON=['JAN','FEV','MAR','ABR','MAI','JUN','JUL','AGO','SET','OUT','NOV','DEZ'];
function yearbar(a,day){const x0=60,w=960,y=1085;ctx.save();ctx.globalAlpha=a;ctx.strokeStyle=WH;ctx.lineWidth=3;ctx.beginPath();ctx.roundRect(x0,y,w,26,10);ctx.stroke();ctx.fillStyle=GOLD;ctx.beginPath();ctx.roundRect(x0,y,Math.max(8,w*clamp(day/365)),26,10);ctx.fill();ctx.restore();for(let i=0;i<12;i++)txt(MON[i],x0+w*(i+0.5)/12,y+60,{size:16,font:'JB',weight:500,color:'rgba(255,255,255,0.7)',alpha:a});dot(x0+w*clamp(day/365),y+13,16,a,'#fff');}
function daybar(a,hour,from){const x0=60,w=960,y=1085;ctx.save();ctx.globalAlpha=a;ctx.strokeStyle=WH;ctx.lineWidth=3;ctx.beginPath();ctx.roundRect(x0,y,w,26,10);ctx.stroke();ctx.fillStyle=GOLD;const f0=(from||0)/24;ctx.beginPath();ctx.roundRect(x0+w*f0,y,Math.max(8,w*(clamp(hour/24)-f0)),26,10);ctx.fill();ctx.restore();[0,6,12,18,24].forEach(h=>txt(h+'h',x0+w*h/24,y+60,{size:18,font:'JB',weight:500,color:'rgba(255,255,255,0.7)',alpha:a}));dot(x0+w*clamp(hour/24),y+13,16,a,'#fff');}
function frame(k,a,x,y,w,h){cover(IM[k],x,y,w,h,a,22,1,0,0,true);}
const SQ=(t,a,k,cap)=>{frame(k,a,PX,PY,PW,PH);sl(cap,PX+PW/2,a);};
window.renderAt=function(t){
  camera.position.set(0,0,10);camera.lookAt(0,0,-1);camera.rotation.z=t*0.003;camera.updateMatrixWorld();renderer.render(scene,camera);composite(0.45);
  const A=i=>win(t,GRP[i][0],GRP[i][1],0.3);
  const mk=(img,a)=>masc(img,930,235,150,a,t);
  const R=PXR+PW/2,Lc=PX+PW/2;
  const BIGTXT=(top,sub,a,big,small)=>{hud(top,sub,a,'#fff',top.length>16||sub.length>20?64:92);};
  { const a=A(0); if(a>0){hud('A HUMANIDADE EM 1 ANO','QUANDO COMEÇA A CIÊNCIA?',a,'#fff',72);yearbar(a,365*eo(clamp((t-1)/4)));txt('300 mil anos de Homo sapiens = 1 ano',CX,820,{size:34,color:GOLD,alpha:a*ss(2,3,t)});lab('esquema ilustrativo',a);mk(IM.m_pensando,a);} }
  { const a=A(1); if(a>0){hud('DIA','1º DE JANEIRO',a,'#fff',110);yearbar(a,1);txt('Homo sapiens aparece',CX,820,{size:44,color:GOLD,alpha:a});lab('esquema ilustrativo',a);mk(IM.m_feliz,a);} }
  { const a=A(2); if(a>0){hud('UNS 300 MIL ANOS ATRÁS','NA ÁFRICA',a,'#fff',92);yearbar(a,1);txt('Homo sapiens · ~300 mil anos',CX,820,{size:40,color:GOLD,alpha:a});lab('esquema ilustrativo',a);mk(IM.m_pensando,a);} }
  { const a=A(3); if(a>0){hud('CADA HORA DESSE ANO','VALE ~34 ANOS',a,'#fff',92);txt('1 hora ≈ 34 anos',CX,820,{size:90,font:'JB',weight:700,color:GOLD,alpha:a});txt('(300 mil anos ÷ 8.760 horas)',CX,900,{size:28,font:'JB',weight:500,color:'rgba(255,255,255,0.8)',alpha:a*ss(13.5,14.3,t)});lab('ilustração',a);mk(IM.m_pensando,a);} }
  { const a=A(4); if(a>0){hud('QUASE O ANO INTEIRO','CAÇANDO E COLETANDO',a,'#fff',84);yearbar(a,350*eo(clamp((t-15.5)/3.2)));lab('esquema ilustrativo',a);mk(IM.m_orgulhoso,a);} }
  { const a=A(5); if(a>0){hud('AGRICULTURA','~17 DE DEZEMBRO',a,'#fff',100);SQ(t,a,'c1','foice de pedra neolítica · foto real');panel(PXR,PY,PW,PH,a);txt('dia 17 de dezembro',R,PY+280,{size:34,color:GOLD,alpha:a});sl('esquema ilustrativo',R,a);yearbar(a*0,351);mk(IM.m_feliz,a);} }
  { const a=A(6); if(a>0){hud('A ESCRITA','25 DE DEZEMBRO',a,'#fff',100);SQ(t,a,'c2','tabuleta proto-cuneiforme · foto real');panel(PXR,PY,PW,PH,a);txt('dia 25 de dezembro',R,PY+280,{size:34,color:GOLD,alpha:a});sl('esquema ilustrativo',R,a);mk(IM.m_pensando,a);} }
  { const a=A(7); if(a>0){hud('DIA 29: ERATÓSTENES','MEDE A TERRA COM SOMBRAS',a,'#fff',72);SQ(t,a,'c11','busto de Eratóstenes · foto real');panel(PXR,PY,PW,PH,a);dot(R,PY+130,26,a,'#ffb84a');ctx.save();ctx.globalAlpha=a;ctx.strokeStyle='rgba(255,220,120,0.8)';ctx.lineWidth=3;[[PXR+90,PY+470],[PXR+PW-90,PY+470]].forEach(([x,y])=>{ctx.beginPath();ctx.moveTo(R,PY+160);ctx.lineTo(x,y);ctx.stroke();});ctx.strokeStyle=WH;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(PXR+30,PY+500);ctx.lineTo(PXR+PW-30,PY+500);ctx.stroke();ctx.restore();txt('sombras + geometria',R,PY+535,{size:24,color:GOLD,alpha:a*ss(28,29,t)});sl('esquema ilustrativo',R,a);mk(IM.m_espanto,a);} }
  { const a=A(8); if(a>0){hud('CHEGOU PERTO DO VALOR REAL','QUÃO PERTO? NINGUÉM SABE',a,'#fff',64);txt('≈',CX,860,{size:230,font:'JB',weight:700,color:GOLD,alpha:a});lab('ilustração',a);mk(IM.m_confuso,a);} }
  { const a=A(9); if(a>0){hud('A CIÊNCIA MODERNA','FICA PRO ÚLTIMO DIA',a,'#fff',84);daybar(a,24*eo(clamp((t-36.6)/2.5)));txt('31 de dezembro',CX,820,{size:50,color:GOLD,alpha:a});lab('esquema ilustrativo',a);mk(IM.m_orgulhoso,a);} }
  { const a=A(10); if(a>0){hud('~10H DA MANHÃ','COPÉRNICO',a,'#fff',100);SQ(t,a,'c3','Copérnico · retrato (pintura)');panel(PXR,PY,PW,PH,a);frame('c4',a,PXR+120,PY+30,230,PH-60);sl('De revolutionibus (1543) · documento',R,a);daybar(a*0,10);mk(IM.m_pensando,a);} }
  { const a=A(11); if(a>0){hud('PERTO DO MEIO-DIA','GALILEU',a,'#fff',100);cover(IM.c5,90,540,900,600,a,22,1,0,0,false);txt('telescópio de Galileu (Museo Galileo) · foto real',CX,1190,{size:22,font:'JB',weight:500,color:'rgba(255,255,255,0.8)',alpha:a});mk(IM.m_espanto,a);} }
  { const a=A(12); if(a>0){hud('~14H · DUAS DA TARDE','NEWTON',a,'#fff',92);SQ(t,a,'c6','Principia (1687) · documento');panel(PXR,PY,PW,PH,a);txt('explica a',R,PY+240,{size:34,color:WH,alpha:a});txt('gravidade',R,PY+300,{size:50,color:GOLD,alpha:a});sl('ilustração',R,a);mk(IM.m_feliz,a);} }
  { const a=A(13); if(a>0){hud('~19H · SETE DA NOITE','DARWIN',a,'#fff',92);SQ(t,a,'c7','A Origem das Espécies (1859) · documento');panel(PXR,PY,PW,PH,a);txt('A Origem',R,PY+240,{size:44,color:GOLD,alpha:a});txt('das Espécies',R,PY+300,{size:44,color:GOLD,alpha:a});sl('ilustração',R,a);mk(IM.m_pensando,a);} }
  { const a=A(14); if(a>0){hud('~20H30','EINSTEIN',a,'#fff',110);cover(IM.c10,290,540,500,640,a,22,1,0,0,false);txt('Albert Einstein, 1921 · foto real',CX,1215,{size:24,font:'JB',weight:500,color:'rgba(255,255,255,0.8)',alpha:a});mk(IM.m_espanto,a);} }
  { const a=A(15); if(a>0){hud('~22H20','A GENTE PISA NA LUA',a,'#fff',84);cover(IM.c8,240,540,600,560,a,22,1,0,0,false);txt('pegada na Lua · Apollo 11 · foto real (NASA)',CX,1130,{size:22,font:'JB',weight:500,color:'rgba(255,255,255,0.8)',alpha:a});mk(IM.m_feliz,a);} }
  { const a=A(16); if(a>0){hud('23H','A INTERNET QUE VOCÊ CONHECE',a,'#fff',56);const pts=[[300,720],[600,680],[800,800],[450,900],[700,960],[200,860]];ctx.save();ctx.globalAlpha=a;ctx.strokeStyle='rgba(255,255,255,0.5)';ctx.lineWidth=3;pts.forEach((p,i)=>pts.forEach((q,j)=>{if(j>i&&(i+j)%2==0){ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(q[0],q[1]);ctx.stroke();}}));ctx.restore();pts.forEach(p=>dot(p[0],p[1],14,a,GOLD));lab('esquema ilustrativo',a);mk(IM.m_pensando,a);} }
  { const a=A(17); if(a>0){hud('23H27','O PRIMEIRO iPHONE',a,'#fff',100);cover(IM.c12,140,560,800,600,a,22,1,0,0,false);txt('Steve Jobs apresenta o iPhone (2007) · foto real',CX,1215,{size:24,font:'JB',weight:500,color:'rgba(255,255,255,0.8)',alpha:a});mk(IM.m_feliz,a);} }
  { const a=A(18); if(a>0){hud('23H53','O CHATGPT COMEÇA A CONVERSAR',a,'#fff',54);cover(IM.c13,90,580,900,507,a,22,1,0,0,false);txt('arte promocional do ChatGPT',CX,1130,{size:24,font:'JB',weight:500,color:'rgba(255,255,255,0.8)',alpha:a});lab('ilustração (não é foto)',a);mk(IM.m_espanto,a);} }
  { const a=A(19); if(a>0){hud('A SUA VIDA INTEIRA','80 ANOS = 2H20',a,'#fff',92);daybar(a,24,21.667);txt('21h40 → 24h',CX,820,{size:70,font:'JB',weight:700,color:GOLD,alpha:a*ss(75,76,t)});txt('(80 anos ≈ 2 horas e 20 minutos)',CX,900,{size:28,font:'JB',weight:500,color:'rgba(255,255,255,0.8)',alpha:a*ss(76,77,t)});lab('esquema ilustrativo',a);mk(IM.m_pensando,a);} }
  { const a=A(20); if(a>0){hud('QUASE TUDO O QUE A GENTE SABE','DO UNIVERSO: NO ÚLTIMO DIA',a,'#fff',64);daybar(a,24,0);txt('31 de dezembro',CX,820,{size:50,color:GOLD,alpha:a});lab('esquema ilustrativo',a);mk(IM.m_orgulhoso,a);} }
  { const a=A(21); if(a>0){hud('E','VOCÊ?',a,'#fff',150);mk(IM.m_pensando,a);} }
  { const a=A(22); if(a>0){hud('POUCO TEMPO...','OU A GENTE CORREU DEMAIS?',a,'#fff',72);mk(IM.m_confuso,a);} }
  NOTE('fotos e documentos reais · linha do tempo: esquema ilustrativo',t<DURATION?1:0);
  captions(t);
  return out.toDataURL('image/jpeg',0.92);
};
