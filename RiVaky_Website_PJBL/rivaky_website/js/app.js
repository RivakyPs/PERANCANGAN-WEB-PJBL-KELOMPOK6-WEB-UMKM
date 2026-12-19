const grid = document.querySelector("#product-grid");
const bundleRoot = document.querySelector("#bundle-cards");
const modalRoot = document.querySelector("#modal-root");
let cart = JSON.parse(localStorage.getItem("rivaky-cart") || "[]");
let activeProduct = null;

const save = () => {
  localStorage.setItem("rivaky-cart", JSON.stringify(cart));
  updateCount();
};

function updateCount() {
  const el = document.querySelector("#cart-count");
  if (el) el.textContent = cart.reduce((s, i) => s + i.qty, 0);
}

function renderProducts() {
  if (!grid) return;
  grid.innerHTML = products.map(p => `
    <article class="product-card">
      <img src="${p.image}" alt="${p.name}">
      <div class="product-content">
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <div class="price">${rupiah(p.price)} – ${rupiah(p.max)}</div>
        <button class="button primary" data-product="${p.id}">Tambah ke Keranjang</button>
      </div>
    </article>
  `).join("");
  grid.querySelectorAll("[data-product]").forEach(b => {
    b.onclick = () => openDetail(b.dataset.product);
  });
}

function renderBundles() {
  if (!bundleRoot) return;
  bundleRoot.innerHTML = bundles.map(b => `
    <article class="bundle-card">
      <div class="bundle-media">
        <img src="${b.image}" alt="${b.name}">
        ${b.bestSeller ? `<img class="best-seller-badge" src="assets/bundles/best-seller.webp" alt="Best Seller">` : ""}
        <span class="bundle-pill">${b.badge}</span>
      </div>
      <div class="bundle-body">
        <div class="bundle-title-row">
          <h3>${b.name}</h3>
          <span class="bundle-sub">${b.desc}</span>
        </div>
        <ul class="bundle-list">
          ${b.items.map(item => `<li>${item}</li>`).join("")}
        </ul>
        <div class="bundle-price">${rupiah(b.price)}</div>
        <button class="button primary bundle-btn" data-bundle="${b.id}">Lihat Detail</button>
      </div>
    </article>
  `).join("");

  bindBundleButtons();
}

function bindBundleButtons() {
  document.querySelectorAll("[data-bundle]").forEach(btn => {
    btn.onclick = () => openBundleDetail(btn.dataset.bundle);
  });
}

function openBundleDetail(id) {
  const item = bundles.find(x => x.id === id);
  if (!item || !modalRoot) return;

  document.body.classList.add("modal-open");
  modalRoot.innerHTML = `
    <div class="overlay" id="bundle-modal-overlay">
      <section class="bundle-modal">
        <button class="bundle-modal-close" aria-label="Tutup">×</button>
        <div class="bundle-modal-layout">
          <div class="bundle-modal-media">
            <div class="bundle-photo-wrap">
              <img src="${item.hampersImage || item.image}" alt="${item.name}">
            </div>
            <div class="bundle-photo-wrap">
              <img src="${item.jarsImage || item.image}" alt="Isi ${item.name}">
            </div>
          </div>
          <div class="bundle-modal-content">
            <div class="bundle-modal-head">
              <h3>${item.name}</h3>
              <span>${item.desc}</span>
            </div>
            <ul class="bundle-modal-list">
              ${item.items.map(i => `<li>${i}</li>`).join("")}
            </ul>
            <p class="bundle-modal-desc">${item.longDesc || ""}</p>
            <div class="bundle-modal-price">${rupiah(item.price)}</div>
            <button class="bundle-modal-pick" id="pick-bundle">Pilih Paket</button>
          </div>
        </div>
      </section>
    </div>
  `;

  const close = () => {
    modalRoot.innerHTML = "";
    document.body.classList.remove("modal-open");
  };

  modalRoot.querySelector(".bundle-modal-close").onclick = close;
  modalRoot.querySelector("#bundle-modal-overlay").onclick = e => {
    if (e.target.id === "bundle-modal-overlay") close();
  };

  modalRoot.querySelector("#pick-bundle").onclick = () => {
    const existing = cart.find(i => i.id === item.id && i.variant === "Paket Bundling");
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        id: item.id,
        name: item.name,
        desc: item.desc,
        price: item.price,
        qty: 1,
        image: item.image,
        variant: "Paket Bundling",
        size: item.badge
      });
    }
    save();
    close();
    openCart();
  };
}

function openDetail(id) {
  activeProduct = products.find(p => p.id === id);
  renderDetail(modalRoot, activeProduct, addToCart);
}

function addToCart(p, variant, size, qty, note) {
  const price = p.sizes.find(s => s[0] === size)?.[1] || p.price;
  const key = [p.id, variant, size, note].join("|");
  const found = cart.find(i => i.key === key);
  if (found) found.qty += qty;
  else cart.push({
    key,
    id: p.id,
    name: p.name,
    desc: p.desc,
    price,
    qty,
    image: p.image,
    variant,
    size,
    note
  });
  save();
  modalRoot.innerHTML = "";
  document.body.classList.remove("modal-open");
}

