// Tàu tiếng Anh bản tặng: mỗi số điện thoại chỉ dùng trên 1 máy
const crypto = require('crypto');
const APP = require('./_app.js');
const ADMIN_HASH = 'e48ea2e0587ab47fef1c4bfeb9aef55b:c92ee29b70967c1b6c1480e1f5d6f0de6fd9ac6d310f1103080d3bd480763a55';
const env = end => process.env[Object.keys(process.env).find(k => k.endsWith(end)) || ''];
const URL_ = () => env('KV_REST_API_URL') || env('REDIS_REST_URL');
const TOK_ = () => env('KV_REST_API_TOKEN') || env('REDIS_REST_TOKEN');
const P = 'tau:';
const db = async (...cmd) => {
  const r = await fetch(URL_(), { method: 'POST', headers: { Authorization: 'Bearer ' + TOK_() }, body: JSON.stringify(cmd) });
  const j = await r.json();
  if (!r.ok || j.error) throw new Error('db');
  return j.result;
};
const sha = s => crypto.createHash('sha256').update(s).digest('hex');
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const phoneOf = s => { let p = String(s || '').replace(/\D/g, ''); if (/^84\d{9}$/.test(p)) p = '0' + p.slice(2); return /^0\d{9}$/.test(p) ? p : ''; };
const nameOf = s => { const n = String(s || '').normalize('NFC').trim().replace(/\s+/g, ' '); return /^[\p{L} ]{1,24}$/u.test(n) ? n : ''; };
const cookies = req => Object.fromEntries(String(req.headers.cookie || '').split(/;\s*/).map(x => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
const setC = (res, k, v, days) => res.setHeader('Set-Cookie', `${k}=${v}; Path=/; Max-Age=${days * 86400}; HttpOnly; Secure; SameSite=Lax`);
const user = async p => { const j = await db('HGET', P + 'users', p); return j ? JSON.parse(j) : null; };
const limit = async (k, max, sec) => { const n = await db('INCR', P + 'lim:' + k); if (n === 1) await db('EXPIRE', P + 'lim:' + k, sec); return n > max; };
const ipOf = req => sha(String(req.headers['x-real-ip'] || req.headers['x-forwarded-for'] || '').split(',')[0]).slice(0, 16);
// Trả về người dùng nếu đúng máy đã đăng ký
const session = async req => {
  const [p, t] = String(cookies(req).tau || '').split('.');
  if (!phoneOf(p) || !t) return null;
  const [dev, u] = await Promise.all([db('GET', P + 'dev:' + p), user(p)]);
  return u && !u.lock && dev && dev === sha(t) ? { p, u, t } : null;
};
const isAdmin = async req => { const t = cookies(req).tauql; return !!t && (await db('GET', P + 'adm:' + sha(t))) === '1'; };

const app = (name, boy, id) => {
  let h = APP;
  if (boy) h = h.replace(/([LRMl*]|\(\?!!\|)👧/g, '$1👦').replace(/\|👧\|Con tên/g, '|👦|Con tên').replace("pic('👧')", "pic('👦')")
    .replace("Look at my dress.|Nhìn váy của mình này.", "Look at my hat.|Nhìn mũ của mình này.");
  return h.replaceAll('Minh Châu', () => name).replace('__ID__', id);
};
const page = (title, body, script) => `<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${title}</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;700;800&display=swap"><style>
*{box-sizing:border-box;min-width:0}body{margin:0;background:#ffd02e;color:#1b2559;font:500 18px/1.45 "Baloo 2",system-ui,sans-serif;overflow-x:hidden}main{max-width:520px;margin:auto;padding:24px 16px 48px}
h1{font-size:34px;line-height:1.1;margin:0 0 8px}h2{font-size:23px;margin:26px 0 8px}p{margin:0 0 14px}label{display:block;font-weight:700;margin:12px 0 4px}
input,select{width:100%;font:inherit;font-size:20px;padding:11px 14px;border:3px solid #1b2559;border-radius:16px;background:#fff;color:#1b2559}
button{font:inherit;font-weight:700;border:0;border-radius:16px;padding:10px 14px;min-height:46px;background:#fff;color:#1b2559;box-shadow:inset 0 0 0 3px #1b2559;cursor:pointer}
button:focus-visible,input:focus-visible,select:focus-visible{outline:4px solid #1478c8;outline-offset:2px}button:disabled{opacity:.5}
.go{width:100%;background:#e23b2e;color:#fff;box-shadow:0 5px 0 #a3231a;font-size:22px;margin-top:18px}.msg{font-weight:700;color:#a3231a;min-height:27px;margin:12px 0 0}
.u{background:#fff;border-radius:20px;padding:14px;margin-bottom:12px}.u b{font-size:21px}.u.lock{opacity:.6}.u div{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.u button{font-size:16px}svg.t{width:100%;height:auto;display:block;margin-bottom:12px}[hidden]{display:none!important}
</style></head><body><main>${body}</main><script>{const $=i=>document.getElementById(i),api=async b=>{const r=await fetch('/api/tau',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(b)});return{ok:r.ok,...await r.json().catch(()=>({}))}};${script}}</script></body></html>`;
const TRAIN = '<svg class="t" viewBox="0 0 400 120" aria-hidden="true"><path d="M0 90Q90 40 190 74T400 66V120H0z" fill="#8fd06a"/><path d="M0 108H400" stroke="#6b4a2b" stroke-width="6"/>' + [0, 1, 2].map(i => `<rect x="${30 + i * 78}" y="62" width="70" height="36" rx="7" fill="${['#1478c8', '#7a3db0', '#1c8248'][i]}"/><circle cx="${46 + i * 78}" cy="100" r="9" fill="#1b2559"/><circle cx="${84 + i * 78}" cy="100" r="9" fill="#1b2559"/>`).join('') + '<rect x="264" y="36" width="50" height="62" rx="6" fill="#e23b2e"/><rect x="258" y="28" width="62" height="11" rx="4" fill="#1b2559"/><rect x="274" y="46" width="30" height="24" rx="4" fill="#cdeeff"/><rect x="310" y="58" width="58" height="40" rx="11" fill="#e23b2e"/><rect x="340" y="32" width="14" height="28" fill="#1b2559"/><circle cx="284" cy="101" r="11" fill="#1b2559"/><circle cx="318" cy="101" r="11" fill="#1b2559"/><circle cx="350" cy="101" r="11" fill="#1b2559"/><circle cx="348" cy="18" r="11" fill="#fff"/></svg>';
const LOGIN = page('Tàu tiếng Anh', TRAIN + `<h1>Tàu tiếng Anh</h1><div id="inapp" hidden><p><b>Mở bằng Safari hoặc Chrome nhé!</b></p><p>Bấm dấu ⋯ ở góc màn hình, chọn "Mở bằng trình duyệt". Hoặc chép link rồi dán vào Safari, Chrome.</p><button class="go" id="cp">Chép link</button></div><form id="f"><p>Mỗi số điện thoại dùng trên một máy. Đăng nhập trên đúng máy bé sẽ học nhé!</p><label for="ph">Số điện thoại</label><input id="ph" type="tel" inputmode="tel" autocomplete="tel" required><label for="pin">Mã PIN 6 số</label><input id="pin" type="text" inputmode="numeric" autocomplete="off" maxlength="6" required><button class="go" id="go">Lên tàu</button><p class="msg" id="m" role="alert"></p></form>`,
  `if(/Zalo|FBAN|FBAV|FB_IAB|Instagram|Messenger/i.test(navigator.userAgent)){$('inapp').hidden=false;$('f').hidden=true;$('cp').onclick=async()=>{try{await navigator.clipboard.writeText(location.origin+'/tau');$('cp').textContent='Đã chép link'}catch{$('cp').textContent=location.origin+'/tau'}}}
$('f').onsubmit=async e=>{e.preventDefault();$('go').disabled=true;$('m').textContent='';let r;try{r=await api({op:'login',phone:$('ph').value,pin:$('pin').value})}catch{r={msg:'Mạng đang lỗi, thử lại nhé.'}}if(r.ok)location.reload();else{$('m').textContent=r.msg||'Có lỗi, thử lại nhé.';$('go').disabled=false}}`);
const ADMIN_IN = page('Quản lý tàu tiếng Anh', `<h1>Quản lý người dùng</h1><form id="f"><label for="c">Mã quản lý</label><input id="c" type="password" autocomplete="current-password" required><button class="go">Vào</button><p class="msg" id="m" role="alert"></p></form>`,
  `$('f').onsubmit=async e=>{e.preventDefault();const r=await api({op:'admin',code:$('c').value});if(r.ok)location.reload();else $('m').textContent=r.msg||'Có lỗi, thử lại nhé.'}`);
const ADMIN = page('Quản lý tàu tiếng Anh', `<h1>Tặng tàu cho bé</h1><form id="f"><label for="n">Tên bé</label><input id="n" maxlength="24" placeholder="Hoài An" required><label for="g">Bé là</label><select id="g"><option value="0">Bé gái</option><option value="1">Bé trai</option></select><label for="ph">Số điện thoại phụ huynh</label><input id="ph" type="tel" inputmode="tel" required><button class="go" id="add">Thêm bé</button><p class="msg" id="m" role="alert"></p></form><h2 id="h"></h2><div id="l"></div>`,
  `let L=[];const el=(t,x)=>{const e=document.createElement(t);if(x)e.textContent=x;return e};
const text=u=>'Tặng bé '+u.name+' app Tàu tiếng Anh!\\nMở link: '+location.origin+'/tau\\nSố điện thoại: '+u.phone+'\\nMã PIN: '+u.pin+'\\nNhớ mở bằng Safari hoặc Chrome, trên đúng máy bé sẽ học. Mỗi số chỉ dùng trên một máy.';
const draw=()=>{$('h').textContent='Đã tặng '+L.length+' bé';$('l').replaceChildren(...L.map(u=>{const d=el('section');d.className='u'+(u.lock?' lock':'');d.append(el('b',u.name),el('br'),el('span',u.phone+' · PIN '+u.pin),el('br'),el('span',u.lock?'Đang khóa':u.dev?'Đã đăng nhập trên 1 máy':'Chưa đăng nhập'));const w=el('div');
 const bt=(t,f)=>{const b=el('button',t);b.type='button';b.onclick=()=>f(b);w.append(b)};
 bt('Chép tin gửi Zalo',async b=>{try{await navigator.clipboard.writeText(text(u));b.textContent='Đã chép'}catch{let t=d.querySelector('textarea');if(!t){t=el('textarea');t.rows=7;t.style.cssText='width:100%;font:16px sans-serif;margin-top:10px';d.append(t)}t.value=text(u);t.select()}});
 const sure=(t,q,b2)=>bt(t,async b=>{if(b.dataset.q){await api({...b2,phone:u.phone});load()}else{b.dataset.q=1;b.textContent=q;setTimeout(()=>{b.textContent=t;delete b.dataset.q},4000)}});
 if(u.dev)sure('Cho đổi máy','Bấm lần nữa để đổi',{op:'reset'});sure(u.lock?'Mở khóa':'Khóa','Bấm lần nữa',{op:'lock',on:!u.lock});sure('Xóa','Xóa cả tiến độ?',{op:'del'});d.append(w);return d}))};
const load=async()=>{const r=await api({op:'list'});if(!r.ok)return location.reload();L=r.users;draw()};
$('f').onsubmit=async e=>{e.preventDefault();$('add').disabled=true;const r=await api({op:'add',name:$('n').value,boy:$('g').value==='1',phone:$('ph').value});$('add').disabled=false;$('m').textContent=r.ok?'':r.msg||'Có lỗi, thử lại nhé.';if(r.ok){$('f').reset();load()}};load()`);
const NODB = page('Tàu tiếng Anh', TRAIN + '<h1>Tàu sắp khởi hành</h1><p>App đang được chuẩn bị. Quay lại sau nhé!</p>', '');

module.exports = async (req, res) => {
  const html = (h, c = 200) => { res.statusCode = c; res.setHeader('Content-Type', 'text/html; charset=utf-8'); res.end(h); };
  const json = (c, o) => { res.statusCode = c; res.setHeader('Content-Type', 'application/json; charset=utf-8'); res.end(JSON.stringify(o)); };
  res.setHeader('Cache-Control', 'private, no-store'); res.setHeader('X-Frame-Options', 'DENY'); res.setHeader('Referrer-Policy', 'no-referrer');
  const op = new URL(req.url, 'http://x').searchParams.get('op') || (req.query && req.query.op) || '';
  try {
    if (!URL_() || !TOK_()) return req.method === 'GET' ? html(NODB) : json(503, { msg: 'App đang được chuẩn bị.' });
    if (req.method === 'GET') {
      if (op === 'admin') return html(await isAdmin(req) ? ADMIN : ADMIN_IN);
      const s = await session(req);
      if (op === 'load') { if (!s) return json(401, {}); const d = await db('GET', P + 'prog:' + s.p); return json(200, { data: d ? JSON.parse(d) : null }); }
      if (!s) return html(LOGIN);
      setC(res, 'tau', s.p + '.' + s.t, 400);
      return html(app(s.u.name, s.u.boy, s.u.id));
    }
    if (req.method !== 'POST' || !/application\/json/.test(req.headers['content-type'] || '')) return json(405, {});
    const b = req.body && typeof req.body === 'object' ? req.body : {};
    if (b.op === 'save') {
      const s = await session(req); if (!s) return json(401, {});
      const d = JSON.stringify(b.data || null); if (!b.data || typeof b.data !== 'object' || Array.isArray(b.data) || d.length > 200000) return json(400, {});
      await db('SET', P + 'prog:' + s.p, d); return json(200, {});
    }
    if (b.op === 'login') {
      const p = phoneOf(b.phone); if (!p) return json(400, { msg: 'Số điện thoại chưa đúng.' });
      if (await limit('ip:' + ipOf(req), 40, 900) || await limit('ph:' + p, 8, 900)) return json(429, { msg: 'Thử nhiều lần quá. Đợi 15 phút nhé.' });
      const u = await user(p);
      if (!u || sha(String(b.pin || '').trim()) !== sha(u.pin)) return json(403, { msg: 'Số điện thoại hoặc mã PIN chưa đúng.' });
      if (u.lock) return json(403, { msg: 'Số này đang bị khóa. Hãy nhắn người tặng app.' });
      const t = crypto.randomBytes(24).toString('hex');
      if (await db('SET', P + 'dev:' + p, sha(t), 'NX') !== 'OK') {
        const s = await session(req); if (s && s.p === p) return json(200, {});
        return json(403, { msg: 'Số này đã dùng trên máy khác. Muốn đổi máy, hãy nhắn người tặng app.' });
      }
      await db('DEL', P + 'lim:ph:' + p); setC(res, 'tau', p + '.' + t, 400); return json(200, {});
    }
    if (b.op === 'admin') {
      if (await limit('ad:' + ipOf(req), 10, 3600)) return json(429, { msg: 'Thử nhiều lần quá. Đợi 1 giờ nhé.' });
      const [salt, h] = ADMIN_HASH.split(':'), k = crypto.scryptSync(String(b.code || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 40), salt, 32);
      if (!crypto.timingSafeEqual(k, Buffer.from(h, 'hex'))) return json(403, { msg: 'Mã quản lý chưa đúng.' });
      const t = crypto.randomBytes(24).toString('hex'); await db('SET', P + 'adm:' + sha(t), '1', 'EX', 90 * 86400); setC(res, 'tauql', t, 90); return json(200, {});
    }
    if (!await isAdmin(req)) return json(401, { msg: 'Cần đăng nhập lại.' });
    if (b.op === 'list') {
      const a = await db('HGETALL', P + 'users'), U = []; for (let i = 0; i < a.length; i += 2) U.push({ phone: a[i], ...JSON.parse(a[i + 1]) });
      const dev = U.length ? await db('MGET', ...U.map(u => P + 'dev:' + u.phone)) : []; U.forEach((u, i) => { u.dev = !!dev[i]; delete u.id; }); U.sort((x, y) => y.at - x.at);
      return json(200, { users: U });
    }
    const p = phoneOf(b.phone); if (!p) return json(400, { msg: 'Số điện thoại cần đủ 10 số.' });
    if (b.op === 'add') {
      const name = nameOf(b.name); if (!name) return json(400, { msg: 'Tên bé chỉ gồm chữ cái, tối đa 24 chữ.' });
      const u = { name, boy: !!b.boy, pin: String(crypto.randomInt(0, 1e6)).padStart(6, '0'), id: crypto.randomBytes(6).toString('hex'), at: Date.now() };
      return await db('HSETNX', P + 'users', p, JSON.stringify(u)) ? json(200, {}) : json(409, { msg: 'Số này đã có trong danh sách.' });
    }
    const u = await user(p); if (!u) return json(404, { msg: 'Không thấy số này.' });
    if (b.op === 'reset') { await db('DEL', P + 'dev:' + p); return json(200, {}); }
    if (b.op === 'lock') { u.lock = !!b.on; await db('HSET', P + 'users', p, JSON.stringify(u)); return json(200, {}); }
    if (b.op === 'del') { await db('HDEL', P + 'users', p); await db('DEL', P + 'dev:' + p, P + 'prog:' + p); return json(200, {}); }
    return json(400, {});
  } catch (e) {
    return req.method === 'GET' && op !== 'load' ? html(page('Tàu tiếng Anh', TRAIN + '<h1>Tàu tạm nghỉ</h1><p>Mạng hoặc kho dữ liệu đang lỗi. Tải lại trang sau ít phút nhé.</p>', ''), 503) : json(503, { msg: 'Kho dữ liệu đang lỗi, thử lại nhé.' });
  }
};
