const defaultProducts = [
  {
    id: "nastar",
    name: "Nastar Wijsman Premium",
    desc: "Nastar premium dengan isian nanas lembut.",
    price: 70000,
    max: 135000,
    image: "assets/products/nastar.webp",
    variants: ["Original", "Keju", "Cokelat"],
    sizes: [["250 gram", 70000], ["500 gram", 100000], ["1 kilogram", 135000]]
  },
  {
    id: "almond-london",
    name: "Almond London",
    desc: "Kukis cokelat renyah dengan taburan almond.",
    price: 75000,
    max: 140000,
    image: "assets/products/almond-london.webp",
    variants: ["Original", "Dark Chocolate"],
    sizes: [["250 gram", 75000], ["500 gram", 105000], ["1 kilogram", 140000]]
  },
  {
    id: "sagu-keju",
    name: "Sagu Keju Lumer",
    desc: "Sagu keju gurih yang lumer di mulut.",
    price: 65000,
    max: 120000,
    image: "assets/products/sagu-keju.webp",
    variants: ["Original", "Keju Extra"],
    sizes: [["250 gram", 65000], ["500 gram", 90000], ["1 kilogram", 120000]]
  },
  {
    id: "brownies-almond",
    name: "Brownies Kukis Almond",
    desc: "Brownies kukis cokelat dengan irisan almond.",
    price: 50000,
    max: 90000,
    image: "assets/products/brownies-almond.webp",
    variants: ["Original", "Almond Extra"],
    sizes: [["250 gram", 50000], ["500 gram", 70000], ["1 kilogram", 90000]]
  },
  {
    id: "almond-crispy",
    name: "Almond Crispy",
    desc: "Kue kering almond dengan tekstur tipis yang renyah dan garing.",
    price: 50000,
    max: 90000,
    image: "assets/products/almond-crispy.webp",
    variants: ["Original"],
    sizes: [["250 gram", 50000], ["500 gram", 70000], ["1 kilogram", 90000]]
  }
];

const products = (() => {
  try {
    return JSON.parse(localStorage.getItem("rivaky-products")) || defaultProducts;
  } catch {
    return defaultProducts;
  }
})();

const bundles = [
  {
    id: "keluarga",
    name: "Paket Keluarga",
    desc: "3 toples pilihan",
    badge: "3 Jars | Ukuran 1 L",
    price: 350000,
    image: "assets/bundles/paket-keluarga.webp",
    hampersImage: "assets/bundles/vertical-keluarga.webp",
    jarsImage: "assets/bundles/jars-keluarga.webp",
    bestSeller: false,
    items: [
      "Nastar Wijsman Premium (1L)",
      "Sagu Keju Lumer (1L)",
      "Brownies Cookies Almond (1L)"
    ],
    longDesc: "Paket Keluarga merupakan paket pilihan yang terdiri dari tiga jenis kue kering dalam kemasan toples berukuran satu liter, yaitu Nastar Wijsman Premium yang memiliki tekstur lembut dengan isian selai nanas, Sagu Keju Lumer yang memiliki cita rasa gurih dengan aroma keju yang khas, serta Brownies Cookies Almond yang memiliki tekstur renyah dengan perpaduan rasa cokelat dan taburan almond."
  },
  {
    id: "silaturahmi",
    name: "Paket Silaturahmi",
    desc: "5 toples pilihan",
    badge: "5 Jars | Ukuran 1 L",
    price: 575000,
    image: "assets/bundles/paket-silaturahmi.webp",
    hampersImage: "assets/bundles/vertical-silaturahmi.webp",
    jarsImage: "assets/bundles/jars-silaturahmi.webp",
    bestSeller: true,
    items: [
      "Nastar Wijsman Premium (1L)",
      "Sagu Keju Lumer (1L)",
      "Brownies Cookies Almond (1L)",
      "Almond London (1L)",
      "Almond Crisp (1L)"
    ],
    longDesc: "Paket Silaturahmi terdiri dari lima toples kue kering ukuran satu liter, yaitu Nastar Wijsman Premium yang lembut, Sagu Keju Lumer yang gurih, Brownies Cookies Almond yang renyah dan bercita rasa cokelat, Almond London yang berlapis cokelat, serta Almond Crisp yang tipis dan renyah."
  },
  {
    id: "premium",
    name: "Paket Premium",
    desc: "8 toples pilihan",
    badge: "8 Jars | Ukuran 1 L",
    price: 900000,
    image: "assets/bundles/paket-premium.webp",
    hampersImage: "assets/bundles/vertical-premium.webp",
    jarsImage: "assets/bundles/jars-premium.webp",
    bestSeller: false,
    items: [
      "2x Nastar Wijsman Premium (1L)",
      "2x Sagu Keju Lumer (1L)",
      "2x Brownies Cookies Almond (1L)",
      "1x Almond London (1L)",
      "1x Almond Crisp (1L)"
    ],
    longDesc: "Dengan paket premium, Anda mendapatkan 8 toples pilihan ukuran 1 liter yang terdiri dari 2 Nastar Wijsman Premium, 2 Sagu Keju Lumer, 2 Brownies Cookies Almond, 1 Almond London, dan 1 Almond Crisp dalam satu paket lengkap untuk keluarga besar dan hampers istimewa, jadi pesan sekarang sebelum kehabisan."
  }
];

const rupiah = n => "Rp " + Number(n).toLocaleString("id-ID");