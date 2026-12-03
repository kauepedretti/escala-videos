import json,sys
f,w=sys.argv[1],sys.argv[2]; WP=json.load(open(w))
s=open(f).read()
if 'const _ra=window.renderAt' in s: print('ja tem'); sys.exit()
js=";(function(){const WP="+json.dumps(WP)+";const _ra=window.renderAt;function warp(t){if(t<=0)return 0;for(let i=0;i<WP.length-1;i++){const[a,b]=WP[i],[c,d]=WP[i+1];if(t<c)return b+(d-b)*(t-a)/(c-a);}return t-WP[WP.length-1][0]+WP[WP.length-1][1];}window.renderAt=function(t){return _ra(warp(t));};})();\n"
open(f,'a').write("\n"+js); print('ok',f)