function openCart() {
  renderCart(modalRoot, cart, {
    update: next => {
      cart = next;
      save();
      openCart();
    },
    checkout: () => renderCheckout(modalRoot, cart, finishOrder),
    close: () => {
      modalRoot.innerHTML = "";
      document.body.classList.remove("modal-open");
    }
  });
}

function finishOrder(formData) {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const code = "RVK-2026-" + String(Math.floor(10000 + Math.random() * 89999));
  const payment = formData.payment;

  const savedOrders = (() => {
    try {
      return JSON.parse(localStorage.getItem("rivaky-orders") || "[]");
    } catch {
      return [];
    }
  })();

  savedOrders.unshift({
    id: "order-" + Date.now(),
    code,
    customer: formData.name || "-",
    customerName: formData.name || "-",
    phone: formData.phone || "-",
    date: formData.date || "-",
    delivery: formData.delivery || "-",
    address: formData.address || "",
    payment,
    items: cart.map(i => ({ ...i })),
    total,
    status: "Pesanan Baru",
    createdAt: new Date().toISOString()
  });
  localStorage.setItem("rivaky-orders", JSON.stringify(savedOrders));

  modalRoot.innerHTML = `
    <div class="overlay">
      <section class="payment-card">
        <div class="success-mark">✓</div>
        <p class="eyebrow">RIVAKY • CHECKOUT</p>
        <h2>Konfirmasi Pembayaran</h2>
        <p>Pastikan detail pesanan dan pembayaranmu sudah benar.</p>
        <div class="receipt">
          <div class="receipt-row"><span>Kode Pesanan</span><b>${code}</b></div>
          <div class="receipt-row"><span>Total Pembayaran</span><b>${rupiah(total)}</b></div>
          <div class="receipt-row"><span>Metode Pembayaran</span><b>${payment}</b></div>
          <div class="receipt-row"><span>Status</span><b style="color:#b58b4d">Menunggu konfirmasi</b></div>
        </div>
        <p><b>Sebelum melanjutkan</b><br>Pastikan kamu sudah melakukan pembayaran sesuai nominal. Admin akan memeriksa pembayaran sebelum pesanan diproses.</p>
        <button class="button primary" id="paid">Saya Sudah Membayar</button>
        <button class="button outline" id="back">Kembali ke Pesanan</button>
      </section>
    </div>
  `;

  modalRoot.querySelector("#back").onclick = () => renderCheckout(modalRoot, cart, finishOrder);
  modalRoot.querySelector("#paid").onclick = () => {
    modalRoot.innerHTML = `
      <div class="overlay">
        <section class="payment-card">
          <div class="success-mark">✓</div>
          <p class="eyebrow">RIVAKY • PAYMENT</p>
          <h2>Pembayaran Berhasil!</h2>
          <p>Terima kasih! Pembayaranmu sudah kami terima.</p>
          <div class="receipt">
            <div class="receipt-row"><span>Kode Pesanan</span><b>${code}</b></div>
            <div class="receipt-row"><span>Total Dibayar</span><b style="color:#28754f">${rupiah(total)}</b></div>
            <div class="receipt-row"><span>Status</span><b style="color:#28754f">LUNAS • ${new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}</b></div>
          </div>
          <h3>Simpan bukti pembayaranmu</h3>
          <button class="button primary" onclick="window.print()">▣ Cetak Struk</button>
          <button class="button primary" id="send-wa" style="background:#287b53">◉ Kirim Struk ke WhatsApp Pemilik</button>
          <p>Struk digital juga tersimpan pada detail pesanan.</p>
          <button class="button outline" id="done">Kembali ke Beranda</button>
        </section>
      </div>
    `;

    modalRoot.querySelector("#done").onclick = () => {
      cart = [];
      save();
      modalRoot.innerHTML = "";
      document.body.classList.remove("modal-open");
    };

    modalRoot.querySelector("#send-wa").onclick = () => {
      const customerName = formData.name || "-";
      const customerPhone = formData.phone || "-";
      const orderItems = cart.map((item, index) =>
        `${index + 1}. ${item.name} (${item.variant || "-"}, ${item.size || "Paket"}) x${item.qty} — ${rupiah(item.price * item.qty)}`
      ).join("\n");

      const message = [
        `Halo ${STORE_NAME}, saya ingin mengonfirmasi pesanan.`,
        `Kode pesanan: ${code}`,
        `Nama: ${customerName}`,
        `No. WhatsApp: ${customerPhone}`,
        `Tanggal pengambilan/pengantaran: ${formData.date || "-"}`,
        `Metode pengantaran: ${formData.delivery || "-"}`,
        `Alamat: ${formData.address || "-"}`,
        `Metode pembayaran: ${formData.payment || payment}`,
        "Detail pesanan:",
        orderItems,
        `Total: ${rupiah(total)}`
      ].join("\n");

      const whatsappUrl = `https://wa.me/${ADMIN_WHATSAPP}?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    };
  };
}

window.openCart = openCart;
renderProducts();
renderBundles();
bindBundleButtons();
updateCount();