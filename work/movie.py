from math import *
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageColor
from functools import lru_cache
import wave, subprocess, sys

S=2
N=24
ink='#153359'
gold='#ffca35'
red='#ff555a'
white='#fffdf1'
def p(x):return round(x*S)
def oval(x,y,w,h,c,stroke=None,b=3):
    d.ellipse((p(x-w),p(y-h),p(x+w),p(y+h)),c,stroke,p(b))
def rect(x,y,w,h,r,c,stroke=None,b=3):
    d.rounded_rectangle((p(x),p(y),p(x+w),p(y+h)),p(r),c,stroke,p(b))
def pts(a):return [(p(x),p(y))for x,y in a]
def poly(a,c):d.polygon(pts(a),c)
def line(a,c,b):
    d.line(pts(a),c,p(b),joint='curve')
    for x,y in [a[0],a[-1]]:oval(x,y,b/2,b/2,c)
def arc(x,y,r,a,b,c,w):
    line([(x+r*cos(t),y+r*sin(t))for t in np.linspace(radians(a),radians(b),25)],c,w)
@lru_cache(None)
def font(k):
    f=ImageFont.truetype('C:/Windows/Fonts/NotoSansTC-VF.ttf',p(k))
    f.set_variation_by_name('Black')
    return f
def word(x,y,m,k,c=ink,e=0,st=white):
    d.text((p(x),p(y)),m,c,font(k),'mm',stroke_width=p(e),stroke_fill=st)
def star(x,y,r,c,a=0,n=5):
    poly([(x+cos(a+pi*i/n-pi/2)*r*(.5 if i%2 else 1),y+sin(a+pi*i/n-pi/2)*r*(.5 if i%2 else 1)) for i in range(n*2)],c)
def heart(x,y,r,c):
    poly([(x+r*sin(t)**3,y-r*(13*cos(t)-5*cos(2*t)-2*cos(3*t)-cos(4*t))/16)for t in np.linspace(0,tau,80)],c)
def face(x,y,r):
    for k in [-1,1]:
        oval(x+k*22*r,y,6*r,9*r,ink)
        oval(x+k*22*r-1*r,y-4*r,2*r,2*r,white)
        oval(x+k*36*r,y+10*r,9*r,5*r,'#ff9181')
    arc(x,y+4*r,9*r,12,168,ink,4*r)
def chick(x,y,r,a):
    for k in [-1,1]:
        line([(x+k*52*r,y+20*r),(x+k*79*r,y+r*(7+sin(a)*19))],'#f4a827',24*r)
    for k in [-1,0,1]:line([(x,y-48*r),(x+k*14*r,y-(76-abs(k)*8)*r)],gold,12*r)
    oval(x,y,63*r,60*r,gold)
    oval(x-3*r,y-4*r,59*r,55*r,'#ffe369')
    oval(x-24*r,y-37*r,12*r,5*r,'#fff4ac')
    face(x,y-8*r,r)
    oval(x,y+1*r,12*r,7*r,'#ff8a30')
    arc(x,y+r,6*r,20,160,'#b8492b',2.5*r)
    poly([(x+23*r,y+45*r),(x+79*r,y+61*r),(x+64*r,y+74*r),(x+70*r,y+87*r),(x+19*r,y+58*r)],'#d13e42')
    rect(x-47*r,y+39*r,94*r,20*r,10*r,red)
    for k in [-26,22]:rect(x+k*r,y+39*r,8*r,20*r,1,white)
def cloud(x,y,r):
    for i,j,k in [(0,0,19),(24,-10,26),(50,-3,20),(70,4,14)]:oval(x+i*r,y+j*r,k*r,k*r,white)
    rect(x,y+4*r,70*r,14*r,1,white)
@lru_cache(None)
def back(scene):
    a,b=[('#68caff','#c4f3ff'),('#ffb777','#ffedc2'),('#57caff','#befaff'),('#f8ba7b','#fff0ca'),('#a69dfe','#ffccf0'),('#66c8ff','#c6f7ff')][scene]
    return Image.fromarray(np.linspace(ImageColor.getrgb(a),ImageColor.getrgb(b),p(540)).astype(np.uint8).reshape((p(540),1,3))).resize((p(960),p(540)))
