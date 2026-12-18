import numpy as np,wave,json, re
from pathlib import Path
texts=json.loads(Path('work/lines.json').read_text(encoding='utf8'))
all=[]
for i in range(1,29):
    with wave.open(f'work/speech{i}.wav','rb') as w:
        hz=w.getframerate()
        track=np.frombuffer(w.readframes(w.getnframes()),dtype='<i2').astype(float)
    step=round(hz*.01)
    amp=np.max(abs(track[:len(track)//step*step].reshape(-1,step)),axis=1)
    runs=np.flatnonzero(np.diff(np.r_[False,amp<150,False])).reshape(-1,2)
    pauses=[(a*.01,b*.01) for a,b in runs if b-a>=14 and a>0 and b<len(amp)-1]
    length=len(track)/hz
    start=pauses[0][0]+(pauses[0][1]-pauses[0][0])*.48
    stop=min(pauses,key=lambda ab:abs(length-4.1-(ab[0]+ab[1])*.5))[1]
    print(i,texts[i].split('。')[0],round(length,1),[(round(a,1),round(b-a,1)) for a,b in pauses])
    all.append(dict(length=length,pauses=pauses,start=start,stop=stop))
Path('work/cues.json').write_text(json.dumps(all),encoding='utf8')
