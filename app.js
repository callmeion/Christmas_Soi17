const db = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
const $ = s => document.querySelector(s);
const el = (tag, text, cls) => Object.assign(document.createElement(tag), {textContent: text ?? '', className: cls || ''});

let timer;
function toast(text) {
  const m = $('#msg'); m.textContent = text; m.hidden = false;
  clearTimeout(timer); timer = setTimeout(() => m.hidden = true, 3000);
}
function ask(text) {
  return new Promise(done => {
    const d = el('dialog'), row = el('div');
    const no = el('button', 'ยกเลิก', 'ghost'), yes = el('button', 'ยืนยัน', 'red');
    no.onclick = () => d.close(); yes.onclick = () => d.close('yes');
    d.onclose = () => { done(d.returnValue === 'yes'); d.remove(); };
    row.append(no, yes); d.append(el('p', text), row); document.body.append(d); d.showModal();
  });
}
async function getShops() {
  const {data, error} = await db.from('shops').select().order('id');
  if (error) toast('โหลดรายชื่อร้านไม่สำเร็จ ตรวจอินเทอร์เน็ตและ config.js');
  return data;
}
// แสดงหน้าหลังล็อกอิน เมื่อบัญชีมีสิทธิ์ตาม roles
async function requireStaff(roles, start) {
  const check = async () => {
    const {data: role} = await db.rpc('my_role');
    const ok = roles.includes(role);
    $('#login').hidden = ok; $('#app').hidden = !ok;
    if (ok) start();
    return ok;
  };
  $('#login').onsubmit = async e => {
    e.preventDefault();
    const {error} = await db.auth.signInWithPassword({email: $('#email').value, password: $('#pass').value});
    if (error) return toast('อีเมลหรือรหัสผ่านไม่ถูกต้อง');
    if (!await check()) toast('บัญชีนี้ไม่มีสิทธิ์ใช้หน้านี้');
  };
  $('#logout').onclick = async () => { await db.auth.signOut(); location.reload(); };
  check();
}
function voting(kind, points) {
  let busy = false, shown = '';
  async function load() {
    const shops = await getShops();
    if (!shops || JSON.stringify(shops) === shown) return;
    shown = JSON.stringify(shops);
    $('#shops').replaceChildren(...shops.map((s, i) => {
      const b = el('button', s.name, 'shop');
      b.prepend(el('small', '🎄 ร้านที่ ' + (i + 1)));
      b.onclick = () => vote(s);
      return b;
    }));
    if (!shops.length) $('#shops').textContent = 'ยังไม่มีร้านค้า ให้แอดมินเพิ่มชื่อร้านก่อน';
  }
  async function vote(s) {
    if (busy) return;
    busy = true;
    if (await ask(`ให้ ${points} คะแนน ร้าน “${s.name}” ใช่ไหม`)) {
      const {error} = await db.from('votes').insert({shop_id: s.id, kind, points});
      toast(error ? 'บันทึกไม่สำเร็จ กรุณาลองใหม่' : `ให้ ${points} คะแนนแล้ว ขอบคุณค่ะ 🎁`);
      if (!error) await new Promise(r => setTimeout(r, 2500)); // กันกดซ้ำ
    }
    busy = false;
  }
  load(); setInterval(load, 20000);
}
