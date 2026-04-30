
let data = [
  { class: "card",
     title: " Inverter Split AC",
     brand:"Top Item",
     desc: "Experience powerful and energy-efficient cooling with our premium 1-ton AC peaceful sanctuary even during the peak of summer",
     img: '<img src="./Assests/imges/pngimg.com - air_conditioner_PNG73.png" height="200">' },
  { class: "card",
     title: "Refrigerator",
     brand:"Top Item",
      desc: "Keep your food fresh for longer with our energy-efficient refrigerator.",
     img: '<img src="./Assests/imges/modern-metal-stainless-steel-double-door-refrigerator-fridge-isolated-on-transparent-background-png.png" height="200">' },
  {  class: "card",
     title: "Washing Machine",
     brand:"Top Item",
      desc:"Experience effortless cleaning with our powerful washing machine, designed to remove tough stains.",
       img: '<img src="./Assests/imges/washing machine222.png" height="200">' },
  {  class: "card",
     title: " 1.5 Ton Inverter Split AC",
     brand:"dawlance",
      desc:"Dawlance inverter ACs are designed for the extreme Pakistani climate.",
       img: '<img src="../Assests/imges/dawlance1111.webp" height="200">' },
  {  class: "card",
     title: "Deep Freezer",
     brand:"dawlance",
      desc:"Keep your food fresh for longer with our energy-efficient refrigerator,",
       img: '<img src="../Assests/imges/dawlance22222.webp" height="200">' },
  {  class: "card",
     title: "50-inch LED TV",
     brand:"dawlance",
      desc:"The Dawlance 50-inch LED TVs (specifically models 50G22 and 50G3A) feature 4K UHD resolution,",
       img: '<img src="../Assests/imges/dawlance333333.webp" height="200">' },
  {  class: "card",
     title: "Microwave Oven",
     brand:"dawlance",
      desc:"Dawlance microwave ovens offer a versatile range from basic reheating models.",
       img: '<img src="../Assests/imges/dawlance44444.webp" height="200">' },
  {  class: "card",
     title: " RED Double Door Refrigerator",
     brand:"dawlance",
      desc:"Dawlance's refrigerator with a wider and deeper design.",
       img: '<img src="../Assests/imges/dawlance5555.webp" height="200">' },
  {  class: "card",
     title: "Twin Tub Washing Machine",
     brand:"dawlance",
      desc:"Dawlance washing machines, known for European technology, offer advanced features.",
       img: '<img src="../Assests/imges/dawlance6666.webp" height="200">' },
  {  class: "card",
     title: "1 Ton Split AC",
     brand:"Haier",
      desc:"Haier reffers you powerful and energy-efficient cooling with our premium 1-ton AC.",
       img: '<img src="../Assests/imges/haier brand1.webp" height="200">' },
  {  class: "card",
     title: " Haier Washing Machine",
     brand:"Haier",
      desc:"Experience effortless cleaning with our powerful washing machine.",
       img: '<img src="../Assests/imges/haier brand3.png" height="200">' },
  {  class: "card",
     title: "80 inch LED ",
     brand:"Haier",
      desc:"Immerse yourself in stunning clarity with our Ultra-Slim LED TV, featuring vibrant .",
       img: '<img src="../Assests/imges/haier brand 444.png" height="200">' },
  {  class: "card",
     title: "Microwave",
     brand:"Haier",
      desc:"Make cooking and heating faster than ever with our high-performance microwave.",
       img: '<img src="../Assests/imges/haier brand 555.webp" height="200">' },
  {  class: "card",
     title: "2 ton Deep Freezer ",
     brand:"Haier",
      desc:"Keep your food frozen and fresh for longer with our heavy-duty deep freezer.",
       img: '<img src="../Assests/imges/haier brand pic 66.png" height="200">' },
  {  class: "card",
     title: "Samsung Split AC  ",
     brand:"Samsung",
      desc:"Samsung reffers you powerful and energy-efficient cooling with our premium 1-ton AC.",
       img: '<img src="../Assests/imges/samsung brand 1111.avif" height="200">' },
  {  class: "card",
     title: " Two Door Freezer ",
     brand:"Samsung",
      desc:"Keep your food fresh for longer with our energy-efficient refrigerator, featuring rapid cooling and a sleek.",
       img: '<img src="../Assests/imges/samsung111111.webp" height="200">' },
  {  class: "card",
     title: "AI wash washing machine",
     brand:"Samsung",
      desc:"latest features include EcoBubble™ technology for deep cleaning.",
       img: '<img src="../Assests/imges/samsung2222.avif" height="200">' },
  {  class: "card",
     title: "45 inch LED Tv",
     brand:"Samsung",
      desc:"Samsung’s latest 2026 LED TV lineup, including Neo QLED (8K/4K) and Crystal UHD",
       img: '<img src="../Assests/imges/samsung33333333.webp" height="200">' },
  {  class: "card",
     title: "Smart Microwave Air Fryer",
     brand:"Samsung",
      desc:"Samsung's latest microwaves focus on modern aesthetics, utilizing stainless steel",
       img: '<img src="../Assests/imges/samsung444444.webp" height="200">' },
  {  class: "card",
     title: "300L Deep Freezer",
     brand:"Samsung",
      desc:"Samsung deep freezers (chest freezers) are known for their combination of high-capacity storage",
       img: '<img src="../Assests/imges/samsung5555555555.avif" height="200">' },
  {  class: "card",
     title: "sony reon pocket 5",
     brand:"Sony",
      desc:"The Sony Reon Pocket 5 is a 2024 wearable thermo-device that provides personal cooling or heating via a neck.",
       img: '<img src="../Assests/imges/sony1111.webp" height="200">' },
  {  class: "card",
     title: "Play Station 5",
     brand:"Sony",
      desc:"The Sony (ps5) features ultra-high-speed SSD for near-instant loading,custom CPU/GPU integration for 4K gaming",
       img: '<img src="../Assests/imges/sony33333.png" height="200">' },
  {  class: "card",
     title: "Audio System",
     brand:"Sony",
      desc:"Sony audio systems provide immersive, high-power sound with features.",
       img: '<img src="../Assests/imges/sonnyyy77777.avif" height="200">' },
]
let a = document.getElementById("a");
let b = document.getElementById("b");
let titlea = document.getElementById("titlea");
let desca = document.getElementById("desca");
let titleb = document.getElementById("titleb");
let descb = document.getElementById("descb");
let branda = document.getElementById("branda");
let brandb = document.getElementById("brandb");
let imga = document.getElementById("img1")
console.log(imga);
let imgb = document.getElementById("img2");

for (var i = 0; i < data.length; i++) {
  a.innerHTML += `<option value=${data[i].title}>${data[i].title}</option>`;
}

for (var i = 0; i < data.length; i++) {
  b.innerHTML += `<option value=${data[i].title}>${data[i].title}</option>`;
}
a.onchange = (e) => {
  let selectValue = e.target.value;
  let for1;
  for (var i = 0; i < data.length; i++) {
    if (data[i].title.includes(selectValue)) {
      for1 = data[i];
      break;
    }
  }
  titlea.innerHTML = for1.title;
  desca.innerHTML = for1.desc;
  branda.innerHTML = for1.brand;
  imga.innerHTML = for1.img;
};
b.onchange = (e) => {
  let selectValueb = e.target.value;
  let for2;
  for (var i = 0; i < data.length; i++) {
    if (data[i].title.includes(selectValueb)) {
      for2 = data[i];
      break;
    }
  }
  titleb.innerHTML = for2.title;
  descb.innerHTML = for2.desc;
  brandb.innerHTML = for2.brand;
  imgb.innerHTML = for2.img;
};
