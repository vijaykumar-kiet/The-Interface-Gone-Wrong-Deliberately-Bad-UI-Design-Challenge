const $ = s => document.querySelector(s);
const KEY = 'ulatbaazi';
let S = { cart: [] };
try { S = JSON.parse(sessionStorage.getItem(KEY)) || S; } catch (e) {}
const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} badge(); };
const rupee = n => '₹' + n.toLocaleString('en-IN');
const byId = id => PRODUCTS.find(p => p.id === +id);
const count = () => S.cart.reduce((n, l) => n + l.qty, 0);
const inCart = id => S.cart.filter(l => l.id === id).reduce((n, l) => n + l.qty, 0);
const badge = () => $('#badge').textContent = count();
const go = h => location.hash = h;

let view = { filter: null, sort: '', query: '' };
let product = {};
let checkout = {};
const freshCheckout = () => ({ instruction: '', note: '', address: '', confirms: 0 });
checkout = freshCheckout();

/* ---------- feedback (deliberately inconsistent) ---------- */
let toastTimer, feedbackTurn = 0;
function toast(msg, place = 'bottom', ms = 3000) {
  const t = $('#toast');
  t.textContent = msg; t.className = 'show ' + place;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.className = '', ms);
}
function modal(html, buttons) {
  const m = $('#modal'), box = m.firstElementChild;
  box.innerHTML = html + '<div class="bar"></div>';
  buttons.forEach(([label, fn, cls]) => {
    const b = document.createElement('button');
    b.textContent = label; b.className = cls || '';
    b.onclick = () => { m.hidden = true; fn && fn(); };
    box.lastElementChild.append(b);
  });
  m.hidden = false;
}
function addToCart(id, qty, size) {
  const p = byId(id), left = p.stock - inCart(id);
  if (left <= 0) return toast(`You already hold all ${p.stock}. We only mention this now.`, 'top');
  const n = Math.min(qty, left);
  const line = S.cart.find(l => l.id === id && l.size === size);
  line ? line.qty += n : S.cart.push({ id, qty: n, size });
  save();
  if (n < qty) return toast(`You asked for ${qty}. We added ${n}. Surprise!`, 'top', 4000);
  const turn = feedbackTurn++ % 3;
  if (turn === 0) toast('Item removed from your worries (and added to cart).', 'top');
  else if (turn === 1) modal('<h3>Something happened.</h3><p>Probably good.</p>', [['Cancel (keeps item)'], ['OK (also keeps item)', null, 'ghost']]);
  else toast('✓', 'bottom', 700);
}

/* ---------- screens ---------- */
function home(app) {
  const cats = ['Electronics', 'Fashion', 'Accessories', 'Home'];
  app.innerHTML = `
  <section class="hero"><h1>Shopping Never Ends.</h1><p>Premium things. Questionable directions.</p>
    <button id="leave">Exit Store</button></section>
  <p class="note">🛒 Your cart misses you. Please don't leave.</p>
  <details><summary>Help &amp; Policies</summary>
    <details><summary>Other Things</summary>
      <details><summary>Not Categories</summary>
        ${cats.map(c => `<details><summary>${c}</summary><p><button class="link" data-cat="${c}">Read terms for ${c}</button></p></details>`).join('')}
      </details></details></details>
  <form class="search"><input id="q" aria-label="Search products" placeholder="Search (yes, it was down here)"><button>Cancel</button></form>`;
  $('#leave').onclick = () => { view = { filter: null, sort: '', query: '' }; go('list'); };
  app.querySelectorAll('[data-cat]').forEach(b => b.onclick = () => { view = { filter: ['category', b.dataset.cat], sort: '', query: '' }; go('list'); });
  app.querySelector('form').onsubmit = e => { e.preventDefault(); view = { filter: null, sort: '', query: $('#q').value.trim() }; go('list'); };
}

