const defaultProducts=[
{id:"nastar",name:"Nastar Wijsman Premium",desc:"Nastar premium dengan isian nanas lembut.",price:70000,max:135000,image:"assets/products/nastar.webp",variants:["Original","Keju","Cokelat"],sizes:[["250 gram",70000],["500 gram",100000],["1 kilogram",135000]]},
{id:"almond-london",name:"Almond London",desc:"Kukis cokelat renyah dengan taburan almond.",price:75000,max:140000,image:"assets/products/almond-london.webp",variants:["Original","Dark Chocolate"],sizes:[["250 gram",75000],["500 gram",105000],["1 kilogram",140000]]},
{id:"sagu-keju",name:"Sagu Keju Lumer",desc:"Sagu keju gurih yang lumer di mulut.",price:65000,max:120000,image:"assets/products/sagu-keju.webp",variants:["Original","Keju Extra"],sizes:[["250 gram",65000],["500 gram",90000],["1 kilogram",120000]]},
{id:"brownies-almond",name:"Brownies Kukis Almond",desc:"Brownies kukis cokelat dengan irisan almond.",price:50000,max:90000,image:"assets/products/brownies-almond.webp",variants:["Original","Almond Extra"],sizes:[["250 gram",50000],["500 gram",70000],["1 kilogram",90000]]},
{id:"almond-crispy",name:"Almond Crispy",desc:"Kue kering almond dengan tekstur tipis yang renyah dan garing.",price:50000,max:90000,image:"assets/products/almond-crispy.webp",variants:["Original"],sizes:[["250 gram",50000],["500 gram",70000],["1 kilogram",90000]]},
];
const products=(()=>{try{return JSON.parse(localStorage.getItem("rivaky-products"))||defaultProducts}catch{return defaultProducts}})();
const bundles=[{id:"keluarga",name:"Paket Keluarga",desc:"3 toples pilihan",price:350000},{id:"silaturahmi",name:"Paket Silaturahmi",desc:"5 toples pilihan",price:575000},{id:"premium",name:"Paket Premium",desc:"8 toples pilihan",price:900000}];
const rupiah=n=>"Rp "+Number(n).toLocaleString("id-ID");