def clamp(t):return max(0,min(1,t))
def ease(t):return 1-(1-clamp(t))**3
def sky(q,t):
    sx=300 if q==3 else 884
    for i in range(12):
        a=i*pi/6+t*.25
        line([(sx+54*cos(a),86+54*sin(a)),(sx+66*cos(a),86+66*sin(a))],gold,8)
    oval(sx,86,44,44,gold)
    face(sx,85,.77)
    for i in range(5):cloud((i*251+t*18)%1240-115,96+(i*97)%164,1.4+.27*(i%3))
    if q==4:return
    for i in range(4):
        oval((i*368-90-t*16)%1472-260,560,286,230+40*(i%2),'#6bccc2')
    for i in range(7):
        x=(i*194-t*24)%1358-138
        y=350+30*cos(i*4)
        rect(x-6,y,12,62,4,'#855648')
        oval(x,y-8,27,55,'#309e81')
        line([(x-8,y-32),(x-11,y-15)],'#6ece8a',6)
    for i in range(3):oval(90+470*i,612,380,218+22*(i%2),'#abe06d')
    for i in range(62):oval((i*157-t*38)%1040-10,433+i*37%105,5,3,white if i%3 else '#79be5a')
def cap(m,k,t):
    y=462+110*(1-ease(t*4))
    w=len(m)*39+100
    rect(480-w/2,y-31,w,76,38,'#41938e')
    rect(480-w/2,y-38,w,76,38,white)
    word(480,y-2,m,37)
    star(514-w/2,y,15,gold)
    star(446+w/2,y,15,gold)
    rect(26,24,210,56,28,ink)
    word(131,50,k,26,white)
def burst(x,y,t):
    if not 0<t<1:return
    for i in range(14):
        a=i*2.4
        b=(86+18*(i%4))*ease(t)
        star(x+cos(a)*b,y+sin(a)*b+70*t*t,(1-t)*18,[gold,red,white][i%3],a+t*3)
def title(t,end):
    x=696+12*sin(t*pi/2)
    y=201+12*sin(t*pi)
    if not end:
        for k in [-1,1]:line([(x+92*k,y-2),(x+55*k,y+145)],'#8e674a',5)
        oval(x,y-74,126,110,red)
        oval(x,y-74,86,110,white)
        oval(x,y-74,44,110,red)
        oval(x-92,y-122,10,15,'#ffb2a4')
        rect(x-45,y+15,90,19,8,'#d73d4b')
        chick(x,y+96,1.12,t*9)
        rect(x-62,y+130,124,72,18,'#ba7046')
        rect(x-55,y+131,110,62,12,'#faad4e')
        rect(x-71,y+122,142,20,9,'#e18c38')
        star(x,y+165,20,white,t*.5)
    else:
        for i in range(7):
            u=(t*.42+i/7)%1
            heart(x+sin(4*i+u)*155,450-u*465,12+12*cos(u*2+i)**2,red if i%2 else '#ff8b98')
        chick(x,y+10,1.92,t*10)
        r=75+9*sin(2*pi*t)
        heart(x,y+125,r,'#d93757')
        heart(x,y+117,r,red)
        oval(x-34,y+87,11,7,'#ffcfcd')
    for i in range(10):
        star(55+88*i,55+300*(i%2)+15*sin(i+t*4),9+4*cos(i+t*4),gold if i%2 else white,.6*sin(i+t))
    x=296-600*(1-ease(t*2.7))
    rect(x-126,93,252,52,26,ink)
    word(x,116,'鶯歌國小育樂營' if not end else '找到喜歡的社團嗎',25,white)
    for i,m in enumerate(['寒假社團','小旅行'] if not end else ['按下愛心','收藏社團']):
        y=211+i*104+3*sin(4*t+i)
        word(x,y+6,m,82,'#67b0c3',10,'#67b0c3')
        word(x,y,m,82,ink if not i else '#ee5838',9)
    word(x,409,'一起出發吧！' if not end else '再跟家人一起選吧！',34,ink,5)