const FILTERS = {
  category: { label: 'Colour', options: ['Electronics', 'Fashion', 'Accessories', 'Home'], test: (p, v) => p.category === v },
  price: { label: 'Mood', options: ['Under ₹1,000', '₹1,000 and above'], test: (p, v) => v === 'Under ₹1,000' ? p.price < 1000 : p.price >= 1000 },
  rating: { label: 'Size', options: ['4.5★ and up', '4★ and up'], test: (p, v) => p.rating >= parseFloat(v) }
};
function list(app) {
  let items = PRODUCTS.filter(p => p.name.toLowerCase().includes(view.query.toLowerCase()));
  if (view.filter) items = items.filter(p => FILTERS[view.filter[0]].test(p, view.filter[1]));
  if (view.sort) items.sort((a, b) => a.name.localeCompare(b.name) * (view.sort === 'low' ? 1 : -1));
  app.innerHTML = `<h1>Curated Chaos</h1>
  <div class="bar">${Object.entries(FILTERS).map(([k, f]) => `<select data-f="${k}" aria-label="${f.label}"><option value="">${f.label}</option>${f.options.map(o => `<option ${view.filter && view.filter[0] === k && view.filter[1] === o ? 'selected' : ''}>${o}</option>`).join('')}</select>`).join('')}
    <select id="sort" aria-label="Sort"><option value="">Sort: Randomly Sensible</option><option value="low" ${view.sort === 'low' ? 'selected' : ''}>Price: Low to High</option><option value="high" ${view.sort === 'high' ? 'selected' : ''}>Price: High to Low</option></select>
    <button class="ghost" id="apply">Reset nothing</button></div>
  ${view.query ? `<p>Results for “<b id="qt"></b>”</p>` : ''}
  <div class="grid">${items.map((p, i) => `<article class="card">${art(p)}<div class="price">${rupee(p.price)}</div>
    <button class="link" data-open="${p.id}">${p.name}</button>
    <details class="tiny"><summary>legal ⓘ</summary>${p.off}% off already applied. Was ${rupee(Math.round(p.price / (1 - p.off / 100)))}.</details>
    <button class="s${i % 4}" data-add="${p.id}">${['Add to Cart', 'ADD TO CART', 'Add to Cart', 'add?'][i % 4]}</button></article>`).join('') || '<p class="note">Nothing here. Try changing the thing you just changed.</p>'}</div>`;
  if (view.query) $('#qt').textContent = view.query;
  app.querySelectorAll('[data-f]').forEach(s => s.onchange = () => {
    const had = view.filter && view.filter[0] !== s.dataset.f;
    view.filter = s.value ? [s.dataset.f, s.value] : null; view.query = '';
    list(app); if (had) toast('Your other filter felt left out, so we removed it.', 'top');
  });
  $('#sort').onchange = e => { view.sort = e.target.value; list(app); };
  $('#apply').onclick = () => { view = { filter: null, sort: '', query: '' }; list(app); toast('We reset everything.'); };
  app.querySelectorAll('[data-open]').forEach(b => b.onclick = () => go('product/' + b.dataset.open));
  app.querySelectorAll('[data-add]').forEach(b => b.onclick = () => addToCart(+b.dataset.add, 1, 'Surprise size'));
}

