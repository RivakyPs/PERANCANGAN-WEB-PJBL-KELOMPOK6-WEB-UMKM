const defaultProducts=[
{id:"nastar",name:"Nastar Wijsman Premium",desc:"Nastar premium dengan isian nanas lembut.",price:70000,max:135000,image:"assets/products/nastar.webp",variants:["Original","Keju","Cokelat"],sizes:[["250 gram",70000],["500 gram",100000],["1 kilogram",135000]]},
{id:"almond-london",name:"Almond London",desc:"Kukis cokelat renyah dengan taburan almond.",price:75000,max:140000,image:"assets/products/almond-london.webp",variants:["Original","Dark Chocolate"],sizes:[["250 gram",75000],["500 gram",105000],["1 kilogram",140000]]},
{id:"sagu-keju",name:"Sagu Keju Lumer",desc:"Sagu keju gurih yang lumer di mulut.",price:65000,max:120000,image:"assets/products/sagu-keju.webp",variants:["Original","Keju Extra"],sizes:[["250 gram",65000],["500 gram",90000],["1 kilogram",120000]]},
{id:"brownies-almond",name:"Brownies Kukis Almond",desc:"Brownies kukis cokelat dengan irisan almond.",price:50000,max:90000,image:"assets/products/brownies-almond.webp",variants:["Original","Almond Extra"],sizes:[["250 gram",50000],["500 gram",70000],["1 kilogram",90000]]},
{id:"almond-crispy",name:"Almond Crispy",desc:"Kue kering almond dengan tekstur tipis yang renyah dan garing.",price:50000,max:90000,image:"assets/products/almond-crispy.webp",variants:["Original"],sizes:[["250 gram",50000],["500 gram",70000],["1 kilogram",90000]]},
];
const products=(()=>{try{return JSON.parse(localStorage.getItem("rivaky-products"))||defaultProducts}catch{return defaultProducts}})();
const bundles = [
  {
    id: "keluarga",
    name: "Paket Keluarga",
    desc: "3 toples pilihan",
    badge: "3 Jars | Ukuran 1 L",
    price: 350000,
    image: "assets/bundles/paket-keluarga.webp",
    bestSeller: false,
    items: [
      "Nastar Wijsman Premium (1L)",
      "Sagu Keju Lumer (1L)",
      "Brownies Cookies Almond (1L)"
    ]
  },
  {
    id: "silaturahmi",
    name: "Paket Silaturahmi",
    desc: "5 toples pilihan",
    badge: "5 Jars | Ukuran 1 L",
    price: 575000,
    image: "assets/bundles/paket-silaturahmi.webp",
    bestSeller: true,
    items: [
      "Nastar Wijsman Premium (1L)",
      "Sagu Keju Lumer (1L)",
      "Brownies Cookies Almond (1L)",
      "Almond London (1L)",
      "Almond Crisp (1L)"
    ]
  },
  {
    id: "premium",
    name: "Paket Premium",
    desc: "8 toples pilihan",
    badge: "8 Jars | Ukuran 1 L",
    price: 900000,
    image: "assets/bundles/paket-premium.webp",
    bestSeller: false,
    items: [
      "2x Nastar Wijsman Premium (1L)",
      "2x Sagu Keju Lumer (1L)",
      "2x Brownies Cookies Almond (1L)",
      "1x Almond London (1L)",
      "1x Almond Crisp (1L)"
    ]
  }
];
const rupiah=n=>"Rp "+Number(n).toLocaleString("id-ID");
