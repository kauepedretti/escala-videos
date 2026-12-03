import sys,json; sys.path.insert(0,'/home/claude')
import align
def pauses(p):
    s=align.segs(p,-30,0.18); return [(s[i][1],s[i+1][0]) for i in range(len(s)-1)],s
def warp(oldp,newp,skip=0.55):
    po,so=pauses(oldp); pn,sn=pauses(newp)
    mo=[(a+b)/2 for a,b in po]; mn=[(a+b)/2 for a,b in pn]
    N,M=len(mn),len(mo); INF=1e9
    D=[[INF]*(M+1) for _ in range(N+1)]; B=[[None]*(M+1) for _ in range(N+1)]; D[0][0]=0
    for i in range(N+1):
        for j in range(M+1):
            if D[i][j]>=INF: continue
            if i<N and j<M:
                c=D[i][j]+abs(mn[i]-mo[j]); 
                if c<D[i+1][j+1]: D[i+1][j+1]=c;B[i+1][j+1]=(i,j,1)
            if i<N:
                c=D[i][j]+skip
                if c<D[i+1][j]: D[i+1][j]=c;B[i+1][j]=(i,j,0)
            if j<M:
                c=D[i][j]+skip
                if c<D[i][j+1]: D[i][j+1]=c;B[i][j+1]=(i,j,0)
    i,j=N,M; pairs=[]
    while (i,j)!=(0,0):
        pi,pj,m=B[i][j]
        if m: pairs.append((pi,pj))
        i,j=pi,pj
    pairs.reverse()
    WP=[[0.0,0.0]]
    for i,j in pairs:
        WP.append([round(pn[i][0],3),round(po[j][0],3)]); WP.append([round(pn[i][1],3),round(po[j][1],3)])
    return WP,pairs,pn,po
if __name__=='__main__':
    WP,pairs,pn,po=warp(sys.argv[1],sys.argv[2])
    for i,j in pairs: print(f'new {pn[i][0]:.2f}-{pn[i][1]:.2f} -> old {po[j][0]:.2f}-{po[j][1]:.2f}  shift {po[j][0]-pn[i][0]:+.2f}')
    print('unmatched new:',len(pn)-len(pairs),'old:',len(po)-len(pairs))
    json.dump(WP,open(sys.argv[3],'w'))