const sizesFor = p => p.art === 'sneaker' ? ['UK 6', 'UK 7', 'UK 8', 'UK 9'] : p.category === 'Fashion' ? ['S', 'M', 'L', 'XL'] : ['Standard', 'Slightly Less Standard'];
function detail(app, id) {
  const p = byId(id);
  if (!p) return go('list');
  if (product.id !== p.id) product = { id: p.id, tab: 'story', size: '', qty: 0, img: 0 };
  const lines = S.cart.filter(l => l.id === p.id);
  const tabs = { story: 'Buy', size: 'Reviews', more: 'Delivery' };
  const body = {
    story: `<p>Quantity (choose one to discover whether we have any)</p>
      <select id="qty" aria-label="Quantity"><option value="0">How many?</option>${[1,2,3,4,5,6,7,8,9,10].map(n => `<option ${product.qty === n ? 'selected' : ''}>${n}</option>`).join('')}</select>
      ${product.qty ? `<p class="note">${product.qty > p.stock ? `Only ${p.stock} in stock. You picked ${product.qty}. We let you.` : `In stock: ${p.stock}. Good guess.`}</p>` : ''}
      <p>Size: <b>${product.size || 'a mystery'}</b></p><button id="add">Maybe Later</button>`,
    size: `<h3>Choose a size</h3>${sizesFor(p).map(s => `<label><input type="radio" name="size" value="${s}" ${product.size === s ? 'checked' : ''}> ${s}</label>`).join('')}`,
    more: `<h3>Delivery</h3><p>Arrives eventually. Items already in your cart are managed here, naturally.</p>
      ${lines.map(l => `<div class="row"><span class="grow">${l.size} × ${l.qty}</span><button class="ghost" data-remove="${l.size}">Keep it forever? No, remove</button></div>`).join('') || '<p>Nothing of this in your cart.</p>'}`
  };
  app.innerHTML = `<div class="split"><div><div class="main">${art(p, product.img)}</div>
    <div class="thumbs">${[0,1,2].map(v => `<button data-img="${v}" aria-label="Show view ${v + 1}">${art(p, v)}</button>`).join('')}</div></div>
    <div><p>${p.desc}</p><p class="tiny">Category: ${p.category}. Rated ${p.rating}★.</p><h1>${p.name}</h1><div class="price">${rupee(p.price)}</div>
    <div class="tabs">${Object.entries(tabs).map(([k, v]) => `<button data-tab="${k}" class="${product.tab === k ? 'on' : ''}">${v}</button>`).join('')}</div>
    ${body[product.tab]}<p style="margin-top:24px"><button class="link" id="toCart">Notifications (${count()})</button></p></div></div>`;
  const redraw = () => detail(app, id);
  app.querySelectorAll('[data-img]').forEach(b => b.onclick = () => { product.img = +b.dataset.img; redraw(); });
  app.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { product.tab = b.dataset.tab; redraw(); });
  app.querySelectorAll('[name=size]').forEach(r => r.onchange = () => { product.size = r.value; toast('Size noted. Probably.', 'top', 1200); });
  app.querySelectorAll('[data-remove]').forEach(b => b.onclick = () => {
    S.cart = S.cart.filter(l => !(l.id === p.id && l.size === b.dataset.remove)); save(); redraw(); toast('Removed. The cart is devastated.', 'top');
  });
  if ($('#qty')) $('#qty').onchange = e => { product.qty = +e.target.value; redraw(); };
  if ($('#add')) $('#add').onclick = () => {
    if (!product.qty) return toast('Pick a quantity first. We did not say that earlier.', 'top');
    addToCart(p.id, product.qty, product.size || 'Surprise size'); redraw();
  };
  $('#toCart').onclick = () => go('cart');
}

const RATE = 85; // fixed demo rate, not live
const total = () => S.cart.reduce((n, l) => n + l.qty * byId(l.id).price, 0);
const usd = () => 'US$ ' + (total() / RATE).toFixed(2);
function cart(app) {
  if (!S.cart.length) {
    app.innerHTML = '<h1>Notifications</h1><p class="note">Your cart is empty and it has feelings about that.</p><button id="shop">Stop Shopping</button>';
    $('#shop').onclick = () => go('list'); return;
  }
  app.innerHTML = `<h1>Notifications (your cart)</h1><p class="note">Your cart misses you. Please don't leave.</p>
  ${S.cart.map((l, i) => { const p = byId(l.id); return `<div class="row"><div class="pic">${art(p)}</div>
    <div class="grow"><button class="link" data-open="${p.id}">${p.name}</button><br>Size: ${l.size} · ${rupee(p.price)} each</div>
    <button class="ghost" data-minus="${i}" aria-label="Decrease quantity">−</button><b>${l.qty}</b>
    <button class="ghost" data-plus="${p.id}" aria-label="Increase quantity">+</button></div>`; }).join('')}
  <h2>Total: ${usd()}</h2><p>Shown in US dollars (USD). Demo rate: US$ 1 = ₹${RATE}. Item prices are in Indian rupees (₹).</p>
  <div class="bar"><button class="ghost" id="pay">Continue Browsing</button><button id="shop">Checkout</button></div>
  <p class="tiny">To remove an item, open its product page and look under a suitable heading.</p>`;
  app.querySelectorAll('[data-open],[data-plus]').forEach(b => b.onclick = () => { product = {}; go('product/' + (b.dataset.open || b.dataset.plus)); });
  app.querySelectorAll('[data-minus]').forEach(b => b.onclick = () => {
    const l = S.cart[+b.dataset.minus];
    if (l.qty === 1) return toast('One is the minimum here. Removal lives on the product page.', 'top');
    l.qty--; save(); cart(app);
  });
  // Labels are swapped on purpose
  $('#pay').onclick = () => go('checkout');
  $('#shop').onclick = () => go('list');
}

