function renderDetail(root, p, onAdd) {
  document.body.classList.add("modal-open");
  root.innerHTML = `
    <div class="overlay">
      <section class="modal">
        <button class="close" aria-label="Tutup">×</button>
        <h2>Detail Produk</h2>
        <div class="detail-layout">
          <img class="detail-photo" src="${p.image}" alt="${p.name}">
          <div class="detail-copy">
            <h3>${p.name}</h3>
            <p>${p.desc}</p>
            <div class="starting-price">Mulai ${rupiah(p.max)}</div>
            <label class="field-label">Pilih varian rasa</label>
            <div class="choice-row" id="variants">
              ${p.variants.map((v, i) => `<button class="choice ${i === 0 ? "active" : ""}" data-value="${v}">${v}</button>`).join("")}
            </div>
            <label class="field-label">Pilih berat / ukuran</label>
            <div class="choice-row" id="sizes">
              ${p.sizes.map((s, i) => `<button class="choice ${i === 0 ? "active" : ""}" data-value="${s[0]}">${s[0]}</button>`).join("")}
            </div>
            <label class="field-label">Jumlah toples / kemasan</label>
            <div class="quantity">
              <button id="minus">−</button>
              <span id="qty">1</span>
              <button id="plus">+</button>
            </div>
            <label class="field-label" for="note">Catatan khusus (opsional)</label>
            <input class="note-input" id="note" placeholder="Contoh: tanpa topping, untuk hampers, dll.">
          </div>
        </div>
        <div class="modal-actions">
          <button class="button outline" id="add">Masukkan ke Keranjang</button>
          <button class="button primary" id="buy">Pesan Sekarang</button>
        </div>
      </section>
    </div>
  `;

  let variant = p.variants[0];
  let size = p.sizes[0][0];
  let qty = 1;

  root.querySelector(".close").onclick = () => {
    root.innerHTML = "";
    document.body.classList.remove("modal-open");
  };

  root.querySelectorAll("#variants .choice").forEach((b) => {
    b.onclick = () => {
      variant = b.dataset.value;
      root.querySelectorAll("#variants .choice").forEach((x) => x.classList.toggle("active", x === b));
    };
  });

  root.querySelectorAll("#sizes .choice").forEach((b) => {
    b.onclick = () => {
      size = b.dataset.value;
      root.querySelectorAll("#sizes .choice").forEach((x) => x.classList.toggle("active", x === b));
      root.querySelector(".starting-price").textContent = rupiah(p.sizes.find((s) => s[0] === size)[1]);
    };
  });

  root.querySelector("#minus").onclick = () => {
    qty = Math.max(1, qty - 1);
    root.querySelector("#qty").textContent = qty;
  };

  root.querySelector("#plus").onclick = () => {
    qty++;
    root.querySelector("#qty").textContent = qty;
  };

  const add = () => onAdd(p, variant, size, qty, root.querySelector("#note").value);
  root.querySelector("#add").onclick = add;
  root.querySelector("#buy").onclick = () => {
    add();
    window.openCart?.();
  };
}

