const view = document.getElementById('admin-view');
const nav = [...document.querySelectorAll('#admin-nav button')];
let page = 'orders';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
}[c]));
const money = RiVakyDB.money;

function setPage(p) {
  page = p;
  nav.forEach(b => b.classList.toggle('active', b.dataset.page === p));
  document.getElementById('page-title').textContent = 'Dashboard';
  render();
}

nav.forEach(b => b.onclick = () => setPage(b.dataset.page));

function render() {
  if (page === 'orders') renderOrders();
  if (page === 'products') renderProducts();
  if (page === 'settings') renderSettings();
}

let orderFilter = 'Semua';

function renderOrders() {
  const orders = RiVakyDB.getOrders();
  const statusOf = o => o.status === 'Menunggu konfirmasi' ? 'Pesanan Baru' : (o.status || 'Pesanan Baru');
  const count = s => orders.filter(o => statusOf(o) === s).length;
  const filtered = orderFilter === 'Semua' ? orders : orders.filter(o => statusOf(o) === orderFilter);
  const filters = ['Semua', 'Pesanan Baru', 'Diproses', 'Selesai', 'Ditolak'];

  view.innerHTML = `
    <p class="orders-intro">Terima atau tolak pesanan pelanggan dan pantau status pengerjaannya.</p>
    <div class="metric-grid">
      <article><label>Pesanan Baru</label><strong>${count('Pesanan Baru')}</strong><small>Perlu ditinjau</small></article>
      <article><label>Diproses</label><strong>${count('Diproses')}</strong><small>Dalam produksi</small></article>
      <article><label>Selesai</label><strong>${count('Selesai')}</strong><small>Total selesai</small></article>
      <article><label>Ditolak</label><strong>${count('Ditolak')}</strong><small>Total ditolak</small></article>
    </div>
    <section class="orders-section">
      <h2>Daftar Pesanan Terbaru</h2>
      <div class="orders-toolbar">
        <div class="order-filters">${filters.map(f => `<button type="button" class="filter-btn ${orderFilter === f ? 'active' : ''}" data-filter="${f}">${f === 'Pesanan Baru' ? 'Pesanan Baru' : f}</button>`).join('')}</div>
        <button type="button" class="manual-order-btn" id="manual-order-toggle">+ Pesanan Manual</button>
      </div>
      <div id="manual-order-area"></div>
      <div class="orders-table panel">
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Kode Pesanan</th>
                <th>Pelanggan</th>
                <th>Pesanan</th>
                <th>Total</th>
                <th>Jadwal</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.length ? filtered.map(o => {
                const st = statusOf(o);
                const customer = o.customer || o.customerName || '-';
                const items = Array.isArray(o.items) ? o.items : [];
                return `
                  <tr>
                    <td><b>${esc(o.code || '-')}</b></td>
                    <td>${esc(customer)}</td>
                    <td>${items.map(i => `${esc(i.name || 'Produk')} • ${Number(i.qty || 1)} ${esc(i.size || '')}`).join('<br>') || '-'}</td>
                    <td>${money(o.total)}</td>
                    <td>${esc(o.date || '-')}</td>
                    <td><span class="status-pill ${st === 'Pesanan Baru' ? 'waiting' : st === 'Diproses' ? 'processing' : st === 'Selesai' ? 'done' : 'rejected'}">${st === 'Pesanan Baru' ? 'Menunggu' : st}</span></td>
                    <td class="order-actions">${st === 'Pesanan Baru' ? `<button class="accept-btn" data-accept="${esc(o.id)}">Terima</button><button class="reject-btn" data-reject="${esc(o.id)}">Tolak</button>` : `<button class="detail-btn" data-detail="${esc(o.id)}">Detail</button>`}</td>
                  </tr>
                `;
              }).join('') : `<tr><td colspan="7" class="empty-orders">Belum ada pesanan${orderFilter === 'Semua' ? '' : ' dengan status ' + orderFilter}. Pesanan dari halaman pelanggan akan muncul di sini.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  `;

  view.querySelectorAll('[data-filter]').forEach(b => b.onclick = () => {
    orderFilter = b.dataset.filter;
    renderOrders();
  });
  view.querySelectorAll('[data-accept]').forEach(b => b.onclick = () => changeOrderStatus(b.dataset.accept, 'Diproses'));
  view.querySelectorAll('[data-reject]').forEach(b => b.onclick = () => {
    if (confirm('Tolak pesanan ini?')) changeOrderStatus(b.dataset.reject, 'Ditolak');
  });
  view.querySelectorAll('[data-detail]').forEach(b => b.onclick = () => {
    const o = orders.find(x => String(x.id) === b.dataset.detail);
    if (o) {
      alert(`Kode: ${o.code || '-'}\nPelanggan: ${o.customer || o.customerName || '-'}\nWhatsApp: ${o.phone || '-'}\nAlamat: ${o.address || '-'}\nPengantaran: ${o.delivery || '-'}\nPembayaran: ${o.payment || '-'}\n\n${(o.items || []).map(i => `${i.name} / ${i.variant || '-'} / ${i.size || '-'} x${i.qty || 1}`).join('\n')}\n\nTotal: ${money(o.total)}`);
    }
  });
  view.querySelector('#manual-order-toggle').onclick = () => showManualOrder();
}

function changeOrderStatus(id, status) {
  const arr = RiVakyDB.getOrders();
  const o = arr.find(x => String(x.id) === String(id));
  if (!o) return;
  o.status = status;
  RiVakyDB.saveOrders(arr);
  renderOrders();
}

function showManualOrder() {
  const area = view.querySelector('#manual-order-area');
  area.innerHTML = `
    <form id="manual-order-form" class="manual-order-form panel">
      <h3>Tambah Pesanan Manual</h3>
      <div class="manual-fields">
        <label>Nama pelanggan<input name="customer" required></label>
        <label>Nomor WhatsApp<input name="phone"></label>
        <label>Nama pesanan<input name="item" required></label>
        <label>Jumlah<input name="qty" type="number" min="1" value="1" required></label>
        <label>Total (Rp)<input name="total" type="number" min="0" required></label>
        <label>Jadwal<input name="date" placeholder="Contoh: 20 Desember 2026"></label>
      </div>
      <div class="manual-actions">
        <button class="accept-btn" type="submit">Simpan Pesanan</button>
        <button class="detail-btn" type="button" id="cancel-manual">Batal</button>
      </div>
    </form>
  `;
  area.querySelector('#cancel-manual').onclick = () => area.innerHTML = '';
  area.querySelector('form').onsubmit = e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const arr = RiVakyDB.getOrders();
    arr.unshift({
      id: 'manual-' + Date.now(),
      code: 'RVK-' + String(Date.now()).slice(-5),
      customer: f.get('customer'),
      customerName: f.get('customer'),
      phone: f.get('phone') || '-',
      date: f.get('date') || '-',
      delivery: 'Pesanan manual',
      payment: 'Dicatat admin',
      items: [{
        name: f.get('item'),
        qty: Number(f.get('qty')),
        price: Number(f.get('total')) / Number(f.get('qty'))
      }],
      total: Number(f.get('total')),
      status: 'Pesanan Baru',
      createdAt: new Date().toISOString()
    });
    RiVakyDB.saveOrders(arr);
    renderOrders();
  };
}

function renderProducts() {
  const ps = RiVakyDB.getProducts();
  view.innerHTML = `
    <p>Tambah, edit, dan hapus produk. Perubahan akan langsung dipakai katalog pelanggan pada browser/origin yang sama.</p>
    <div class="metric-grid">
      <article><label>Total Produk</label><strong>${ps.length}</strong></article>
      <article><label>Tersedia</label><strong>${ps.filter(p => (p.stock || 0) > 0).length}</strong></article>
      <article><label>Stok Menipis</label><strong>${ps.filter(p => (p.stock || 0) > 0 && (p.stock || 0) <= 5).length}</strong></article>
      <article><label>Habis</label><strong>${ps.filter(p => (p.stock || 0) <= 0).length}</strong></article>
    </div>
    <section class="panel" style="margin-top:24px">
      <h3 id="form-title">Tambah Produk</h3>
      <form id="product-form" class="admin-form">
        <input name="id" type="hidden">
        <label>Nama Produk<input name="name" required></label>
        <label>Deskripsi<input name="desc" required></label>
        <label>Harga mulai (Rp)<input name="price" type="number" min="0" required></label>
        <label>Harga maksimum (Rp)<input name="max" type="number" min="0" required></label>
        <label>Stok<input name="stock" type="number" min="0" value="0" required></label>
        <label>Path foto produk<input name="image" placeholder="assets/products/nama.webp" required></label>
        <label>Varian (pisahkan koma)<input name="variants" placeholder="Original, Keju"></label>
        <label>Ukuran & harga (format: 250 gram:70000, 500 gram:100000)<input name="sizes" placeholder="250 gram:70000, 500 gram:100000"></label>
        <div class="form-actions">
          <button class="button primary" type="submit">Simpan Produk</button>
          <button class="small-btn" type="reset" id="cancel-edit">Kosongkan</button>
        </div>
      </form>
    </section>
    <section class="panel" style="margin-top:20px">
      <h3>Daftar Produk</h3>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Foto</th>
              <th>Produk</th>
              <th>Harga</th>
              <th>Stok</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            ${ps.map(p => `
              <tr>
                <td><img src="../${esc(p.image)}" alt="" style="width:52px;height:52px;object-fit:cover;border-radius:10px"></td>
                <td><b>${esc(p.name)}</b><br><small>${esc(p.desc)}</small></td>
                <td>${money(p.price)} – ${money(p.max || p.price)}</td>
                <td>${p.stock ?? 0}</td>
                <td>
                  <button class="small-btn" data-edit="${esc(p.id)}">Edit</button>
                  <button class="small-btn danger" data-delete="${esc(p.id)}">Hapus</button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </section>
  `;

  const form = view.querySelector('#product-form');
  form.onsubmit = e => {
    e.preventDefault();
    const f = new FormData(form);
    const id = f.get('id') || ('prod-' + Date.now());
    const sizes = String(f.get('sizes')).split(',').map(x => x.trim()).filter(Boolean).map(x => {
      const [label, val] = x.split(':');
      return [label.trim(), Number(val) || 0];
    });
    const item = {
      id,
      name: f.get('name').trim(),
      desc: f.get('desc').trim(),
      price: Number(f.get('price')),
      max: Number(f.get('max')),
      stock: Number(f.get('stock')),
      image: f.get('image').trim(),
      variants: String(f.get('variants')).split(',').map(x => x.trim()).filter(Boolean),
      sizes: sizes.length ? sizes : [['250 gram', Number(f.get('price'))]]
    };
    let arr = RiVakyDB.getProducts();
    const idx = arr.findIndex(x => x.id === id);
    if (idx >= 0) arr[idx] = item;
    else arr.push(item);
    RiVakyDB.saveProducts(arr);
    renderProducts();
    alert('Produk berhasil disimpan.');
  };

  view.querySelector('#cancel-edit').onclick = () => {
    form.reset();
    view.querySelector('#form-title').textContent = 'Tambah Produk';
  };

  view.querySelectorAll('[data-edit]').forEach(b => b.onclick = () => {
    const p = ps.find(x => x.id === b.dataset.edit);
    for (const [k, v] of Object.entries({
      id: p.id,
      name: p.name,
      desc: p.desc,
      price: p.price,
      max: p.max || p.price,
      stock: p.stock || 0,
      image: p.image,
      variants: (p.variants || []).join(', '),
      sizes: (p.sizes || []).map(s => s[0] + ':' + s[1]).join(', ')
    })) {
      form.elements[k].value = v;
    }
    view.querySelector('#form-title').textContent = 'Edit Produk: ' + p.name;
    form.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  view.querySelectorAll('[data-delete]').forEach(b => b.onclick = () => {
    if (confirm('Hapus produk ini dari katalog?')) {
      RiVakyDB.saveProducts(RiVakyDB.getProducts().filter(p => p.id !== b.dataset.delete));
      renderProducts();
    }
  });
}

function renderSettings() {
  const s = RiVakyDB.getSettings();
  const payments = RiVakyDB.getPayments();

  view.innerHTML = `
    <p>Kelola profil toko dan metode pembayaran yang ditampilkan pada demo.</p>
    <section class="panel">
      <h3>Profil Toko</h3>
      <form id="settings-form" class="admin-form">
        <label>Nama Toko<input name="name" value="${esc(s.name)}" required></label>
        <label>Nomor WhatsApp<input name="whatsapp" value="${esc(s.whatsapp)}" required></label>
        <label>Alamat Toko<textarea name="address">${esc(s.address)}</textarea></label>
        <label>Deskripsi Toko<input name="description" value="${esc(s.description)}"></label>
        <label>Jam Operasional<input name="hours" value="${esc(s.hours)}"></label>
        <label>Waktu Produksi Minimal<input name="minimum" value="${esc(s.minimum)}"></label>
        <button class="button primary">Simpan Perubahan</button>
      </form>
    </section>
    <section class="panel" style="margin-top:20px">
      <h3>Metode Pembayaran Aktif</h3>
      <form id="payments-form">
        ${payments.map((p, i) => `<label class="payment-toggle"><span>${esc(p.name)}</span><input type="checkbox" name="pay-${i}" ${p.active ? 'checked' : ''}></label>`).join('')}
        <button class="button primary" style="margin-top:16px">Simpan Metode Pembayaran</button>
      </form>
    </section>
  `;

  view.querySelector('#settings-form').onsubmit = e => {
    e.preventDefault();
    const f = new FormData(e.target);
    RiVakyDB.saveSettings(Object.fromEntries(f.entries()));
    alert('Profil toko tersimpan di LocalStorage.');
  };

  view.querySelector('#payments-form').onsubmit = e => {
    e.preventDefault();
    RiVakyDB.savePayments(payments.map((p, i) => ({
      ...p,
      active: !!e.target.elements['pay-' + i].checked
    })));
    alert('Metode pembayaran berhasil disimpan.');
  };
}

window.addEventListener('storage', render);
render();