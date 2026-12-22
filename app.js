'use strict';
/* ============ Utilidades ============ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const num = v => { const n = parseFloat(String(v).replace(',', '.')); return isNaN(n) ? 0 : n; };
const dkey = d => { d = new Date(d); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const fmtDate = d => new Date(d).toLocaleDateString('es', { day: '2-digit', month: 'short', year: 'numeric' });
const fmtTime = d => new Date(d).toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' });
const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

const ICONS = {
  home: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
  box: '<path d="M21 16V8l-9-5-9 5v8l9 5 9-5z"/><path d="M3.3 7L12 12l8.7-5M12 22V12"/>',
  cart: '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>', x: '<path d="M18 6L6 18M6 6l12 12"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="M21 21l-4.3-4.3"/>',
  trash: '<path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/>',
  camera: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
  gem: '<path d="M6 3h12l4 6-10 13L2 9z"/><path d="M11 3L8 9l4 13 4-13-3-6M2 9h20"/>',
  alert: '<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01"/>',
  trend: '<path d="M23 6l-9.5 9.5-5-5L1 18"/><path d="M17 6h6v6"/>',
  dollar: '<path d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
  print: '<path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v8H6z"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>'
};
const ic = (n, c = '') => `<svg class="ico ${c}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ''}</svg>`;

/* ============ Datos ============ */
const KEY = 'bisuteria-v1';
const CATS = ['Aretes', 'Collares', 'Pulseras', 'Anillos', 'Cadenas', 'Dijes', 'Sets', 'Insumos', 'Otros'];
const METHODS = ['Efectivo', 'Transferencia / QR', 'Tarjeta', 'Otro'];
const fresh = () => ({ products: [], customers: [], sales: [], movements: [], settings: { store: 'Mi Bisutería', currency: 'Bs', seq: 0, saleSeq: 0 } });
let S = (() => { try { const d = JSON.parse(localStorage.getItem(KEY)); if (d && d.products) { d.settings = { ...fresh().settings, ...d.settings }; return d; } } catch { } return fresh(); })();
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { toast('Almacenamiento lleno: exporta un respaldo o quita imágenes', 'err'); } }
const money = n => `${S.settings.currency} ${(+n || 0).toLocaleString('es', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const P = id => S.products.find(p => p.id === id);
const C = id => S.customers.find(c => c.id === id);
const liveSales = () => S.sales.filter(s => !s.voided);
const nextSku = () => { S.settings.seq++; return 'BIS-' + String(S.settings.seq).padStart(4, '0'); };
const status = p => p.stock <= 0 ? ['out', 'Agotado'] : p.stock <= p.min ? ['low', 'Stock bajo'] : ['ok', 'En stock'];
const thumb = (p, cls = '') => `<div class="thumb ${cls}">${p && p.img ? `<img src="${p.img}" alt="">` : ic('gem')}</div>`;
function move(pid, type, qty, note) { S.movements.unshift({ id: uid(), pid, date: new Date().toISOString(), type, qty, note: note || '' }); S.movements.length = Math.min(S.movements.length, 2000); }

/* ============ UI base ============ */
function toast(msg, kind = '') {
  const t = document.createElement('div'); t.className = 'toast ' + kind; t.textContent = msg;
  $('#toasts').append(t); setTimeout(() => t.remove(), 2800);
}
function openModal(html, cls = '') {
  const o = $('#overlay');
  o.innerHTML = `<div class="modal ${cls}" role="dialog" aria-modal="true">${html}</div>`; o.hidden = false;
  o.onmousedown = e => { if (e.target === o) closeModal(); };
  const f = $('input:not([type=file]):not([type=checkbox]),textarea', o); if (f && innerWidth > 860) f.focus();
  return o;
}
function closeModal() { const o = $('#overlay'); o.hidden = true; o.innerHTML = ''; }
const mhead = t => `<div class="mh"><h2>${t}</h2><button class="x" data-close aria-label="Cerrar">${ic('x')}</button></div>`;
document.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#overlay').hidden) closeModal(); });
function confirmBox(msg, label, fn) {
  const o = openModal(`${mhead('Confirmar')}<div class="mb"><p>${esc(msg)}</p><div class="mf"><button class="btn" data-close>Cancelar</button><button class="btn pri" id="cok">${esc(label)}</button></div></div>`, 'sm');
  $('#cok', o).onclick = () => { closeModal(); fn(); };
}
function downscale(file, max = 420) {
  return new Promise((res, rej) => {
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement('canvas');
      c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url); res(c.toDataURL('image/jpeg', .78));
    };
    img.onerror = rej; img.src = url;
  });
}

/* ============ Navegación ============ */
const ROUTES = [
  { id: 'inicio', t: 'Inicio', i: 'home', v: vDash },
  { id: 'inventario', t: 'Inventario', i: 'box', v: vInv },
  { id: 'vender', t: 'Vender', i: 'cart', v: vPos },
  { id: 'ventas', t: 'Ventas', i: 'list', v: vSales },
  { id: 'clientes', t: 'Clientes', i: 'users', v: vCust },
  { id: 'ajustes', t: 'Ajustes', i: 'gear', v: vSet, hideTab: true }
];
let route = ROUTES[0];
function shell() {
  $('#side').innerHTML = `<div class="brand"><div class="logo">${ic('gem')}</div><div><b>${esc(S.settings.store)}</b><span>Inventario y ventas</span></div></div>
    <nav class="nav">${ROUTES.map(r => `<a href="#${r.id}" data-r="${r.id}">${ic(r.i)}${r.t}</a>`).join('')}</nav>
    <div class="foot" id="instwrap"></div>`;
  $('#tabbar').innerHTML = ROUTES.filter(r => !r.hideTab).map(r => `<a href="#${r.id}" data-r="${r.id}">${ic(r.i)}<span>${r.t}</span></a>`).join('');
}
function render() {
  const id = location.hash.slice(1) || 'inicio';
  route = ROUTES.find(r => r.id === id) || ROUTES[0];
  $$('[data-r]').forEach(a => a.classList.toggle('on', a.dataset.r === route.id));
  $('#top').innerHTML = `<div><h1>${route.t}</h1><div class="sub" id="sub"></div></div><div class="sp"></div><span id="topact"></span>
    <a class="btn icon" href="#ajustes" aria-label="Ajustes" title="Ajustes">${ic('gear')}</a>`;
  document.title = route.t + ' · ' + S.settings.store;
  cart.open = false;
  route.v();
  $('#main').scrollTop = 0;
}
addEventListener('hashchange', render);
const setSub = t => { const e = $('#sub'); if (e) e.textContent = t; };
const topAct = h => { $('#topact').innerHTML = h; };

/* ============ Inicio ============ */
function vDash() {
  const today = dkey(new Date()), month = today.slice(0, 7);
  const ls = liveSales();
  const sum = f => ls.filter(f).reduce((a, s) => a + s.total, 0);
  const profit = f => ls.filter(f).reduce((a, s) => a + s.total - s.items.reduce((x, i) => x + i.cost * i.qty, 0), 0);
  const invVal = S.products.reduce((a, p) => a + p.cost * p.stock, 0);
  const low = S.products.filter(p => p.stock <= p.min).sort((a, b) => a.stock - b.stock);
  const days = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); return d; });
  const vals = days.map(d => sum(s => dkey(s.date) === dkey(d)));
  const mx = Math.max(...vals, 1);
  setSub(new Date().toLocaleDateString('es', { weekday: 'long', day: 'numeric', month: 'long' }));
  $('#main').innerHTML = `
  ${!S.products.length ? `<div class="card" style="margin-bottom:14px;display:flex;gap:14px;align-items:center;flex-wrap:wrap"><div class="grow"><h3 style="margin:0 0 4px">¡Bienvenida! 👋</h3><span class="muted">Empieza agregando tus productos, o carga datos de ejemplo para probar la app.</span></div><button class="btn" id="demo">Cargar ejemplo</button><a class="btn pri" href="#inventario">${ic('plus')}Agregar producto</a></div>` : ''}
  <div class="grid4">
    <div class="card kpi"><div class="badge">${ic('dollar')}</div><div><small>Ventas de hoy</small><b>${money(sum(s => dkey(s.date) === today))}</b></div></div>
    <div class="card kpi"><div class="badge">${ic('trend')}</div><div><small>Ventas del mes</small><b>${money(sum(s => dkey(s.date).startsWith(month)))}</b></div></div>
    <div class="card kpi"><div class="badge">${ic('gem')}</div><div><small>Ganancia del mes</small><b>${money(profit(s => dkey(s.date).startsWith(month)))}</b></div></div>
    <div class="card kpi"><div class="badge w">${ic('box')}</div><div><small>Valor del inventario</small><b>${money(invVal)}</b></div></div>
  </div>
  <div class="grid2">
    <div class="card"><h3>Ventas · últimos 7 días</h3>
      <div class="bars">${days.map((d, i) => `<div class="bar"><em>${vals[i] ? Math.round(vals[i]) : ''}</em><i class="${vals[i] ? '' : 'z'}" style="height:${Math.max(vals[i] / mx * 100, 2)}%"></i><span>${d.toLocaleDateString('es', { weekday: 'short' }).replace('.', '')}</span></div>`).join('')}</div></div>
    <div class="card"><h3>${ic('alert')} Por reponer <span class="muted small">(${low.length})</span></h3>
      ${low.length ? low.slice(0, 6).map(p => `<div class="list-row click" data-edit="${p.id}">${thumb(p)}<div class="grow" style="min-width:0"><b>${esc(p.name)}</b><div class="small muted">Mínimo ${p.min}</div></div><span class="tag ${status(p)[0]}">${p.stock} uds</span></div>`).join('') : `<div class="empty" style="padding:24px">Todo el inventario está al día ✨</div>`}
    </div>
  </div>
  <div class="card"><h3>Últimas ventas</h3>
    ${ls.length ? ls.slice(0, 6).map(s => `<div class="list-row click" data-sale="${s.id}"><div class="grow"><b>Venta #${s.num}</b><div class="small muted">${fmtDate(s.date)} · ${fmtTime(s.date)} · ${s.items.reduce((a, i) => a + i.qty, 0)} artículos · ${esc(s.method)}</div></div><b>${money(s.total)}</b></div>`).join('') : `<div class="empty" style="padding:24px">Aún no hay ventas registradas</div>`}
  </div>`;
  const d = $('#demo'); if (d) d.onclick = () => { loadDemo(); render(); toast('Datos de ejemplo cargados', 'ok'); };
  $$('[data-edit]').forEach(e => e.onclick = () => prodModal(e.dataset.edit));
  $$('[data-sale]').forEach(e => e.onclick = () => saleModal(e.dataset.sale));
}

/* ============ Inventario ============ */
const inv = { q: '', cat: '', st: '' };
function vInv() {
  setSub(`${S.products.length} productos`);
  topAct(`<button class="btn pri" id="newp">${ic('plus')}<span>Nuevo producto</span></button>`);
  $('#main').innerHTML = `
    <div class="toolbar"><div class="search">${ic('search')}<input class="inp" id="q" placeholder="Buscar por nombre, código o material" value="${esc(inv.q)}"></div>
      <select class="inp" id="st" style="width:auto"><option value="">Todo el stock</option><option value="low">Stock bajo</option><option value="out">Agotados</option></select></div>
    <div class="chips" id="cats" style="margin-bottom:14px"></div>
    <div class="table" id="tbl"></div>`;
  $('#st').value = inv.st;
  $('#q').oninput = e => { inv.q = e.target.value; invFill(); };
  $('#st').onchange = e => { inv.st = e.target.value; invFill(); };
  $('#newp').onclick = () => prodModal();
  invFill();
}
function invFill() {
  const cats = [...new Set([...CATS, ...S.products.map(p => p.category)])].filter(c => S.products.some(p => p.category === c));
  $('#cats').innerHTML = ['', ...cats].map(c => `<button class="chip ${inv.cat === c ? 'on' : ''}" data-c="${esc(c)}">${c || 'Todas'}</button>`).join('');
  $$('#cats .chip').forEach(b => b.onclick = () => { inv.cat = b.dataset.c; invFill(); });
  const q = norm(inv.q);
  const rows = S.products.filter(p => (!inv.cat || p.category === inv.cat) &&
    (!inv.st || (inv.st === 'out' ? p.stock <= 0 : p.stock <= p.min)) &&
    (!q || norm(p.name + ' ' + p.sku + ' ' + p.material).includes(q))).sort((a, b) => a.name.localeCompare(b.name, 'es'));
  $('#tbl').innerHTML = !rows.length
    ? `<div class="empty">${ic('box')}<div>${S.products.length ? 'Sin resultados' : 'Aún no tienes productos. Toca “Nuevo producto”.'}</div></div>`
    : `<div class="trow th"><span>Producto</span><span>Categoría</span><span>Stock</span><span>Precio</span><span>Estado</span></div>` +
    rows.map(p => `<div class="trow" data-id="${p.id}"><div class="pn">${thumb(p)}<div><b>${esc(p.name)}</b><small class="muted">${esc(p.sku)}${p.material ? ' · ' + esc(p.material) : ''}</small></div></div>
      <span class="c-cat muted">${esc(p.category)}</span><span class="c-stock"><b>${p.stock}</b> uds</span><span class="c-price">${money(p.price)}</span><span class="c-st"><span class="tag ${status(p)[0]}">${status(p)[1]}</span></span></div>`).join('');
  $$('#tbl .trow[data-id]').forEach(r => r.onclick = () => prodModal(r.dataset.id));
}
function prodModal(id) {
  const p = id ? P(id) : null;
  let img = p ? p.img : '';
  const o = openModal(`${mhead(p ? 'Producto' : 'Nuevo producto')}<div class="mb">
    <div class="pimg"><div id="pv">${thumb({ img }, 'lg')}</div>
      <div class="grow"><label class="btn sm">${ic('camera')}Foto<input type="file" id="pf" accept="image/*" hidden></label> <button class="btn sm danger ${img ? '' : 'hide'}" id="prm" type="button">Quitar</button>
      <div class="field" style="margin-top:12px"><label>Nombre *</label><input class="inp" id="pn" value="${esc(p?.name)}" placeholder="Ej. Aretes de perla"></div></div></div>
    <div class="frm" style="margin-top:12px">
      <div class="field"><label>Código</label><input class="inp" id="ps" value="${esc(p?.sku || '')}" placeholder="Automático"></div>
      <div class="field"><label>Categoría</label><select class="inp" id="pc">${CATS.map(c => `<option ${p?.category === c ? 'selected' : ''}>${c}</option>`).join('')}</select></div>
      <div class="field"><label>Material</label><input class="inp" id="pm" value="${esc(p?.material)}" placeholder="Acero, plata 925, chapa…"></div>
      <div class="field"><label>Stock mínimo (alerta)</label><input class="inp" id="pmin" type="number" min="0" inputmode="numeric" value="${p ? p.min : 3}"></div>
      <div class="field"><label>Costo (${esc(S.settings.currency)})</label><input class="inp" id="pco" type="number" min="0" step="0.01" inputmode="decimal" value="${p ? p.cost : ''}"></div>
      <div class="field"><label>Precio de venta (${esc(S.settings.currency)}) *</label><input class="inp" id="ppr" type="number" min="0" step="0.01" inputmode="decimal" value="${p ? p.price : ''}"></div>
      ${p ? '' : `<div class="field"><label>Stock inicial</label><input class="inp" id="pst" type="number" min="0" inputmode="numeric" value="0"></div>`}
      <div class="field full"><label>Descripción / notas</label><textarea class="inp" id="pd">${esc(p?.desc)}</textarea></div>
    </div>
    ${p ? `<div class="sec">Nueva compra · reponer stock</div><div class="box"><div class="frm">
      <div class="field"><label>Cantidad</label><input class="inp" id="rq" type="number" min="1" inputmode="numeric" placeholder="0"></div>
      <div class="field"><label>Costo unitario (opcional)</label><input class="inp" id="rc" type="number" min="0" step="0.01" inputmode="decimal" placeholder="${p.cost}"></div>
      <div class="field full"><button class="btn" id="radd" type="button">${ic('plus')}Registrar entrada · stock actual ${p.stock}</button></div></div></div>` : ''}
    <div class="mf">${p ? `<button class="btn danger" id="pdel">${ic('trash')}Eliminar</button>` : ''}<span class="sp"></span><button class="btn" data-close>Cancelar</button><button class="btn pri" id="psave">Guardar</button></div></div>`);
  const pv = () => { $('#pv', o).innerHTML = thumb({ img }, 'lg'); $('#prm', o).classList.toggle('hide', !img); };
  $('#pf', o).onchange = async e => { const f = e.target.files[0]; if (f) { try { img = await downscale(f); pv(); } catch { toast('No se pudo leer la imagen', 'err'); } } };
  $('#prm', o).onclick = () => { img = ''; pv(); };
  $('#psave', o).onclick = () => {
    const name = $('#pn', o).value.trim(), price = num($('#ppr', o).value);
    if (!name) return toast('Escribe el nombre del producto', 'err');
    if (price <= 0) return toast('Indica el precio de venta', 'err');
    const d = { name, sku: $('#ps', o).value.trim(), category: $('#pc', o).value, material: $('#pm', o).value.trim(), min: Math.max(0, Math.round(num($('#pmin', o).value))), cost: num($('#pco', o).value), price, desc: $('#pd', o).value.trim(), img };
    if (d.sku && S.products.some(x => x.sku.toLowerCase() === d.sku.toLowerCase() && x.id !== id)) return toast('Ese código ya existe', 'err');
    if (p) Object.assign(p, d, { sku: d.sku || p.sku });
    else { const st = Math.max(0, Math.round(num($('#pst', o).value))); const np = { id: uid(), ...d, sku: d.sku || nextSku(), stock: st, created: new Date().toISOString() }; S.products.push(np); if (st) move(np.id, 'entrada', st, 'Stock inicial'); }
    save(); closeModal(); render(); toast('Producto guardado', 'ok');
  };
  if (p) {
    $('#radd', o).onclick = () => {
      const q = Math.round(num($('#rq', o).value)), c = num($('#rc', o).value);
      if (q < 1) return toast('Indica la cantidad', 'err');
      p.stock += q; if (c > 0) p.cost = c; move(p.id, 'entrada', q, 'Compra'); save(); closeModal(); render(); toast(`+${q} unidades de ${p.name}`, 'ok');
    };
    $('#pdel', o).onclick = () => confirmBox(`¿Eliminar “${p.name}”? Las ventas pasadas se conservan.`, 'Eliminar', () => { S.products = S.products.filter(x => x.id !== id); save(); render(); toast('Producto eliminado'); });
  }
}

/* ============ Vender (POS) ============ */
const cart = { lines: [], disc: 0, method: METHODS[0], cust: '', note: '', q: '', cat: '', open: false };
const cartCount = () => cart.lines.reduce((a, l) => a + l.qty, 0);
const cartSub = () => cart.lines.reduce((a, l) => a + l.qty * (P(l.pid)?.price || 0), 0);
function vPos() {
  setSub('Toca un producto para agregarlo'); topAct('');
  $('#main').innerHTML = `<div class="pos"><div>
      <div class="toolbar"><div class="search">${ic('search')}<input class="inp" id="q" placeholder="Buscar producto o código" value="${esc(cart.q)}"></div></div>
      <div class="chips" id="cats" style="margin-bottom:14px"></div><div class="pgrid" id="pg"></div></div>
    <aside class="card cart" id="cart"></aside></div>
    <button class="cartbar" id="cbar"></button>`;
  $('#q').oninput = e => { cart.q = e.target.value; posGrid(); };
  $('#cbar').onclick = () => { cart.open = true; posCart(); };
  posGrid(); posCart();
}
function posGrid() {
  const cats = [...new Set(S.products.map(p => p.category))];
  $('#cats').innerHTML = ['', ...cats].map(c => `<button class="chip ${cart.cat === c ? 'on' : ''}" data-c="${esc(c)}">${c || 'Todas'}</button>`).join('');
  $$('#cats .chip').forEach(b => b.onclick = () => { cart.cat = b.dataset.c; posGrid(); });
  const q = norm(cart.q);
  const rows = S.products.filter(p => (!cart.cat || p.category === cart.cat) && (!q || norm(p.name + ' ' + p.sku + ' ' + p.material).includes(q))).sort((a, b) => a.name.localeCompare(b.name, 'es'));
  $('#pg').innerHTML = rows.length ? rows.map(p => { const l = cart.lines.find(x => x.pid === p.id); return `<button class="pcard ${p.stock <= 0 ? 'out' : ''}" data-id="${p.id}">${l ? `<span class="qb">${l.qty}</span>` : ''}${thumb(p)}<b>${esc(p.name)}</b><span class="pr"><strong>${money(p.price)}</strong><span class="muted">${p.stock} uds</span></span></button>`; }).join('')
    : `<div class="empty" style="grid-column:1/-1">${S.products.length ? 'Sin resultados' : 'Primero agrega productos en Inventario'}</div>`;
  $$('#pg .pcard').forEach(b => b.onclick = () => addLine(b.dataset.id));
}
function addLine(pid, d = 1) {
  const p = P(pid); if (!p) return;
  let l = cart.lines.find(x => x.pid === pid);
  const q = (l ? l.qty : 0) + d;
  if (q > p.stock) return toast(`Solo hay ${p.stock} en stock`, 'err');
  if (q <= 0) cart.lines = cart.lines.filter(x => x.pid !== pid); else if (l) l.qty = q; else cart.lines.push({ pid, qty: 1 });
  posGrid(); posCart();
}
function posCart() {
  const sub = cartSub(), disc = Math.min(Math.max(cart.disc, 0), sub), tot = sub - disc, n = cartCount();
  const cb = $('#cbar'); if (cb) { cb.innerHTML = `<span>${ic('cart')} ${n} artículo${n === 1 ? '' : 's'}</span><span>${money(tot)}</span>`; cb.classList.toggle('hide', !n || cart.open); }
  $('#cart').classList.toggle('open', cart.open);
  $('#cart').innerHTML = `<div style="display:flex;align-items:center;justify-content:space-between"><h3 style="margin:0">Venta actual</h3>
      <span>${cart.lines.length ? `<button class="btn sm" id="cclr">Vaciar</button> ` : ''}<button class="btn sm icon" id="cclose" style="${innerWidth > 860 ? 'display:none' : ''}" aria-label="Cerrar">${ic('x')}</button></span></div>
    <div class="lines">${cart.lines.length ? cart.lines.map(l => { const p = P(l.pid); return `<div class="cl">${thumb(p)}<div class="nm"><b>${esc(p.name)}</b><span class="small muted">${money(p.price)} c/u</span></div>
      <div class="qty"><button data-d="-1" data-id="${l.pid}" aria-label="Menos">${ic('minus')}</button><span>${l.qty}</span><button data-d="1" data-id="${l.pid}" aria-label="Más">${ic('plus')}</button></div></div>`; }).join('') : `<div class="empty" style="padding:26px 0">${ic('cart')}<div>Carrito vacío</div></div>`}</div>
    <div class="frm" style="grid-template-columns:1fr 1fr">
      <div class="field"><label>Descuento (${esc(S.settings.currency)})</label><input class="inp" id="cd" type="number" min="0" step="0.01" inputmode="decimal" value="${cart.disc || ''}" placeholder="0"></div>
      <div class="field"><label>Pago</label><select class="inp" id="cm">${METHODS.map(m => `<option ${cart.method === m ? 'selected' : ''}>${m}</option>`).join('')}</select></div>
      <div class="field full"><label>Cliente (opcional)</label><select class="inp" id="cc"><option value="">Cliente general</option>${S.customers.map(c => `<option value="${c.id}" ${cart.cust === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}</select></div></div>
    <div><div class="sum"><span class="muted">Subtotal</span><span>${money(sub)}</span></div>${disc ? `<div class="sum"><span class="muted">Descuento</span><span>− ${money(disc)}</span></div>` : ''}<div class="sum tot"><span>Total</span><span>${money(tot)}</span></div></div>
    <button class="btn pri" id="cpay" ${n ? '' : 'disabled'} style="padding:13px">Cobrar ${n ? money(tot) : ''}</button>`;
  $$('#cart .qty button').forEach(b => b.onclick = () => addLine(b.dataset.id, +b.dataset.d));
  const clr = $('#cclr'); if (clr) clr.onclick = () => { cart.lines = []; cart.disc = 0; posGrid(); posCart(); };
  $('#cclose').onclick = () => { cart.open = false; posCart(); };
  $('#cd').onchange = e => { cart.disc = Math.max(0, num(e.target.value)); posCart(); };
  $('#cm').onchange = e => cart.method = e.target.value;
  $('#cc').onchange = e => cart.cust = e.target.value;
  $('#cpay').onclick = checkout;
}
function checkout() {
  for (const l of cart.lines) { const p = P(l.pid); if (!p || l.qty > p.stock) return toast(`Stock insuficiente: ${p ? p.name : 'producto eliminado'}`, 'err'); }
  const sub = cartSub(), disc = Math.min(Math.max(cart.disc, 0), sub);
  const sale = {
    id: uid(), num: ++S.settings.saleSeq, date: new Date().toISOString(), subtotal: sub, discount: disc, total: sub - disc, method: cart.method, customer: cart.cust, note: '',
    items: cart.lines.map(l => { const p = P(l.pid); return { pid: p.id, name: p.name, sku: p.sku, qty: l.qty, price: p.price, cost: p.cost }; })
  };
  sale.items.forEach(i => { P(i.pid).stock -= i.qty; move(i.pid, 'venta', -i.qty, 'Venta #' + sale.num); });
  S.sales.unshift(sale); save();
  Object.assign(cart, { lines: [], disc: 0, note: '', open: false });
  vPos(); saleModal(sale.id, true);
}

/* ============ Ventas ============ */
const sf = { range: '7' };
function vSales() {
  setSub('Historial'); topAct('');
  $('#main').innerHTML = `<div class="chips" style="margin-bottom:14px">${[['0', 'Hoy'], ['7', '7 días'], ['30', '30 días'], ['all', 'Todo']].map(([v, t]) => `<button class="chip ${sf.range === v ? 'on' : ''}" data-v="${v}">${t}</button>`).join('')}</div><div id="sl"></div>`;
  $$('.chip').forEach(b => b.onclick = () => { sf.range = b.dataset.v; vSales(); });
  const from = sf.range === 'all' ? 0 : (() => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - +sf.range); return d.getTime(); })();
  const rows = S.sales.filter(s => +new Date(s.date) >= from);
  const ok = rows.filter(s => !s.voided), tot = ok.reduce((a, s) => a + s.total, 0), gain = ok.reduce((a, s) => a + s.total - s.items.reduce((x, i) => x + i.cost * i.qty, 0), 0);
  $('#sl').innerHTML = `<div class="grid4" style="grid-template-columns:repeat(3,1fr)"><div class="card kpi"><div><small>Ventas</small><b>${ok.length}</b></div></div><div class="card kpi"><div><small>Total vendido</small><b>${money(tot)}</b></div></div><div class="card kpi"><div><small>Ganancia</small><b>${money(gain)}</b></div></div></div>
    <div class="card">${rows.length ? rows.map(s => `<div class="list-row click" data-id="${s.id}"><div class="grow" style="min-width:0"><b>Venta #${s.num} ${s.voided ? '<span class="tag void">Anulada</span>' : ''}</b><div class="small muted">${fmtDate(s.date)} · ${fmtTime(s.date)} · ${esc(s.method)}${s.customer && C(s.customer) ? ' · ' + esc(C(s.customer).name) : ''}</div></div><b style="${s.voided ? 'text-decoration:line-through;color:var(--muted)' : ''}">${money(s.total)}</b></div>`).join('') : `<div class="empty">${ic('list')}<div>No hay ventas en este periodo</div></div>`}</div>`;
  $$('#sl [data-id]').forEach(r => r.onclick = () => saleModal(r.dataset.id));
}
function saleModal(id, fresh = false) {
  const s = S.sales.find(x => x.id === id); if (!s) return;
  const c = C(s.customer);
  const o = openModal(`${mhead(fresh ? '✓ Venta registrada' : 'Venta #' + s.num)}<div class="mb"><div class="receipt">
    <div style="text-align:center"><b>${esc(S.settings.store)}</b><br>Venta #${s.num}${s.voided ? ' — ANULADA' : ''}<br>${fmtDate(s.date)} ${fmtTime(s.date)}</div><hr>
    ${s.items.map(i => `<div class="rl"><span>${i.qty} × ${esc(i.name)}</span><span>${money(i.qty * i.price)}</span></div>`).join('')}<hr>
    <div class="rl"><span>Subtotal</span><span>${money(s.subtotal)}</span></div>${s.discount ? `<div class="rl"><span>Descuento</span><span>− ${money(s.discount)}</span></div>` : ''}
    <div class="rl" style="font-size:16px"><b>TOTAL</b><b>${money(s.total)}</b></div><hr>
    <div class="rl"><span>Pago</span><span>${esc(s.method)}</span></div>${c ? `<div class="rl"><span>Cliente</span><span>${esc(c.name)}</span></div>` : ''}
    <div style="text-align:center;margin-top:10px">¡Gracias por tu compra!</div></div>
    <div class="mf">${!s.voided ? `<button class="btn danger" id="void">Anular venta</button>` : ''}<span class="sp"></span><button class="btn" id="prt">${ic('print')}Imprimir</button><button class="btn pri" data-close>${fresh ? 'Nueva venta' : 'Cerrar'}</button></div></div>`, 'sm');
  $('#prt', o).onclick = () => print();
  const v = $('#void', o);
  if (v) v.onclick = () => confirmBox(`¿Anular la venta #${s.num}? El stock de los productos se devolverá al inventario.`, 'Anular', () => {
    s.voided = true; s.items.forEach(i => { const p = P(i.pid); if (p) { p.stock += i.qty; move(p.id, 'anulación', i.qty, 'Venta #' + s.num + ' anulada'); } });
    save(); render(); toast('Venta anulada'); });
}