def dino(t):
    x=591
    poly([(326,399),(425,273),(510,147),(642,147),(729,276),(851,399)],'#6d4846')
    poly([(326,399),(510,147),(595,147),(568,240),(439,399)],'#996048')
    poly([(464,217),(510,147),(642,147),(696,227),(661,219),(643,253),(608,206),(564,273),(548,203),(497,237)],'#ff6037')
    oval(576,146,69,18,'#ff802d')
    oval(576,144,60,12,'#ffdd45')
    for i in range(20):
        a=(t*1.4+i*.251)%1
        b=sin(i*5)*172
        if i<3:continue
        oval(576+b*a,146-(414+65*sin(i*3))*a*(1-a),10,13,gold if i%2 else red)
    y=272-79*ease((t-.5)*2)+8*cos(t*6)
    x=303+sin(t*13)*4
    oval(x,294,111,121,'#ffe595')
    oval(x,301,112,119,white)
    for i in range(6):oval(x-70+i*27,348+35*sin(i*7),11,14,'#ffc14b')
    if t>.5:
        a=[(x-110+i*27.5,300+24*(i%2)) for i in range(9)]
        poly([(x-110,300),(x-100,233),(x-63,196),(x,174),(x+64,196),(x+97,231),(x+110,300)]+a[::-1],'#36bfa1')
        for i in range(4):star(x-77+i*31,y-45-28*sin(i*.91),22,'#0fa48b',.5)
        oval(x,y,83,74,'#46d1aa')
        oval(x+45,y+19,62,43,'#91ecad')
        face(x+20,y-10,1.37)
        for k in [55,78]:oval(x+k,y+16,3,4,'#168671')
        line(a,'#fff5cf',8)
    else:
        line([(x-10,185),(x+19,221),(x-6,243),(x+23,278)],'#d9893e',7)
    burst(x,208,t-.5)
    cap('挖恐龍蛋，看小火山噴發！','恐龍探險營',t)
def rocket(t):
    h=220*max(0,t-2.55)**2
    x=480
    for i in range(16):
        a=(t*3+i*.47)%1
        if h>0:oval(x+sin(i*3)*39,361-h+a*115,15*(1-a),25*(1-a),gold if i%2 else red)
    for i,(u,w,c,b) in enumerate([(-1,2,ink,'#102744'),(-3,6,red,'#b43238'),(-2,4,white,'#d5ebed'),(-2,4,white,'#d5ebed'),(-2,4,white,'#d5ebed'),(-2,4,red,'#b43238'),(-1,2,red,'#b43238')]):
        k=clamp((t-i*.225)*2.5)
        y=327-i*41-460*(1-k)**2-h
        for j in range(w):rect(x+(u+j)*40+7,y-13,26,17,3,b)
        rect(x+u*40,y,w*40,42,4,b)
        rect(x+u*40,y,w*40,35,4,c)
        line([(x+u*40+8,y+6),(x+(u+w)*40-9,y+6)],'#ffb091' if c==red else '#a3d6ee',3)
        if i==4:
            oval(x,y+56,55,55,ink)
            oval(x,y+56,45,45,'#65d3fd')
            chick(x,y+53,.57,t*10)
        if .8<k<1:burst(x+u*40,y,(k-.8)*4)
    for i in [-1,1]:
        for j in range(4):star(x+i*(170+32*sin(j*42)),60+96*j+14*sin(t*6+j),18,gold,t+j)
    cap('一塊接一塊，拼出小火箭！','迷你積木創作營',t)
