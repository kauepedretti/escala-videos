import json
U=json.load(open('units.json')); A=json.load(open('aligned.json'))
assert len(U)==len(A),(len(U),len(A))
P=[[a[0],a[1],u[0],[x.lower() for x in u[1]]] for u,a in zip(U,A)]
DUR=87.55
src=open('../ep42n/scene85.js').read().split('\n')
head=src[1:11]; common=src[16:203]
pjs="const P="+json.dumps(P,ensure_ascii=False)+"; const DURATION="+str(DUR)+";"
body=open('helpers.js').read()+"\n"+open('body_main.js').read()
open('scene133.js','w').write("// Escala do Absurdo — EP133\n"+"\n".join(head)+"\n"+pjs+"\n"+"\n".join(common)+"\n"+body)