function renderCart(root, cart, actions) {
  document.body.classList.add("modal-open");
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  root.innerHTML = `
    <div class="overlay" style="justify-content:flex-end;padding:0" id="cart-overlay">
      <aside class="drawer">
        <button class="close">×</button>
        <h2>Keranjang</h2>
        ${
          cart.length
            ? cart.map((i, n) => `
                <article class="cart-item">
                  <img src="${i.image}" alt="">
                  <div>
                    <h4>${i.name}</h4>
                    <p>${i.size || "Paket"} • ${rupiah(i.price)}</p>
                    <div class="mini-qty">
                      <button data-dec="${n}">−</button>
                      <b>${i.qty}</b>
                      <button data-inc="${n}">+</button>
                    </div>
                  </div>
                  <button class="remove" data-remove="${n}">×</button>
                </article>
              `).join("")
            : `<div class="empty">Keranjangmu masih kosong.</div>`
        }
        <div class="summary">
          <h3>Ringkasan Belanja</h3>
          <div class="summary-line">
            <span>Subtotal</span>
            <b>${rupiah(total)}</b>
          </div>
          <div class="summary-line summary-total">
            <span>Total</span>
            <span>${rupiah(total)}</span>
          </div>
          <label class="field-label">Metode Pengantaran</label>
          <div class="checkout-options" id="delivery">
            <button class="choice active">Ambil di Toko</button>
            <button class="choice">Diantar ke Lokasi</button>
          </div>
          <label class="field-label">Metode Pembayaran</label>
          <div class="checkout-options" id="payment">
            <button class="choice active">Bayar di Toko (Tunai)</button>
            <button class="choice">QRIS Statis</button>
            <button class="choice">Transfer Bank</button>
          </div>
          <p>COD tersedia jika memilih Diantar ke Lokasi.</p>
        </div>
        <button class="button primary" id="checkout" style="width:100%" ${cart.length ? "" : "disabled"}>Pesan Sekarang</button>
        <p style="text-align:center">Pesan Sekarang akan membuka form checkout.</p>
      </aside>
    </div>
  `;

  root.querySelector(".close").onclick = actions.close;
  root.querySelector("#cart-overlay").onclick = (e) => {
    if (e.target.id === "cart-overlay") actions.close();
  };

  root.querySelectorAll("[data-dec]").forEach((b) => {
    b.onclick = () => {
      let a = [...cart];
      a[b.dataset.dec].qty = Math.max(1, a[b.dataset.dec].qty - 1);
      actions.update(a);
    };
  });

  root.querySelectorAll("[data-inc]").forEach((b) => {
    b.onclick = () => {
      let a = [...cart];
      a[b.dataset.inc].qty++;
      actions.update(a);
    };
  });

  root.querySelectorAll("[data-remove]").forEach((b) => {
    b.onclick = () => actions.update(cart.filter((_, i) => i !== Number(b.dataset.remove)));
  });

  root.querySelectorAll("#delivery .choice,#payment .choice").forEach((b) => {
    b.onclick = () => {
      b.parentElement.querySelectorAll(".choice").forEach((x) => x.classList.toggle("active", x === b));
    };
  });

  root.querySelector("#checkout").onclick = () => {
    const delivery = root.querySelector("#delivery .active").textContent;
    const payment = root.querySelector("#payment .active").textContent;
    actions.checkout({ delivery, payment });
  };
}

function renderCheckout(root, cart, onSubmit) {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  root.innerHTML = `
    <div class="overlay">
      <section class="modal" style="width:min(650px,100%)">
        <button class="close">×</button>
        <h2>Data Pemesanan</h2>
        <form id="checkout-form">
          <label class="field-label">Nama lengkap</label>
          <input class="checkout-input" name="name" required placeholder="Nama pemesan">
          <label class="field-label">Nomor WhatsApp</label>
          <input class="checkout-input" name="phone" required placeholder="08xxxxxxxxxx">
          <label class="field-label">Tanggal ambil / antar</label>
          <input class="checkout-input" type="date" name="date" required>
          <label class="field-label">Metode pengantaran</label>
          <select class="checkout-input" name="delivery">
            <option>Ambil di Toko</option>
            <option>Diantar ke Lokasi</option>
          </select>
          <label class="field-label">Alamat pengantaran (jika diantar)</label>
          <input class="checkout-input" name="address" placeholder="Alamat lengkap">
          <label class="field-label">Metode pembayaran</label>
          <select class="checkout-input" name="payment">
            <option>Bayar di Toko (Tunai)</option>
            <option>QRIS Statis</option>
            <option>Transfer Bank</option>
          </select>
          <div class="summary-line summary-total">
            <span>Total pembayaran</span>
            <b>${rupiah(total)}</b>
          </div>
          <button class="button primary" style="width:100%">Buat Pesanan</button>
        </form>
      </section>
    </div>
  `;

  root.querySelector(".close").onclick = () => window.openCart?.();
  root.querySelector("#checkout-form").onsubmit = (e) => {
    e.preventDefault();
    onSubmit(Object.fromEntries(new FormData(e.target)));
  };
}