/* ============ Clientes ============ */
function vCust() {
  setSub(`${S.customers.length} clientes`);
  topAct(`<button class="btn pri" id="newc">${ic('plus')}<span>Nuevo cliente</span></button>`);
  const spent = id => liveSales().filter(s => s.customer === id).reduce((a, s) => a + s.total, 0);
  $('#main').innerHTML = `<div class="card">${S.customers.length ? [...S.customers].sort((a, b) => a.name.localeCompare(b.name, 'es')).map(c => `<div class="list-row click" data-id="${c.id}"><div class="thumb" style="border-radius:50%">${esc(c.name[0].toUpperCase())}</div><div class="grow" style="min-width:0"><b>${esc(c.name)}</b><div class="small muted">${esc(c.phone || 'Sin teléfono')}</div></div><div class="right"><b>${money(spent(c.id))}</b><div class="small muted">${liveSales().filter(s => s.customer === c.id).length} compras</div></div></div>`).join('') : `<div class="empty">${ic('users')}<div>Registra a tus clientes frecuentes para asociarlos a sus compras</div></div>`}</div>`;
  $('#newc').onclick = () => custModal();
  $$('[data-id]').forEach(r => r.onclick = () => custModal(r.dataset.id));
}
function custModal(id) {
  const c = id ? C(id) : null;
  const o = openModal(`${mhead(c ? 'Cliente' : 'Nuevo cliente')}<div class="mb"><div class="frm">
    <div class="field full"><label>Nombre *</label><input class="inp" id="cn" value="${esc(c?.name)}"></div>
    <div class="field full"><label>Teléfono / WhatsApp</label><input class="inp" id="cp" type="tel" value="${esc(c?.phone)}"></div>
    <div class="field full"><label>Notas</label><textarea class="inp" id="cx">${esc(c?.notes)}</textarea></div></div>
    <div class="mf">${c ? `<button class="btn danger" id="cdel">${ic('trash')}Eliminar</button>` : ''}<span class="sp"></span><button class="btn" data-close>Cancelar</button><button class="btn pri" id="csave">Guardar</button></div></div>`, 'sm');
  $('#csave', o).onclick = () => {
    const name = $('#cn', o).value.trim(); if (!name) return toast('Escribe el nombre', 'err');
    const d = { name, phone: $('#cp', o).value.trim(), notes: $('#cx', o).value.trim() };
    if (c) Object.assign(c, d); else S.customers.push({ id: uid(), ...d });
    save(); closeModal(); render(); toast('Cliente guardado', 'ok');
  };
  if (c) $('#cdel', o).onclick = () => confirmBox(`¿Eliminar a ${c.name}?`, 'Eliminar', () => { S.customers = S.customers.filter(x => x.id !== id); S.sales.forEach(s => { if (s.customer === id) s.customer = ''; }); save(); render(); });
}

