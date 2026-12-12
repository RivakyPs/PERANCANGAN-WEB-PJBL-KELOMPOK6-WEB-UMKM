
// Menampilkan navbar RiVaky tanpa JavaScript module
const header = document.getElementById("site-header");

if (header) {
  header.innerHTML = `
    <header class="site-header">
      <div class="nav-wrap">
        <a class="brand" href="index.html">
          <img src="assets/logo-toko.webp" alt="RiVaky Premium Cake & Cookies">
        </a>

        <nav class="nav-links">
          <a href="index.html">Beranda</a>
          <a href="produk.html">Produk</a>
          <a href="cara-pesan.html">Cara Pesan</a>
          <a href="kontak.html">Kontak</a>
        </nav>

        <button class="cart-link" id="header-cart" aria-label="Buka keranjang">
          <img src="assets/logo-keranjang.webp" alt="Keranjang">
        </button>
      </div>
    </header>
  `;

  document.getElementById("header-cart").addEventListener("click", () => {
    window.location.href = "produk.html#produk";
  });
}

const products = [
  {
    name: "Nastar Wijsman Premium",
    desc: "Nastar premium dengan isian nanas lembut.",
    price: "Rp 70.000 – Rp 135.000",
    image: "assets/products/nastar.webp"
  },
  {
    name: "Almond London",
    desc: "Kukis cokelat renyah dengan taburan almond.",
    price: "Rp 75.000 – Rp 140.000",
    image: "assets/products/almond-london.webp"
  },
  {
    name: "Sagu Keju Lumer",
    desc: "Sagu keju gurih yang lumer di mulut.",
    price: "Rp 65.000 – Rp 120.000",
    image: "assets/products/sagu-keju.webp"
  },
  {
    name: "Brownies Kukis Almond",
    desc: "Brownies kukis cokelat dengan irisan almond.",
    price: "Rp 50.000 – Rp 90.000",
    image: "assets/products/brownies-almond.webp"
  },
  {
    name: "Almond Crispy",
    desc: "Kue kering almond dengan tekstur tipis yang renyah dan garing.",
    price: "Rp 50.000 – Rp 90.000",
    image: "assets/products/almond-crispy.webp"
  }
];

const grid = document.getElementById("product-grid");

if (grid) {
  grid.innerHTML = products.map(product => `
    <article class="product-card">
      <img src="${product.image}" alt="${product.name}">
      <div class="product-content">
        <h3>${product.name}</h3>
        <p>${product.desc}</p>
        <div class="price">${product.price}</div>
      </div>
    </article>
  `).join("");
}