def hoops(t):
    rect(0,367,960,173,0,'#ea9263')
    for i in range(6):rect(0,373+i*32,960,4,0,'#d8774d')
    for i in range(-2,4):line([(480+130*i,367),(480+260*i,540)],'#d8774d',3)
    oval(642,425,245,51,'#ffbc77',white,6)
    rect(786,122,22,290,8,ink)
    rect(646,41,180,145,12,white,ink,7)
    rect(693,100,87,68,1,None,red,6)
    u=(t%2)/2
    a=clamp(u/.68)
    x=199+500*a
    y=288-120*a-707*a*(1-a)
    if u>.68:y=168+201*((u-.68)/.185)**1.25
    if u>.865:
        f=(u-.865)/.135
        x=699-500*f
        y=369-81*f-178*f*(1-f)
    oval(x,410,55,8,'#c96e52')
    chick(160,303-32*sin(a*pi),1.3,t*10)
    for j in range(8):
        f=a-.023*j
        if f>0 and u<.68:star(199+500*f,288-120*f-707*f*(1-f),12-j,gold,j)
    oval(x,y,43,43,'#f37c2c',ink,4)
    oval(x-5,y-7,33,32,'#ffad37')
    for off in [0,pi/2]:
        b=t*6+off
        line([(x+40*cos(b),y+40*sin(b)),(x-40*cos(b),y-40*sin(b))],ink,3)
    for off in [0,pi]:
        b=t*6+off
        arc(x+57*cos(b),y+57*sin(b),40,degrees(b)+134,degrees(b)+226,ink,3)
    w=11*sin(clamp((u-.68)*4)*pi)
    for j in range(7):
        k=(j-3)/3
        line([(700+65*k,168),(700+(44+w)*k,239)],'#719dcc',4)
    for j in range(1,4):line([(700-65+6*j,168+17*j),(700+65-6*j,168+17*j)],'#719dcc',4)
    rect(624,159,164,16,7,red,ink,3)
    burst(704,171,(u-.68)*3.3)
    cap('瞄準籃框，咻！進球了！','籃球社',t)
def bubbles(t):
    x=480+47*sin(t*2)
    y=241+24*cos(t*4)
    for i in range(21):
        b=(i*.147+t*.26)%1
        a=(i*263+sin(t*3+i)*23)%975
        z=555-600*b
        r=21+38*(i*.31%1)
        oval(a,z,r,r,'#91e5fe',white,3)
        arc(a,z,r*.82,190,269,white,5)
        arc(a,z,r*.85,31,146,'#ffbbe9',5)
        if i%2:star(a,z,r*.53,white,t)
    oval(x,y,123,123,'#f877bc',white,4)
    for i,c in enumerate(['#ffaf68','#ffde65','#63dabe','#67c9ff','#a396ff']):
        a=92-i*37
        arc(x,y,119,180-degrees(asin(a/119)),360+degrees(asin(a/119)),c,1)
        poly([(x+119*cos(k),y+119*sin(k))for k in np.linspace(pi-asin(a/119),tau+asin(a/119),80)],c)
    for i in range(45):
        a=i*2.391
        r=110*sqrt(i/45)
        oval(x+r*cos(a),y+r*sin(a),2,2,white)
    arc(x,y,102,204,245,white,9)
    face(x,y,1.8)
    burst(x-143,y-53,t%2)
    burst(x+153,y+34,(t+1)%2)
    cap('把彩虹揉進圓圓的泡澡球！','泡泡星球工坊',t)
def frame(i):
    global d
    q=i//(4*N)
    t=i/N%4
    im=back(q).copy()
    d=ImageDraw.Draw(im)
    sky(q,t)
    if q in [0,5]:title(t,q==5)
    else:[None,dino,rocket,hoops,bubbles][q](t)
    if q<5 and t>3.74 or q>0 and t<.2:
        b=clamp((t-3.74)/.26 if t>2 else 1-t/.2)
        for j,c in [(0,white),(24,gold)]:
            r=max(1,600*b-j)
            oval(480,270,r,r,c)
    return im.resize((960,540),Image.Resampling.LANCZOS)

