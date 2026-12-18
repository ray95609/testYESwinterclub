import sys,pathlib
sys.path.insert(0,'work/fonts')
from fontTools import subset
from fontTools.ttLib import TTFont
P=pathlib.Path
f=TTFont('C:/Windows/Fonts/NotoSansTC-VF.ttf')
txt=''.join(p.read_text(encoding='utf-8') for p in [*P().glob('*.js'),P('work/template.html')])
s=subset.Subsetter()
s.populate(text=txt+''.join(chr(i) for i in range(32,127)))
s.subset(f)
f.flavor='woff2'
f.save('assets/camp.woff2')
