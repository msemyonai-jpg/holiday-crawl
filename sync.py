# Fallback only: the page reads the Sheet live in the browser. Use this to bake a snapshot into index.html.
# usage: python sync.py '{"P":"...","PAR":"...","G1":"...","G2":"...","T1":"...",...}' 'HH:MM'
import sys,re,json,os
p=os.path.join(os.path.dirname(os.path.abspath(__file__)),'index.html');s=open(p,encoding='utf-8').read()
d=json.loads(sys.argv[1]);d["at"]=sys.argv[2]
s=re.sub(r'/\*BAKED\*/.*?/\*END\*/',lambda m:'/*BAKED*/'+json.dumps(d,separators=(',',':'))+'/*END*/',s,flags=re.S)
open(p,'w',encoding='utf-8').write(s)
