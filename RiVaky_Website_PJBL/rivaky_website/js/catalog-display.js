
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
