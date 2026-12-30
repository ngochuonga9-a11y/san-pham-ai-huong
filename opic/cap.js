/* 3 cấp theo bậc thang OPIc. Cấp nhỏ vẫn dùng ngầm để ra đề và tính độ dài. */
const TIERS=[{n:'Sơ cấp',r:'NL · NM · NH',d:'Câu ngắn: ai, cái gì, ở đâu, khi nào',lv:'NH',goal:'NH'},{n:'Trung cấp',r:'IL · IM · IH',d:'Miêu tả, thói quen, so sánh, hỏi thông tin',lv:'IM2',goal:'IH'},{n:'Cao cấp',r:'AL',d:'Kể chuyện đã qua, xử lý sự cố, nêu ý kiến',lv:'AL',goal:'AL'}];
const tierOf=l=>{const i=LEVELS.indexOf(l);return i<=2?0:i<=7?1:2};
const tierName=l=>l?TIERS[tierOf(l)].n:'';
const goalName=l=>TIERS[tierOf(l)].n+' ('+(tierOf(l)===1?'IH':tierOf(l)===2?'AL':'NH')+')';
/* Sơ: hỏi thông tin đơn giản. Cao: kể trải nghiệm, nhập vai có sự cố, kể và dự định, nêu ý kiến. Còn lại: Trung */
const qTier=q=>LEVELS.indexOf(q.level)<=3?0:['Trải nghiệm','Kể và dự định','Bất ngờ'].includes(q.type)?2:q.type==='Nhập vai'?(/세 가지/.test(q.q.ko)?1:2):1;
const qTag=q=>TIERS[qTier(q)].n;
const tierOpts=[['','Chưa xác định'],...TIERS.map(t=>[t.lv,t.n+' ('+t.r+')'])],tierSel=v=>v?TIERS[tierOf(v)].lv:'';
{const o=new Map(TOPICS.map((t,i)=>[t.id,i])),first=BANK[0];BANK.sort((a,b)=>(b===first)-(a===first)||o.get(a.topic)-o.get(b.topic)||qTier(a)-qTier(b)||LEVELS.indexOf(a.level)-LEVELS.indexOf(b.level))}
