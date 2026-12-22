const header = document.querySelector("#site-header");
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
          <img src="assets/logo-keranjang.webp" alt="">
        </button>
      </div>
    </header>
  `;

  document.querySelector("#header-cart").addEventListener("click", () => {
    if (window.openCart) {
      window.openCart();
    } else {
      location.href = "produk.html#produk";
    }
  });
}