import re,json,subprocess
F="/mnt/user-data/uploads/cfa8e436-ElevenLabs_2026-11-27T20_43_01_Paulo_-_Expressive_and_Confident_pvc_s50_sim75_v4.mp3"
out=subprocess.run(["ffmpeg","-hide_banner","-i",F,"-af","silencedetect=noise=-32dB:d=0.12","-f","null","-"],capture_output=True,text=True).stderr
P=list(zip([float(x) for x in re.findall(r"silence_start: ([0-9.]+)",out)],[float(x) for x in re.findall(r"silence_end: ([0-9.]+)",out)]))
end=P[-1][0]; B=P[:-1]; m=len(B)
T=open("transcricao.txt").read().strip().replace("\n"," ")
ph=[p.strip() for p in re.split(r'(?<=[.,:])\s+',T) if p.strip()]
n=len(ph); L=[len(re.sub(r'[^\wÀ-ú]','',p))+0.0 for p in ph]
speech=end-sum(b-a for a,b in B); rate=sum(L)/speech
def tstart(j): return 0.0 if j<0 else B[j][1]
def tend(j): return end if j==m else B[j][0]
INF=float('inf'); dp={(0,-1):(0.0,None)}
order=sorted([(i,j) for i in range(n+1) for j in range(-1,m+1)])
for i in range(n+1):
  for j in range(-1,m+1):
    if (i,j) not in dp or i==n: continue
    c0=dp[(i,j)][0]
    for i2 in range(i+1,min(n,i+6)+1):
      ch=sum(L[i:i2]); inner=0; pen=0
      for j2 in range(j+1,m+1):
        if j2==m and i2!=n: break
        d=tend(j2)-tstart(j)-inner
        exp=ch/rate
        if d> exp*2.2+1: break
        c=c0+(d-exp)**2/max(exp,0.4)+pen
        k=(i2,j2)
        if k not in dp or c<dp[k][0]: dp[k]=(c,(i,j))
        if j2<m:
          dur=B[j2][1]-B[j2][0]; inner+=dur; pen+=max(0,dur-0.15)*20
k=(n,m); res=[]
while dp[k][1] is not None:
  pi,pj=dp[k][1]; res.append((pi,k[0],tstart(pj),tend(k[1]))); k=(pi,pj)
res.reverse()
for a,b,t0,t1 in res: print(f"{t0:6.2f}-{t1:6.2f} | {' '.join(ph[a:b])}")
json.dump([{"t0":round(t0,3),"t1":round(t1,3),"text":' '.join(ph[a:b])} for a,b,t0,t1 in res],open("align.json","w"),ensure_ascii=False,indent=1)
print("rate",rate)