/* ============ Ajustes ============ */
let deferredInstall = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredInstall = e; if ($('#instbtn')) $('#instbtn').classList.remove('hide'); });
function vSet() {
  setSub('Tienda y datos'); topAct('');
  $('#main').innerHTML = `<div class="card" style="max-width:640px;margin-bottom:14px"><h3>Tienda</h3><div class="frm">
      <div class="field"><label>Nombre del negocio</label><input class="inp" id="sn" value="${esc(S.settings.store)}"></div>
      <div class="field"><label>Moneda (símbolo)</label><input class="inp" id="sc" value="${esc(S.settings.currency)}" maxlength="5"></div></div>
      <div class="mf"><button class="btn pri" id="ssave">Guardar</button></div></div>
    <div class="card" style="max-width:640px;margin-bottom:14px"><h3>Respaldo de datos</h3>
      <p class="muted small" style="margin-top:0">Tus datos se guardan solo en este dispositivo. Descarga un respaldo con frecuencia, y úsalo para pasar la información a otro teléfono o computador.</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" id="exp">${ic('download')}Exportar respaldo</button><label class="btn">${ic('upload')}Importar respaldo<input type="file" id="imp" accept="application/json" hidden></label><button class="btn" id="expcsv">${ic('download')}Inventario (CSV)</button></div></div>
    <div class="card" style="max-width:640px;margin-bottom:14px"><h3>Aplicación</h3><div style="display:flex;gap:10px;flex-wrap:wrap">
      <button class="btn pri ${deferredInstall ? '' : 'hide'}" id="instbtn">Instalar la app</button>
      <button class="btn" id="demo2">Cargar datos de ejemplo</button><button class="btn danger" id="reset">Borrar todos los datos</button></div>
      <p class="muted small" id="insthelp" style="margin-bottom:0">Para instalarla: en el navegador usa “Instalar app” / “Agregar a pantalla de inicio”.</p></div>`;
  $('#ssave').onclick = () => { S.settings.store = $('#sn').value.trim() || 'Mi Bisutería'; S.settings.currency = $('#sc').value.trim() || 'Bs'; save(); shell(); render(); toast('Guardado', 'ok'); };
  $('#exp').onclick = () => dl(`respaldo-bisuteria-${dkey(new Date())}.json`, JSON.stringify(S), 'application/json');
  $('#expcsv').onclick = () => dl('inventario.csv', '﻿Código;Nombre;Categoría;Material;Costo;Precio;Stock;Mínimo\n' + S.products.map(p => [p.sku, p.name, p.category, p.material, p.cost, p.price, p.stock, p.min].map(v => `"${String(v ?? '').replace(/"/g, '""')}"`).join(';')).join('\n'), 'text/csv');
  $('#imp').onchange = e => { const f = e.target.files[0]; if (!f) return; f.text().then(t => { try { const d = JSON.parse(t); if (!Array.isArray(d.products)) throw 0; confirmBox('Esto reemplazará los datos actuales por los del respaldo.', 'Importar', () => { S = { ...fresh(), ...d, settings: { ...fresh().settings, ...d.settings } }; save(); shell(); render(); toast('Respaldo importado', 'ok'); }); } catch { toast('Archivo no válido', 'err'); } }); };
  $('#instbtn').onclick = async () => { if (!deferredInstall) return; deferredInstall.prompt(); await deferredInstall.userChoice; deferredInstall = null; $('#instbtn').classList.add('hide'); };
  $('#demo2').onclick = () => confirmBox('Se agregarán productos de ejemplo al inventario actual.', 'Agregar', () => { loadDemo(); render(); toast('Datos de ejemplo cargados', 'ok'); });
  $('#reset').onclick = () => confirmBox('Se borrarán productos, ventas y clientes de este dispositivo. No se puede deshacer.', 'Borrar todo', () => { S = fresh(); save(); shell(); render(); toast('Datos borrados'); });
}
function dl(name, text, type) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); }
function loadDemo() {
  [['Aretes de perla', 'Aretes', 'Acero inoxidable', 4, 18, 12], ['Argollas doradas', 'Aretes', 'Chapa de oro', 6, 25, 8], ['Collar corazón', 'Collares', 'Plata 925', 14, 55, 5], ['Gargantilla luna', 'Collares', 'Acero', 7, 32, 2],
  ['Pulsera de dijes', 'Pulseras', 'Acero', 9, 38, 10], ['Pulsera hilo rojo', 'Pulseras', 'Hilo y acero', 2, 10, 20], ['Anillo ajustable', 'Anillos', 'Plata 925', 11, 40, 6], ['Cadena eslabones', 'Cadenas', 'Chapa de oro', 12, 45, 3],
  ['Dije estrella', 'Dijes', 'Acero', 3, 12, 15], ['Set perlas (collar + aretes)', 'Sets', 'Perla cultivada', 28, 95, 4]].forEach(([name, category, material, cost, price, stock]) => {
    const p = { id: uid(), name, sku: nextSku(), category, material, cost, price, stock, min: 3, desc: '', img: '', created: new Date().toISOString() }; S.products.push(p); move(p.id, 'entrada', stock, 'Stock inicial');
  });
  save();
}

/* ============ Inicio de la app ============ */
shell(); render();
if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => { }));
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { });
addEventListener('resize', () => { if (route.id === 'vender') posCart(); });