def music():
    hz=44100
    samples=np.zeros(hz*24)
    rng=np.random.default_rng(4)
    def tone(sec,n,amp,length=.64,timbre=0):
        a=round(sec*hz)
        b=min(a+round(length*hz),len(samples))
        t=np.arange(b-a)/hz
        z=t*2*pi*440*2**((n-69)/12)
        env=(1-np.exp(-800*t))*np.exp(-5*t/length)
        if timbre==0:s=np.sin(z)+.34*np.sin(2*z)*np.exp(-14*t)+.18*np.sin(z*3.99)*np.exp(-25*t)
        if timbre==1:s=np.sin(z)+.28*np.sin(2*z)+.1*np.sin(3*z)
        if timbre==2:s=np.sin(2*pi*(54*t+2*(1-np.exp(-40*t))))
        if timbre==3:s=rng.normal(0,.7,b-a)
        if timbre==4:s=np.sin(z*(.76+t*1.8))
        samples[a:b]+=s*env*amp
    chords=[[48,55,60,64],[43,55,59,62],[45,52,57,60],[41,53,57,60],[43,53,59,62]]
    keys=[0,1,2,3,0,4,3,1,2,3,4,0]
    notes=[[72,76,79,0,81,79,76,0],[74,0,71,74,79,0,0,0],
           [69,72,76,0,72,76,81,0],[77,0,76,74,72,0,69,0],
           [72,0,76,79,84,0,79,76],[79,0,77,74,71,74,79,0],
           [77,76,77,81,84,0,81,0],[79,0,74,0,71,74,79,0],
           [81,0,76,72,69,72,76,0],[77,0,81,0,84,81,77,0],
           [79,77,74,71,74,0,79,0],[72,76,79,0,84,0,0,0]]
    for i,key in enumerate(keys):
        a=2*i
        bass,*triad=chords[key]
        for k,num in enumerate(notes[i]):
            if num:tone(a+k*.25,num,.21,.76 if k!=4 or i!=11 else 1.8)
        for j in range(4):
            start=a+j*.5
            if start>23:continue
            tone(start,bass+7*(j==2),.184,.88,1)
            tone(start,0,.15,.28,2)
            tone(start+.25,0,.045,.08,3)
            if j%2:tone(start,0,.06,.16,3)
            for k,n in enumerate(triad):tone(start+.25+.013*k,n,.064,.38,1)
    for t in [4.5,8.43,8.65,8.87,9.09,9.31,9.53,9.75,13.36,15.36,16.1,17,17.5,18.1,19,20.3,20.42]:
        tone(t,int(rng.integers(62,82)),.14,.25,4)
    samples[5320:]+=samples[:-5320]*.13
    samples[-hz:]*=np.linspace(1,0,hz)
    with wave.open('work/movie.wav','wb') as w:
        w.setparams((1,2,hz,0,'NONE',''))
        w.writeframes((np.tanh(samples*1.5)*28000).astype('<i2').tobytes())
if __name__=='__main__':
    music()
    frame(36).save('assets/poster.jpg',quality=94,subsampling=0)
    ff='work/movie_lib/imageio_ffmpeg/binaries/ffmpeg-win-x86_64-v9.0.2.exe'
    args=[ff,'-loglevel','warning','-y','-f','rawvideo','-pix_fmt','rgb24','-s','960x540','-r','24','-i','pipe:0','-i','work/movie.wav','-c:v','libx264','-threads','5','-crf','20','-preset','fast','-pix_fmt','yuv420p','-movflags','+faststart','-c:a','aac','-b:a','96k','assets/tour.mp4']
    with subprocess.Popen(args,stdin=subprocess.PIPE) as proc:
        for i in range(N*24):proc.stdin.write(frame(i).tobytes())
        proc.stdin.close()
        assert proc.wait()==0
    subprocess.run([ff,'-i','assets/tour.mp4','-f','null','-'],check=True)
    subprocess.run([ff,'-loglevel','error','-y','-i','assets/tour.mp4','-vf','fps=1/4,scale=480:270,tile=2x3','-frames:v','1','work/movie-check.png'],check=True)
