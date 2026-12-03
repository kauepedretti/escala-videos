import json,re
S=[
(0,4.37,[("E se o seu cérebro travasse de propósito",["cérebro","travasse"]),("quando você olha números muito grandes?",["grandes?"])]),
(4.77,5.67,[("Existe um motivo.",["motivo."])]),
(6.13,14.0,[("Num estudo publicado na revista Science,",["science,"]),("pesquisadores pediram a crianças e a indígenas Munduruku,",["munduruku,"]),("da Amazônia, que colocassem números numa linha.",["linha."])]),
(14.42,15.19,[("O que eles fizeram:",["fizeram:"])]),
(15.52,18.87,[("espremeram os grandes e deram muito espaço aos pequenos.",["espremeram","grandes","pequenos."])]),
(19.25,22.39,[("Nosso cérebro, por padrão, mede em ordem de grandeza,",["ordem","grandeza,"])]),
(22.61,23.34,[("não em régua.",["régua."])]),
(23.75,27.24,[("A régua é aprendida na escola, por volta dos cinco a sete anos.",["escola,","cinco","sete","anos."])]),
(27.62,28.78,[("Aí a conta não fecha.",["fecha."])]),
(29.23,32.82,[("Seu cérebro tem cerca de oitenta e seis bilhões de neurônios.",["oitenta","seis","bilhões","neurônios."])]),
(33.14,36.23,[("A Via Láctea tem algumas centenas de bilhões de estrelas,",["centenas","bilhões","estrelas,"])]),
(36.48,39.88,[("e o universo observável tem bilhões de galáxias como ela.",["bilhões","galáxias"])]),
(40.32,40.85,[("Pra mente,",["mente,"])]),
(41.10,42.82,[("tudo isso vira a mesma coisa:",["mesma"])]),
(43.25,43.78,[('“muito”.',['“muito”.'])]),
(44.33,44.93,[("E tem mais:",["mais:"])]),
(45.19,48.77,[("o psicólogo Paul Slovic mostrou que até o sentimento trava.",["slovic","sentimento","trava."])]),
(49.21,50.32,[("Um rosto comove.",["rosto","comove."])]),
(50.75,53.07,[("Um milhão de rostos vira estatística.",["milhão","estatística."])]),
(53.49,54.51,[("Isso não é falha sua.",["falha"])]),
(54.88,56.91,[("É o jeito que o cérebro foi calibrado.",["calibrado."])]),
(57.31,59.06,[("O universo não é grande.",["grande."])]),
]
P=[]
for a,b,ch in S:
    tot=sum(len(t) for t,_ in ch); cur=a
    for t,h in ch:
        d=(b-a)*len(t)/tot; P.append([round(cur,2),round(cur+d-0.02,2),t,h]); cur+=d
DUR=59.32
P.append([DUR+5.24,DUR+5.74,"É ABSURDO.",[],"hidden"]); P.append([DUR+5.74,DUR+6.24,"",[],"hidden"])
src=open('../ep42n/scene85.js').read().split('\n')
head=src[1:11]            # linhas 2..12 (constantes)
common=src[16:203]        # 17..203
common=[l for l in common]
pjs="const P="+json.dumps(P,ensure_ascii=False)+"; const DURATION="+str(DUR)+";"
body=open('body130.js').read()
open('scene130.js','w').write("// Escala do Absurdo — EP130 — Por que o cérebro trava com números gigantes\n"+"\n".join(head)+"\n"+pjs+"\n"+"\n".join(common)+"\n"+body)
print(len(P))
