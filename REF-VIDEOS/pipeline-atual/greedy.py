import subprocess,re,json,sys
def pauses(path,db=-38,d=0.08):
    out=subprocess.run(['ffmpeg','-i',path,'-af',f'silencedetect=noise={db}dB:d={d}','-f','null','-'],capture_output=True,text=True).stderr
    st=[float(x) for x in re.findall(r'silence_start: ([0-9.]+)',out)]; en=[float(x) for x in re.findall(r'silence_end: ([0-9.]+)',out)]
    return list(zip(st,en))
def run(cfg,rate):
    ps=pauses(cfg['audio']); ps=[p for p in ps if p[0]>0.05]
    units=cfg['units']; t=0.0; out=[]
    for i,u in enumerate(units):
        w=len(re.findall(r'[aeiouáéíóúâêôãõàü]+',re.sub(r'[^a-zà-ú ]',' ',u[0].lower()))); exp=t+w/rate
        if i==len(units)-1: out.append((t,ps[-1][0] if ps[-1][1]>=ps[-1][0] else exp)); break
        cands=[p for p in ps if p[0]>t+0.25] or [ps[-1]]
        p=min(cands,key=lambda p:abs(p[0]-exp)+ (0 if p[1]-p[0]>0.17 else 0.35))
        out.append((t,p[0],w,exp)); t=p[1]
    return out
if __name__=='__main__':
  cfg=json.load(open(sys.argv[1])); rate=float(sys.argv[2])
  res=run(cfg,rate)
  for r,u in zip(res,cfg['units']): print(f"{r[0]:6.2f}-{r[1]:6.2f}  exp_end {r[3] if len(r)>3 else 0:6.2f}  {u[0][:60]}")
  json.dump([[round(r[0],2),round(r[1],2)]+u[1:] for r,u in zip(res,cfg['units'])],open(sys.argv[3],'w'),ensure_ascii=False)
