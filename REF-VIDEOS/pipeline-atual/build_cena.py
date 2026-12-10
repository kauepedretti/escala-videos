# uso (dentro da pasta do episódio epNNn): python3 ../pipeline-atual/build_cena.py NN DURACAO_DA_FALA
# precisa de: units.json, aligned.json (align8.py), helpers.js, body_main.js; gera sceneNN.js
import json,sys
NN,DUR=sys.argv[1],float(sys.argv[2])
U=json.load(open('units.json')); A=json.load(open('aligned.json'))
assert len(U)==len(A),(len(U),len(A))
P=[[a[0],a[1],u[0],[x.lower() for x in u[1]]] for u,a in zip(U,A)]
src=open('../pipeline-atual/scene85.js').read().split('\n')
head=src[1:11]; common=src[16:203]
pjs="const P="+json.dumps(P,ensure_ascii=False)+"; const DURATION="+str(DUR)+";"
body=open('helpers.js').read()+"\n"+open('body_main.js').read()
open(f'scene{NN}.js','w').write(f"// Escala do Absurdo — EP{NN}\n"+"\n".join(head)+"\n"+pjs+"\n"+"\n".join(common)+"\n"+body)
print('ok',f'scene{NN}.js')
