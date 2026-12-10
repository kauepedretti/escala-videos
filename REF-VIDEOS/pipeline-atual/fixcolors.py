import re,sys
f=sys.argv[1]; s=open(f).read()
G='#3CFF7A'
amb=['ffd27a','ffe2b0','ffcf5a','ffb070','ffb27a','ffd84a','ffc93c','ff9d2e','ff8ad0','ff7ad0','ff9ad0','c9a6ff','9fb8ff','ff9a8a','ffe08a','ffcf6a','ff9a3a','ff7a5a','8fe08a','f0d08a','e8c27a','ff8a6a','ff8a8a','ffc2d6','6f8cff','c27bff']
for h in amb: s=re.sub('#'+h+r'\b',G,s,flags=re.I)
s=re.sub(r"(const ORANGE = '#3CFF7A', BLUE = )'#9cc8ff'",r"\1'#3CFF7A'",s)
s=re.sub(r'#cfd8ff\b','#ffffff',s,flags=re.I)
if 'size >= 80 && color' not in s:
    m=re.search(r"function txt\(s, x, y, \{[^}]*\} = \{\}\) \{",s)
    if m: s=s[:m.end()]+" if (size >= 80 && color !== '#fff' && color !== '#ffffff' && color !== '#3CFF7A') color = '#3CFF7A';"+s[m.end():]
    else: print('SEM txt()',f)
open(f,'w').write(s); print('ok',f)
