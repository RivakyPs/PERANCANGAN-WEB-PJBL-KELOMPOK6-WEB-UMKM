/* RiVaky Demo Database - LocalStorage (satu browser & origin) */
(function () {
  const KEYS = {
    products: 'rivaky-products',
    orders: 'rivaky-orders',
    settings: 'rivaky-settings',
    payments: 'rivaky-payments',
    cart: 'rivaky-cart'
  };

  const defaults = {
    products: [
      {
        id: 'nastar',
        name: 'Nastar Wijsman Premium',
        desc: 'Nastar premium dengan isian nanas lembut.',
        price: 70000,
        max: 135000,
        image: 'assets/products/nastar.webp',
        variants: ['Original', 'Keju', 'Cokelat'],
        sizes: [
          ['250 gram', 70000],
          ['500 gram', 100000],
          ['1 kilogram', 135000]
        ],
        stock: 18
      },
      {
        id: 'almond-london',
        name: 'Almond London',
        desc: 'Kukis cokelat renyah dengan taburan almond.',
        price: 75000,
        max: 140000,
        image: 'assets/products/almond-london.webp',
        variants: ['Original', 'Dark Chocolate'],
        sizes: [
          ['250 gram', 75000],
          ['500 gram', 105000],
          ['1 kilogram', 140000]
        ],
        stock: 12
      },
      {
        id: 'sagu-keju',
        name: 'Sagu Keju Lumer',
        desc: 'Sagu keju gurih yang lumer di mulut.',
        price: 65000,
        max: 120000,
        image: 'assets/products/sagu-keju.webp',
        variants: ['Original', 'Keju Extra'],
        sizes: [
          ['250 gram', 65000],
          ['500 gram', 90000],
          ['1 kilogram', 120000]
        ],
        stock: 4
      },
      {
        id: 'brownies-almond',
        name: 'Brownies Kukis Almond',
        desc: 'Brownies kukis cokelat dengan irisan almond.',
        price: 50000,
        max: 90000,
        image: 'assets/products/brownies-almond.webp',
        variants: ['Original', 'Almond Extra'],
        sizes: [
          ['250 gram', 50000],
          ['500 gram', 70000],
          ['1 kilogram', 90000]
        ],
        stock: 15
      },
      {
        id: 'almond-crispy',
        name: 'Almond Crispy',
        desc: 'Kue kering almond dengan tekstur tipis yang renyah dan garing.',
        price: 50000,
        max: 90000,
        image: 'assets/products/almond-crispy.webp',
        variants: ['Original'],
        sizes: [
          ['250 gram', 50000],
          ['500 gram', 70000],
          ['1 kilogram', 90000]
        ],
        stock: 10
      }
    ],
    settings: {
      name: 'RiVaky Homemade Cookies',
      description: 'Homemade premium cookies, dibuat fresh by order.',
      address: 'Jalan Imam Bonjol Gang Melda No. 17, RT.2/RW.2, Tanjung Uban, Bintan Utara, Kepulauan Riau, 29152',
      whatsapp: '6283184499222',
      hours: 'Setiap hari • 08.00–20.00 WIB',
      minimum: 'H-2 / 2 hari sebelum pengambilan'
    },
    payments: [
      { name: 'Bayar di Toko (Tunai)', active: true },
      { name: 'COD (Bayar di Tempat)', active: true },
      { name: 'QRIS Statis', active: true },
      { name: 'Transfer Bank', active: true }
    ],
    orders: []
  };

  function read(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      return v ? JSON.parse(v) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function write(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new CustomEvent('rivaky:change', { detail: { key } }));
  }

  Object.keys(defaults).forEach((k) => {
    if (localStorage.getItem(KEYS[k]) === null) write(KEYS[k], defaults[k]);
  });

  window.RiVakyDB = {
    keys: KEYS,
    read,
    write,
    getProducts: () => read(KEYS.products, defaults.products),
    saveProducts: (v) => write(KEYS.products, v),
    getOrders: () => read(KEYS.orders, []),
    saveOrders: (v) => write(KEYS.orders, v),
    getSettings: () => read(KEYS.settings, defaults.settings),
    saveSettings: (v) => write(KEYS.settings, v),
    getPayments: () => read(KEYS.payments, defaults.payments),
    savePayments: (v) => write(KEYS.payments, v),
    getCart: () => read(KEYS.cart, []),
    saveCart: (v) => write(KEYS.cart, v),
    money: (n) => 'Rp ' + Number(n || 0).toLocaleString('id-ID')
  };
})();