# Tạo api/_app.js (bản tặng) từ index.html của artifact "Tàu tiếng Anh Minh Châu". Sửa đường dẫn đọc và ghi cho đúng rồi chạy: python3 _build.py
import re,json
s=open('/home/claude/w/index.html',encoding='utf-8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]); s=s.replace(a,b)
# tên bài riêng, không nhắc sách
for a,b in {"What's this?":"My school bag","Playtime!":"My toys","This is my nose!":"My body","He's a hero!":"Jobs","Where's the ball?":"At the park","Billy's teddy!":"My family","Are these his trousers?":"My clothes","Where's Grandma?":"My house","Lunchtime!":"My lunch box","A new friend!":"My friends","I like monkeys!":"At the zoo","Dinnertime!":"Food and drinks","Tidy up!":"My bedroom","Action Boy can run!":"I can run!","Let's play ball!":"At the beach"}.items():
    m=re.findall(r"\{t:(['\"])"+re.escape(a)+r"\1,vi:",s); assert len(m)==1,(a,m)
    s=re.sub(r"\{t:(['\"])"+re.escape(a)+r"\1,vi:",lambda _:"{t:'"+b+"',vi:",s)
r("${u.vi}. Trong sách: trang ${u.pg}","${u.vi}")
r("16 trạm trong sách","16 trạm học")
s=re.sub(r"<p>Truyện và bài hát trong sách:.*?</p>","",s); assert 'trong sách' not in s and 'mở sách' not in s,re.findall('.{40}sách.{20}',s)
s=re.sub(r'<meta name="claude:search".*?>\n','<meta name="robots" content="noindex">\n',s)
# khóa lưu riêng cho từng số
r("KEY='tau-minh-chau-v1'","KEY='tau-'+window.TAU_ID")
r("/^[A-Za-z0-9â]{1,8}$/","/^[\\p{L}0-9]{1,12}$/u")
r("[{t:'Minh'},{t:'Châu'}]","'Minh Châu'.split(' ').map(t=>({t}))")
r("replace(/châu|chau/g,'chau')","normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').replace(/đ/g,'d')")
r("!/^(minh|chau)$/.test(x)","!norm('Minh Châu').includes(x)")
# chữ có dấu tiếng Việt: chữ gốc + nét dấu
r("const lay=","""const MK={'\\u0300':c=>`M${c-10} -14L${c+8} -2`,'\\u0301':c=>`M${c+10} -14L${c-8} -2`,'\\u0309':c=>`M${c-7} -12C${c-4} -22 ${c+10} -20 ${c+8} -11C${c+7} -7 ${c} -6 ${c} -1`,'\\u0303':c=>`M${c-15} -4C${c-9} -18 ${c-3} -14 ${c} -8C${c+4} -2 ${c+10} 0 ${c+15} -13`,'\\u0302':c=>`M${c-15} 0L${c} -14L${c+15} 0`,'\\u0306':c=>`M${c-14} -14C${c-11} 3 ${c+11} 3 ${c+14} -14`,'\\u0323':c=>`M${c} 0h.1`};
const move=(d,y)=>d.replace(/([ML])(\\S+) (-?[\\d.]+)/g,(_,a,x,v)=>a+x+' '+(+v+y)).replace(/C(\\S+) (\\S+) (\\S+) (\\S+) (\\S+) (-?[\\d.]+)/g,(_,a,b,c,d,e,f)=>`C${a} ${+b+y} ${c} ${+d+y} ${e} ${+f+y}`);
const glyph=c=>{if(GL[c])return GL[c];if(c==='đ')return{w:56,d:[...GL.d.d,'M34 20H64']};if(c==='Đ')return{w:68,d:[...GL.D.d,'M-12 50H22']};const[b,...m]=c.normalize('NFD'),g=GL[b];if(!g)return{w:20,d:[]};const up=b!==b.toLowerCase(),cx=b==='i'?5:g.w/2;let y=up?-10:38,d=[...g.d];if(b==='i'&&m.length)d=d.slice(0,1);
 for(const k of m){if(k==='\\u031b')d.push(`M${g.w-4} ${up?8:58}C${g.w+12} ${up?6:56} ${g.w+12} ${up?-8:42} ${g.w+8} ${up?-12:38}`);else if(k==='\\u0323')d.push(move(MK[k](cx),122));else if(MK[k]){d.push(move(MK[k](cx),y));y-=22}}return GL[c]={w:g.w,d}};
const lay=""")
i=s.index("const lay="); j=s.index("/* So chữ con viết",i)
s=s[:i]+"const lay=(t,W,H)=>{let x=0;const S=[];for(const c of t.normalize('NFC')){const g=glyph(c);g.d.forEach(d=>S.push(samp(d).map(p=>[p[0]+x,p[1]])));x+=g.w+20}const w=x-20,mn=Math.min(0,...S.flat().map(p=>p[1])),k=Math.min((H-46)/(152-mn),(W-64)/w),ox=(W-w*k)/2,oy=(H-(152-mn)*k)/2-mn*k;return{k,oy,st:S.map(a=>a.map(p=>[p[0]*k+ox,p[1]*k+oy]))}};\n"+s[j:]
# cầu nối lưu tiến độ lên máy chủ
r("<head>","""<head><script>window.TAU_ID='__ID__';{let last,t;const send=k=>{if(!last)return;const b=last;last=null;clearTimeout(t);t=0;fetch('/api/tau',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({op:'save',data:b}),keepalive:!!k&&JSON.stringify(b).length<60000}).then(r=>{if(r.status===401)location.reload();else if(!r.ok)last??=b}).catch(()=>{last??=b})};
addEventListener('pagehide',()=>send(1));document.addEventListener('visibilitychange',()=>{if(document.hidden)send(1)});
const doc={get:async()=>{const r=await fetch('/api/tau?op=load',{cache:'no-store'});if(r.status===401)location.reload();if(!r.ok)throw 0;const d=(await r.json()).data;return{exists:!!d,data:()=>d,metadata:{}}},set:async d=>{last=d;if(!t)t=setTimeout(()=>{t=0;send()},5000)}};
window.claude={use:async n=>n==='db'?{collection:()=>({doc:()=>doc})}:n==='user'?{id:async()=>'me'}:null}}</script>""")
assert '\u2028' not in s
open('/home/claude/san-pham-ai-huong/api/_app.js','w',encoding='utf-8').write('// Tự sinh từ app gốc, đừng sửa tay\nmodule.exports='+json.dumps(s,ensure_ascii=False)+';\n')
print(len(s),s.count('Minh Châu'),[m for m in re.findall('.{25}Minh[^ ].{20}',s)][:5])
