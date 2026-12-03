import subprocess,re,json,sys
def segs(path,db=-30,dd=0.18):
    out=subprocess.run(['ffmpeg','-i',path,'-af',f'silencedetect=noise={db}dB:d={dd}','-f','null','-'],capture_output=True,text=True).stderr
    st=[float(x) for x in re.findall(r'silence_start: ([0-9.]+)',out)]; en=[float(x) for x in re.findall(r'silence_end: ([0-9.]+)',out)]
    dur=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',path],capture_output=True,text=True).stdout)
    s=[];cur=0.0
    for a,b in zip(st,en):
        if a>cur+0.05: s.append([cur,a])
        cur=b
    if dur>cur+0.1: s.append([cur,dur])
    return s
def align(path,units):
    S=segs(path); n=len(S); m=len(units)
    w=[len(re.sub(r'[^\wÀ-ú]','',u[0])) for u in units]
    # DP: assign units to consecutive groups of segments; cost = (seg dur - expected)^2, rate fitted
    tot=sum(b-a for a,b in S); rate=tot/sum(w)
    INF=1e18; best=[[INF]*(n+1) for _ in range(m+1)]; bk=[[0]*(n+1) for _ in range(m+1)]; best[0][0]=0
    for i in range(1,m+1):
        for j in range(i,n+1):
            for k in range(i-1,j):
                if best[i-1][k]>=INF: continue
                d=S[j-1][1]-S[k][0]; e=w[i-1]*rate
                c=best[i-1][k]+(d-e)**2
                if c<best[i][j]: best[i][j]=c; bk[i][j]=k
    j=n; res=[None]*m
    for i in range(m,0,-1):
        k=bk[i][j]; res[i-1]=(round(S[k][0],2),round(S[j-1][1],2)); j=k
    return res,S
if __name__=='__main__':
    cfg=json.load(open(sys.argv[1]))
    r,S=align(cfg['audio'],cfg['units'])
    for (a,b),u in zip(r,cfg['units']): print(f"{a:6.2f}-{b:6.2f}  {u[0][:70]}")
    json.dump([[a,b]+u[1:] for (a,b),u in zip(r,cfg['units'])],open(sys.argv[2],'w'),ensure_ascii=False)

def align_pinned(path, units, tail=3):
    S=segs(path); body=S[:-tail]; ub=units[:-tail]
    n=len(body); m=len(ub)
    w=[len(re.findall(r'[aeiouáéíóúâêôãõàü]+',re.sub(r'[^a-zà-ú ]',' ',u[0].lower()))) for u in ub]
    tot=sum(b-a for a,b in body); rate=tot/sum(w)
    INF=1e18; best=[[INF]*(n+1) for _ in range(m+1)]; bk=[[0]*(n+1) for _ in range(m+1)]; best[0][0]=0
    for i in range(1,m+1):
        for j in range(i,n+1):
            for k in range(i-1,j):
                if best[i-1][k]>=INF: continue
                d=sum(b-a for a,b in body[k:j]); e=w[i-1]*rate
                c=best[i-1][k]+(d-e)**2
                if c<best[i][j]: best[i][j]=c; bk[i][j]=k
    j=n; res=[None]*m
    for i in range(m,0,-1):
        k=bk[i][j]; res[i-1]=(round(body[k][0],2),round(body[j-1][1],2)); j=k
    res+= [(round(a,2),round(b,2)) for a,b in S[-tail:]]
    return res,S