const ADDRESSES = ['Demo House, 12 Nowhere Lane, Sampleville', 'Room 404, Mock Towers, Testpur', 'The Blue Door, Example Street, Demo Nagar'];
const INSTRUCTIONS = ['Ring the bell twice, then apologise', 'Leave it with a neighbour you have never met', 'Deliver quietly. The parcel is shy'];
function checkoutScreen(app) {
  if (!S.cart.length) {
    app.innerHTML = '<h1>Checkout</h1><p class="note">Nothing to check out. Impressive.</p><button id="shop">View Products</button>';
    $('#shop').onclick = () => go('list'); return;
  }
  const c = checkout;
  app.innerHTML = `<h1>Checkout</h1><p class="note">You are 99% ready to purchase. We just need 14 more details.</p><div class="meter"><i></i></div>
  <fieldset><legend>Step 3: Delivery instructions (for an address you have not chosen)</legend>
    ${INSTRUCTIONS.map(t => `<label><input type="radio" name="ins" value="${t}" ${c.instruction === t ? 'checked' : ''}> ${t}</label>`).join('')}
    <label>Note to courier (mock text only, no personal details)<br><input id="note" maxlength="80" style="width:100%"></label></fieldset>
  <fieldset><legend>Step 1: Select a demo address</legend>
    ${ADDRESSES.map(t => `<label><input type="radio" name="adr" value="${t}" ${c.address === t ? 'checked' : ''}> ${t}</label>`).join('')}</fieldset>
  <h2>Amount: ${usd()} <small>(USD; ${rupee(total())} INR)</small></h2><p>Simulation only. No money is taken.</p>
  <div class="bar"><button id="confirm">Confirm cart (${c.confirms}/3)</button><button class="ghost" id="place">Do Not Order</button></div>`;
  $('#note').value = c.note; $('#note').oninput = e => c.note = e.target.value;
  app.querySelectorAll('[name=ins]').forEach(r => r.onchange = () => c.instruction = r.value);
  app.querySelectorAll('[name=adr]').forEach(r => r.onchange = () => c.address = r.value);
  $('#confirm').onclick = () => {
    if (c.confirms >= 3) return toast('Confirmed thrice already. Even we are convinced. Try "Do Not Order".', 'top', 4000);
    const q = ['Is this your cart?', 'Are you sure you want to buy this? We are not sure either.', 'Final confirmation. (The previous one was also serious.)'][c.confirms];
    const yes = ['No, this is correct', () => { c.confirms++; checkoutScreen(app); }];
    const no = ['Yes, go back', () => toast('Fine. Nothing was confirmed.'), 'ghost'];
    modal(`<h3>Confirmation ${c.confirms + 1} of 3</h3><p>${q}</p>`, c.confirms === 1 ? [no, yes] : [yes, no]);
  };
  $('#place').onclick = () => {
    if (c.confirms < 3) return toast(`Confirm your cart ${3 - c.confirms} more time(s). This button did not warn you.`, 'top');
    if (!c.address) return toast('Now choose an address. We waited until the end to ask.', 'top');
    const id = 'ULTA-' + Date.now().toString().slice(-6);
    S.cart = []; save(); checkout = freshCheckout();
    app.innerHTML = `<h1>Order Cancelled…</h1><p class="note">…just kidding. Demo order <b>${id}</b> was placed successfully. No payment was made and nothing will arrive.</p><button id="again">End Shopping</button>`;
    $('#again').onclick = () => { view = { filter: null, sort: '', query: '' }; product = {}; go('home'); };
    scrollTo(0, 0);
  };
}

/* ---------- router ---------- */
let depth = 0, current = '';
function render() {
  const [name, id] = (location.hash.slice(1) || 'home').split('/');
  if (current === 'checkout' && name !== 'checkout') checkout = freshCheckout(); // leaving resets this screen
  current = name;
  if (history.state && history.state.d !== undefined) depth = history.state.d;
  else history.replaceState({ d: depth = depth + (render.ran ? 1 : 0) }, '');
  render.ran = true;
  $('#modal').hidden = true;
  const screens = { home, list, product: detail, cart, checkout: checkoutScreen };
  (screens[name] || home)($('#app'), id);
  scrollTo(0, 0);
}
$('#back').onclick = () => {
  if (depth > 0) history.back();
  else if (current !== 'home') go('home');
  else toast('This is the beginning. There is no before. Please shop.', 'top');
};
$('#bell').onclick = () => go('cart');
addEventListener('hashchange', render);
badge(); render();
