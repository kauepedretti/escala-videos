import json,re,sys
sys.path.insert(0,'/home/claude'); from greedy import pauses
def syl(s): return max(1,len(re.findall(r'[aeiouáéíóúâêôãõàü]+',re.sub(r'[^a-zà-ú ]',' ',s.lower()))))
audio,units_file,out=sys.argv[1],sys.argv[2],sys.argv[3]
units=json.load(open(units_file))
allp=[p for p in pauses(audio,-34,0.09) if p[0]>0.3]
end=allp[-1][0]
def wt(u): return syl(u)+0.04*len(u)
def align(items,t0,t1,P,rate_override=None):
    """items: list of spoken strings. P: pauses (a,b) strictly inside (t0,t1). returns list of (a,b)"""
    n=len(items)
    if n==1: return [(t0,t1)]
    c=[p for p in P if p[0]>t0+0.05 and p[1]<t1-0.05]; m=len(c)
    def tau(t):
        s=t-t0
        for a,b in P:
            if a>=t: break
            if b>t0: s-=min(b,t)-max(a,t0)
        return s
    W=[wt(u) for u in items]; Tt=tau(t1); r=Tt/sum(W)
    if m<n-1:  # sem pausas suficientes: proporcional
        cum=0;res=[];t=t0
        for w in W: d=(t1-t0)*w/sum(W); res.append((t,t+d)); t+=d
        return res
    bt=[tau(x[0]) for x in c]; st=[tau(x[1]) for x in c]; INF=1e18
    cost=lambda d,e:((d-e)/max(e,0.3))**2
    L=lambda j:min(c[j][1]-c[j][0],0.6)
    best=[[INF]*m for _ in range(n)]; bk=[[None]*m for _ in range(n)]
    for j in range(m): best[0][j]=cost(bt[j],W[0]*r)-0.4*L(j)
    for i in range(1,n-1):
        e=W[i]*r
        for j in range(i,m):
            for k in range(i-1,j):
                if best[i-1][k]<INF:
                    v=best[i-1][k]+cost(bt[j]-st[k],e)-0.4*L(j)
                    if v<best[i][j]: best[i][j]=v;bk[i][j]=k
    e=W[n-1]*r;bj=INF;jl=None
    for k in range(n-2,m):
        if best[n-2][k]<INF:
            v=best[n-2][k]+cost(Tt-st[k],e)
            if v<bj:bj=v;jl=k
    idx=[jl];j=jl
    for i in range(n-2,0,-1): j=bk[i][j]; idx.append(j)
    idx=idx[::-1];res=[];t=t0
    for j in idx: res.append((t,c[j][0])); t=c[j][1]
    res.append((t,t1)); return res
# agrupa unidades em frases (terminam em . : ? )
sent=[];cur=[]
for i,u in enumerate(units):
    cur.append(i)
    if u[0].rstrip()[-1] in '.:?': sent.append(cur);cur=[]
if cur: sent.append(cur)
items=[' '.join(units[i][0] for i in s) for s in sent]
top=align(items,0,end,allp)
spans=[None]*len(units)
for s,(a,b) in zip(sent,top):
    its=[units[i][0] for i in s]; W=[wt(u) for u in its]; tot=sum(W); inner=[p for p in allp if a<p[0] and p[1]<b and p[1]-p[0]>=0.12]
    # fala efetiva do trecho: proporcional ao tempo de fala (sem pausas internas)
    pause_total=sum(p[1]-p[0] for p in inner); sp=(b-a)-pause_total
    t=a;cum=0;bounds=[]
    for k,w in enumerate(W[:-1]):
        cum+=w; tt=a+ (sp*cum/tot); 
        # soma as pausas internas anteriores a tt (aprox.)
        for p in inner:
            if p[0]<tt+ (p[1]-p[0]): pass
        bounds.append(tt)
    # reposiciona incluindo pausas: percorre
    pos=[];acc=0;j=0;ptr=a;sp_used=0
    targets=[sp*sum(W[:k+1])/tot for k in range(len(W)-1)]
    for tg in targets:
        # tempo real onde a fala acumulada == tg
        t=a;sp_acc=0
        for p in inner+[(b,b)]:
            seg=p[0]-t
            if sp_acc+seg>=tg: t=t+(tg-sp_acc); break
            sp_acc+=seg; t=p[1]
        # snap a pausa próxima (+-0.4)
        cand=[p for p in inner if abs(p[0]-t)<0.4]
        if cand: p=min(cand,key=lambda p:abs(p[0]-t)); pos.append((p[0],p[1]))
        else: pos.append((t,t))
    st=a
    for k,i in enumerate(s):
        if k<len(pos): spans[i]=(st,pos[k][0]); st=pos[k][1]
        else: spans[i]=(st,b)
for (a,b),u in zip(spans,units): print(f'{a:6.2f}-{b:6.2f} {u[0][:70]}')
json.dump([[round(a,2),round(b,2)]+u[1:] for (a,b),u in zip(spans,units)],open(out,'w'),ensure_ascii=False)
