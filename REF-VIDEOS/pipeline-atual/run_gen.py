import subprocess,os,sys,shutil
# uso: run_gen.py NN PORT ENEW MODE   (MODE: na | slam | ea38:TS)
H='/home/claude';nn,RP,Enew,mode=sys.argv[1],sys.argv[2],float(sys.argv[3]),sys.argv[4]
d=f'{H}/ep{nn}n';AUD=d+'/narracao.mp3'
def sh(c): return subprocess.run(c,shell=True,capture_output=True,text=True)
if mode=='na': Tc=Enew+0.35
elif mode=='slam': Tc=Enew+0.6
else: Tc=Enew+0.33
shutil.copy(d+'/render.cjs',d+'/render2.cjs')
chunks=[];a=0.0;i=0;end=Tc+0.05
while a<end-1e-6:
    b=min(a+10,end);nm=f'nv{i:02d}'
    sh(f'cd {d} && rm -f {nm}.mp4 && RPORT={RP} node render2.cjs video {a} {b} {nm}')
    if not os.path.exists(f'{d}/{nm}.mp4'): print('FAILCHUNK',nm);sys.exit(3)
    chunks.append(nm);a=b;i+=1;print('chunk',nm,flush=True)
open(d+'/nvchunks.txt','w').write(''.join(f"file '{c}.mp4'\n" for c in chunks))
sh(f'cd {d} && ffmpeg -y -v error -f concat -safe 0 -i nvchunks.txt -c copy nvvideo.mp4')
out=f'{H}/final/escala-do-absurdo-ep{nn}.mp4'
A0=f'[2:a]apad=whole_dur={Tc:.3f},atrim=0:{Tc:.3f},asetpts=PTS-STARTPTS,aresample=44100,aformat=channel_layouts=stereo[a0];[3:a]aresample=44100,aformat=channel_layouts=stereo[a1];[a0][a1]concat=n=2:v=0:a=1[a]'
if mode=='slam':
    fr=f'{H}/outro_kit/frn_slam';tp=4.6
    cmd=f'''ffmpeg -v error -y -i {d}/nvvideo.mp4 -framerate 30 -i {fr}/%03d.png -i {AUD} -i {H}/outro_kit/outro.wav -filter_complex "[0:v]trim=0:{Tc:.3f},setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration={tp}[b];[1:v]setpts=PTS-STARTPTS+{Tc:.3f}/TB[o];[b][o]overlay=eof_action=pass:format=auto,format=yuv420p[v];{A0}" -map "[v]" -map "[a]" -c:v libx264 -crf 18 -preset veryfast -r 30 -c:a aac -b:a 192k -movflags +faststart {out}.tmp.mp4'''
elif mode=='na':
    fr=f'{H}/outro_kit/frn_shared';tp=3.6
    cmd=f'''ffmpeg -v error -y -i {d}/nvvideo.mp4 -framerate 30 -start_number 31 -i {fr}/%03d.png -i {AUD} -ss 1.0 -i {H}/outro_kit/outro_new.wav -filter_complex "[0:v]trim=0:{Tc:.3f},setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration={tp}[b];[1:v]setpts=PTS-STARTPTS+{Tc:.3f}/TB[o];[b][o]overlay=eof_action=pass:format=auto,format=yuv420p[v];{A0}" -map "[v]" -map "[a]" -c:v libx264 -crf 18 -preset veryfast -r 30 -c:a aac -b:a 192k -movflags +faststart {out}.tmp.mp4'''
else:
    Ts=float(mode.split(':')[1])-0.10
    cmd=f'''ffmpeg -v error -y -i {d}/nvvideo.mp4 -framerate 30 -start_number 1 -i {H}/outro_kit/frn_slam/%03d.png -framerate 30 -start_number 31 -i {H}/outro_kit/frn_shared/%03d.png -i {AUD} -ss 1.0 -i {H}/outro_kit/outro_new.wav -filter_complex "[0:v]trim=0:{Tc:.3f},setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration=3.6,drawbox=x=0:y=0:w=iw:h=ih:color=black@1:t=fill:enable='gte(t,{Ts:.3f})'[b];[1:v]trim=end_frame=40,setpts=PTS-STARTPTS+{Ts:.3f}/TB[s];[2:v]setpts=PTS-STARTPTS+{Tc:.3f}/TB[o];[b][s]overlay=eof_action=pass:format=auto[b2];[b2][o]overlay=eof_action=pass:format=auto,format=yuv420p[v];[3:a]apad=whole_dur={Tc:.3f},atrim=0:{Tc:.3f},asetpts=PTS-STARTPTS,aresample=44100,aformat=channel_layouts=stereo[a0];[4:a]aresample=44100,aformat=channel_layouts=stereo[a1];[a0][a1]concat=n=2:v=0:a=1[a]" -map "[v]" -map "[a]" -c:v libx264 -crf 18 -preset veryfast -r 30 -c:a aac -b:a 192k -movflags +faststart {out}.tmp.mp4'''
p=sh(cmd)
if p.returncode: print('FAILMUX',p.stderr[-500:]);sys.exit(4)
os.rename(out+'.tmp.mp4',out)
for c in chunks: os.remove(f'{d}/{c}.mp4')
print('OK',sh(f'ffprobe -v error -show_entries format=duration -of csv=p=0 {out}').stdout.strip())
