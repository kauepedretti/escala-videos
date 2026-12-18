import sys
f=sys.argv[1];s=open(f).read()
a="      else card(sg.k, (sg.bg ? (W - CW) / 2 : CX) - (1 - ck) * 60, CY, CW, a * ck, 1);\n      if (!sg.bg) framePhotos(sg, t, a);"
b="      else if (sg.solo) { const sw = 480; card(sg.k, (W - sw) / 2, CY - 40 + (1 - ck) * 40, sw, a * ck, 1); }\n      else card(sg.k, (sg.bg ? (W - CW) / 2 : CX) - (1 - ck) * 60, CY, CW, a * ck, 1);\n      if (!sg.bg && !sg.solo) framePhotos(sg, t, a);"
assert a in s; s=s.replace(a,b); open(f,'w').write(s)
s=open(f).read().replace("return [0, '', 'esquema ilustrativo']","return [0, '', '']"); open(f,'w').write(s)
