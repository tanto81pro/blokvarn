// Kendiliğinden üretildi: game.js'in oda mantığı
const __y=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>0:k===Symbol.iterator?function*(){}:__y,apply:()=>__y,construct:()=>__y,set:()=>true,has:()=>true});
var localStorage={getItem(){return null},setItem(){}},location={search:'?lang=tr',protocol:'https:',pathname:'/',hash:''},navigator={language:'tr-TR',languages:['tr-TR']},matchMedia=()=>({matches:false}),document=__y,window=globalThis;
var ie=__y;var kt=__y;var Ve=__y;var Ts=__y;var uoMat=__y;var uyMat=__y;var Sr=__y;var chMk=__y;
var LG = (() => {
      try {
        let i = localStorage.getItem("as3d_lang");
        if (i == "tr" || i == "en") return i;
      } catch {}
      try {
        let i = new URLSearchParams(location.search).get("lang");
        if (i == "tr" || i == "en") return (localStorage.setItem("as3d_lang", i), i);
      } catch {}
      let t = [navigator.language, ...(navigator.languages || [])].filter(Boolean);
      if (t.some((i) => /^tr\b/i.test(i))) return "tr";
      // Telefonu İngilizce olan ama Türkiye'de yaşayanlar
      try {
        if (/^(Europe\/Istanbul|Asia\/Istanbul|Turkey)$/.test(Intl.DateTimeFormat().resolvedOptions().timeZone)) return "tr";
      } catch {}
      return "en";
    })();
var L = (i, t) => (LG == "en" ? t : i);
function sgH(i) {
    let t = 0x811c9dc5 ^ 0x5bd1e995,
      e = 0x27d4eb2f;
    for (let n = 0; n < i.length; n++) {
      let s = i.charCodeAt(n);
      ((t = Math.imul(t ^ s, 16777619)), (e = Math.imul(e ^ s, 0x5bd1e995)), (e ^= e >>> 15), (t ^= e >>> 13));
    }
    return (
      (t = Math.imul(t ^ (t >>> 16), 0x85ebca6b)),
      (e = Math.imul(e ^ (e >>> 13), 0xc2b2ae35)),
      (t ^= e >>> 7),
      (t >>> 0).toString(36) + "." + (e >>> 0).toString(36)
    );
  }
var Ki = {
      Y: { n: "Yaygın", c: "#cfd6e6", w: 5, coin: 5 },
      N: { n: "Nadir", c: "#7ab8ff", w: 2.5, coin: 10 },
      E: { n: "Efsanevi", c: "#ffb14a", w: 1, coin: 20 },
    };
var Lt = [
      {
        id: 0,
        n: "Taramalı",
        k: "ray",
        auto: 1,
        cd: 0.1,
        dmg: 14,
        spr: 1.5,
        mag: 25,
        rel: 1.5,
        rng: 120,
        kick: 0.9,
        r: "Y",
        price: 200,
        chest: 40,
        ads: 0.75,
      },
      { id: 1, n: "Tabanca", k: "ray", cd: 0.2, dmg: 25, spr: 0.7, mag: 10, rel: 1.1, rng: 110, kick: 1.4, ads: 0.8 },
      { id: 2, n: "Bıçak", k: "melee", auto: 1, cd: 0.5, dmg: 55, rng: 2.7 },
      {
        id: 3,
        n: "Roketatar",
        k: "proj",
        cd: 0.95,
        dmg: 110,
        spl: 4.6,
        spd: 34,
        grav: 0,
        mag: 2,
        rel: 2.4,
        kick: 3.5,
        r: "E",
        price: 1e3,
        chest: 4,
        ads: 0.8,
      },
      {
        id: 4,
        n: "Keskin Nişancı",
        k: "ray",
        cd: 1.2,
        dmg: 92,
        head: 2.2,
        spr: 3.2,
        adsSpr: 0,
        mag: 4,
        rel: 2.1,
        rng: 260,
        kick: 4.5,
        r: "N",
        price: 550,
        chest: 8,
        scope: 1,
        ads: 0.28,
      },
      {
        id: 5,
        n: "Pompalı Tüfek",
        k: "ray",
        cd: 0.7,
        dmg: 12,
        pel: 9,
        spr: 4.2,
        mag: 5,
        rel: 1.9,
        rng: 34,
        fall: 9,
        kick: 3.6,
        r: "Y",
        price: 200,
        chest: 16,
        ads: 0.85,
      },
      {
        id: 6,
        n: "Çift Tabanca",
        k: "ray",
        cd: 0.14,
        dmg: 19,
        spr: 1.6,
        mag: 14,
        rel: 1.3,
        rng: 90,
        kick: 1.1,
        r: "Y",
        price: 200,
        chest: 32,
        dual: 1,
        ads: 0.85,
      },
      {
        id: 7,
        n: "Karabina",
        k: "ray",
        auto: 1,
        cd: 0.105,
        dmg: 18,
        spr: 0.85,
        mag: 18,
        rel: 1.8,
        rng: 150,
        kick: 1.15,
        r: "N",
        price: 550,
        chest: 40,
        ads: 0.6,
      },
      {
        id: 8,
        n: "Gatling",
        k: "ray",
        auto: 1,
        cd: 0.055,
        dmg: 9.5,
        spr: 2.5,
        mag: 60,
        rel: 2.5,
        rng: 110,
        kick: 0.5,
        r: "N",
        price: 550,
        chest: 90,
        spin: 0.45,
        slow: 0.82,
        ads: 0.85,
      },
      {
        id: 9,
        n: "Tatar Yayı",
        k: "proj",
        cd: 1.2,
        dmg: 95,
        head: 1.6,
        spd: 78,
        grav: 9,
        mag: 3,
        rel: 2.3,
        kick: 1.5,
        r: "E",
        price: 1e3,
        chest: 6,
        silent: 1,
        ads: 0.6,
      },
      {
        id: 10,
        n: "Bomba Fırlatıcı",
        k: "proj",
        cd: 0.85,
        dmg: 95,
        spl: 4.2,
        spd: 24,
        grav: 16,
        fuse: 1.6,
        mag: 3,
        rel: 2.3,
        kick: 2.8,
        r: "E",
        price: 1e3,
        chest: 6,
        ads: 0.85,
      },
      {
        id: 11,
        n: "Lazer Tüfeği",
        k: "beam",
        auto: 1,
        cd: 0.05,
        dmg: 5,
        mag: 60,
        rel: 2.6,
        rng: 80,
        kick: 0,
        r: "E",
        price: 1e3,
        chest: 130,
        ads: 0.8,
      },
      {
        id: 12,
        n: "Sekmeli Tüfek",
        k: "ray",
        cd: 0.24,
        dmg: 30,
        spr: 0.6,
        bounce: 3,
        mag: 12,
        rel: 1.5,
        rng: 120,
        kick: 1.8,
        r: "N",
        price: 550,
        chest: 24,
        ads: 0.7,
      },
      { id: 13, n: "Hafif Makineli", k: "ray", auto: 1, cd: 0.07, dmg: 11, spr: 2, mag: 30, rel: 1.4, rng: 70, kick: 0.7, r: "Y", price: 200, chest: 60, ads: 0.8 },
      { id: 14, n: "Avcı Tüfeği", k: "ray", cd: 0.32, dmg: 42, head: 1.8, spr: 0.35, adsSpr: 0.05, mag: 8, rel: 2, rng: 200, kick: 2.2, r: "N", price: 550, chest: 24, ads: 0.45 },
      { id: 15, n: "Altıpatlar", k: "ray", cd: 0.55, dmg: 58, head: 1.7, spr: 0.5, mag: 6, rel: 2.2, rng: 120, kick: 2.6, r: "N", price: 550, chest: 18, ads: 0.75 },
      { id: 16, n: "Seri Pompalı", k: "ray", auto: 1, cd: 0.32, dmg: 9, pel: 8, spr: 4.8, mag: 8, rel: 2.2, rng: 28, fall: 7, kick: 2.6, r: "E", price: 1e3, chest: 16, ads: 0.85 },
    ];
var Qn = [
      { id: "barrier", n: "Cep Bariyeri", i: "🧱", c: "#8fd48f", d: "Önüne 300 canlı bir duvar diker." },
      {
        id: "medkit",
        n: "İlk Yardım Kiti",
        i: "➕",
        c: "#37d67a",
        d: "5 sn boyunca saniyede 12 can. Hasar alsan da durmaz.",
      },
      { id: "beacon", n: "Destek Sinyali", i: "📡", c: "#ffcf6b", d: "Önüne bir sarı sandık çağırır." },
      { id: "power", n: "Güç Kiti", i: "⚡", c: "#ff8fa3", d: "5 sn boyunca hasarın 1,5 katı." },
      { id: "shield", n: "Cep Kalkanı", i: "🛡", c: "#7ab8ff", d: "10 sn boyunca 50 hasar emer." },
    ];
var Dm = ["yellow", "blue", "green"];
var qa = [
      { n: "Çırak", p: 0 },
      { n: "Teneke", p: 0 },
      { n: "Kaktüs", p: 0 },
      { n: "Dalgıç", p: 300 },
      { n: "Aşçı", p: 300 },
      { n: "Kardan", p: 400 },
      { n: "Gece Kuşu", p: 500 },
      { n: "Kozmo", p: 700 },
    ];
var en = [
      { n: "Bıçak", p: 0, s: 0, c: "#9aa6c4", d: "Klasik savurma" },
      { n: "Satır", p: 250, s: 2, c: "#cfd6e6", d: "Yukarıdan indirir" },
      { n: "Kelebek", p: 300, s: 3, f: 1, c: "#e94560", d: "Elde döner, sağ-sol savurur" },
      { n: "Pençe", y: 0.05, p: 400, s: 3, f: 1, c: "#a76bff", d: "Parmakta döner, sağ-sol savurur" },
      { n: "Pala", p: 450, s: 0, c: "#7fc98f", d: "Geniş savurma" },
      { n: "El Baltası", y: 0.08, p: 550, s: 2, f: 1, c: "#b5763b", d: "Döner, yukarıdan indirir" },
      { n: "Kılıç Balığı", p: 700, s: 1, fish: 1, c: "#4f9ad6", d: "Dalgalanır, burnuyla saplar. Guluk guluk!" },
      { n: "Tava", y: 0.03, p: 750, s: 2, bonk: 1, f: 2, c: "#ffcf6b", d: "Tepeden indirir. Bonk!" },
      { n: "Buz Kristali", p: 900, s: 1, f: 2, c: "#8fe6ff", d: "Işıldar, saplar" },
      { n: "Katana", p: 1e3, s: 3, c: "#e8edf4", d: "Uzun, sağ-sol savurur" },
      { n: "Altın Hançer", p: 1200, s: 1, f: 1, c: "#ffb52e", d: "Döner, saplar" },
      { n: "Neon Kılıç", p: 1500, s: 3, f: 2, c: "#4dffd2", d: "Parlar, sağ-sol savurur" },
      { n: "Lav Katana", p: 2500, s: 3, c: "#ff5a2a", d: "Uzun, kızgın lav rengi", src: 9 },
      { n: "Gece Hançeri", p: 2000, s: 1, f: 1, c: "#7b5cff", d: "Döner, saplar", src: 10 },
      { n: "Elmas Kılıç", p: 4000, s: 3, f: 2, c: "#9ff3ff", d: "Elmas gibi parlar", src: 11 },
      { n: "Galaksi Bıçağı", p: 3000, s: 0, c: "#ff5fd2", d: "Klasik savurma, uzay renkleri", src: 0 },
    ];
var Nc = 3;
var Um = [
      {
        see: 48,
        aw: 0.62,
        th: 0.72,
        dif: 3.6,
        ts: 2.7,
        sp: 4.4,
        dmg: 0.5,
        mv: 0.7,
        jmp: 0.03,
        cd: 2.7,
        pz: 0.2,
        foc: 1,
        hunt: 0.3,
        eq: 0.5,
        dash: 0.15,
        head: 0,
        prj: 4,
      },
      {
        see: 70,
        aw: 0.95,
        th: 0.55,
        dif: 2.3,
        ts: 4,
        sp: 2.6,
        dmg: 0.7,
        mv: 0.84,
        jmp: 0.1,
        cd: 2.1,
        pz: 0.14,
        foc: 2,
        hunt: 0.55,
        eq: 1.2,
        dash: 0.6,
        head: 1,
        prj: 2.2,
      },
      {
        see: 95,
        aw: 2.3,
        th: 0.3,
        dif: 0.75,
        ts: 8,
        sp: 0.9,
        dmg: 0.95,
        mv: 1,
        jmp: 0.32,
        cd: 1.3,
        pz: 0.07,
        foc: 9,
        hunt: 0.8,
        eq: 2,
        dash: 1.6,
        head: 1,
        prj: 0.7,
      },
    ];
var $o = [0, 5, 7, 6, 12, 8, 3, 11, 4, 10, 9, 1, 2];
var Vr = [
      { n: "El Salla", e: "👋", d: 2.2, f: [0, 0, 0, 0, 0] },
      { n: "Yumruk At", e: "👊", d: 1.3, f: [1, 1, 1, 1, 1] },
      { n: "Beğendim", e: "👍", d: 2, f: [0, 1, 1, 1, 1] },
      { n: "Beğenmedim", e: "👎", d: 2, f: [0, 1, 1, 1, 1] },
      { n: "Zafer", e: "✌️", d: 2.1, f: [1, 0, 0, 1, 1] },
      { n: "Gel Gel", e: "🫴", d: 2.2, f: [0, 0, 0, 0, 0] },
      { n: "Dur", e: "✋", d: 1.9, f: [0, 0, 0, 0, 0] },
      { n: "Rock", e: "🤘", d: 2.2, f: [1, 0, 1, 1, 0] },
      { n: "Yok Öyle", e: "☝️", d: 2.1, f: [1, 0, 1, 1, 1] },
      { n: "Parmak Şıklat", e: "🫰", d: 1.7, f: [0.5, 0.2, 0.3, 1, 1] },
      { n: "Sus!", e: "🤫", d: 2.2, f: [1, 0, 1, 1, 1] },
      { n: "Dalgalandır", e: "🌊", d: 2.6, f: [0.2, 0, 0, 0, 0] },
      { n: "Vır Vır", e: "🗣️", d: 2.3, f: [0, 0, 0, 0, 0] },
      { n: "Ezik", e: "🇱", d: 2.2, f: [0, 0, 1, 1, 1] },
      { n: "Uykum Geldi", e: "🥱", d: 2.3, f: [0.2, 0.1, 0.1, 0.1, 0.1] },
      { n: "Küçücük", e: "🤏", d: 2.2, f: [0.3, 0.45, 1, 1, 1] },
      { n: "Kış Kış", e: "💨", d: 2, f: [0.2, 0, 0, 0, 0] },
      { n: "Ağla Ağla", e: "😭", d: 2.2, f: [1, 1, 1, 1, 1] },
      { n: "Paraları Say", e: "🤑", d: 2.2, f: [0.6, 0.5, 0.5, 1, 1] },
      { n: "Tozunu Silk", e: "😎", d: 2, f: [0.2, 0.1, 0.1, 0.1, 0.1] },
    ];
var vi = {
      da: [
        { n: "Selam", p: 0, d: "El sallar" },
        { n: "Zıpzıp", p: 300, d: "Kollar bacaklar açılır kapanır" },
        { n: "Robot", p: 400, d: "Kesik kesik hareket" },
        { n: "Değirmen", p: 500, d: "Kollar fır fır döner" },
        { n: "Topaç", p: 600, d: "Kendi etrafında döner" },
        { n: "Kurbağa", p: 750, d: "Çömelip zıplar" },
      ],
      ke: [
        { n: "Küpler", p: 0, d: "Öldürme efekti", c: ["#9aa6c4", "#cfd6e6"] },
        { n: "Konfeti", p: 300, d: "Öldürme efekti", c: ["#ff5f7e", "#ffcf6b", "#4dffd2", "#7ab8ff", "#b98bff"] },
        { n: "Baloncuk", p: 400, d: "Öldürme efekti", c: ["#bfe9ff", "#ffffff", "#7fd0ff"] },
        { n: "Altın Yağmuru", p: 600, d: "Öldürme efekti", c: ["#ffb52e", "#ffd980", "#fff0c2"] },
        { n: "Havai Fişek", p: 800, d: "Öldürme efekti", c: ["#ff5f7e", "#ffcf6b", "#ffffff", "#b98bff"] },
        { n: "Şimşek", p: 1e3, d: "Öldürme efekti", c: ["#9fe3ff", "#ffffff", "#5aa8ff"] },
        { n: "Kalpler", p: 1200, d: "Öldürme efekti", c: ["#ff4d6d", "#ff8fa3", "#ffd1dc"] },
        { n: "Lav", p: 1800, d: "Öldürme efekti", c: ["#ff3d00", "#ff8a00", "#ffd000", "#5a1a00"] },
        { n: "Elmas Tozu", p: 2400, d: "Öldürme efekti", c: ["#bff6ff", "#7fe0ff", "#ffffff", "#d9b3ff"] },
        { n: "Galaksi", p: 3500, d: "Öldürme efekti", c: ["#2a0d5e", "#7b3dff", "#ff5fd2", "#ffffff", "#3dd2ff"] },
      ],
      tr: [
        { n: "Klasik", p: 0, d: "Atılma izi", c: ["#ffffff", "#a76bff", "#ff8fa3"] },
        { n: "Ateş", p: 250, d: "Atılma izi", c: ["#ff5f3d", "#ff8a3d", "#ffcf6b"] },
        { n: "Buz", p: 250, d: "Atılma izi", c: ["#a9ecff", "#ffffff", "#5aa8ff"] },
        { n: "Zehir", p: 350, d: "Atılma izi", c: ["#8fff6b", "#37d67a", "#d6ff9c"] },
        {
          n: "Gökkuşağı",
          p: 500,
          d: "Atılma izi",
          c: ["#ff5f7e", "#ff9f4a", "#ffe36b", "#4be08a", "#5aa8ff", "#b98bff"],
        },
        { n: "Altın", p: 700, d: "Atılma izi", c: ["#ffb52e", "#ffd980", "#fff0c2"] },
        { n: "Neon", p: 900, d: "Atılma izi", c: ["#4dffd2", "#ff4dd8", "#ffffff"] },
        { n: "Lav", p: 1300, d: "Atılma izi", c: ["#ff3d00", "#ff8a00", "#ffd000"] },
        { n: "Elmas", p: 2200, d: "Atılma izi", c: ["#bff6ff", "#ffffff", "#7fe0ff"] },
        { n: "Galaksi", p: 3200, d: "Atılma izi", c: ["#7b3dff", "#ff5fd2", "#3dd2ff", "#ffffff"] },
      ],
      nc: [
        { n: "Beyaz", p: 0, d: "İsim rengi", c: ["#ffffff"] },
        { n: "Turkuaz", p: 300, d: "İsim rengi", c: ["#4dffd2"] },
        { n: "Pembe", p: 300, d: "İsim rengi", c: ["#ff8fd0"] },
        { n: "Yeşil", p: 300, d: "İsim rengi", c: ["#8fff6b"] },
        { n: "Turuncu", p: 300, d: "İsim rengi", c: ["#ff9f4a"] },
        { n: "Altın", p: 600, d: "İsim rengi", c: ["#ffcf3d"] },
        {
          n: "Gökkuşağı",
          p: 1200,
          d: "Renk değiştiren isim",
          c: ["#ff5f7e", "#ffe36b", "#4be08a", "#5aa8ff", "#b98bff"],
        },
        { n: "Kırmızı", p: 300, d: "İsim rengi", c: ["#ff4d5e"] },
        { n: "Mor", p: 300, d: "İsim rengi", c: ["#b98bff"] },
        { n: "Mavi", p: 300, d: "İsim rengi", c: ["#5aa8ff"] },
        { n: "Elmas", p: 1800, d: "Parlayan isim", c: ["#bff6ff", "#7fe0ff"] },
        { n: "Ateş", p: 2500, d: "Alev gibi yanan isim", c: ["#ff3d00", "#ff8a00", "#ffd000"] },
        { n: "Galaksi", p: 4000, d: "Uzay renklerinde akan isim", c: ["#7b3dff", "#ff5fd2", "#3dd2ff"] },
      ],
    };
var ue = {
      dm: { n: "Serbest Savaş", d: "Herkes tek. 2:30 sürer, en çok öldüren kazanır.", time: 150, max: 10, resp: 3 },
      tdm: {
        n: "Takım Savaşı",
        d: "Mavi turuncuya karşı. 40 öldürme.",
        goal: 40,
        time: 480,
        max: 10,
        team: 1,
        resp: 3.5,
      },
      gg: {
        n: "Silah Yarışı",
        d: "Her öldürmede silahın değişir. 13 silahı bitiren kazanır, sonuncusu bıçak! Bıçaklanan bir silah geri düşer.",
        goal: 13,
        time: 600,
        max: 10,
        gg: 1,
        resp: 2,
      },
      zm: {
        n: "Zombi Salgını",
        d: "Biri zombi başlar. Zombiler bıçakla avlar, ölen insan zombi olur. 2:30 dayanan insanlar kazanır!",
        time: 150,
        max: 10,
        team: 1,
        zm: 1,
        resp: 4,
      },
      br: { n: "Son Kalan", d: "Tek can, bol sandık, daralan bölge.", time: 600, max: 10, br: 1 },
      bb: { n: "Ada Savaşı", d: "Dev ada, 30 savaşçı. Uçaktan silahsız atla, sandıklardan silah topla, daralan bölgede son kalan ol!", time: 900, max: 30, hm: 10, br: 1, bb: 1 },
      duel: { n: "Düello", d: "1v1. İlk 5 öldürmeyi yapan kazanır.", goal: 5, time: 360, max: 2, resp: 2.5 },
    };
var km = LG == "en" ? ["Shadow", "Cobra", "Chief", "Hunter", "Lone Wolf", "Storm", "Savage", "Samurai", "Viper", "Blaze", "Jackal"] : ["Gölge", "Kobra", "Reis", "Avcı", "Kara Kurt", "Fırtına", "Vahşi", "Samuray", "Yılan", "Poyraz", "Çakal"];
var St = (i, t, e) => (i < t ? t : i > e ? e : i);
var Ft = (i, t, e) => i + (t - i) * e;
var Ji = (i, t) => {
      let e = (t - i) % 6.283185307;
      return (e > Math.PI && (e -= 6.283185307), e < -Math.PI && (e += 6.283185307), e);
    };
var Ya = (i) => () => {
      ((i |= 0), (i = (i + 1831565813) | 0));
      let t = Math.imul(i ^ (i >>> 15), 1 | i);
      return ((t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t), ((t ^ (t >>> 14)) >>> 0) / 4294967296);
    };
function Nm(i, t) {
    let e = Lt.filter((r) => r.chest),
      n = (r) => (i == "blue" ? { Y: 1, N: 4, E: 6 }[r.r] : Ki[r.r].w),
      s = e.reduce((r, a) => r + n(a), 0) * t();
    for (let r of e) if (((s -= n(r)), s <= 0)) return r.id;
    return e.at(-1).id;
  }
function Fm(i, t) {
    let e = [
        [
          [0, 78],
          ["Y", 22],
        ],
        [
          [0, 50],
          ["Y", 36],
          ["N", 14],
        ],
        [
          [0, 25],
          ["Y", 35],
          ["N", 30],
          ["E", 10],
        ],
      ][i],
      n = t() * 100,
      s = 0;
    for (let [a, o] of e)
      if (((n -= o), n <= 0)) {
        s = a;
        break;
      }
    if (!s) return 1;
    let r = Lt.filter((a) => a.r == s);
    return r[(t() * r.length) | 0].id;
  }
var Fe = 0.5;
var I = {
      conc: 1,
      asph: 2,
      grass: 3,
      dirt: 4,
      sand: 5,
      sbrick: 6,
      brick: 7,
      plank: 8,
      dwood: 9,
      metal: 10,
      cRed: 11,
      cBlu: 12,
      cGrn: 13,
      cYel: 14,
      roof: 15,
      cream: 16,
      teal: 17,
      tile: 18,
      scw: 19,
      scf: 20,
      nCy: 21,
      nPk: 22,
      lamp: 23,
      leaf: 24,
      bark: 25,
      crate: 26,
      win: 27,
      stone: 28,
      haz: 29,
      marb: 30,
      nOr: 31,
      snow: 32,
      pad: 33,
      cloth: 34,
      clothB: 35,
    };
var Gr = class {
      constructor(t, e, n) {
        ((this.sx = t * 2),
          (this.sy = e * 2),
          (this.sz = n * 2),
          (this.X = t),
          (this.Y = e),
          (this.Z = n),
          (this.d = new Uint8Array(this.sx * this.sy * this.sz)),
          (this.pads = []),
          (this.spawns = []),
          (this.chests = []),
          (this.dyn = []));
      }
      i(t, e, n) {
        return t + this.sx * (n + this.sz * e);
      }
      g(t, e, n) {
        return e < 0
          ? this.vd
            ? 0
            : 1
          : t < 0 || n < 0 || t >= this.sx || n >= this.sz
            ? e < this.sy && !this.nw
              ? 255
              : 0
            : e >= this.sy
              ? 0
              : this.d[t + this.sx * (n + this.sz * e)];
      }
      b(t, e, n, s, r, a, o) {
        ((t = Math.round(t * 2)),
          (e = Math.round(e * 2)),
          (n = Math.round(n * 2)),
          (s = Math.round(s * 2)),
          (r = Math.round(r * 2)),
          (a = Math.round(a * 2)));
        for (let l = Math.max(0, e); l < Math.min(this.sy, e + r); l++)
          for (let c = Math.max(0, n); c < Math.min(this.sz, n + a); c++)
            for (let h = Math.max(0, t); h < Math.min(this.sx, t + s); h++) this.d[this.i(h, l, c)] = o;
        return this;
      }
      st(t, e, n, s, r, a, o) {
        for (let l = 0; l < r; l++) {
          let c = (l + 1) * Fe,
            h = l * Fe;
          (a == 0 && this.b(t + h, e, n, Fe, c, s, o),
            a == 2 && this.b(t - h - Fe, e, n, Fe, c, s, o),
            a == 1 && this.b(t, e, n + h, s, c, Fe, o),
            a == 3 && this.b(t, e, n - h - Fe, s, c, Fe, o));
        }
        return this;
      }
      room(t, e, n, s, r, a, o, l, c) {
        return (
          this.b(t, e, n, s, r, a, o),
          this.b(t + Fe, e, n + Fe, s - 1, r, a - 1, 0),
          l && this.b(t, e - Fe, n, s, Fe, a, l),
          c && this.b(t, e + r, n, s, Fe, a, c),
          this
        );
      }
      mirror() {
        let { sx: t, sy: e, sz: n, d: s } = this,
          r = n >> 1;
        for (let o = 0; o < e; o++)
          for (let l = 0; l < r; l++)
            for (let c = 0; c < t; c++) s[this.i(t - 1 - c, o, n - 1 - l)] = s[this.i(c, o, l)];
        let a = (o) => [this.X - o[0], o[1], this.Z - o[2], ...o.slice(3)];
        return (
          this.pads.push(...this.pads.map(a)),
          this.chests.push(...this.chests.map(a)),
          this.spawns.push(
            ...this.spawns.map((o) => {
              let l = a(o);
              return ((l[3] = o[3] + Math.PI), l);
            }),
          ),
          this
        );
      }
      hit(t, e, n, s, r, a) {
        let o = Math.floor(t * 2),
          l = Math.floor((s - 1e-6) * 2),
          c = Math.floor(n * 2),
          h = Math.floor((a - 1e-6) * 2),
          u = Math.floor(e * 2 + 1e-4),
          f = Math.floor((r - 1e-6) * 2);
        for (let m = u; m <= f; m++)
          for (let x = c; x <= h; x++) for (let p = o; p <= l; p++) if (this.g(p, m, x)) return !0;
        for (let m of this.dyn)
          if (s > m.x0 && t < m.x1 && r > m.y0 + 1e-4 && e < m.y1 - 1e-4 && a > m.z0 && n < m.z1) return !0;
        return !1;
      }
      ray(t, e, n, s, r, a, o) {
        let l = Math.floor(t * 2),
          c = Math.floor(e * 2),
          h = Math.floor(n * 2),
          u = Math.sign(s),
          f = Math.sign(r),
          m = Math.sign(a),
          x = u ? Fe / Math.abs(s) : 1e9,
          p = f ? Fe / Math.abs(r) : 1e9,
          g = m ? Fe / Math.abs(a) : 1e9,
          d = u ? (u > 0 ? (l + 1) * Fe - t : t - l * Fe) / Math.abs(s) : 1e9,
          v = f ? (f > 0 ? (c + 1) * Fe - e : e - c * Fe) / Math.abs(r) : 1e9,
          M = m ? (m > 0 ? (h + 1) * Fe - n : n - h * Fe) / Math.abs(a) : 1e9,
          y = 0,
          A = [0, 0, 0],
          _ = null;
        for (let C = 0; C < 900; C++) {
          let b = this.g(l, c, h);
          if (b && y > 0) {
            _ = { t: y, n: A, ty: b };
            break;
          }
          if (
            (d < v && d < M
              ? ((y = d), (d += x), (l += u), (A = [-u, 0, 0]))
              : v < M
                ? ((y = v), (v += p), (c += f), (A = [0, -f, 0]))
                : ((y = M), (M += g), (h += m), (A = [0, 0, -m])),
            y >= o || c > this.sy + 20)
          )
            break;
        }
        let T = _ ? Math.min(_.t, o) : o;
        for (let C of this.dyn) {
          let b = zc(t, e, n, s, r, a, C.x0, C.y0, C.z0, C.x1, C.y1, C.z1);
          b && b.t < T && ((T = b.t), (_ = { t: b.t, n: b.n, ty: I.metal, dyn: C }));
        }
        return _ && _.t <= o ? _ : null;
      }
      los(t, e) {
        let n = e[0] - t[0],
          s = e[1] - t[1],
          r = e[2] - t[2],
          a = Math.hypot(n, s, r);
        return a < 0.01 ? !0 : !this.ray(t[0], t[1], t[2], n / a, s / a, r / a, a);
      }
      floor(t, e, n) {
        for (let s = Math.min(this.sy - 1, Math.floor(e * 2)); s >= 0; s--)
          if (this.g(Math.floor(t * 2), s, Math.floor(n * 2))) return (s + 1) * Fe;
        return 0;
      }
    };
function zc(i, t, e, n, s, r, a, o, l, c, h, u) {
    let f = 0,
      m = 1e9,
      x = null;
    for (let [p, g, d, v, M] of [
      [i, n, a, c, 0],
      [t, s, o, h, 1],
      [e, r, l, u, 2],
    ]) {
      if (Math.abs(g) < 1e-9) {
        if (p < d || p > v) return null;
        continue;
      }
      let y = (d - p) / g,
        A = (v - p) / g,
        _ = -1;
      if (
        (y > A && (([y, A] = [A, y]), (_ = 1)),
        y > f && ((f = y), (x = [0, 0, 0]), (x[M] = _)),
        (m = Math.min(m, A)),
        f > m)
      )
        return null;
    }
    return x ? { t: f, n: x } : null;
  }
var Oc = (i, t, e, n, s) => {
    if (
      (i.b(0, 0, 0, i.X, 1, i.Z, t),
      i
        .b(0, 1, 0, i.X, n, 1, e)
        .b(0, 1, i.Z - 1, i.X, n, 1, e)
        .b(0, 1, 0, 1, n, i.Z, e)
        .b(i.X - 1, 1, 0, 1, n, i.Z, e),
      s)
    )
      for (let r = 0; r < i.X; r += 2)
        (i.b(r, 1 + n, 0, 1, 0.5, 1, s).b(r, 1 + n, i.Z - 1, 1, 0.5, 1, s),
          i.b(0, 1 + n, r, 1, 0.5, 1, s).b(i.X - 1, 1 + n, r, 1, 0.5, 1, s));
  };
function X_() {
    let i = new Gr(64, 20, 64);
    Oc(i, I.conc, I.conc, 2, I.haz);
    for (let e = 2; e < 62; e += 10) i.b(e, 0.5, 1, 1, 0.5, 62, I.asph);
    let t = (e, n, s, r, a, o) => {
      let [l, c] = r ? [6, 2.5] : [2.5, 6];
      (i.b(e, n, s, l, 2.5, c, a),
        o && (r ? i.b(e, n + 0, s + 0.5, l, 2, 1.5, 0) : i.b(e + 0.5, n + 0, s, 1.5, 2, c, 0)));
    };
    (t(6, 1, 9, 1, I.cRed, 1),
      t(6, 3.5, 9, 1, I.cBlu),
      t(13.5, 1, 9, 1, I.cYel),
      t(5, 1, 15, 0, I.cGrn, 1),
      t(5, 3.5, 15, 0, I.cRed),
      t(10.5, 1, 17, 0, I.cBlu),
      t(19, 1, 14, 1, I.cGrn),
      t(27, 1, 5, 0, I.cRed, 1),
      t(31, 1, 5, 0, I.cYel),
      t(29, 3.5, 5.5, 0, I.cBlu),
      t(38, 1, 9, 1, I.cBlu, 1),
      t(38, 3.5, 9, 1, I.cGrn),
      t(47, 1, 6, 0, I.cRed),
      t(51, 1, 12, 1, I.cYel, 1),
      t(45, 1, 18, 1, I.cGrn),
      t(24, 1, 22, 1, I.cRed, 1),
      t(6, 1, 25, 1, I.cYel),
      t(14, 1, 25, 0, I.cBlu, 1),
      t(37, 1, 22, 0, I.cBlu),
      i.st(19, 1, 17, 2, 5, 0, I.metal),
      i.b(21.5, 3, 16.5, 3.5, 0.5, 2.5, I.metal),
      i.st(38, 1, 12, 2, 5, 0, I.metal),
      i.b(40.5, 3, 11.5, 4, 0.5, 2.5, I.metal),
      i.room(50, 1, 19, 12, 6, 12, I.teal, I.conc, I.metal),
      i.b(50, 1, 23, 0.5, 3, 3, 0).b(54, 1, 19, 3, 3, 0.5, 0).b(55, 1, 30.5, 3, 3, 0.5, 0),
      i.b(50.5, 4, 19.5, 3, 0.5, 11, I.metal).st(57, 1, 28, 2, 6, 2, I.metal),
      i.b(53.5, 4, 28, 0.5, 0.5, 2, I.metal),
      i.b(50, 4.5, 24, 0.5, 1.5, 2, 0),
      i.b(58, 1, 21, 2, 1.5, 2, I.crate).b(59, 1, 25, 1.5, 1.5, 1.5, I.crate),
      i.b(55, 6.5, 24, 2, 0.5, 1, I.lamp).b(51.5, 3.5, 21, 1, 0.5, 1, I.lamp),
      i.b(61.5, 3, 22, 0.5, 1, 6, I.win));
    for (let [e, n] of [
      [28, 14],
      [35, 14],
    ])
      i.b(e, 1, n, 1, 11, 1, I.haz);
    (i.b(27, 12, 13.5, 10, 1, 2, I.cYel),
      i.b(31, 12, 15.5, 2, 1, 16.5, I.cYel),
      i.b(31.5, 8, 29, 1, 4, 1, I.metal).b(30.5, 7, 28, 3, 1, 3, I.metal));
    for (let [e, n, s] of [
      [3, 22, 1],
      [17, 20, 1.5],
      [23.5, 11, 1],
      [26, 18.5, 1],
      [33, 18, 1.5],
      [42, 15, 1],
      [46, 14, 1.5],
      [34, 26, 1],
      [20, 28, 1.5],
      [28, 28, 1],
      [10, 29, 1],
      [44, 27, 1.5],
      [47, 28.5, 1],
    ])
      i.b(e, 1, n, s, s, s, I.crate);
    i.b(22, 1, 30.5, 4, 1, 1, I.conc).b(38, 1, 30.5, 4, 1, 1, I.conc);
    for (let [e, n] of [
      [16, 5],
      [43, 5],
      [35, 20],
      [22, 27],
      [8, 21.5],
    ])
      i.b(e, 1, n, 0.5, 4, 0.5, I.metal).b(e - 0.5, 5, n - 0.5, 1.5, 0.5, 1.5, I.lamp);
    return (
      i.pads.push([26, 1, 15.5, 11.5]),
      i.spawns.push(
        [4, 1, 5, 0.6],
        [10, 1, 4, 0.3],
        [18, 1, 5, 0],
        [24, 1, 4, 0],
        [36, 1, 4, 0],
        [44, 1, 4, 0],
        [56, 1, 5, -0.5],
        [60, 1, 10, -1],
        [60, 1, 16, -1.2],
        [3, 1, 12, 1],
      ),
      i.chests.push(
        [56, 1, 25.5],
        [9, 1, 10.2],
        [28.2, 1, 8],
        [41, 1, 10.2],
        [15.2, 1, 28],
        [22, 3.5, 15.2],
        [52, 4.5, 25],
        [33, 1, 30],
      ),
      i.mirror(),
      (i.name = "Liman"),
      (i.sky = 0),
      i
    );
  }
function q_() {
    let i = new Gr(64, 20, 64);
    (Oc(i, I.stone, I.sbrick, 4, I.sbrick), i.b(26, 0.5, 1, 12, 0.5, 62, I.tile), i.b(1, 0.5, 26, 62, 0.5, 12, I.tile));
    let t = (e, n, s, r, a, o, l = {}) => {
      (i.room(e, 1, n, s, 3.5, r, a, I.plank), i.b(e, 1 + 3.5, n, s, 0.5, r, I.dwood));
      for (let [u, f] of o)
        (u == 0 && i.b(e + s - 0.5, 1, n + f, 0.5, 2.5, 2, 0),
          u == 2 && i.b(e, 1, n + f, 0.5, 2.5, 2, 0),
          u == 1 && i.b(e + f, 1, n + r - 0.5, 2, 2.5, 0.5, 0),
          u == 3 && i.b(e + f, 1, n, 2, 2.5, 0.5, 0));
      for (let [u, f] of l.win || [])
        (u == 0 && i.b(e + s - 0.5, 2, n + f, 0.5, 1.5, 1.5, 0),
          u == 2 && i.b(e, 2, n + f, 0.5, 1.5, 1.5, 0),
          u == 1 && i.b(e + f, 2, n + r - 0.5, 1.5, 1.5, 0.5, 0),
          u == 3 && i.b(e + f, 2, n, 1.5, 1.5, 0.5, 0));
      if (l.up) {
        (i.room(e, 5, n, s, 3, r, a), i.b(e, 8, n, s, 0.5, r, l.roof || I.roof));
        for (let [f, m] of l.uw || [])
          (f == 0 && i.b(e + s - 0.5, 5, n + m, 0.5, 2.5, 2, 0),
            f == 1 && i.b(e + m, 5, n + r - 0.5, 2, 2.5, 0.5, 0),
            f == 2 && i.b(e, 5, n + m, 0.5, 2.5, 2, 0),
            f == 3 && i.b(e + m, 5, n, 2, 2.5, 0.5, 0));
        let u = e + 1;
        (i.b(u, 1 + 3.5, n + 0.5, 4, 0.5, 1.5, 0),
          i.st(u, 1, n + 0.5, 1.5, 8, 0, I.plank),
          i.b(u + 4, 1 + 3.5, n + 0.5, 0.5, 0.5, 1.5, I.dwood));
      } else
        l.par &&
          i
            .b(e, 5, n, s, 1, 0.5, a)
            .b(e, 5, n + r - 0.5, s, 1, 0.5, a)
            .b(e, 5, n, 0.5, 1, r, a)
            .b(e + s - 0.5, 5, n, 0.5, 1, r, a);
      i.b(e + s / 2 - 0.5, 4, n + r / 2 - 0.5, 1, 0.5, 1, I.lamp);
    };
    (t(
      5,
      5,
      10,
      9,
      I.cream,
      [
        [0, 5],
        [1, 3],
      ],
      {
        up: 1,
        win: [[1, 7]],
        uw: [
          [0, 3],
          [1, 5],
        ],
      },
    ),
      t(
        17,
        4,
        8,
        8,
        I.brick,
        [
          [1, 3],
          [0, 4],
        ],
        { par: 1, win: [[2, 3]] },
      ),
      i.b(15, 4.5, 8, 2, 0.5, 2, I.plank),
      i.b(17, 5, 8, 0.5, 1, 2, 0),
      t(
        5,
        17,
        9,
        8,
        I.teal,
        [
          [0, 3],
          [3, 4],
        ],
        {
          par: 1,
          win: [
            [1, 2],
            [1, 5],
          ],
        },
      ),
      i.b(10, 4.5, 14, 2, 0.5, 3, I.plank),
      i.b(10, 5, 17, 2, 1, 0.5, 0),
      t(
        17,
        16,
        7,
        8,
        I.cream,
        [
          [1, 2],
          [0, 3],
        ],
        {
          up: 1,
          uw: [
            [1, 2],
            [0, 3],
            [2, 3],
          ],
        },
      ),
      i.b(14, 4.5, 19, 3, 0.5, 2, I.plank),
      i.b(13.5, 5, 19, 0.5, 1, 2, 0),
      t(
        40,
        5,
        9,
        8,
        I.teal,
        [
          [2, 3],
          [1, 4],
        ],
        {
          up: 1,
          uw: [
            [2, 3],
            [1, 4],
            [0, 3],
          ],
        },
      ),
      t(
        51,
        4,
        9,
        9,
        I.brick,
        [
          [1, 4],
          [2, 4],
        ],
        { par: 1, win: [[1, 1]] },
      ),
      i.b(49, 4.5, 8, 2, 0.5, 2, I.plank),
      i.b(51, 5, 8, 0.5, 1, 2, 0),
      t(
        40,
        16,
        8,
        9,
        I.brick,
        [
          [2, 3],
          [1, 3],
        ],
        { par: 1, win: [[0, 3]] },
      ),
      t(
        51,
        17,
        9,
        8,
        I.cream,
        [
          [2, 3],
          [3, 4],
        ],
        {
          up: 1,
          uw: [
            [2, 3],
            [1, 4],
          ],
        },
      ),
      i.b(48, 4.5, 20, 3, 0.5, 2, I.plank),
      i.b(47.5, 5, 20, 0.5, 1, 2, 0),
      i.b(44, 4.5, 13, 2, 0.5, 3, I.plank),
      i.b(44, 5, 16, 2, 1, 0.5, 0),
      i.st(36, 1, 20, 2, 8, 0, I.sbrick),
      i.b(40, 5, 20, 0.5, 1, 2, 0),
      i.st(29, 1, 5, 2, 8, 2, I.sbrick),
      i.b(24.5, 5, 5, 0.5, 1, 2, 0));
    for (let [e, n, s] of [
      [30, 8, I.cloth],
      [33, 12, I.clothB],
      [28, 15, I.clothB],
      [33, 17, I.cloth],
    ])
      i.b(e, 1, n, 0.5, 2.5, 0.5, I.dwood)
        .b(e + 3, 1, n, 0.5, 2.5, 0.5, I.dwood)
        .b(e, 1, n + 2, 0.5, 2.5, 0.5, I.dwood)
        .b(e + 3, 1, n + 2, 0.5, 2.5, 0.5, I.dwood)
        .b(e - 0.5, 3.5, n - 0.5, 4.5, 0.5, 3.5, s)
        .b(e + 0.5, 1, n + 1, 2.5, 1, 1, I.plank);
    for (let [e, n, s] of [
      [2, 14, 1],
      [15, 15, 1.5],
      [26, 2, 1.5],
      [37, 9, 1],
      [49.5, 15, 1.5],
      [61, 14, 1],
      [26, 21, 1],
      [35, 23.5, 1.5],
      [3, 28, 1.5],
      [12, 27, 1],
      [50, 28, 1],
      [58, 29, 1.5],
      [20, 30, 1],
      [44, 30.5, 1],
    ])
      i.b(e, 1, n, s, s, s, I.crate);
    i.b(28, 1, 28, 8, 1, 8, I.marb)
      .b(28.5, 1.5, 28.5, 7, 0.5, 7, I.win)
      .b(31, 1, 31, 2, 3, 2, I.marb)
      .b(30.5, 4, 30.5, 3, 0.5, 3, I.marb)
      .b(31.5, 4.5, 31.5, 1, 0.5, 1, I.lamp);
    for (let [e, n] of [
      [25, 26],
      [38.5, 26],
      [26, 13.5],
    ])
      i.b(e, 1, n, 0.5, 3.5, 0.5, I.dwood).b(e - 0.5, 4.5, n - 0.5, 1.5, 0.5, 1.5, I.lamp);
    return (
      i.pads.push([31.5, 1, 24, 12]),
      i.spawns.push(
        [3, 1, 3, 0.7],
        [32, 1, 3, 0],
        [38, 1, 3, 0],
        [61, 1, 3, -0.7],
        [3, 1, 16, 1.2],
        [61.5, 1, 16.5, -1.2],
        [26, 1, 18.5, 1],
        [50, 1, 14.5, -1],
        [12, 1, 15.5, 1],
        [31.5, 1, 13, 0],
      ),
      i.chests.push(
        [12, 1, 11],
        [21, 1, 8],
        [46, 5, 10],
        [9, 1, 21.5],
        [57, 5, 22],
        [20.5, 5, 21],
        [55, 1, 8],
        [44, 1, 22],
      ),
      i.mirror(),
      (i.name = "Çarşı"),
      (i.sky = 1),
      i
    );
  }
function Y_() {
    let i = new Gr(60, 22, 60);
    (Oc(i, I.sand, I.sbrick, 5, I.sbrick),
      i.b(1, 4.5, 1, 58, 0.5, 2, I.sbrick).b(1, 4.5, 1, 2, 0.5, 29, I.sbrick).b(57, 4.5, 1, 2, 0.5, 29, I.sbrick),
      i.st(9, 1, 3, 2, 8, 2, I.sbrick),
      i.b(3, 4.5, 3, 2, 0.5, 2, I.sbrick),
      i.st(51, 1, 3, 2, 8, 0, I.sbrick),
      i.b(55, 4.5, 3, 2, 0.5, 2, I.sbrick),
      i.st(3, 1, 14, 2, 8, 1, I.sbrick),
      i.b(3, 4.5, 18, 2, 0.5, 2, I.sbrick),
      i.st(55, 1, 16, 2, 8, 1, I.sbrick),
      i.b(55, 4.5, 20, 2, 0.5, 2, I.sbrick));
    let t = (s, r) => {
      (i
        .b(s, 1, r, 6, 8, 6, I.sbrick)
        .b(s + 1, 1, r + 1, 4, 3, 4, 0)
        .b(s + 1, 5, r + 1, 4, 3.5, 4, 0)
        .b(s + 2, 1, r + 5, 2, 2.5, 1, 0)
        .b(s, 5, r + 2, 1, 2.5, 2, 0)
        .b(s + 5, 5, r + 2, 1, 2.5, 2, 0)
        .b(s + 2, 5.5, r + 5, 2, 1.5, 1, 0)
        .b(s + 2.5, 3.5, r + 2.5, 1, 0.5, 1, I.lamp),
        i.b(s - 2, 4.5, r + 2, 2, 0.5, 2, I.plank).b(s + 6, 4.5, r + 2, 2, 0.5, 2, I.plank),
        i.b(s + 2, 4.5, r - 1, 2, 0.5, 2, I.sbrick).b(s + 2, 5, r, 2, 2.5, 1, 0));
      for (let a = 0; a < 6; a += 2) i.b(s + a, 9, r, 1, 0.5, 1, I.sbrick).b(s + a, 9, r + 5, 1, 0.5, 1, I.sbrick);
    };
    (t(14, 3),
      t(40, 3),
      i
        .b(21, 1, 21, 18, 5, 9, I.sbrick)
        .b(22, 1, 22, 16, 4, 8, 0)
        .b(28, 1, 21, 4, 3.5, 1, 0)
        .b(21, 1, 26, 1, 3, 3, 0)
        .b(38, 1, 26, 1, 3, 3, 0)
        .b(22, 5, 22, 16, 1, 8, I.stone));
    for (let s = 21; s < 39; s += 2) i.b(s, 6, 21, 1, 1, 1, I.sbrick);
    (i.b(21, 6, 22, 1, 1, 8, I.sbrick).b(38, 6, 22, 1, 1, 8, I.sbrick),
      i.b(28, 5, 26, 4, 1, 4, 0),
      i.st(16, 1, 23, 2, 10, 0, I.sbrick),
      i.b(21, 6, 23, 1, 1, 2, 0),
      i.st(44, 1, 23, 2, 10, 2, I.sbrick),
      i.b(38, 6, 23, 1, 1, 2, 0));
    for (let [s, r] of [
      [25, 24],
      [34, 24],
      [26.5, 28],
    ])
      i.b(s, 4, r, 1, 0.5, 1, I.lamp);
    for (let s of [24, 35]) i.b(s, 1, 24, 1, 4, 1, I.stone);
    let e = (s, r, a, o, l = 2) => i.b(s, 1, r, a, l, o, I.sbrick);
    (e(9, 9.5, 5, 1),
      e(9, 9.5, 1, 4),
      e(22, 12, 1, 5, 2.5),
      e(26, 14, 8, 1, 1.5),
      e(37, 12, 1, 5, 2.5),
      e(46, 9.5, 5, 1),
      e(50, 9.5, 1, 4),
      e(8, 20, 5, 1, 1.5),
      e(47, 20, 5, 1, 1.5),
      e(13, 15, 3, 3, 3),
      e(44, 15, 3, 3, 3),
      e(28, 9, 1, 1, 4),
      e(31, 9, 1, 1, 4),
      i.b(27, 5, 9, 6, 0.5, 1, I.sbrick));
    for (let [s, r, a] of [
      [11, 12, 1],
      [18, 11, 1.5],
      [25, 18, 1],
      [34, 18, 1],
      [40, 12, 1.5],
      [48, 12, 1],
      [6, 24, 1.5],
      [53, 25, 1.5],
      [19, 19, 1],
      [40, 19, 1],
      [12, 27, 1],
      [46, 28, 1],
    ])
      i.b(s, 1, r, a, a, a, I.crate);
    for (let [s, r] of [
      [6, 11],
      [53, 11],
      [24, 6],
      [36, 6],
      [16, 21],
      [43, 21],
    ])
      i.b(s, 1, r, 0.5, 2.5, 0.5, I.dwood).b(s, 3.5, r, 0.5, 0.5, 0.5, I.lamp);
    let n = (s, r) => {
      (i.b(s, 1, r, 0.5, 5, 0.5, I.bark),
        i
          .b(s - 1.5, 6, r, 3.5, 0.5, 0.5, I.leaf)
          .b(s, 6, r - 1.5, 0.5, 0.5, 3.5, I.leaf)
          .b(s - 1, 6.5, r - 1, 2.5, 0.5, 2.5, I.leaf));
    };
    return (
      n(7, 17),
      n(51.5, 17),
      n(30, 17),
      n(21, 9),
      n(38.5, 9),
      i.pads.push([30, 1, 19.2, 12.5]),
      i.spawns.push(
        [11.5, 1, 7, 0.5],
        [25, 1, 5, 0],
        [30, 1, 5, 0],
        [35, 1, 5, 0],
        [49, 1, 7, -0.5],
        [6, 1, 12.5, 1],
        [54, 1, 12.5, -1],
        [17, 1, 14, 0.8],
        [43, 1, 13.5, -0.8],
        [30, 1, 12, 0],
      ),
      i.chests.push(
        [17, 5, 6.5],
        [43, 5, 6.5],
        [30, 1, 23.5],
        [12, 1, 14],
        [48, 1, 14],
        [35.5, 6, 28],
        [6, 1, 22],
        [24, 1, 15],
      ),
      i.mirror(),
      (i.name = "Kale"),
      (i.sky = 2),
      i
    );
  }
function $_() {
    let i = new Gr(60, 18, 60);
    Oc(i, I.scf, I.scw, 7);
    for (let n = 5; n < 60; n += 10)
      i.b(n, 3, 0.5, 4, 0.5, 0.5, n % 20 == 5 ? I.nCy : I.nPk)
        .b(0.5, 3, n, 0.5, 0.5, 4, n % 20 == 5 ? I.nPk : I.nCy)
        .b(59, 3, n, 0.5, 0.5, 4, I.nCy);
    for (let n = 2; n < 58; n += 8) i.b(n, 0.5, 2, 0.5, 0.5, 56, I.nCy);
    let t = (n, s, r, a, o, l) => {
      (i.b(n, 1, s, r, o, a, I.scw).b(n, 1 + o - 0.5, s, r, 0.5, a, I.metal),
        i.b(n, 1 + o - 1, s, r, 0.5, 0.5, l).b(n, 1 + o - 1, s + a - 0.5, r, 0.5, 0.5, l));
    };
    (t(6, 6, 7, 4, 2.5, I.nPk),
      t(17, 5, 4, 8, 2, I.nCy),
      t(39, 5, 4, 8, 2, I.nOr),
      t(47, 6, 7, 4, 2.5, I.nPk),
      t(5, 16, 3.5, 7, 1.5, I.nOr),
      t(54, 14, 3.5, 7, 1.5, I.nCy),
      i
        .st(15.5, 1, 7, 1.5, 5, 2, I.metal)
        .st(44.5, 1, 7, 1.5, 5, 0, I.metal)
        .b(8.5, 1, 18, 1.5, 1, 1.5, I.scw)
        .b(52.5, 1, 16, 1.5, 1, 1.5, I.scw)
        .st(37, 1, 8, 1.5, 4, 0, I.metal)
        .st(18, 1, 15, 1.5, 4, 3, I.metal),
      i.b(14, 4.5, 14, 32, 0.5, 3, I.metal).b(14, 4.5, 14, 3, 0.5, 16, I.metal).b(43, 4.5, 14, 3, 0.5, 16, I.metal),
      i.b(14, 5, 14, 32, 0.5, 0.5, I.scw).b(29, 5, 14, 2, 0.5, 0.5, 0));
    for (let [n, s] of [
      [14, 14],
      [45, 14],
      [29.5, 14],
      [14, 26],
      [45, 26],
    ])
      i.b(n, 1, s, 1, 3.5, 1, I.scw).b(n, 2.5, s, 1, 0.5, 1, I.nCy);
    (i.st(10, 1, 18, 2.5, 8, 0, I.metal),
      i.st(50, 1, 22, 2.5, 8, 2, I.metal),
      i.b(17, 4.5, 27, 5.5, 0.5, 3, I.metal).b(37.5, 4.5, 27, 5.5, 0.5, 3, I.metal),
      i
        .b(26, 1, 26, 8, 0.5, 8, I.scw)
        .b(28, 1.5, 28, 4, 5, 4, I.win)
        .b(27.5, 6.5, 27.5, 5, 0.5, 5, I.scw)
        .b(29, 1.5, 29, 2, 6, 2, I.nCy)
        .b(28, 1.5, 28, 0.5, 5, 0.5, I.scw)
        .b(31.5, 1.5, 28, 0.5, 5, 0.5, I.scw),
      i.b(22.5, 4.5, 27, 15, 0.5, 1.5, I.metal),
      ((n, s) => {
        (i.room(n, 1, s, 9, 3, 8, I.scw, I.tile, I.metal),
          i
            .b(n + 3, 1, s + 7.5, 3, 2.5, 0.5, 0)
            .b(n + 8.5, 1, s + 2, 0.5, 2.5, 3, 0)
            .b(n, 1, s + 3, 0.5, 2.5, 2, 0)
            .b(n + 4, 3.5, s + 3.5, 1, 0.5, 1, I.nPk));
      })(22, 3.5),
      i.b(26, 1, 20, 8, 1.5, 1, I.scw).b(26, 2, 20, 8, 0.5, 0.5, I.nOr));
    for (let [n, s, r] of [
      [4, 12, 1.5],
      [13.5, 11, 1],
      [34, 9, 1.5],
      [36, 19, 1],
      [23, 19, 1],
      [11, 24, 1.5],
      [56, 11, 1],
      [47, 12, 1.5],
      [20, 23, 1],
      [39, 23, 1.5],
      [7, 27, 1.5],
      [52, 28, 1],
      [34, 23, 1],
    ])
      i.b(n, 1, s, r, r, r, I.scw).b(n, 1 + r - 0.5, s, r, 0.5, r, I.haz);
    return (
      i.pads.push([24, 1, 24, 11], [3, 1, 20, 11]),
      i.spawns.push(
        [4, 1, 4, 0.7],
        [14, 1, 3, 0.2],
        [36, 1, 4, 0],
        [45, 1, 3, 0],
        [56, 1, 4, -0.7],
        [3, 1, 15, 1.2],
        [57.5, 1, 24, -1.2],
        [30, 1, 18, 0],
        [23, 1, 15.5, 0.5],
        [48, 1, 18.5, -1],
      ),
      i.chests.push(
        [26, 1, 6.5],
        [30, 5, 15.8],
        [15.5, 5, 28],
        [44.5, 5, 20],
        [9.5, 3.5, 8],
        [50.5, 3.5, 8],
        [6.5, 2.5, 19.5],
        [41, 3, 9],
      ),
      i.mirror(),
      (i.name = "Neon Üs"),
      (i.sky = 3),
      i
    );
  }
function Z_(i) {
    let t = new Gr(144, 26, 144),
      e = Ya(i || 7),
      n = 144,
      s = (f, m) => {
        let x = (Math.imul(f, 374761393) + Math.imul(m, 668265263)) | 0;
        return ((x = Math.imul(x ^ (x >>> 13), 1274126177)), ((x ^ (x >>> 16)) >>> 0) / 4294967296);
      },
      r = (f, m) => {
        let x = Math.floor(f),
          p = Math.floor(m),
          g = f - x,
          d = m - p;
        return (
          (g = g * g * (3 - 2 * g)),
          (d = d * d * (3 - 2 * d)),
          Ft(Ft(s(x, p), s(x + 1, p), g), Ft(s(x, p + 1), s(x + 1, p + 1), g), d)
        );
      },
      a = [
        [34, 34],
        [106, 36],
        [70, 46],
        [34, 104],
        [108, 106],
        [70, 18],
        [22, 66],
        [122, 70],
        [72, 122],
      ],
      o = (f) => 72 + 14 * Math.sin(f / 17) + Math.sin(f / 7) * 3 + 6 * Math.cos(f / 30),
      l = (f, m) => {
        let x = 2 + r(f / 26 + 3, m / 26 + 9) * 7 + r(f / 11, m / 11 + 40) * 2.2,
          p = Math.min(f, m, n - f, n - m);
        p < 9 && (x += (9 - p) * 0.9);
        let g = Math.abs(m - o(f));
        g < 7 && (x = Ft(1, x, St((g - 2.2) / 4.8, 0, 1)));
        for (let [d, v] of a) {
          let M = Math.max(Math.abs(f - d), Math.abs(m - v));
          M < 13 && (x = Ft(4, x, St((M - 8.5) / 4.5, 0, 1)));
        }
        return Math.round(St(x, 1, 15) * 2) / 2;
      };
    t.H = l;
    for (let f = 0; f < t.sz; f++)
      for (let m = 0; m < t.sx; m++) {
        let x = l(m / 2 + 0.25, f / 2 + 0.25),
          p = x * 2,
          g = x <= 1.5 ? I.sand : x > 10 ? I.snow : x > 8.5 ? I.stone : I.grass;
        for (let d = 0; d < p; d++)
          t.d[t.i(m, d, f)] = d == p - 1 ? g : d > p - 5 ? (x > 8.5 ? I.stone : I.dirt) : I.stone;
      }
    let c = (f, m, x) => {
      let g = f - 5,
        d = m - 4.5,
        v = [I.cream, I.brick, I.teal, I.plank][x % 4];
      (t.b(g - 1, 4, d - 1, 12, 7, 11, 0),
        t.room(g, 4, d, 10, 3.5, 9, v, I.plank, I.dwood),
        t
          .b(g + 4, 4, d, 2, 2.5, 0.5, 0)
          .b(g + 4, 4, d + 8.5, 2, 2.5, 0.5, 0)
          .b(g + 9.5, 5, d + 3, 0.5, 1.5, 2, 0)
          .b(g, 5, d + 3, 0.5, 1.5, 2, 0),
        x % 2
          ? (t.room(g, 8, d, 10, 3, 9, v),
            t.b(g, 11, d, 10, 0.5, 9, I.roof).b(g + 1, 4 + 7.5, d + 1, 8, 0.5, 7, I.roof),
            t.b(g + 6, 4 + 3.5, d + 0.5, 3.5, 0.5, 1.5, 0).st(g + 6, 4, d + 7, 1.5, 0, 0, I.plank),
            t.b(g + 5.5, 4, d + 0.5, 0, 0, 0, 0),
            t.b(g + 5.5, 4 + 3.5, d + 6.5, 4, 0.5, 1.5, 0),
            t.st(g + 9.5, 4, d + 6.5, 1.5, 8, 2, I.plank),
            t.b(g + 7.5, 4, d + 5.5, 2, 0.5, 1, I.plank),
            t.b(g + 6, 4 + 3.5, d + 0.5, 3.5, 0.5, 1.5, I.dwood),
            t
              .b(g + 4, 8, d + 8.5, 1.5, 2, 0.5, 0)
              .b(g + 9.5, 8, d + 3, 0.5, 2, 2, 0)
              .b(g, 8, d + 3, 0.5, 2, 2, 0))
          : t
              .b(g + 1, 8, d + 1, 8, 0.5, 7, I.roof)
              .b(g + 2, 4 + 4.5, d + 2, 6, 0.5, 5, I.roof)
              .b(g + 3, 9, d + 3.5, 4, 0.5, 2, I.roof),
        t.b(g + 4.5, 7, d + 4, 1, 0.5, 1, I.lamp),
        t.b(g + 8, 4, d + 1, 1, 1, 1, I.crate),
        t.chests.push([g + 2, 4, d + 6.8], [g + 2, 4 + (x % 2 ? 4 : 0), d + 2]));
    };
    a.forEach((f, m) => c(f[0], f[1], m));
    let h = (f, m) => {
        let x = l(f + 0.25, m + 0.25),
          p = 3 + e() * 2;
        (t.b(f, x, m, 0.5, p, 0.5, I.bark),
          t
            .b(f - 1.5, x + p - 1, m - 1.5, 3.5, 1.5, 3.5, I.leaf)
            .b(f - 1, x + p + 0.5, m - 1, 2.5, 1, 2.5, I.leaf)
            .b(f - 0.5, x + p + 1.5, m - 0.5, 1.5, 0.5, 1.5, I.leaf));
      },
      u = (f, m, x) => !a.some((p) => Math.max(Math.abs(p[0] - f), Math.abs(p[1] - m)) < x);
    for (let f = 0, m = 0; f < 900 && m < 120; f++) {
      let x = Math.round(8 + e() * 128),
        p = Math.round(8 + e() * 128),
        g = l(x + 0.25, p + 0.25);
      g < 2.5 || g > 9 || !u(x, p, 9) || Math.abs(p - o(x)) < 10 || (h(x, p), m++);
    }
    for (let f = 0, m = 0; f < 400 && m < 46; f++) {
      let x = Math.round(8 + e() * 128),
        p = Math.round(8 + e() * 128),
        g = l(x + 0.25, p + 0.25);
      if (g < 2 || !u(x, p, 8) || Math.abs(p - o(x)) < 10) continue;
      let d = 1 + ((e() * 3) | 0) * 0.5;
      (t.b(x, g - 0.5, p, d * 1.5, d + 0.5, d, e() < 0.3 ? I.crate : I.stone), m++);
    }
    for (let f of [40, 72, 104]) {
      let m = Math.round(o(f));
      (t.b(f - 1.5, 3.5, m - 9, 3, 0.5, 18, I.plank).b(f - 1.5, 4, m - 9, 3, 4, 18, 0),
        t.b(f - 1.5, 4, m - 6, 0.5, 0.5, 12, I.dwood).b(f + 1, 4, m - 6, 0.5, 0.5, 12, I.dwood));
      for (let x of [-4, 0, 4]) t.b(f - 1, 1, m + x, 0.5, 2.5, 0.5, I.bark).b(f + 0.5, 1, m + x, 0.5, 2.5, 0.5, I.bark);
    }
    for (let f = 0; f < 16; f++) {
      let m = (f / 16) * 6.283 + 0.1,
        x = 72 + Math.cos(m) * 54,
        p = 72 + Math.sin(m) * 54;
      t.spawns.push([x, 0, p, Math.atan2(72 - x, 72 - p)]);
    }
    for (let f = 0, m = 0; f < 300 && m < 14; f++) (t.chests.push([12 + e() * 120, 0, 12 + e() * 120]), m++);
    for (let f of [t.spawns, t.chests])
      for (let m of f)
        if (!m[1]) {
          for (let x = 0; x < 60; x++) {
            let p = t.floor(m[0], 25, m[2]);
            if (
              p < 11 &&
              p > 1.5 &&
              !t.hit(m[0] - 0.5, p + 0.01, m[2] - 0.5, m[0] + 0.5, p + 2, m[2] + 0.5) &&
              t.hit(m[0] - 0.5, p - 0.1, m[2] - 0.5, m[0] - 0.4, p, m[2] - 0.4) &&
              t.hit(m[0] + 0.4, p - 0.1, m[2] + 0.4, m[0] + 0.5, p, m[2] + 0.5)
            ) {
              m[1] = p;
              break;
            }
            ((m[0] = St(m[0] + (e() - 0.5) * 6, 10, 134)), (m[2] = St(m[2] + (e() - 0.5) * 6, 10, 134)));
          }
          m[1] ||= t.floor(m[0], 25, m[2]);
        }
    return ((t.name = "Vadi"), (t.sky = 4), (t.water = 1.4), t);
  }
var K_ = [X_, q_, Y_, $_, Z_];
var $a = ["Liman", "Çarşı", "Kale", "Neon Üs", "Vadi", "", "Ada"];
var Bc = (i, t) => {
      let e = i == 5 ? uyBuild(uyM) : i == 6 ? bwGet() : K_[i](t);
      e.idx = i;
      for (let n of e.pads) e.b(n[0] - 1, n[1] - 0.5, n[2] - 1, 2, 0.5, 2, I.pad);
      return e;
    };
var Fc = class {
      constructor(t) {
        this.v = t;
        let e = (this.n = t.X),
          n = (this.m = t.Z);
        this.L = new Array(e * n);
        for (let s = 0; s < n; s++)
          for (let r = 0; r < e; r++) {
            let a = [],
              o = 0;
            for (let l = t.sy - 1; l >= 0; l--)
              t.g(r * 2, l, s * 2) ||
              t.g(r * 2 + 1, l, s * 2) ||
              t.g(r * 2, l, s * 2 + 1) ||
              t.g(r * 2 + 1, l, s * 2 + 1)
                ? (o >= 4 && !(t.lvc && t.lvc.get(r + s * 64) == (l + 1) * Fe) && a.push((l + 1) * Fe), (o = 0))
                : o++;
            this.L[r + s * e] = a;
          }
        ((this.g = new Float32Array(e * n * 4)),
          (this.from = new Int32Array(e * n * 4)),
          (this.stamp = new Uint32Array(e * n * 4)),
          (this.done = new Uint32Array(e * n * 4)),
          (this.k = 0));
      }
      node(t, e, n) {
        ((t = St(t | 0, 0, this.n - 1)), (n = St(n | 0, 0, this.m - 1)));
        let s = this.L[t + n * this.n],
          r = -1,
          a = 1e9;
        return (
          s.forEach((o, l) => {
            if (l > 3) return;
            let c = Math.abs(o - e);
            c < a && ((a = c), (r = l));
          }),
          r < 0 ? -1 : (t + n * this.n) * 4 + r
        );
      }
      near(t, e, n) {
        let s = this.node(t, e, n);
        if (s >= 0 && Math.abs(this.pos(s)[1] - e) < 1.2) return s;
        let r = s,
          a = 1e9;
        for (let o = -1; o < 2; o++)
          for (let l = -1; l < 2; l++) {
            let c = this.node(t + o, e, n + l);
            if (c < 0) continue;
            let h = this.pos(c),
              u = Math.abs(h[1] - e) * 2 + Math.hypot(h[0] - t, h[2] - n);
            u < a && ((a = u), (r = c));
          }
        return r;
      }
      open(t, e, n, s) {
        let r = this.v;
        for (let a = Math.round(n / Fe); a < s / Fe && a < r.sy; a++)
          if (
            r.g(t * 2, a, e * 2) ||
            r.g(t * 2 + 1, a, e * 2) ||
            r.g(t * 2, a, e * 2 + 1) ||
            r.g(t * 2 + 1, a, e * 2 + 1)
          )
            return !1;
        return !0;
      }
      pos(t) {
        let e = t >> 2;
        return [(e % this.n) + 0.5, this.L[e][t & 3], ((e / this.n) | 0) + 0.5];
      }
      path(t, e, n = 5e3) {
        if (t < 0 || e < 0) return null;
        let s = ++this.k,
          { n: r, m: a, L: o, g: l, from: c, stamp: h, done: u } = this,
          [f, , m] = this.pos(e),
          x = [],
          p = (_, T) => {
            let C = x.length;
            for (x.push([_, T]); C;) {
              let b = (C - 1) >> 1;
              if (x[b][0] <= x[C][0]) break;
              (([x[b], x[C]] = [x[C], x[b]]), (C = b));
            }
          },
          g = () => {
            let _ = x[0],
              T = x.pop();
            if (x.length) {
              x[0] = T;
              let C = 0;
              for (;;) {
                let b = 2 * C + 1;
                if (b >= x.length || (b + 1 < x.length && x[b + 1][0] < x[b][0] && b++, x[C][0] <= x[b][0])) break;
                (([x[C], x[b]] = [x[b], x[C]]), (C = b));
              }
            }
            return _;
          };
        ((l[t] = 0), (h[t] = s), (c[t] = -1), p(0, t));
        let d = t,
          v = 1e9,
          M = 0;
        for (; x.length && M++ < n;) {
          let [, _] = g();
          if (u[_] == s) continue;
          if (((u[_] = s), _ == e)) {
            d = e;
            break;
          }
          let T = _ >> 2,
            C = T % r,
            b = (T / r) | 0,
            S = o[T][_ & 3],
            P = Math.hypot(C + 0.5 - f, b + 0.5 - m);
          P < v && ((v = P), (d = _));
          for (let W = 0; W < 8; W++) {
            let G = [1, 0, -1, 0, 1, 1, -1, -1][W],
              k = [0, 1, 0, -1, 1, -1, 1, -1][W],
              q = C + G,
              L = b + k;
            if (q < 0 || L < 0 || q >= r || L >= a) continue;
            if (W > 3) {
              let V = (Z) => Z.some((at) => Math.abs(at - S) < 0.6);
              if (!V(o[q + b * r]) || !V(o[C + L * r])) continue;
            }
            let tt = o[q + L * r];
            for (let V = 0; V < tt.length && V < 4; V++) {
              let Z = tt[V] - S;
              if (Z > 1.01 || Z < -6 || (Z < -1 && !this.open(q, L, tt[V], S + 1.8)) || (W > 3 && Math.abs(Z) > 0.6))
                continue;
              let at = (q + L * r) * 4 + V,
                rt = l[_] + (W > 3 ? 1.42 : 1) + (Z > 0.6 ? 1.5 : 0) + (Z < -1 ? 0.8 : 0);
              (h[at] != s || rt < l[at]) &&
                ((h[at] = s), (l[at] = rt), (c[at] = _), p(rt + Math.hypot(q + 0.5 - f, L + 0.5 - m), at));
            }
          }
        }
        let y = [],
          A = d;
        for (; A >= 0 && y.length < 400;) (y.push(this.pos(A)), (A = c[A]));
        return y.reverse();
      }
    };
var BWw = null;
var bwS = (a, b, x) => ((x = St((x - a) / (b - a), 0, 1)), x * x * (3 - 2 * x));
var BwM = class extends Gr {
      constructor() {
        super(1, 1, 1);
        ((this.X = this.Z = 512), (this.Y = 72), (this.sx = this.sz = 1024), (this.sy = 144));
        ((this.d = null), (this.big = 1), (this.wl = 6));
        ((this.H = new Uint8Array(262144)), (this.M = new Uint8Array(262144)), (this.C = new Array(36864).fill(null)));
        ((this.cars = []), (this.pumps = []), (this.zones = []));
      }
      g(t, e, n) {
        if (e < 0) return 1;
        if (t < 0 || n < 0 || t > 1023 || n > 1023) return e < 400 ? 255 : 0;
        if (e > 143) return 0;
        let s = (t >> 1) + ((n >> 1) << 9),
          r = this.H[s];
        if (e < r) return e == r - 1 || this.M[s] != 3 ? this.M[s] : 4;
        let a = this.C[(t >> 4) + ((n >> 4) << 6) + ((e >> 4) << 12)];
        return a ? a[(t & 15) | ((n & 15) << 4) | ((e & 15) << 8)] : 0;
      }
      b(t, e, n, s, r, a, o) {
        let l = Math.max(0, Math.round(t * 2)),
          c = Math.max(0, Math.round(e * 2)),
          h = Math.max(0, Math.round(n * 2)),
          u = Math.min(1024, Math.round((t + s) * 2)),
          f = Math.min(144, Math.round((e + r) * 2)),
          m = Math.min(1024, Math.round((n + a) * 2));
        for (let x = c; x < f; x++)
          for (let p = h; p < m; p++)
            for (let g = l; g < u; g++) {
              let d = (g >> 4) + ((p >> 4) << 6) + ((x >> 4) << 12),
                v = this.C[d];
              if (!v) {
                if (!o) continue;
                v = this.C[d] = new Uint8Array(4096);
              }
              v[(g & 15) | ((p & 15) << 4) | ((x & 15) << 8)] = o;
            }
        return this;
      }
      i(t, e, n) {
        return (t >> 2) + ((n >> 2) << 8) + ((e >> 2) << 16);
      }
      hy(t, e) {
        return this.H[St(t | 0, 0, 511) + (St(e | 0, 0, 511) << 9)] / 2;
      }
      pave(t, e, n, s, r) {
        for (let a = e | 0; a < e + s; a++) for (let o = t | 0; o < t + n; o++) this.M[o + (a << 9)] = r;
      }
      hit(t, e, n, s, r, a) {
        let o = Math.floor(t * 2),
          l = Math.floor((s - 1e-6) * 2),
          c = Math.floor(n * 2),
          h = Math.floor((a - 1e-6) * 2),
          u = Math.floor(e * 2 + 1e-4),
          f = Math.floor((r - 1e-6) * 2);
        for (let m = u; m <= f; m++) for (let x = c; x <= h; x++) for (let p = o; p <= l; p++) if (this.g(p, m, x)) return !0;
        for (let m of this.dyn)
          if (s > m.x0 && t < m.x1 && r > m.y0 + 1e-4 && e < m.y1 - 1e-4 && a > m.z0 && n < m.z1) return !0;
        return !1;
      }
    };
function bwNoise(i) {
    let t = new Float32Array(4096),
      e = Ya(i);
    for (let n = 0; n < 4096; n++) t[n] = e() * 2 - 1;
    return (n, s) => {
      let r = Math.floor(n),
        a = Math.floor(s),
        o = n - r,
        l = s - a;
      ((o = o * o * (3 - 2 * o)), (l = l * l * (3 - 2 * l)));
      let c = (h, u) => t[(h & 63) + ((u & 63) << 6)];
      return Ft(Ft(c(r, a), c(r + 1, a), o), Ft(c(r, a + 1), c(r + 1, a + 1), o), l);
    };
  }
function bwBuild() {
    let v = new BwM(),
      R = Ya(8123),
      no = bwNoise(77),
      W = 512,
      F = new Float32Array(W * W),
      K = new Uint8Array(W * W), // 1: ağaç, taş konmaz
      ri = (a, b) => a + R() * (b - a);
    // --- arazi ---
    let pre = (x, z) => {
      let h = 8.8 + 2.6 * no(x / 62, z / 62) + 0.9 * no(x / 23 + 9, z / 23),
        d = Math.hypot(x - 402, z - 104) + 9 * no(x / 34 + 3, z / 34),
        d2 = Math.hypot(x - 455, z - 165) + 8 * no(x / 30, z / 30 + 5);
      h += Math.max(0, 1 - d / 98) * 40 + Math.max(0, 1 - d2 / 56) * 13;
      h += Math.max(0, 1 - Math.hypot(x - 95, z - 95) / 100) * 6 * (1 + 0.8 * no(x / 28 + 20, z / 28));
      h += Math.max(0, 1 - Math.hypot(x - 60, z - 300) / 55) * 11;
      let e = Math.min(x, z, W - x, W - z) + 9 * no(x / 37 + 40, z / 37);
      h = Ft(4.4, h, bwS(12, 40, e));
      let l = Math.hypot((x - 300) * 0.86, z - 408) + 7 * no(x / 20, z / 20 + 30);
      return Ft(4.9, h, bwS(26, 46, l));
    };
    for (let z = 0; z < W; z++) for (let x = 0; x < W; x++) F[x + z * W] = pre(x, z);
    let flat = (x0, z0, x1, z1, y, bl) => {
        for (let z = Math.max(0, z0 - bl); z < Math.min(W, z1 + bl); z++)
          for (let x = Math.max(0, x0 - bl); x < Math.min(W, x1 + bl); x++) {
            let d = Math.hypot(Math.max(x0 - x, 0, x - x1 + 1), Math.max(z0 - z, 0, z - z1 + 1)),
              q = x + z * W;
            d < bl && ((F[q] = Ft(y, F[q], bwS(0, bl, d))), d <= 0 && (K[q] = 1));
          }
      };
    flat(186, 186, 326, 326, 8, 24);
    flat(66, 362, 156, 442, 9, 18);
    flat(424, 244, 492, 326, 7.5, 5);
    flat(206, 48, 306, 120, 10, 20);
    flat(372, 384, 470, 468, 8.5, 14);
    flat(92, 106, 118, 130, 13, 12);
    flat(394, 96, 410, 112, 44, 6);
    flat(16, 16, 40, 40, 8, 5);
    // --- yollar: yumuşatılmış yükseklikle ---
    let roads = [
        [[256, 326], [252, 362], [216, 402]],
        [[156, 402], [216, 402], [250, 408], [348, 408], [372, 424]],
        [[326, 256], [352, 260], [385, 278], [424, 285]],
        [[452, 326], [446, 352], [440, 384]],
        [[256, 186], [256, 120]],
        [[186, 256], [130, 252], [108, 300], [110, 362]],
        [[130, 252], [92, 196], [104, 130]],
        [[118, 112], [165, 92], [206, 88]],
        [[306, 88], [330, 128], [342, 190], [352, 260]],
      ],
      rp = [];
    for (let p of roads) {
      let q = [];
      for (let i = 0; i + 1 < p.length; i++) {
        let [a, b] = [p[i], p[i + 1]],
          n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 6));
        for (let k = i ? 1 : 0; k <= n; k++) q.push([Ft(a[0], b[0], k / n), Ft(a[1], b[1], k / n), 0]);
      }
      let y = q.map((a) => Math.max(8, F[St(a[0] | 0, 0, 511) + St(a[1] | 0, 0, 511) * W]));
      for (let k = 0; k < 6; k++) y = y.map((a, i) => (i && i < y.length - 1 ? (y[i - 1] + a * 2 + y[i + 1]) / 4 : a));
      q.forEach((a, i) => (a[2] = y[i]));
      rp.push(q);
    }
    let br = [],
      road = new Uint8Array(W * W);
    for (let q of rp) {
      let best = new Map();
      for (let i = 0; i + 1 < q.length; i++) {
        let [ax, az, ay] = q[i],
          [bx, bz, by] = q[i + 1],
          dx = bx - ax,
          dz = bz - az,
          L = dx * dx + dz * dz;
        for (let z = Math.max(0, (Math.min(az, bz) - 13) | 0); z < Math.min(W, Math.max(az, bz) + 13); z++)
          for (let x = Math.max(0, (Math.min(ax, bx) - 13) | 0); x < Math.min(W, Math.max(ax, bx) + 13); x++) {
            let t = St(((x + 0.5 - ax) * dx + (z + 0.5 - az) * dz) / L, 0, 1),
              d = Math.hypot(x + 0.5 - ax - dx * t, z + 0.5 - az - dz * t),
              k = x + z * W,
              o = best.get(k);
            d < 13 && (!o || d < o[0]) && best.set(k, [d, Ft(ay, by, t)]);
          }
      }
      for (let [k, [d, y]] of best) {
        let x = k % W,
          z = (k / W) | 0,
          c = x > 186 && x < 326 && z > 186 && z < 326;
        if (x > 254 && x < 346 && z > 390 && z < 426 && F[k] < 7.2) {
          d < 4.6 && br.push([x, z, y]);
          continue;
        }
        F[k] = Ft(y, F[k], bwS(5, 13, d));
        d < 7 && (K[k] = 1);
        d < 4.2 && !c && (road[k] = 1);
      }
    }
    // --- benzinlikler ---
    let st = [[205, 380, 0], [372, 255, 0], [140, 268, 0], [360, 170, 1], [428, 352, 1]].map(([x, z, o]) => {
      let y = 8;
      let bd = 1e9;
      for (let q of rp) for (let a of q) { let d = Math.hypot(a[0] - x, a[1] - z); d < bd && ((bd = d), (y = a[2])); }
      y = Math.round(y * 2) / 2;
      flat(x - 10, z - 8, x + 11, z + 8, y, 6);
      return [x, z, y, o];
    });
    // --- yükseklik ve yüzey ---
    for (let z = 0; z < W; z++)
      for (let x = 0; x < W; x++) {
        let k = x + z * W,
          h = Math.max(1, Math.round(F[k] * 2));
        v.H[k] = Math.min(140, h);
      }
    for (let z = 0; z < W; z++)
      for (let x = 0; x < W; x++) {
        let k = x + z * W,
          h = v.H[k] / 2,
          n = no(x / 9, z / 9 + 13),
          s = Math.max(Math.abs(h - v.H[Math.min(k + 1, 262143)] / 2), Math.abs(h - v.H[Math.min(k + W, 262143)] / 2));
        v.M[k] = road[k] ? 2 : h < 7.1 + n * 0.4 ? 5 : h > 29 + n * 3 ? 32 : h > 20 + n * 3 || s > 1 ? 28 : x < 200 && z < 190 && n > 0.45 ? 4 : 3;
      }
    for (let [x, z, y] of br) v.b(x, Math.round(y * 2) / 2 - 0.5, z, 1, 0.5, 1, I.plank);
    {
      // Köprü korkuluğu ve ayakları
      let s = new Set(br.map((a) => a[0] + "," + a[1]));
      for (let [x, z, y] of br) {
        let e = !s.has(x + "," + (z - 1)) ? 0 : !s.has(x + "," + (z + 1)) ? 0.5 : -1;
        if (e < 0) continue;
        v.b(x, Math.round(y * 2) / 2, z + e, 1, x % 4 ? 0.5 : 1, 0.5, I.dwood);
        x % 12 == 0 && v.b(x, 2, z + e, 0.5, y - 2.5, 0.5, I.dwood);
      }
    }
    let y0 = (x, z) => v.hy(x, z),
      ch = (x, y, z, k) => v.chests.push([x, y, z, k]);
    // --- yapı parçaları ---
    let wins = (x, y, z, w, d, m) => {
        for (let i = 1.5; i + 1.5 < w - 0.5; i += 3) (v.b(x + i, y + 1, z, 1.5, 1, 0.5, m), v.b(x + i, y + 1, z + d - 0.5, 1.5, 1, 0.5, m));
        for (let i = 1.5; i + 1.5 < d - 0.5; i += 3) (v.b(x, y + 1, z + i, 0.5, 1, 1.5, m), v.b(x + w - 0.5, y + 1, z + i, 0.5, 1, 1.5, m));
      },
      door = (x, y, z, w, d, s, u = 2) =>
        s == 0 ? v.b(x + w / 2 - u / 2, y, z, u, 2.5, 0.5, 0) : s == 1 ? v.b(x + w - 0.5, y, z + d / 2 - u / 2, 0.5, 2.5, u, 0) : s == 2 ? v.b(x + w / 2 - u / 2, y, z + d - 0.5, u, 2.5, 0.5, 0) : v.b(x, y, z + d / 2 - u / 2, 0.5, 2.5, u, 0),
      apt = (x, z, w, d, fl, m, s, best) => {
        let y = y0(x + 2, z + 2),
          X0 = x + 2,
          A = z + 0.5;
        v.pave(x, z, w, d, I.tile);
        for (let k = 0; k < fl; k++) {
          let Y = y + k * 3;
          v.room(x, Y, z, w, 2.5, d, m, 0, 0);
          v.b(x, Y + 2.5, z, w, 0.5, d, k == fl - 1 ? I.conc : I.tile);
          k && v.b(x, Y - 0.5, z, w, 0.5, 0.5, I.cream);
          wins(x, Y, z, w, d, 0);
          let q = k % 2 ? A + 1.5 : A;
          v.b(X0, Y + 2.5, q, 3, 0.5, 1.5, 0);
          v.st(k % 2 ? X0 + 3 : X0, Y, q, 1.5, 6, k % 2 ? 2 : 0, I.stone);
          if (w > 13) {
            let c = x + Math.round(w * 0.6);
            v.b(c, Y, z + 0.5, 0.5, 2.5, d - 1, I.cream);
            v.b(c, Y, z + (k % 2 ? 1.5 : d - 4), 0.5, 2.5, 2, 0);
            v.b(c, Y, z + d / 2 - 1, 0.5, 2.5, 2, 0);
          }
          R() < 0.75 && v.b(x + w - 2.5, Y, z + 1, 1.5, 1, 1.5, [I.crate, I.plank, I.dwood][(R() * 3) | 0]);
          R() < 0.6 && v.b(x + 1, Y, z + d - 3.5, 1, 1, 2, I.dwood);
          (k % 2 == 0 || k == fl - 1) && ch(x + w - 2, Y, z + d - 1.5, best && R() < 0.45 ? 1 : R() < 0.25 ? 2 : 0);
          k % 3 == 1 && ch(x + 1.5, Y, z + d - 1.5, R() < 0.3 ? 2 : 0);
        }
        let T = y + fl * 3;
        (v.b(x, T, z, w, 1, 0.5, m), v.b(x, T, z + d - 0.5, w, 1, 0.5, m), v.b(x, T, z, 0.5, 1, d, m), v.b(x + w - 0.5, T, z, 0.5, 1, d, m));
        v.b(x + w - 4, T, z + d - 4, 2, 1.5, 2, I.metal);
        ch(x + w / 2, T, z + d - 1.5, R() < 0.5 ? 1 : 0);
        door(x, y, z, w, d, s);
        door(x, y, z, w, d, (s + 2) % 4);
      },
      house = (x, z, w, d, m, s, two) => {
        let y = y0(x + w / 2, z + d / 2);
        v.pave(x, z, w, d, I.plank);
        let H = two ? 5.5 : 2.5;
        v.room(x, y, z, w, H, d, m, 0, 0);
        wins(x, y, z, w, d, 0);
        if (two) {
          v.b(x, y + 2.5, z, w, 0.5, d, I.plank);
          v.b(x + 1.5, y + 2.5, z + 0.5, 3, 0.5, 1.5, 0);
          v.st(x + 1.5, y, z + 0.5, 1.5, 6, 0, I.dwood);
          wins(x, y + 3, z, w, d, 0);
          ch(x + w - 1.5, y + 3, z + d - 1.5, R() < 0.35 ? 1 : 0);
        }
        door(x, y, z, w, d, s);
        for (let i = 0; i * 1 < d / 2 + 0.5; i++) v.b(x - 0.5, y + H + i * 0.5, z - 0.5 + i, w + 1, 0.5, d + 1 - i * 2, I.roof);
        ch(x + w - 1.5, y, z + 1.5, R() < 0.3 ? 2 : 0);
        v.b(x + 1, y, z + d - 2.5, 1, 1, 1.5, I.dwood);
      },
      cont = (x, z, r, m, y = y0(x, z)) => v.b(x, y, z, r ? 2.5 : 6, 2.5, r ? 6 : 2.5, m),
      shed = (x, z, w, d, h, m, s) => {
        let y = y0(x + w / 2, z + d / 2);
        v.pave(x, z, w, d, I.conc);
        v.room(x, y, z, w, h, d, m, 0, 0);
        v.b(x - 0.5, y + h, z - 0.5, w + 1, 0.5, d + 1, I.metal);
        let u = 5;
        s % 2 == 0
          ? (v.b(x + w / 2 - u / 2, y, z, u, 4, 0.5, 0), v.b(x + w / 2 - u / 2, y, z + d - 0.5, u, 4, 0.5, 0))
          : (v.b(x, y, z + d / 2 - u / 2, 0.5, 4, u, 0), v.b(x + w - 0.5, y, z + d / 2 - u / 2, 0.5, 4, u, 0));
        for (let i = 2; i + 2 < w; i += 4) (v.b(x + i, y + h - 1.5, z, 2, 1, 0.5, 0), v.b(x + i, y + h - 1.5, z + d - 0.5, 2, 1, 0.5, 0));
        v.b(x + 1.5, y, z + 1.5, 2, 2, 2, I.crate);
        v.b(x + 3.5, y, z + 1.5, 1.5, 1, 1.5, I.crate);
        v.b(x + w - 4, y, z + d - 3.5, 2, 1.5, 2, I.crate);
        return y;
      },
      tower = (x, z, h, m) => {
        let y = y0(x, z);
        for (let a of [0, 3.5]) for (let b of [0, 3.5]) v.b(x + a, y, z + b, 0.5, h, 0.5, m);
        v.b(x, y + h, z, 4, 0.5, 4, I.plank);
        for (let [a, b, w, d] of [[0, 0, 4, 0.5], [0, 3.5, 4, 0.5], [3.5, 0, 0.5, 4]]) v.b(x + a, y + h + 0.5, z + b, w, 1, d, m);
        v.b(x, y + h + 2.5, z, 4, 0.5, 4, I.cGrn);
        for (let a of [0, 3.5]) for (let b of [0, 3.5]) v.b(x + a, y + h + 1, z + b, 0.5, 1.5, 0.5, m);
        // Merdiven: kuleye dışarıdan çıkan basamaklar
        let n = Math.round(h * 2) + 1;
        for (let i = 0; i < n; i++) v.b(x - 0.5 - (n - i) * 0.5, y, z + 1, 0.5, (i + 1) * 0.5, 1.5, i % 2 ? I.plank : I.dwood);
        ch(x + 2, y + h + 0.5, z + 2.6, 1);
      };
    // --- şehir: 4×4 ada, aralarda 9 metrelik sokaklar ---
    v.pave(186, 186, 140, 140, I.asph);
    let bm = [I.brick, I.cream, I.sbrick, I.stone, I.conc, I.teal];
    for (let j = 0; j < 4; j++)
      for (let i = 0; i < 4; i++) {
        let x = 194 + i * 33,
          z = 194 + j * 33,
          k = i + j * 4;
        v.pave(x - 1, z - 1, 26, 26, I.conc);
        if (k == 5) {
          // Meydan
          v.pave(x, z, 24, 24, I.tile);
          (v.b(x + 8, 8, z + 8, 8, 0.5, 8, I.marb), v.b(x + 9, 8.5, z + 9, 6, 0.5, 6, I.win), v.b(x + 11, 8.5, z + 11, 2, 3, 2, I.marb));
          for (let [a, b] of [[2, 2], [20, 2], [2, 20], [20, 20]]) (v.b(x + a, 8, z + b, 1, 3, 1, I.bark), v.b(x + a - 1.5, 11, z + b - 1.5, 4, 2.5, 4, I.leaf));
          (ch(x + 5, 8, z + 12, 1), ch(x + 19, 8, z + 12, 2));
        } else if (k == 15) st.push([x + 12, z + 12, 8, 0]);
        else if (k == 3 || k == 12) {
          // Çarşı: alçak dükkânlar
          for (let a of [0, 12.5]) house(x + a, z + 2, 11, 9, bm[(k + a) % 5 | 0], 2), house(x + a, z + 14, 11, 9, bm[(k + a + 2) % 5 | 0], 0, 1);
        } else {
          let f = [6, 4, 5, 0, 4, 0, 9, 5, 3, 7, 6, 4, 0, 5, 4, 0][k];
          k % 3 == 1
            ? (apt(x, z + 1, 11, 22, f, bm[k % 6], 3, 0), apt(x + 13, z + 1, 11, 22, Math.max(3, f - 2), bm[(k + 3) % 6], 1, 0))
            : apt(x + 1, z + 2, 22, 20, f, bm[k % 6], k % 2 ? 0 : 1, 1);
        }
      }
    // --- kasaba ---
    {
      let m = [I.brick, I.cream, I.plank, I.sbrick, I.stone];
      for (let z = 366; z < 430; z += 24) for (let x = 70, n = 0; x < 146; x += 19, n++) (x > 100 && x < 118 && z < 400) || house(x + (z % 5), z + (n % 2) * 2, 11, 9 + (n % 2), m[(n + z) % 5], z < 385 ? 2 : 0, (n + z) % 3 == 0);
      v.pave(66, 399, 90, 7, I.asph);
      v.pave(107, 362, 7, 40, I.asph);
      // Kilise kulesi gibi yüksek bir gözlem kulesi
      let y = 9;
      (v.b(64 + 60, y, 432, 6, 9, 6, I.stone), v.b(125, y, 433, 4, 9, 4, 0), v.b(126, y, 432, 2, 2.5, 0.5, 0));
      ch(127, y, 436, 1);
    }
    // --- liman ---
    {
      v.pave(424, 244, 68, 82, I.conc);
      v.pave(424, 281, 30, 8, I.asph);
      v.pave(448, 289, 8, 38, I.asph);
      let y = shed(428, 248, 22, 16, 6, I.cBlu, 0);
      (ch(445, y, 260, 1), ch(431, y, 261, 0));
      y = shed(428, 300, 18, 22, 6, I.cRed, 1);
      (ch(431, y, 318, 1), ch(443, y, 303, 2));
      let m = [I.cRed, I.cBlu, I.cGrn, I.cYel];
      for (let i = 0; i < 5; i++) for (let j = 0; j < 7; j++) {
        let r = R();
        if (r < 0.2) continue;
        let x = 459 + (i % 3) * 8, z = 249 + j * 10 + (i > 2 ? 4.5 : 0);
        i < 3 && cont(x, z, 0, m[(i + j * 3) % 4]);
        i < 3 && r > 0.62 && cont(x, z, 0, m[(i * 2 + j) % 4], 10);
        i < 3 && r > 0.8 && ch(x + 3, r > 0.62 ? 12.5 : 10, z + 1.2, r > 0.92 ? 1 : 0);
      }
      // Vinç
      for (let z of [262, 300]) {
        for (let a of [484, 490]) for (let b of [z, z + 7]) v.b(a, 7.5, b, 1, 13, 1, I.cYel);
        v.b(476, 20.5, z + 2.5, 30, 1, 3, I.cYel);
        v.b(484, 21.5, z + 2, 5, 3, 4, I.metal);
      }
      // İskele
      v.b(492, 7, 280, 12, 0.5, 6, I.plank);
      ch(500, 7.5, 283, 1);
      ch(470, 7.5, 285, 0);
    }
    // --- askerî üs ---
    {
      v.pave(206, 48, 100, 72, I.conc);
      v.pave(206, 85, 100, 7, I.asph);
      v.pave(252, 85, 8, 36, I.asph);
      for (let [x, z, w, d] of [[206, 48, 100, 1], [206, 119, 44, 1], [262, 119, 44, 1], [206, 48, 1, 34], [206, 95, 1, 25], [305, 48, 1, 34], [305, 95, 1, 25]]) v.b(x, 10, z, w, 3, d, I.conc);
      let y = shed(212, 54, 26, 20, 7, I.cGrn, 0);
      (ch(215, y, 70, 1), ch(234, y, 57, 1), ch(225, y, 64, 2));
      y = shed(272, 54, 26, 20, 7, I.cGrn, 0);
      (ch(275, y, 70, 1), ch(294, y, 57, 1), ch(285, y, 64, 2));
      apt(244, 54, 20, 14, 2, I.stone, 2, 1);
      for (let i = 0; i < 4; i++) {
        let x = 212 + i * 9;
        v.room(x, 10, 100, 7, 2.5, 12, I.cGrn, 0, I.cGrn);
        (v.b(x + 2.5, 10, 100, 2, 2.5, 0.5, 0), v.b(x, 11, 104, 0.5, 1, 4, 0), v.b(x + 6.5, 11, 104, 0.5, 1, 4, 0));
        i % 2 ? ch(x + 3.5, 10, 110, 1) : ch(x + 3.5, 10, 110, 0);
      }
      (tower(214, 78, 6, I.dwood), tower(300, 112, 6, I.dwood));
      for (let i = 0; i < 7; i++) v.b(266 + (i % 4) * 9, 10, 98 + ((i * 7) % 16), i % 2 ? 4 : 1, 1.5, i % 2 ? 1 : 4, I.haz);
      ch(285, 10, 106, 1);
    }
    // --- çiftlik ---
    {
      let y = shed(378, 432, 16, 22, 6, I.cRed, 0);
      (ch(381, y, 450, 1), ch(390, y, 435, 0));
      for (let i = 0; i < 5; i++) v.b(377 + i, y + 6 + i * 0.5, 431 + 0.5, 18 - i * 2, 0.5, 23, I.roof);
      house(402, 440, 12, 10, I.cream, 0, 1);
      house(378, 392, 11, 9, I.plank, 1);
      for (let [x, z] of [[400, 456], [406, 456]]) (v.b(x, 8.5, z, 4, 9, 4, I.metal), v.b(x + 0.5, 17.5, z + 0.5, 3, 1, 3, I.cRed));
      for (let z = 390; z < 464; z++) for (let x = 424; x < 466; x++) v.M[x + z * W] = (z / 2) & 1 ? I.dirt : x < 446 ? I.grass : I.sand;
      for (let i = 0; i < 12; i++) v.b(426 + ((i * 11) % 38), 8.5, 392 + ((i * 17) % 68), 2, 1.5, 2, I.cYel);
      (v.b(420, 8.5, 388, 0.5, 1, 78, I.dwood), v.b(420, 8.5, 418, 0.5, 1, 6, 0));
      (ch(445, 8.5, 425, 0), ch(460, 8.5, 460, 2), ch(430, 8.5, 396, 0));
    }
    // --- orman kampı, zirve, bekleme adası ---
    {
      (house(94, 108, 10, 8, I.dwood, 2), house(106, 118, 10, 9, I.dwood, 3, 1));
      (v.b(99, 13, 121, 2, 0.5, 2, I.stone), v.b(99.5, 13.5, 121.5, 1, 0.5, 1, I.nOr));
      tower(60, 150, 8, I.dwood);
      let y = 44;
      v.pave(394, 96, 16, 16, I.stone);
      v.room(396, y, 98, 12, 3.5, 12, I.conc, 0, I.metal);
      (door(396, y, 98, 12, 12, 0), door(396, y, 98, 12, 12, 2), wins(396, y, 98, 12, 12, 0));
      (v.b(401, y + 4, 103, 2, 6, 2, I.metal), v.b(399, y + 10, 101, 6, 1, 6, I.snow));
      (ch(398, y, 108, 1), ch(406, y, 100, 1), ch(406, y, 108, 2));
      for (let x = 17; x < 40; x += 22) for (let z = 17; z < 40; z += 5) v.b(x, 8, z, 1, 1, 3, I.haz);
      for (let z = 17; z < 40; z += 22) for (let x = 18; x < 38; x += 5) v.b(x, 8, z, 3, 1, 1, I.haz);
      (v.b(27, 8, 27, 3, 1, 3, I.crate), v.b(28, 9, 28, 1, 4, 1, I.metal), v.b(26.5, 13, 26.5, 4, 0.5, 4, I.cBlu));
      v.pave(18, 18, 21, 21, I.plank);
      // Herkese ayrı yer: iç içe doğan oyuncu ekranı kapatmasın
      for (let [n, r] of [[24, 9], [16, 6.2]])
        for (let i = 0; i < n; i++) {
          let a = ((i + (r < 7 ? 0.5 : 0)) / n) * 6.283;
          v.spawns.push([28.5 + Math.sin(a) * r, 8, 28.5 + Math.cos(a) * r, a + Math.PI]);
        }
    }
    // --- benzinlikler: iki pompa platformu, çatı, küçük dükkân ---
    st.forEach(([x, z, y], i) => {
      v.pave(x - 10, z - 8, 21, 16, I.asph);
      for (let a of [-6, 2]) {
        v.pave(x + a, z - 5, 5, 8, I.cYel);
        (v.b(x + a + 5, y, z - 3, 1, 2, 1, I.cRed), v.b(x + a + 5, y + 2, z - 3, 1, 0.5, 1, I.scw), v.b(x + a + 5, y, z + 1, 1, 2, 1, I.cRed), v.b(x + a + 5, y + 2, z + 1, 1, 0.5, 1, I.scw));
        v.zones.push([x + a - 0.5, y, z - 5.5, x + a + 5.5, z + 3.5]);
        for (let b of [-3, 1]) v.pumps.push([x + a + 5.5, y + 1, z + b + 0.5, v.pumps.length]);
      }
      for (let [a, b] of [[-7, -6], [9, -6], [-7, 3], [9, 3]]) v.b(x + a, y, z + b, 0.5, 5, 0.5, I.snow);
      (v.b(x - 8, y + 5, z - 7, 18.5, 0.5, 11.5, I.snow), v.b(x - 8, y + 5.5, z - 7, 18.5, 0.5, 0.5, I.cRed), v.b(x - 8, y + 5.5, z + 4, 18.5, 0.5, 0.5, I.cRed), v.b(x - 8, y + 5.5, z - 7, 0.5, 0.5, 11.5, I.cRed), v.b(x + 10, y + 5.5, z - 7, 0.5, 0.5, 11.5, I.cRed));
      ch(x - 9, y, z + 6.5, i % 2 ? 2 : 0);
      i % 2 == 0 && ch(x + 9.6, y, z + 6.5, 0);
      for (let q = (x | 0) - 10; q < x + 11; q++) for (let w = (z | 0) - 8; w < z + 8; w++) K[q + w * W] = 1;
      v.cars.push([x - 3.5, y, z + 5.8, 1.57, i % 3]);
    });
    // --- ağaçlar, çalılar, kayalar ---
    let tree = (x, z, big) => {
        let y = y0(x, z),
          h = y > 28;
        if (h || R() < 0.55) {
          let t = 2.5 + ((R() * 3) | 0) * 0.5;
          v.b(x, y, z, 1, t + 3, 1, I.bark);
          (v.b(x - 1.5, y + t, z - 1.5, 4, 1.5, 4, I.leaf), v.b(x - 1, y + t + 1.5, z - 1, 3, 1.5, 3, I.leaf), v.b(x - 0.5, y + t + 3, z - 0.5, 2, 1.5, 2, h ? I.snow : I.leaf), v.b(x, y + t + 4.5, z, 1, 1, 1, h ? I.snow : I.leaf));
        } else {
          let t = 3 + (big ? 1 : 0);
          (v.b(x, y, z, 1, t, 1, I.bark), v.b(x - 1.5, y + t, z - 2, 4, 2.5, 5, I.leaf), v.b(x - 2, y + t, z - 1.5, 5, 2.5, 4, I.leaf), v.b(x - 1, y + t + 2.5, z - 1, 3, 1, 3, I.leaf));
        }
      },
      ok = (x, z, r) => {
        for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) if (K[x + a + (z + b) * W]) return !1;
        let h = y0(x, z);
        return h > 7 && Math.abs(h - y0(x + 1, z + 1)) < 1.1;
      };
    for (let z = 20; z < 492; z += 7)
      for (let x = 20; x < 492; x += 7) {
        let X = x + ((R() * 6) | 0),
          Z = z + ((R() * 6) | 0),
          f = bwS(150, 60, Math.hypot(X - 105, Z - 120)) + 0.3 * bwS(60, 20, Math.hypot(X - 60, Z - 300)),
          m = bwS(110, 60, Math.hypot(X - 402, Z - 104)) * 0.35;
        R() < Math.max(0.1 + 0.15 * no(X / 40, Z / 40), f * 0.8, m) && y0(X, Z) < 38 && ok(X, Z, 3) && tree(X, Z, f > 0.5);
      }
    for (let i = 0; i < 420; i++) {
      let x = (24 + R() * 464) | 0,
        z = (24 + R() * 464) | 0,
        y = y0(x, z);
      if (!ok(x, z, 2)) continue;
      i % 3
        ? y < 24 && (v.b(x, y - 0.5, z, 1.5, 1.5, 2, I.leaf), v.b(x - 0.5, y - 0.5, z + 0.5, 2.5, 1, 1, I.leaf))
        : (v.b(x, y - 0.5, z, 2, 1.5 + (R() < 0.3 ? 1 : 0), 2.5, I.stone), v.b(x + 0.5, y - 0.5, z - 0.5, 2, 1, 2, I.stone));
    }
    // Kırlara dağılmış sandıklar
    for (let i = 0, n = 0; i < 900 && n < 34; i++) {
      let x = (40 + R() * 430) | 0,
        z = (40 + R() * 430) | 0;
      ok(x, z, 2) && !v.hit(x, y0(x, z) + 0.1, z, x + 1, y0(x, z) + 2, z + 1) && v.chests.every((c) => Math.hypot(c[0] - x, c[2] - z) > 26) && (ch(x + 0.5, y0(x, z), z + 0.5, R() < 0.3 ? 2 : 0), n++);
    }
    // Üstü ya da içi dolu kalan sandıkları at
    v.chests = v.chests.filter((c) => !v.hit(c[0] - 0.4, c[1] + 0.02, c[2] - 0.4, c[0] + 0.4, c[1] + 1.3, c[2] + 0.4) && v.hit(c[0] - 0.2, c[1] - 0.3, c[2] - 0.2, c[0] + 0.2, c[1], c[2] + 0.2));
    // --- arabalar: yol kenarları ---
    rp.forEach((q, i) => {
      for (let k = 4; k < q.length - 3; k += 9) {
        let [x, z] = q[k],
          a = Math.atan2(q[k + 1][0] - x, q[k + 1][1] - z);
        ((x += Math.cos(a) * 3), (z -= Math.sin(a) * 3));
        y0(x, z) > 7 && v.cars.push([x, y0(x, z) + 0.02, z, a, (i + k) % 3]);
      }
    });
    for (let [x, z, a, k] of [[190, 220, 0, 1], [223, 200, 0, 0], [322, 240, 0, 2], [289, 223, 1.57, 0], [240, 256, 1.57, 1], [100, 402, 1.57, 2], [140, 402, 1.57, 0], [452, 270, 0, 2], [225, 88, 1.57, 2], [285, 88, 1.57, 2], [395, 425, 0, 2]]) v.cars.push([x, y0(x, z) + 0.02, z, a, k]);
    v.roads = rp;
    return v;
  }
function bwGet() {
    let t = Object.create(BWw || (BWw = bwBuild()));
    return ((t.dyn = []), (t.chests = BWw.chests.slice()), t);
  }
var BwN = class {
    constructor(t) {
      ((this.v = t), (this.n = t.X), (this.m = t.Z), (this.L = BWw.navL || (BWw.navL = new Map())));
    }
    col(t) {
      let e = this.L.get(t);
      if (e) return e;
      let n = this.v,
        s = (t % 512) * 2,
        r = ((t / 512) | 0) * 2,
        a = 0;
      e = [];
      let h = n.H[t],
        top = 0;
      for (let l = 8; l >= 0; l--)
        if (n.C[(s >> 4) + ((r >> 4) << 6) + (l << 12)]) {
          top = (l + 1) * 16;
          break;
        }
      ((top = Math.max(top, h)), (a = 9));
      for (let l = top - 1; l >= h - 1; l--)
        n.g(s, l, r) || n.g(s + 1, l, r) || n.g(s, l, r + 1) || n.g(s + 1, l, r + 1) ? (a >= 4 && e.length < 16 && e.push((l + 1) * 0.5), (a = 0)) : a++;
      return (this.L.size > 6e4 && this.L.clear(), this.L.set(t, e), e);
    }
    near(t, e, n) {
      return Fc.prototype.near.call(this, t, e, n);
    }
    open(t, e, n, s) {
      return Fc.prototype.open.call(this, t, e, n, s);
    }
    node(t, e, n) {
      let s = St(t | 0, 0, 511) + St(n | 0, 0, 511) * 512,
        r = -1,
        a = 1e9;
      return (
        this.col(s).forEach((o, l) => {
          let c = Math.abs(o - e);
          c < a && ((a = c), (r = l));
        }),
        r < 0 ? -1 : s * 16 + r
      );
    }
    pos(t) {
      let e = Math.floor(t / 16);
      return [(e % 512) + 0.5, this.col(e)[t & 15], Math.floor(e / 512) + 0.5];
    }
    path(t, e, n = 700) {
      if (t < 0 || e < 0) return null;
      let [f, , m] = this.pos(e),
        S = new Map([[t, { g: 0, p: -1, d: 0 }]]),
        x = [[0, t]],
        push = (a) => {
          let i = x.length;
          for (x.push(a); i;) {
            let b = (i - 1) >> 1;
            if (x[b][0] <= x[i][0]) break;
            (([x[b], x[i]] = [x[i], x[b]]), (i = b));
          }
        },
        pop = () => {
          let a = x[0],
            l = x.pop();
          if (x.length) {
            x[0] = l;
            for (let i = 0; ;) {
              let b = 2 * i + 1;
              if (b >= x.length || (b + 1 < x.length && x[b + 1][0] < x[b][0] && b++, x[i][0] <= x[b][0])) break;
              (([x[i], x[b]] = [x[b], x[i]]), (i = b));
            }
          }
          return a;
        },
        best = t,
        bd = 1e9;
      for (let k = 0; x.length && k < n; k++) {
        let c = pop()[1],
          o = S.get(c);
        if (o.d) continue;
        o.d = 1;
        if (c == e) {
          best = e;
          break;
        }
        let q = Math.floor(c / 16),
          X = q % 512,
          Z = (q / 512) | 0,
          y = this.col(q)[c & 15],
          h = Math.hypot(X + 0.5 - f, Z + 0.5 - m);
        h < bd && ((bd = h), (best = c));
        for (let w = 0; w < 8; w++) {
          let a = X + [1, 0, -1, 0, 1, 1, -1, -1][w],
            b = Z + [0, 1, 0, -1, 1, -1, 1, -1][w];
          if (a < 8 || b < 8 || a > 503 || b > 503) continue;
          if (w > 3) {
            let r = (l) => l.some((u) => Math.abs(u - y) < 0.6);
            if (!r(this.col(a + Z * 512)) || !r(this.col(X + b * 512))) continue;
          }
          let l = this.col(a + b * 512);
          for (let u = 0; u < l.length; u++) {
            let r = l[u] - y;
            if (r > 1.01 || r < -4 || (w > 3 && Math.abs(r) > 0.6) || (r < -1 && !this.open(a, b, l[u], y + 1.8))) continue;
            let s = (a + b * 512) * 16 + u,
              g = o.g + (w > 3 ? 1.42 : 1) + (r > 0.6 ? 1.5 : 0) + (r < -1 ? 0.8 : 0) + (l[u] < 5.6 ? 1.5 : 0),
              z = S.get(s);
            (!z || g < z.g) && (S.set(s, { g, p: c, d: 0 }), push([g + Math.hypot(a + 0.5 - f, b + 0.5 - m) * 1.15, s]));
          }
        }
      }
      let r = [];
      for (let c = best; c >= 0 && r.length < 300; c = S.get(c).p) r.push(this.pos(c));
      return r.reverse();
    }
  };
function bwSky(i, t, e, n) {
    let s = Math.max(n.floor(i.x, i.y + 0.2, i.z), n.wl || 0),
      r = i.y - s;
    i.skT = (i.skT || 0) + e;
    ((i.land = 0), (i.jumped = 0), (i.padded = 0), (i.dashed = 0), (i.gr = 0), (i.h = Gf), (i.skc = 0));
    if (i.sky == 1 && (r < 26 || (t.jump && i.skT > 0.8))) ((i.sky = 2), (i.skc = 1));
    let a = Math.sin(t.yaw),
      o = Math.cos(t.yaw),
      l = a * t.f - o * t.r,
      c = o * t.f + a * t.r,
      h = Math.hypot(l, c),
      u = i.sky == 1;
    h > 1 && ((l /= h), (c /= h));
    let f = u ? 15 : 9.5,
      m = u ? -22 - 14 * St(-t.pit * 1.2, 0, 1) : r < 4 ? -4 : -6.5,
      x = 1 - Math.exp(-(u ? 1.7 : 2.6) * e);
    ((i.vx += (l * f - i.vx) * x), (i.vz += (c * f - i.vz) * x), (i.vy += (m - i.vy) * (1 - Math.exp(-(u ? 1.6 : 5) * e))));
    let p = Math.max(1, Math.ceil((Math.hypot(i.vx, i.vy, i.vz) * e) / 0.35));
    for (let g = 0; g < p; g++) {
      for (let d of ["x", "z"]) {
        let v = i[d];
        ((i[d] += (i["v" + d] * e) / p), Wr(n, i, i.h) && ((i[d] = v), (i["v" + d] = 0)));
      }
      let d = i.y;
      i.y += (i.vy * e) / p;
      if (Wr(n, i, i.h)) {
        i.y = d;
        for (let v = 0; v < 12 && (i.y -= 0.04) && !Wr(n, i, i.h); v++);
        i.y += 0.04;
        ((i.sky = 0), (i.skT = 0), (i.gr = 1), (i.vy = 0), (i.land = 5), (i.air = 0));
        return;
      }
    }
    i.air += e;
  }
var Nn = 0.3;
var Gf = 1.8;
var Om = 1.15;
var Za = (i, t, e) => ({
      x: i,
      y: t,
      z: e,
      vx: 0,
      vy: 0,
      vz: 0,
      gr: 0,
      sky: 0,
      h: Gf,
      sl: 0,
      slCd: 0,
      coy: 0,
      jb: 0,
      wk: 0,
      air: 0,
      land: 0,
      su: 0,
      da: 0,
      daCd: 0,
      dx: 0,
      dz: 1,
    });
var Wr = (i, t, e) => i.hit(t.x - Nn, t.y, t.z - Nn, t.x + Nn, t.y + e, t.z + Nn);
function Hc(i, t, e, n) {
    if (i.sky) return bwSky(i, t, e, n);
    // Suda yürümek yavaşlatır
    n.wl && i.y < n.wl - 0.45 && ((t.slow = (t.slow || 1) * 0.6), (t.dash = 0));
    Wr(n, i, Math.min(i.h, Om)) && J_(i, n);
    let s = Math.max(1, Math.ceil(e / 0.0085)),
      r = e / s;
    ((i.land = 0), (i.jumped = 0), (i.padded = 0), (i.dashed = 0));
    for (let a = 0; a < s; a++) (j_(i, t, r, n), (t.jump = 0), (t.dash = 0));
  }
function J_(i, t) {
    let { x: e, y: n, z: s } = i;
    for (let r = 0.15; r < 2.4; r += 0.15)
      for (let a of [0, 0.5, 1.05, 2.2])
        for (let o = 0; o < 12; o++) {
          let l = (o * Math.PI) / 6;
          if (((i.x = e + Math.sin(l) * r), (i.z = s + Math.cos(l) * r), (i.y = n + a), !Wr(t, i, Gf)))
            return ((i.vx = i.vz = 0), !0);
        }
    return ((i.x = e), (i.y = n), (i.z = s), !1);
  }
function j_(i, t, e, n) {
    let s = Math.sin(t.yaw),
      r = Math.cos(t.yaw),
      a = s * t.f - r * t.r,
      o = r * t.f + s * t.r,
      l = Math.hypot(a, o);
    l > 1 && ((a /= l), (o /= l));
    let c = 7.4 * (t.slow || 1) * (i.ks ?? 1) * (n.ws || 1);
    if (((i.slCd -= e), (i.daCd -= e), (i.jb = t.jump ? 0.13 : i.da > 0 ? i.jb : i.jb - e), t.dash && i.daCd <= 0)) {
      let p = l > 0.1 ? Math.hypot(a, o) : 0;
      ((i.dx = p ? a / p : s), (i.dz = p ? o / p : r), (i.da = i.dd || 0.16), (i.d0 = 0), (i.du = t.pit > 0.12 ? Math.min(4, 6 * Math.sin(t.pit)) : 0), (i.dl = i.da), (i.dcm = i.daCd = Nc + Math.max(i.da - 0.16, Math.min(1, (i.da - 0.16) * 2.3))), (i.sl = 0), (i.dashed = 1));
    }
    // İlk 0,16 sn düz fırlama; seviyeyle uzayan kısım koşu gibidir: yön verilir, zıplama, kayma, Q ya da geri tuşu bitirir
    let h = i.da > 0,
      hf = h && i.d0 < 0.16;
    if (h) {
      ((i.da -= e), (i.d0 += e));
      if (!hf) {
        if (l > 0.1) {
          let g = (a * i.dx + o * i.dz) / Math.hypot(a, o),
            d = Math.min(1, 7 * e);
          if (g < -0.5) i.da = 0;
          else {
            ((i.dx += (a / Math.hypot(a, o) - i.dx) * d), (i.dz += (o / Math.hypot(a, o) - i.dz) * d));
            let v = Math.hypot(i.dx, i.dz) || 1;
            ((i.dx /= v), (i.dz /= v));
          }
        }
        (t.jump || t.crouch || t.dash) && (i.da = 0);
      }
      // Fırlama bitince hız 16'dan 10'a yavaşça iner, koşma hızının altına düşmez
      let g = Math.max(c * 1.1, 16 - 6 * St((i.d0 - 0.16) / Math.max(0.01, i.dl - 0.16), 0, 1)),
        p = i.da > 0 ? (hf ? 22 : g) : Math.min(g, Math.max(i.du ? 7.6 : 11.5, c));
      ((i.vx = i.dx * p), (i.vz = i.dz * p), hf && (i.vy = i.du), i.gr && (i.coy = i.du ? 0 : 0.1));
    }
    let u = Math.hypot(i.vx, i.vz);
    if (!h)
      if (i.gr) {
        if (((i.coy = 0.1), (i.wk = 2), t.crouch && i.sl <= 0 && i.slCd <= 0 && u > 4.8)) {
          let p = Math.min(14.5, Math.max(u * 1.16, 11));
          ((i.vx *= p / u), (i.vz *= p / u), (i.sl = 0.75), (i.slCd = 0.95));
        }
        if (i.sl > 0) {
          i.sl -= e;
          let p = Math.exp(-1.15 * e);
          ((i.vx = i.vx * p + a * 3 * e), (i.vz = i.vz * p + o * 3 * e), !t.crouch && i.sl < 0.45 && (i.sl = 0));
        } else {
          let p = c * (t.crouch ? 0.48 : 1),
            b0 = !!n.ice && inPad(n.ice, i, 0.3),
            g = Math.exp(-(b0 ? 0.7 : u > p + 0.5 ? 5.5 : 10.5) * e);
          (i.jb <= 0 || u <= p + 0.5) && ((i.vx *= g), (i.vz *= g));
          let d = l ? (i.vx * a + i.vz * o) / Math.max(0.01, Math.min(1, l)) : 0,
            v = St(p * (b0 ? 1.25 : 1) * Math.min(1, l) - d, 0, (b0 ? 13 : 110) * e),
            M = l ? 1 / Math.min(1, l) : 0;
          ((i.vx += a * M * v), (i.vz += o * M * v));
        }
      } else {
        ((i.coy -= e), (i.sl = 0));
        let p = i.vx * a + i.vz * o,
          g = St(c * 0.55 - p, 0, 34 * e);
        ((i.vx += a * g), (i.vz += o * g));
        let d = Math.hypot(i.vx, i.vz);
        d > 15 && ((i.vx *= 15 / d), (i.vz *= 15 / d));
      }
    if (!h) {
      if (i.jb > 0 && i.coy > 0) ((i.vy = 7.5 * (i.kj ?? 1) * (n.wj ?? 1)), (i.gr = 0), (i.coy = 0), (i.jb = 0), (i.sl = 0), (i.jumped = 1), (i.aj = n.aj || 0));
      else if (i.jb > 0 && !i.gr && i.wk > 0) {
        for (let [p, g] of [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
        ])
          if (
            n.hit(
              i.x - Nn + p * 0.14,
              i.y + 0.3,
              i.z - Nn + g * 0.14,
              i.x + Nn + p * 0.14,
              i.y + 1.1,
              i.z + Nn + g * 0.14,
            )
          ) {
            ((i.vx = i.vx * 0.7 - p * 6), (i.vz = i.vz * 0.7 - g * 6), (i.vy = 7), i.wk--, (i.jb = 0), (i.jumped = 2));
            break;
          }
      }
      if (i.gr) i.aj = n.aj || 0;
      else if (i.jb > 0 && i.coy <= 0 && i.aj > 0) ((i.vy = 7.2 * (i.kj ?? 1) * (n.wj || 1)), i.aj--, (i.jb = 0), (i.jumped = 2));
    }
    (hf || (i.vy -= (n.gr || 20) * e), i.vy < -38 && (i.vy = -38));
    let f = t.crouch || i.sl > 0 ? Om : Gf;
    if (f > i.h) {
      let p = Math.min(f, i.h + 7 * e);
      Wr(n, i, p) || (i.h = p);
    } else i.h = Math.max(f, i.h - 8 * e);
    for (let [p, g] of [
      ["x", i.vx * e],
      ["z", i.vz * e],
    ]) {
      if (!g) continue;
      let d = i[p];
      if (((i[p] += g), Wr(n, i, i.h))) {
        let v = i.y,
          M = 0;
        ((i.gr || i.vy > -3) &&
          ((i.y = Math.floor(v * 2 + 0.01) / 2 + 0.501),
          i.y - v < 0.56 && !Wr(n, i, i.h) ? ((M = 1), (i.su += i.y - v), i.vy < 0 && (i.vy = 0)) : (i.y = v)),
          M || ((i[p] = d), (i["v" + p] = 0)));
      }
    }
    let m = i.y,
      x = i.gr;
    if (((i.y += i.vy * e), (i.gr = 0), Wr(n, i, i.h))) {
      if (i.vy <= 0) {
        let p = Math.floor(m * 2 + 0.01) / 2 + 0.001;
        ((i.y = p <= m && !n.hit(i.x - Nn, p, i.z - Nn, i.x + Nn, p + i.h, i.z + Nn) ? p : m),
          !x && i.vy < -4 && (i.land = -i.vy),
          (i.gr = 1));
      } else i.y = m;
      i.vy = 0;
    } else if (x && i.vy <= 0 && !i.jumped) {
      let p = i.y;
      for (let g = 0.02; g <= 0.54; g += 0.04)
        if (n.hit(i.x - Nn, p - g, i.z - Nn, i.x + Nn, p, i.z + Nn)) {
          let d = Math.ceil((p - g) * 2 - 0.01) / 2 + 0.001;
          ((i.y = Math.min(p, d)), Wr(n, i, i.h) ? (i.y = p) : ((i.su += i.y - p), (i.gr = 1), (i.vy = 0)));
          break;
        }
    }
    ((i.air = i.gr ? 0 : i.air + e), (i.su *= Math.exp(-14 * e)));
    for (let p of n.pads)
      Math.abs(i.x - p[0]) < 1 &&
        Math.abs(i.z - p[2]) < 1 &&
        i.y - p[1] < 0.6 &&
        i.y - p[1] > -0.2 &&
        i.vy <= 0 &&
        ((i.vy = p[3]), (i.gr = 0), (i.coy = 0), (i.padded = 1), (i.air = 0.01));
    if (n.bst && i.vy <= 0.1) {
      let p = inPad(n.bst, i, 0.4);
      p && ((i.vx = p[5] ? p[5] * 16 : i.vx * 0.8), (i.vz = p[6] ? p[6] * 16 : i.vz * 0.8), (i.bsT = 1));
    }
    n.vd ? i.y < -60 && ((i.y = -60), (i.vy = 0)) : i.y < -5 && ((i.y = 12), (i.vy = 0));
    if (n.um && !n.nw)
      for (let p of ["x", "z"]) {
        let g = St(i[p], 1.4, 62.6);
        g != i[p] && ((i[p] = g), (i["v" + p] = 0));
      }
  }
function inPad(i, t, e) {
    return i.find((n) => t.x >= n[0] && t.x <= n[3] && t.z >= n[2] && t.z <= n[4] && t.y - n[1] < e && t.y - n[1] > -0.3);
  }
var Bm = ["warm", "play", "end", "fin"];
var ji = (i, t, e) => (i < t ? t : i > e ? e : i);
var Ka = Math.PI * 2;
var Hm = (i) => Math.round(((((i % Ka) + Ka) % Ka) / Ka) * 65535);
function Vm(i, t) {
    let e = i.p.length,
      n = i.z,
      s = new DataView(new ArrayBuffer(24 + (n ? 17 : 0) + e * 23)),
      r = 0,
      a = (h) => s.setUint8(r++, ji(Math.round(h) || 0, 0, 255)),
      o = (h) => {
        (s.setUint16(r, ji(Math.round(h) || 0, 0, 65535)), (r += 2));
      },
      l = (h) => {
        (s.setInt16(r, ji(Math.round(h) || 0, -32768, 32767)), (r += 2));
      },
      c = (h) => {
        (s.setUint32(r, ji(Math.round(h) || 0, 0, 4294967295)), (r += 4));
      };
    (a(1),
      c(i.T * 1e3),
      a(Bm.indexOf(i.ph)),
      c(i.e * 1e3),
      a(i.sc[0]),
      a(i.sc[1]),
      c(t ? t.c : 0),
      o(t ? t.hold : 65535),
      a(n ? 1 : 0),
      n && (l(n[0] * 10), l(n[1] * 10), o(n[2] * 10), o(n[3] * 10), a(n[4]), c(n[5] * 1e3), l(n[6] * 10), l(n[7] * 10)),
      a(e));
    for (let h of i.p)
      (a(h[22]),
        o((h[5] ? 256 : 0) | h[12]),
        l((h[6] - 200) * 100),
        l(h[7] * 100),
        l((h[8] - 200) * 100),
        o(Hm(h[9])),
        s.setInt8(r++, ji(Math.round(h[10] * 80), -127, 127)),
        a(h[11] * 100),
        a(h[13]),
        a(h[5] ? h[14] : h[18] * 10),
        o(h[15]),
        o(h[16]),
        o((i.T - h[20]) * 1e3),
        a(h[21] / 4));
    return s.buffer.slice(0, r);
  }
function Wf(i, t) {
    let e = new DataView(i),
      n = 0,
      s = () => e.getUint8(n++),
      r = () => ((n += 2), e.getUint16(n - 2)),
      a = () => ((n += 2), e.getInt16(n - 2)),
      o = () => ((n += 4), e.getUint32(n - 4)),
      l = s();
    if (l == 2) {
      let M = o() / 1e3,
        y = a() / 100 + 200,
        A = a() / 100,
        _ = a() / 100 + 200,
        T = (r() / 65535) * Ka,
        C = e.getInt8(n++) / 80,
        b = s() / 100,
        S = r(),
        P = s(),
        W = r(),
        G = s() * 4;
      return { t: "s", c: M, a: [y, A, _, T, C, b, S, P], sa: W == 65535 ? null : W, pg: G };
    }
    if (l != 1) return null;
    let c = o() / 1e3,
      h = Bm[s()],
      u = o() / 1e3,
      f = [s(), s()],
      m = o(),
      x = r(),
      p = 0;
    s() && (p = [a() / 10, a() / 10, r() / 10, r() / 10, s(), o() / 1e3, a() / 10, a() / 10]);
    let g = s(),
      d = [],
      v = 0;
    for (let M = 0; M < g; M++) {
      let y = s(),
        A = r(),
        _ = a() / 100 + 200,
        T = a() / 100,
        C = a() / 100 + 200,
        b = (r() / 65535) * Ka,
        S = e.getInt8(n++) / 80,
        P = s() / 100,
        W = s(),
        G = s(),
        k = r(),
        q = r(),
        L = r() / 1e3,
        tt = s() * 4,
        V = t.get(y),
        Z = (A >> 8) & 1;
      if (!V) {
        v++;
        continue;
      }
      d.push([
        V[0],
        V[1],
        V[2],
        V[3],
        V[4],
        Z,
        _,
        T,
        C,
        b,
        S,
        P,
        A & 65279,
        W,
        Z ? G : 0,
        k,
        q,
        V[5],
        Z ? 0 : G / 10,
        V[6],
        c - L,
        tt,
        y,
        V[7],
      ]);
    }
    return { t: "S", T: c, ph: h, e: u, sc: f, z: p, p: d, c: m, hold: x, miss: v };
  }
var lr = class {
      constructor() {
        this.v = null;
      }
      add(t, e) {
        if (this.v == null) return ((this.v = this.a = t), (this.b = 1e9), (this.r = e), t);
        ((this.a = Math.min(this.a, t)), e - this.r > 2.5 && ((this.b = this.a), (this.a = t), (this.r = e)));
        let n = Math.min(this.a, this.b);
        return (n < this.v || n > this.v + 0.25 ? (this.v = n) : (this.v += Math.min(n - this.v, 0.002)), this.v);
      }
    };
var ve = Math.random;
var oe = (i) => Math.round(i * 100) / 100;
var Jo = (i) => i[(ve() * i.length) | 0];
var Q_ = 180 / Math.PI;
var Yf = (i) => i - 0.16;
function jo(i, t, e, n) {
    let s = zc(i[0], i[1], i[2], t[0], t[1], t[2], e.x - 0.36, e.y, e.z - 0.36, e.x + 0.36, e.y + n - 0.48, e.z + 0.36),
      r = zc(
        i[0],
        i[1],
        i[2],
        t[0],
        t[1],
        t[2],
        e.x - 0.27,
        e.y + n - 0.48,
        e.z - 0.27,
        e.x + 0.27,
        e.y + n + 0.04,
        e.z + 0.27,
      );
    return r && (!s || r.t <= s.t) ? { t: r.t, head: 1 } : s ? { t: s.t, head: 0 } : null;
  }
function Qo(i, t, e = ve) {
    if (!t) return i;
    let n = e() * 6.283,
      s = (Math.sqrt(e()) * t) / Q_,
      r = -i[2],
      a = i[0],
      o = Math.hypot(r, a);
    (o < 0.01 && ((r = 1), (a = 0), (o = 1)), (r /= o), (a /= o));
    let l = -a * i[1],
      c = a * i[0] - r * i[2],
      h = r * i[1],
      u = Math.cos(n) * s,
      f = Math.sin(n) * s,
      m = [i[0] + r * u + l * f, i[1] + c * f, i[2] + a * u + h * f],
      x = Math.hypot(...m);
    return m.map((p) => p / x);
  }
var Xr = (i, t) => [Math.sin(i) * Math.cos(t), Math.sin(t), Math.cos(i) * Math.cos(t)];
function $f(i, t, e) {
    i.age += t;
    let n = Lt[i.w];
    i.vy -= (n.grav || 0) * t;
    let s = t;
    for (let r = 0; r < 4 && s > 1e-5; r++) {
      let a = Math.hypot(i.vx, i.vy, i.vz);
      if (a < 0.05) break;
      let o = e.ray(i.x, i.y, i.z, i.vx / a, i.vy / a, i.vz / a, a * s);
      if (!o) {
        ((i.x += i.vx * s), (i.y += i.vy * s), (i.z += i.vz * s));
        break;
      }
      let l = Math.max(0, o.t - 0.02);
      if (((i.x += (i.vx / a) * l), (i.y += (i.vy / a) * l), (i.z += (i.vz / a) * l), n.fuse)) {
        let c = o.n[0] * i.vx + o.n[1] * i.vy + o.n[2] * i.vz;
        ((i.vx -= 1.55 * c * o.n[0]),
          (i.vy -= 1.55 * c * o.n[1]),
          (i.vz -= 1.55 * c * o.n[2]),
          (i.vx *= 0.82),
          (i.vy *= 0.82),
          (i.vz *= 0.82),
          (s -= o.t / a));
      } else {
        i.hit = o;
        break;
      }
    }
    ((n.fuse && i.age > n.fuse) || i.age > 6) && (i.hit = i.hit || { n: [0, 1, 0] });
  }
var Wm = (i) =>
      Array.isArray(i)
        ? [
            St(i[0] | 0, 1, 999),
            St(i[1] | 0, 0, vi.nc.length - 1),
            St(i[2] | 0, 0, vi.ke.length - 1),
            St(i[3] | 0, 0, vi.tr.length - 1),
          ]
        : [1, 0, 0, 0];
var Xm = (i) => {
      let t = $o[Math.min(i.k, $o.length - 1)];
      return i.bot && t == 2 ? 1 : t;
    };
var Ja = { spd: 17, buf: 24, up: 9, limit: 6 };
var Gc = class {
      sus(t, e, n) {
        t.bot ||
          this.ac === !1 ||
          ((t.sus = (t.sus || 0) + e),
          (t.why = n),
          (this.log || (this.log = [])).push(n),
          this.log.length > 50 && this.log.shift(),
          t.sus > Ja.limit && this.kick(t.id, "Hile tespit edildi: " + n));
      }
      kick(t, e) {
        let n = this.P.get(t);
        !n ||
          n.bot ||
          ((this.ban || (this.ban = new Set())).add(n.did || t),
          this.send(t, { t: "kick", s: e }),
          this.all({ t: "feed", s: n.name + " odadan atıldı" }, t),
          this.leave(t));
      }
      back(t, e, n, s) {
        this.T < (t.tg || 0) || ((t.tg = this.T + 0.7), this.send(t.id, { t: "tp", x: e, y: n, z: s }));
      }
      // Kodla hızlandırılan ya da fırlatılan oyuncu hile sayılmaz
      kx(t) {
        return Math.max(1, (t.ks || 1) * (this.v.ws || 1), (t.kj || 1) * (this.v.wj || 1)) * (1 + 0.6 * (this.v.aj || 0)) * (this.T < (t.xt || 0) ? 3 : 1);
      }
      moveOk(t, e) {
        if (this.M.bb) {
          let q = this.bgMove(t, e);
          if (q != null) return q;
        }
        if (this.ac === !1) return !0;
        let n = this.T,
          s = this.v,
          [r, a, o] = e;
        if (n < (t.sg || 0) && (Math.hypot(r - t.x, o - t.z) > 14 || Math.abs(a - t.y) > 12)) return !1;
        let l = St(n - (t.mt ?? n), 0, 2);
        ((t.mt = n),
          (t.db = Math.min(Ja.buf * this.kx(t), (t.db ?? Ja.buf) + l * Ja.spd * this.kx(t))),
          (t.ub = Math.min(14 * this.kx(t), (t.ub ?? 14) + l * Ja.up * this.kx(t))));
        let c = n < (t.tg || 0),
          h = Math.hypot(r - t.x, o - t.z),
          u = a - t.y;
        // Tramboline değme anı iki paketin arasına düşebilir: üstünde alçaktaysa ya da inişten çıkışa döndüyse değmiştir
        for (let p of s.pads || [])
          if (Math.abs(r - p[0]) < 1.7 && Math.abs(o - p[2]) < 1.7 && a - p[1] > -0.6 && (a - p[1] < 1.3 || (a - p[1] < 5 && u > 0 && (t.pu || 0) < 0))) {
            ((t.airT = Math.min(0, 1.2 - p[3] / 11)), (t.yq = []), (t.ub = Math.max(t.ub, 14)));
            break;
          }
        t.pu = u;
        if (s.um && (s.nw ? r < -40 || o < -40 || r > 104 || o > 104 : r < 1.3 || o < 1.3 || r > 62.7 || o > 62.7)) return (this.back(t, t.x, t.y, t.z), !1);
        if (h > t.db + 0.5 + (s.pk || 0) * l || u > t.ub + 0.5 + (s.pk || 0) * l)
          return (c || this.sus(t, 1, h > t.db + 0.5 ? "hız / ışınlanma" : "uçma"), this.back(t, t.x, t.y, t.z), !1);
        ((t.db -= h), u > 0 && (t.ub -= u));
        // Paket boşluğu havada geçen süre sayılmasın (uzak oyuncu geri çekiliyordu)
        l > 0.25 && ((t.yq = []), (l = 0.05));
        let f = s.hit(r - 0.36, a - 0.5, o - 0.36, r + 0.36, a + 0.02, o + 0.36),
          m = t.yq || (t.yq = []);
        for (m.push([n, a]); m.length > 2 && m[1][0] < n - 0.6;) m.shift();
        if (f) ((t.airT = 0), (t.lg = [r, a, o]));
        else if (
          ((t.airT = (t.airT || 0) + (l * (s.gr || 20)) / 20 / Math.max(1, (t.kj || 1) * (this.v.wj || 1)) / (1 + 0.6 * (this.v.aj || 0))),
          n - m[0][0] > 0.4 && ((t.airT > 2.6 && a > m[0][1] - 1.5) || (t.airT > 1.7 && a > m[0][1] + 1.5)))
        )
          return (c || this.sus(t, 2.4, "uçma"), t.lg && this.back(t, ...t.lg), !t.lg);
        if (s.hit(r - 0.1, a + 0.5, o - 0.1, r + 0.1, a + 1, o + 0.1)) {
          if (((t.inT = (t.inT || 0) + l), t.inT > 0.7))
            return (c || this.sus(t, 1.6, "duvardan geçme"), t.lg && this.back(t, ...t.lg), !1);
        } else t.inT = 0;
        return !0;
      }
      // Oynatma hızı: oyuncunun saati odanınkinden hızlı akamaz
      clkOk(t, e, n) {
        if (this.ac === !1) return !0;
        if (t.c0 == null || n - t.r0 > 30 || e < t.c0) return ((t.c0 = e), (t.r0 = n), !0);
        if (n - t.r0 > 10) {
          let s = (e - t.c0) / (n - t.r0);
          ((t.c0 = e), (t.r0 = n), s > 1.2 ? (t.cq = (t.cq || 0) + 1) > 1 && this.sus(t, 3.5, "oyun hızlandırma") : (t.cq = 0));
        }
        return !0;
      }
      // Şarjörü bitirmeden doldurmadan ateş edilemez
      magOk(t, e, n) {
        if (this.ac === !1 || !e.mag || this.M.gg || this.ur("am")) return !0;
        let s = t.mg || (t.mg = {});
        if ((s[n] = (s[n] || 0) + 1) > e.mag * 2 + 4) return ((s[n] = e.mag), this.sus(t, 1.6, "şarjörsüz ateş"), !1);
        return !0;
      }
      // Kafa isabeti oranı insanüstüyse
      hsOk(t, e) {
        if (this.ac === !1 || !Array.isArray(e) || !e.length) return;
        ((t.hn = (t.hn || 0) + 1), e.some((n) => n && n[1]) && (t.hh = (t.hh || 0) + 1));
        if (t.hn >= 40) {
          let n = t.hh / t.hn;
          ((t.hn = t.hh = 0), n > 0.92 && this.sus(t, 3.5, "otomatik nişan"));
        }
      }
      // Oynanan oyuncu haritasının kuralı (başka haritada boş)
      ur(t) {
        return this.map == 5 && this.o.um ? this.o.um.r[t] : void 0;
      }
      mh() {
        return this.ur("hp") || 100;
      }
      gl() {
        return this.M.gg ? this.M.goal : this.ur("pk") ? void 0 : this.ur("sc") || this.M.goal;
      }
      // Silahlar kapalı haritada elinde kodla (ya da sandıktan) gelen silah yoksa silahsızdır
      sk() {
        return this.M.bb || (this.map == 5 && this.o.um && this.o.um.r.sk && !this.M.gg && !this.M.zm);
      }
      ng(t, e) {
        return !!this.sk() && !(t.sp && (e == null || t.sp.w == e)) && !(t.bag && t.bag.w == e) && !(e != null && t.ow && t.ow.w == e && this.T - t.ow.t < 2.5);
      }
      owns(t, e) {
        return e == 2 || e == t.start || (t.sp && t.sp.w == e) || (t.bag && t.bag.w == e) || (t.ow && t.ow.w == e && this.T - t.ow.t < 2.5);
      }
      hitOk(t, e, n) {
        if (t.bot || this.ac === !1 || n.bounce) return !0;
        let s = [[t.x, t.y, t.z], ...(t.hs || [])],
          r = [[e.x, e.y, e.z], ...(e.hs || [])],
          a = e.x - t.x,
          o = e.z - t.z;
        // Gecikmeli oyuncu hedefi eski yerinde görür: açı, hedefin son konumlarının hepsine göre denetlenir
        if (Math.hypot(a, o) > 4 && r.every((c) => Math.abs(Ji(t.yaw, Math.atan2(c[0] - t.x, c[2] - t.z))) > 1.35))
          return (this.sus(t, 0.7, "nişan almadan vurma"), !1);
        // Hedef uzaktaysa namlu gerçekten ona dönük olmalı (son açılar ve hedefin son yerleriyle)
        let nd = Math.hypot(a, o);
        if (nd > 6) {
          let c = 0.5 + 2.4 / nd,
            h = [t.yaw, ...(t.yh || [])];
          if (r.every((u) => h.every((f) => Math.abs(Ji(f, Math.atan2(u[0] - t.x, u[2] - t.z))) > c))) return (this.sus(t, 0.35, "namlu hedefte değil"), !1);
        }
        for (let c of s)
          for (let h of r)
            for (let u of [1.5, 0.9, 0.3]) if (this.v.los([c[0], c[1] + 1.6, c[2]], [h[0], h[1] + u, h[2]])) return !0;
        return (this.sus(t, 0.7, "duvar arkasından vurma"), !1);
      }
      constructor(t, e) {
        ((this.o = t),
          (this.send = e),
          (this.P = new Map()),
          (this.T = 0),
          (this.bid = 0),
          (this.pid = 0),
          (this.hist = []),
          this.start(t.mode, t.map, 1));
      }
      all(t, e) {
        for (let n of this.P.values()) !n.bot && n.id !== e && this.send(n.id, t);
      }
      start(t, e, n) {
        this.abl = [];
        for (let s of this.P.values()) s.rc = s.aw = s.rT = 0;
        ((this.mode = t),
          (this.M = ue[t]),
          this.M.bb ? (e = 6) : this.M.br ? (e = 4) : (e == 4 || e == 6) && (e = (ve() * 4) | 0),
          (this.map = e),
          e == 5 && (this.o.um = uySet(this.o.um)),
          (this.seed = (ve() * 1e9) | 0),
          (this.v = Bc(e, this.seed)),
          (this.nav = e == 6 ? new BwN(this.v) : new Fc(this.v)),
          (this.uo = e == 5 ? new UOb(this.v, 0) : null),
          this.uo && this.uo.init(this.o.um.o),
          (this.uk = e == 5 && this.o.um.k.s.length ? new UKr(this, this.o.um.k) : null),
          (this.uq = []),
          (this.dq = []),
          (this.proj = []),
          (this.bar = []),
          (this.phase = "warm"),
          (this.t0 = this.T + (this.M.bb ? 12 : n ? 3 : 4)),
          (this.end = this.t0 + (e == 5 ? this.o.um.r.t : this.M.time)),
          (this.score = [0, 0]),
          (this.win = null),
          (this.ord = 0),
          (this.ch = this.v.chests.map((r, a) => ({ i: a, x: r[0], y: r[1], z: r[2], k: 0, open: 0, at: 0 }))),
          this.ch.forEach((r, a) => (r.k = e == 6 ? this.v.chests[a][3] : [0, 0, 2, 0, 1, 0, 2, 0][(a + this.seed) % 8])),
          this.M.br ||
            this.ch.forEach((r, a) => {
              (a + this.seed) % 3 == 0 && ((r.open = 1), (r.at = this.T + 18 + ve() * 15));
            }),
          e == 5 && this.o.um.r.w == 4 && this.ch.forEach((r) => (r.k = 2)),
          this.M.gg &&
            this.ch.forEach((r) => {
              ((r.open = 1), (r.at = 1e9));
            }),
          (this.orbs = this.M.br ? [] : this.mkOrbs()));
        let s = this.v.X / 2;
        this.zone = {
          x: s + (ve() - 0.5) * 40,
          z: s + (ve() - 0.5) * 40,
          r: 104,
          fr: 104,
          to: 104,
          s: 0,
          e: 0,
          nx: this.t0 + 30,
        };
        for (let r of this.P.values()) Object.assign(r, { k: 0, d: 0, st: 0, best: 0, rank: 0, out: 0, ks: 1, kj: 1, cp: null, xt: 0, rw: 0, pb: null, ps: null, cpi: -1 });
        ((this.rn = 1), (this.rs = [0, 0]), (this.sm = 1));
        ((this.pl = null), (this.cars = null), this.M.bb && (this.bgInit(), this.carInit()));
        (this.fill(), this.assign(), this.all({ t: "start", ...this.info() }));
        for (let r of this.P.values()) this.spawn(r);
      }
      mkOrbs() {
        let t = this.v,
          e = t.spawns,
          n = [];
        for (let r = 0; r < e.length; r++)
          for (let a = r + 1; a < e.length; a++) {
            let o = e[r],
              l = e[a],
              c = Math.hypot(o[0] - l[0], o[2] - l[2]);
            if (c < 6 || c > 15 || Math.abs(o[1] - l[1]) > 0.1) continue;
            let h = (o[0] + l[0]) / 2,
              u = (o[2] + l[2]) / 2,
              f = t.floor(h, o[1] + 1.4, u);
            Math.abs(f - o[1]) > 0.55 ||
              t.hit(h - 0.6, f + 0.05, u - 0.6, h + 0.6, f + 2.2, u + 0.6) ||
              !t.los([o[0], o[1] + 1, o[2]], [l[0], l[1] + 1, l[2]]) ||
              e.some((m) => Math.hypot(m[0] - h, m[2] - u) < 2.4) ||
              n.push([h, f, u]);
          }
        let s = [];
        for (let r = 0; r < 4 && n.length; r++) {
          let a = null,
            o = -1;
          for (let l of n) {
            let c = s.length
              ? Math.min(...s.map((h) => Math.hypot(h.x - l[0], h.z - l[2])))
              : (l[0] * 7 + l[2] * 13 + this.seed) % 97;
            c > o && ((o = c), (a = l));
          }
          if (s.length && o < 9) break;
          s.push({
            i: s.length,
            x: a[0],
            y: a[1],
            z: a[2],
            k: ["power", "shield", "medkit", "power"][(r + this.seed) % 4],
            at: 0,
          });
        }
        return s;
      }
      info() {
        return {
          mode: this.mode,
          map: this.map,
          seed: this.seed,
          o: this.o,
          ch: this.ch.map((t) => [t.k, t.open]),
          cx: this.M.bb ? this.ch.filter((t) => t.tmp).map((t) => [oe(t.x), oe(t.y), oe(t.z), t.k, t.open]) : 0,
          pl: this.pl || 0,
          car: this.cars ? this.cars.map((c) => [...this.carR(c), c.k, c.dead, c.st]) : 0,
          pof: this.cars ? this.pmp.map((p, i) => (p.at ? i : -1)).filter((i) => i >= 0) : 0,
          T: this.T,
          t0: this.t0,
          end: this.end,
          rd: this.rdI(),
          bar: this.bar.map((t) => t.q),
          ob: (this.orbs || []).map((t) => [oe(t.x), oe(t.y), oe(t.z), t.k, t.at ? 0 : 1]),
        };
      }
      humans() {
        return [...this.P.values()].filter((t) => !t.bot);
      }
      fill() {
        let t = this.mode == "duel" ? 2 : Math.min(this.M.max, Math.max(this.o.bots + 0, 0) + (this.o.fill, 0)),
          e = this.humans().length,
          n = [...this.P.values()].filter((r) => r.bot),
          s =
            this.mode == "duel"
              ? Math.max(0, 2 - e)
              : this.M.br
                ? Math.max(0, (this.M.bb ? (this.o.bots ? [[30, 20, 24, 28, 30], [28, 20, 24, 28, 28]][this.sqN() == 4 ? 1 : 0][Math.min(4, (this.o.bots + 1) >> 1)] : Math.max(2, e)) : this.o.bots ? 10 : Math.max(2, e)) - e)
                : Math.max(0, t + 1 - e);
        for (; n.length > s;) this.P.delete(n.pop().id);
        for (; n.length < s;) {
          let r = this.mk("b" + ++this.bid, {
            n: km.filter((a) => ![...this.P.values()].some((o) => o.name == a))[0] || (this.M.bb ? km[this.bid % km.length] + " " + (this.bid % 90 + 10) : "Bot"),
            skin: (ve() * CH0) | 0,
          });
          ((r.bot = 1),
            (r.ai = {
              aw: 0,
              st: 0,
              ts: 0,
              path: null,
              pi: 0,
              np: 0,
              str: 1,
              see: null,
              ay: 0,
              ap: 0,
              err: ve() * 9,
              re: 0,
              j: 0,
              stc: 0,
              esc: 0,
              ea: 0,
            }),
            this.P.set(r.id, r),
            n.push(r),
            (this.phase != "warm" || this.T) && this.joinTeam(r));
        }
      }
      mk(t, e) {
        let n = new Set([...this.P.values()].map((s) => s.num));
        do this.nn = ((this.nn || 0) % 250) + 1;
        while (n.has(this.nn));
        return {
          id: t,
          num: this.nn,
          ts: 0,
          pg: 0,
          name:
            String(e.n || "Savaşçı")
              .replace(/[<>&"]/g, "")
              .slice(0, 12) || "Savaşçı",
          skin: St(e.skin | 0, 0, qa.length - 1),
          cos: Wm(e.cos),
          did: String(e.did || "").slice(0, 24),
          pi: String(e.pi || "").slice(0, 24),
          kn: St(e.kn | 0, 0, en.length - 1),
          hb: {},
          sw: Lt[e.sw]?.mag ? e.sw : 1,
          eq0: Qn.some((s) => s.id == e.eq) ? e.eq : null,
          paint: e.paint | 0,
          team: 0,
          ...Za(5, 2, 5),
          yaw: 0,
          pt: 0,
          fl: 0,
          w: 1,
          hp: 0,
          k: 0,
          d: 0,
          st: 0,
          best: 0,
          al: 0,
          at: 0,
          ord: 0,
          sp: null,
          eq: null,
          sh: 0,
          shT: 0,
          pw: 0,
          md: 0,
          lh: -9,
          out: 0,
        };
      }
      joinTeam(t) {
        if (this.M.zm) {
          t.team = this.phase == "warm" ? 0 : 1;
          return;
        }
        if (this.sqN()) return this.sqJoin(t);
        if (!this.M.team) return;
        let e = [0, 0];
        for (let n of this.P.values()) n !== t && e[n.team]++;
        let pm = t.pty && [...this.P.values()].find((n) => n !== t && n.pty == t.pty);
        if (pm) {
          t.team = pm.team;
          let b = e[t.team] > e[1 - t.team] && [...this.P.values()].find((n) => n.bot && n.team == t.team);
          b && (b.team = 1 - t.team);
          return;
        }
        t.team = e[0] <= e[1] ? 0 : 1;
      }
      assign() {
        if (this.M.zm) {
          let s = [...this.P.values()].sort(() => ve() - 0.5),
            r = Math.max(1, Math.round(s.length / 6));
          s.forEach((a) => (a.team = 0));
          return;
        }
        if (this.sqN()) return this.sqAssign();
        if (!this.M.team) {
          for (let s of this.P.values()) s.team = 0;
          return;
        }
        let t = 0,
          e = this.humans(),
          n = [...this.P.values()].filter((s) => s.bot);
        let pc = {};
        for (let s of e) s.pty && (pc[s.pty] = (pc[s.pty] || 0) + 1);
        let c2 = [0, 0],
          pt = {};
        for (let s of [...e].sort((a, b) => (pc[b.pty] || 0) - (pc[a.pty] || 0)))
          ((s.team = s.pty && pt[s.pty] != null ? pt[s.pty] : c2[0] <= c2[1] ? 0 : 1), s.pty && (pt[s.pty] = s.team), c2[s.team]++);
        for (let s of n) ((s.team = c2[0] <= c2[1] ? 0 : 1), c2[s.team]++);
      }
      join(t, e) {
        if (this.M.hm && this.humans().length >= this.M.hm) return !1;
        this.sqW = this.sqN() ? this.sqPick({ pty: String(e.pt || "").slice(0, 8), sqk: this.mem && this.mem[t] ? this.mem[t][2] : null }) : null;
        if (this.P.size >= this.M.max) {
          let a = (this.sqN() && this.sqBot()) || [...this.P.values()].find((o) => o.bot);
          if (!a) return !1;
          (this.P.delete(a.id), this.all({ t: "left", id: a.id }));
        }
        let n = this.mk(t, e);
        ((n.pty = String(e.pt || "").slice(0, 8)), (n.ord = ++this.jn || (this.jn = 1)), this.P.set(t, n));
        let s = this.mem && this.mem[t],
          r = s && this.T - s[3] < 90 && s[4] == this.t0 ? s : this.carry && this.carry[n.name];
        return (
          this.crw && this.crw[n.name] && (n.rw = this.crw[n.name]),
          r ? ((n.k = r[0]), (n.d = r[1]), this.sqN() ? this.joinTeam(n) : (n.team = r[2])) : this.joinTeam(n),
          this.fill(),
          this.send(t, { t: "start", me: t, ...this.info() }),
          this.uo && this.send(t, { t: "uo", a: this.uo.dump(this.T) }),
          this.uk && (this.uk.shS = ""),
          this.wst && this.send(t, { t: "uw", ...this.wst }),
          (this.kitT || []).forEach((q, w) => q && this.send(t, { t: "ukt", i: w, v: 0 })),
          this.uk && this.phase == "play" && this.uk.fire("e_join", n),
          (this.M.br && this.phase == "play" && this.T - this.t0 > (this.M.bb ? 150 : 12)) || (this.uel() && this.phase == "play" && (r ? r[1] > 0 : this.T - this.t0 > 12) && [...this.P.values()].filter((a) => a.al && a !== n).length > 1)
            ? ((n.al = 0), (n.out = 1), (n.at = 1e9), this.send(t, { t: "spec" }))
            : this.spawn(n),
          this.all({ t: "feed", s: n.name + " katıldı" }, t),
          !0
        );
      }
      leave(t) {
        let e = this.P.get(t);
        if (
          e &&
          (e.car != null && this.carOut(e, 1), e.bot || ((this.mem || (this.mem = {}))[t] = [e.k, e.d, e.team, this.T, this.t0]),
          this.P.delete(t),
          this.all({ t: "left", id: t }),
          this.all({ t: "feed", s: e.name + " ayrıldı" }),
          this.phase != "end")
        ) {
          (!this.M.bb || this.T - this.t0 < 120) && this.fill();
          for (let n of this.P.values()) n.bot && !n.al && (!this.M.br || (this.M.bb && !n.d)) && !n.at && this.spawn(n);
          this.check();
        }
      }
      spawn(t) {
        let e = this.v.spawns,
          n = null,
          s = -1e9,
          r = this.M.br || this.mode == "duel" ? e.filter((l, c) => this.mode != "duel" || c % 10 < 6) : e;
        for (let l of r) {
          let c = 99,
            h = ve() * 4;
          for (let u of this.P.values())
            if (u !== t && u.al) {
              let f = Math.hypot(u.x - l[0], u.z - l[2]),
                m = !this.M.team || u.team != t.team;
              (f < 2 && (h -= 60),
                m &&
                  ((c = Math.min(c, f)),
                  f < 45 && !this.M.br && this.v.los([l[0], l[1] + 1.6, l[2]], [u.x, u.y + 1.5, u.z]) && (h -= 14)));
            }
          ((h += Math.min(c, this.M.br ? 70 : 30)),
            this.M.team && this.T < this.t0 + 2 && (h += l[2] < this.v.Z / 2 == (t.team == 0) ? 60 : 0),
            h > s && ((s = h), (n = l)));
        }
        ((t.mg = {}), (t.rlT = 0));
        let a = this.M.zm && t.team == 1,
          o = a ? 2 : this.M.gg ? Xm(t) : t.bot ? Fm(St(this.o.diff | 0, 0, 2), ve) : t.sw;
        a || (o = this.sk() ? 2 : uyW(this, o));
        this.map == 5 && t.cp && !this.v.hit(t.cp[0] - 0.3, t.cp[1] + 0.05, t.cp[2] - 0.3, t.cp[0] + 0.3, t.cp[1] + 1.7, t.cp[2] + 0.3) && (n = t.cp);
        (Object.assign(t, Za(n[0], n[1] + 0.01, n[2]), {
          yaw: n[3],
          pt: 0,
          hp: a ? 200 : this.mh(),
          al: 1,
          at: 0,
          w: o,
          slot: 1,
          start: o,
          sp: null,
          hb: {},
          eq: a || this.sk() || this.M.bb ? null : t.bot ? (ve() < 0.5 ? Jo(Qn).id : null) : t.eq0,
          sh: 0,
          shT: 0,
          pw: 0,
          md: 0,
          prot: this.T + (this.M.br ? 0 : 2),
          lh: -9,
          mag: Lt[o].mag,
          nf: 0,
          rel: 0,
        }),
          t.ai && Object.assign(t.ai, { path: null, np: 0, see: null, aw: 0, ay: t.yaw, ap: 0 }),
          Object.assign(t, {
            sx: n[0],
            sz: n[2],
            sg: this.T + 1.6,
            db: Ja.buf,
            ub: 14,
            airT: 0,
            inT: 0,
            yq: null,
            lg: null,
            hs: [],
            mt: this.T,
          }),
          this.map == 5 && this.o.um && this.o.um.r.pk && !t.cp && ((t.ps = null), (t.cpi = -1), this.send(t.id, { t: "pk0" })),
          t.bot ||
            this.send(t.id, { t: "sp", x: t.x, y: t.y, z: t.z, yaw: t.yaw, w: o, eq: t.eq, hp: t.hp, zb: a ? 1 : 0 }));
        this.M.bb && ((t.bag = null), (t.inp = t.sky = 0), this.sqClr(t), this.bgSpawn(t));
      }
      foe(t, e) {
        return t !== e && e.al && (!(this.M.team || this.sqN()) || t.team != e.team);
      }
      hurt(t, e, n, s, r) {
        // Ritüel sırasında hareketsiz: gelen hasar azalır
        t.rT > this.T && (e *= 0.4);
        this.M.bb && n && n !== t && n.bot && t.bot && (e *= St((this.T - this.t0) / 1300, 0.1, 0.5));
        if (t.gd > this.T && e < 1e3) return;
        if (this.map == 5 && this.o.um && n && n !== t) {
          let a = this.o.um.r;
          if (a.hs && !r && !this.M.zm) return;
          a.dm == 99 ? (e = t.hp + (t.shT > this.T ? t.sh : 0) + 1) : (e *= a.dm);
        }
        if (!(!t.al || this.phase != "play" || e <= 0) && !(t.prot > this.T)) {
          if ((this.M.zm && n && n.team == 1 && t.team == 0 && s == 2 && (e = 55), n && n !== t)) {
            if (((this.M.team || this.sqN()) && n.team == t.team) || (this.map == 5 && this.o.um && (this.o.um.r.pv || this.o.um.r.pk))) return;
            (n.pw > this.T && (e *= 1.5), (n.prot = 0), (t.hb[n.id] = this.T));
          }
          let d0 = e;
          if (t.sh > 0 && t.shT > this.T) {
            let a = Math.min(t.sh, e);
            ((t.sh -= a), (e -= a));
          }
          ((t.hp -= e),
            (t.lh = this.T),
            t.ai &&
              n &&
              ((t.ai.hurt = this.T),
              (t.ai.foe = n.id),
              (t.ai.aw = Math.max(t.ai.aw, 0.5)),
              (t.ai.re = Math.max(t.ai.re, 0.12))),
            t.bot ||
              this.send(t.id, { t: "ouch", n: oe(e), x: n && n !== t ? oe(n.x) : null, z: n ? oe(n.z) : null, w: s }),
            n &&
              !n.bot &&
              n !== t &&
              this.send(n.id, {
                t: "hm",
                id: t.id,
                n: Math.max(1, Math.round(d0)),
                h: r ? 1 : 0,
                x: oe(t.x),
                y: oe(t.y + t.h),
                z: oe(t.z),
                k: t.hp <= 0 ? 1 : 0,
              }),
            t.hp > 0 && this.uk && this.T - (t.hf ?? -9) > 0.1 && ((t.hf = this.T), this.uk.fire("e_hurt", t, null, null, n && n !== t ? n : null)),
            t.hp <= 0 && (this.bgDown(t, n, s) || (t.down && t.dwBy && this.P.get(t.dwBy) && (n = this.P.get(t.dwBy)), this.kill(t, n, s, r))));
        }
      }
      kill(t, e, n, s) {
        t.car != null && this.carOut(t, 1);
        this.M.bb && this.sqClr(t);
        ((t.hp = 0), (t.al = 0), t.d++, (t.st = 0), (t.aw = t.rT = 0));
        let r = !e || e === t;
        if (!r) {
          let u0 = this.ur("vk");
          u0 && e.al && (e.hp = Math.max(e.hp, Math.min(this.mh(), e.hp + u0)));
          if ((e.k++, e.st++, (e.best = Math.max(e.best, e.st)), this.M.gg && e.k < this.M.goal)) {
            let a = Xm(e);
            ((e.ow = { w: e.start, t: this.T }),
              (e.start = a),
              (e.slot = 1),
              (e.sp = null),
              (e.w = a),
              e.bot ? ((e.mag = Lt[a].mag), (e.rel = 0)) : this.send(e.id, { t: "gg", w: a, i: e.k }));
          }
          (this.M.gg && n == 2 && t.k > 0 && (t.k--, t.bot || this.send(t.id, { t: "gd" })),
            this.M.team && this.score[e.team]++,
            e.ai && (e.ai.see = null));
        }
        for (let a in t.hb) {
          let o = this.P.get(a);
          o && !o.bot && o !== e && o !== t && this.T - t.hb[a] < 8 && this.send(a, { t: "as", n: t.name });
        }
        if (
          ((t.hb = {}),
          (t.at = this.M.bb && !t.rv && this.T - this.t0 < 180 && this.phase == "play" ? ((t.rv = 1), this.T + 5) : this.M.br ? 1e9 : this.T + (this.map == 5 && this.o.um && this.o.um.r.pk ? 0.5 : this.ur("rs") || this.M.resp)),
          (t.out = this.M.br && t.at > 1e8 ? 1 : 0),
          this.M.zm && t.team == 0)
        ) {
          ((t.team = 1), (t.at = this.T + 3.5), this.all({ t: "feed", s: t.name + " zombi oldu!" }));
          let a = [...this.P.values()].filter((o) => o.team == 0);
          if (a.length == 1 && this.P.size > 2) {
            let o = a[0];
            ((o.pw = this.end), (o.sh = 100), (o.shT = this.end), this.all({ t: "last", id: o.id, n: o.name }));
          }
        }
        if (
          (this.all({
            t: "kill",
            a: r ? null : e.id,
            b: t.id,
            w: n,
            h: s ? 1 : 0,
            s: r ? 0 : e.st,
            x: oe(t.x),
            y: oe(t.y),
            z: oe(t.z),
          }),
          this.M.br)
        ) {
          let a = [...this.P.values()].filter((o) => o.al || (o.at > 0 && o.at < 1e8)).length;
          if (this.sqN()) this.sqOut(t);
          else ((t.rank = a + 1), t.at < 1e8 ? t.bot || this.send(t.id, { t: "bgr" }) : t.bot || this.send(t.id, { t: "out", r: t.rank }));
        }
        (this.uel() && ((t.at = 1e9), (t.out = 1), t.bot || this.send(t.id, { t: "out", r: [...this.P.values()].filter((a) => a.al).length + 1 })),
          this.uk && (this.uk.fire("e_die", t, null, null, r ? null : e), r || this.uk.fire("e_kill", e, null, null, t)),
          t.sp && t.sp.a > 0 && this.M.br && this.addChest(t.x, t.y, t.z, t.sp),
          t.bag && t.bag.a > 0 && this.addChest(t.x + 0.9, t.y, t.z + 0.4, t.bag),
          this.M.bb && ((t.sp = t.bag = null), (t.sky = t.inp = 0), (t.car = null)),
          this.check());
      }
      addChest(t, e, n, s, r = 0) {
        let a = { i: this.ch.length, x: t, y: e, z: n, k: r, open: 0, at: 0, tmp: 1, give: s };
        (this.ch.push(a), this.all({ t: "cn", c: [oe(t), oe(e), oe(n), r] }));
      }
      uel() {
        return this.map == 5 && this.o.um && this.o.um.r.el && !this.o.um.r.pk && !this.M.zm;
      }
      check() {
        if (this.phase != "play") return;
        let t = [...this.P.values()];
        // Elenme: son kalan (ya da son kalan takım) kazanır
        if (this.uel()) {
          let e = t.filter((n) => n.al);
          if (this.M.team) new Set(e.map((n) => n.team)).size <= 1 && t.length > 1 && this.finish(e[0]?.team ?? null);
          else (e.length <= 1 && t.length > 1) || !e.length ? this.finish(e[0]?.id ?? null) : 0;
          return;
        }
        if (this.M.zm) {
          let e = t.filter((n) => n.team == 0);
          if (!e.length) this.finish(1);
          else if (t.length > 1 && !t.some((n) => n.team == 1)) {
            let n = Jo(e);
            ((n.team = 1), this.all({ t: "feed", s: n.name + " zombi oldu!" }), this.spawn(n));
          }
          return;
        }
        if (this.M.br) {
          let e = t.filter((n) => n.al || (this.M.bb && n.at > 0 && n.at < 1e8));
          if (this.sqN()) {
            if (new Set(e.map((n) => n.team)).size <= 1) {
              for (let n of t) e[0] && n.team == e[0].team && (n.rank = 0.5);
              this.finish(e[0]?.id ?? null);
            }
          } else e.length <= 1 && this.finish(e[0]?.id ?? null);
        } else if (this.M.team)
          this.score[0] >= this.gl() ? this.finish(0) : this.score[1] >= this.gl() && this.finish(1);
        else {
          let e = t.find((n) => n.k >= this.gl());
          e && this.finish(e.id);
        }
      }
      rdOn() {
        return this.map == 5 && this.o.um && this.o.um.r.tu > 1 && !this.o.um.r.pk && !this.M.zm;
      }
      rdI() {
        return this.rdOn() ? [this.rn, this.o.um.r.tu, [...this.P.values()].map((t) => [t.id, t.rw | 0]), this.rs] : 0;
      }
      rdEnd(t) {
        let e = [...this.P.values()],
          n = [];
        if (this.M.team) {
          if (t === void 0) {
            let s = this.uel() ? [0, 1].map((r) => e.filter((a) => a.al && a.team == r).length) : this.score;
            t = s[0] == s[1] ? null : +(s[1] > s[0]);
          }
          t != null && this.rs[t]++;
        } else {
          if (t === void 0)
            if (this.uel()) n = e.filter((s) => s.al);
            else {
              let s = Math.max(...e.map((r) => r.k));
              n = s > 0 ? e.filter((r) => r.k == s) : [];
            }
          else n = e.filter((s) => s.id === t);
          for (let s of n) s.rw = (s.rw | 0) + 1;
        }
        let s = this.rdI();
        this.all({ t: "rnd", n: s[0], of: s[1], w: this.M.team ? t : n.map((r) => r.id), s: s[2], rs: s[3] });
        if (this.rn >= this.o.um.r.tu) {
          for (let r of e) r.k = r.rw | 0;
          ((this.score = this.rs), (this.phase = "fin"), (this.fw = void 0), (this.finT = this.T + 3));
        } else ((this.phase = "rnd"), (this.rdT = this.T + 3.2));
      }
      // Sıradaki tur: harita, nesneler ve kod baştan kurulur
      rdGo() {
        (this.rn++, (this.sm = this.o.um.r.hz ? 1 + 0.2 * (this.rn - 1) : 1));
        ((this.v.dyn = (this.v.dyn || []).filter((t) => !t.uo)), (this.uo = new UOb(this.v, 0)), this.uo.init(this.o.um.o));
        ((this.uk = this.o.um.k.s.length ? new UKr(this, this.o.um.k) : null), (this.uq = []), (this.dq = []), (this.proj = []), (this.mvs = null));
        ((this.phase = "warm"), (this.t0 = this.T + 2.2), (this.end = this.t0 + this.o.um.r.t), (this.score = [0, 0]));
        for (let t of this.P.values()) Object.assign(t, { k: 0, ks: 1, kj: 1, cp: null, xt: 0, out: 0, st: 0 });
        (this.all({ t: "uo", a: this.uo.dump(this.T) }), this.all({ t: "rs", n: this.rn, t0: this.t0, end: this.end, sm: this.sm }));
        for (let t of this.P.values()) this.spawn(t);
      }
      // Kayıt noktası, bitiş ve parkur süresi
      uyZ(t) {
        if (this.phase != "play") return;
        let e = this.o.um && this.o.um.r.pk,
          n = (s) => t.x > s[0] - 0.3 && t.x < s[3] + 0.3 && t.z > s[2] - 0.3 && t.z < s[5] + 0.3 && t.y > s[1] - 0.05 && t.y < s[4];
        if (e) {
          // Işınlanmadan önce yola çıkmış eski konumlar sayılmaz
          let r = this.T - (t.pkw ?? -9);
          if (r < 0.4) return;
          let a = Math.hypot(t.x - t.sx, t.z - t.sz) > 0.6;
          t.ps == null ? !t.cp && a && ((t.ps = r < 0.5 ? t.pkw + 0.15 : this.T), this.send(t.id, { t: "pks" })) : !a && !t.cp && this.T - t.ps < 1.5 && ((t.ps = null), this.send(t.id, { t: "pk0" }));
        }
        (this.v.cpl || []).forEach((s, r) => {
          t.cpi !== r && n(s) && ((t.cpi = r), (t.cp = [s[0] + 1, s[1] + 0.21, s[2] + 1, t.yaw]), t.bot || this.send(t.id, { t: "ucpt", m: 1 }));
        });
        if (!(this.v.fin || []).some(n)) return;
        if (!e) return this.finish(this.M.team ? t.team : t.id);
        if (t.ps == null || this.T - t.ps < 0.7) return;
        let s = Math.max(1, Math.round((this.T - t.ps) * 1e3));
        ((t.pb = Math.min(t.pb || 1e9, s)), this.all({ t: "pkf", id: t.id, ms: s, b: t.pb }), this.pkR(t));
      }
      pkR(t) {
        ((t.cp = null), (t.ps = null), (t.cpi = -1), (t.pkw = this.T), this.spawn(t));
      }
      finish(t) {
        if (this.phase == "rnd") return;
        if (this.phase == "play" && this.rdOn()) return this.rdEnd(t);
        this.phase == "end" || this.phase == "fin" || ((this.phase = "fin"), (this.fw = t), (this.finT = this.T + 3));
      }
      done(t) {
        if (this.phase == "end") return;
        let pk = this.map == 5 && this.o.um && this.o.um.r.pk;
        pk && (t = [...this.P.values()].filter((s) => s.pb).sort((s, r) => s.pb - r.pb)[0]?.id ?? null);
        (t === void 0 &&
          (this.M.zm
            ? (t = [...this.P.values()].some((s) => s.team == 0) ? 0 : 1)
            : this.M.team
              ? (t = this.score[0] == this.score[1] ? null : +(this.score[1] > this.score[0]))
              : (t = ((r) => (r[1] && r[0].k == r[1].k && r[0].d == r[1].d ? null : r[0]?.id))(
                  [...this.P.values()].sort((r, a) => a.k - r.k || r.d - a.d),
                ))),
          (this.phase = "end"),
          (this.win = t),
          (this.next = this.T + ([...this.P.values()].some((s) => s.k > 0) && !(this.map == 5 && this.o.um && this.o.um.r.pk) ? 17 : 11)));
        let e = [...this.P.values()].sort((s, r) =>
            pk
              ? (s.pb || 1e9) - (r.pb || 1e9)
              : this.M.br
              ? (s.al ? 0 : s.rank) - (r.al ? 0 : r.rank)
              : (this.M.team && t != null ? (r.team == t) - (s.team == t) : 0) || r.k - s.k || s.d - r.d,
          ),
          n = this.o.rot ? (this.map + 1) % 4 : this.o.map;
        ((this.nm = n),
          this.all({
            t: "end",
            w: t,
            wt: this.sqN() && t != null ? this.P.get(t)?.team ?? null : void 0,
            l: e.map((s) => [s.id, s.k, s.d, s.team, s.pb || 0]),
            sc: this.score,
            nx: this.next - this.T,
            nm: this.M.bb ? 6 : this.M.br ? 4 : n,
          }));
      }
      splash(t, e, n, s, r) {
        let a = Lt[r];
        this.all({ t: "boom", x: oe(t), y: oe(e), z: oe(n), r: a.spl });
        this.M.bb && this.carSpl(t, e, n, s, r);
        for (let o of [...this.P.values()]) {
          if (!o.al) continue;
          let l = o.x,
            c = St(e, o.y, o.y + o.h),
            h = o.z,
            u = Math.hypot(l - t, c - e, h - n);
          if (
            u > a.spl ||
            (u > 0.6 &&
              !this.v.los([t, e + 0.15, n], [o.x, o.y + o.h * 0.6, o.z]) &&
              !this.v.los([t, e + 0.15, n], [o.x, o.y + o.h - 0.1, o.z]))
          )
            continue;
          let f = a.dmg * (1 - (0.75 * u) / a.spl);
          if (o.bot && s !== o) {
            let m = Math.hypot(o.x - t, o.z - n) || 1;
            ((o.vx += ((o.x - t) / m) * 6 * (1 - u / a.spl)),
              (o.vz += ((o.z - n) / m) * 6 * (1 - u / a.spl)),
              (o.vy = 5 * (1 - u / a.spl)),
              (o.gr = 0));
          }
          this.hurt(o, o === s ? f * 0.35 : f, s, r);
        }
        for (let o of this.bar) {
          let l = Math.hypot(o.x - t, o.z - n);
          l < a.spl && this.hitBar(o, a.dmg * 1.6 * (1 - (0.5 * l) / a.spl));
        }
      }
      hitBar(t, e) {
        ((t.hp -= e),
          t.hp <= 0 &&
            !t.dead &&
            ((t.dead = 1),
            (this.v.dyn = this.v.dyn.filter((n) => n !== t.q)),
            (this.bar = this.bar.filter((n) => n !== t)),
            this.all({ t: "bx", id: t.id })));
      }
      fire(t, e, n, s) {
        (this.proj.push({
          id: ++this.pid,
          w: e,
          by: t.id,
          x: n[0],
          y: n[1],
          z: n[2],
          vx: s[0] * Lt[e].spd,
          vy: s[1] * Lt[e].spd,
          vz: s[2] * Lt[e].spd,
          age: 0,
        }),
          this.all(
            { t: "pr", id: this.pid, w: e, by: t.id, o: n.map(oe), d: s.map((r) => Math.round(r * 1e4) / 1e4) },
            t.bot ? 0 : t.id,
          ),
          t.bot || this.send(t.id, { t: "pid", id: this.pid }));
      }
      use(t) {
        let e = t.eq;
        if (!e || !t.al) return;
        t.eq = null;
        let n = this.T,
          s = Math.sin(t.yaw),
          r = Math.cos(t.yaw);
        if (e == "medkit") t.md = n + 5;
        else if (e == "power") t.pw = n + 5;
        else if (e == "shield") ((t.sh = 50), (t.shT = n + 10));
        else if (e == "barrier") {
          let a = t.x + s * 1.7,
            o = t.z + r * 1.7,
            l = Math.abs(s) > Math.abs(r),
            c = l ? 0.25 : 1.5,
            h = l ? 1.5 : 0.25,
            u = { id: ++this.pid, x0: a - c, x1: a + c, z0: o - h, z1: o + h, y0: t.y, y1: t.y + 2.1 };
          for (let f of this.P.values())
            if (
              f.al &&
              f.x + 0.3 > u.x0 &&
              f.x - 0.3 < u.x1 &&
              f.z + 0.3 > u.z0 &&
              f.z - 0.3 < u.z1 &&
              Math.abs(f.y - t.y) < 2
            ) {
              ((t.eq = e), t.bot || this.send(t.id, { t: "nope" }));
              return;
            }
          (this.v.dyn.push(u),
            this.bar.push({ id: u.id, q: u, hp: 300, x: a, z: o, till: n + 40 }),
            this.all({ t: "bn", q: u }));
        } else if (e == "beacon") {
          let a = this.v.ray(t.x, t.y + 0.6, t.z, s, 0, r, 1.6),
            o = a ? Math.max(0.4, a.t - 0.5) : 1.6,
            l = t.x + s * o,
            c = t.z + r * o;
          this.addChest(l, this.v.floor(l, t.y + 1.2, c), c);
        }
        this.all({ t: "eq", id: t.id, e });
      }
      openC(t, e) {
        let n = this.ch[e];
        if (
          !(this.M.zm && t.team == 1) &&
          !(!n || n.open || !t.al || Math.hypot(n.x - t.x, n.z - t.z) > 2.6 || Math.abs(n.y - t.y) > 2)
        )
          if (
            ((n.open = 1),
            (n.at = n.tmp || this.M.br ? 1e9 : this.T + (n.k == 1 ? 45 : 26)),
            this.all({ t: "co", i: e, by: t.id }),
            this.M.bb)
          )
            this.bgOpen(t, n);
          else if (n.k == 2)
            ((t.eq = Jo(Qn).id), t.bot || this.send(t.id, { t: "give", eq: t.eq, c: 10 }));
          else {
            let s = n.give || { w: Nm(Dm[n.k], ve), a: 0 };
            t.bot && !n.give && !(this.o.diff | 0) && Lt[s.w].r == "E" && (s.w = Jo([0, 5, 6]));
            n.give || (s.w = uyW(this, s.w));
            let r = s.a || Lt[s.w].chest;
            ((t.sp = { w: s.w, a: r }),
              t.bot
                ? ((t.slot = 3), (t.w = s.w), (t.mag = Math.min(r, Lt[s.w].mag)))
                : this.send(t.id, { t: "give", w: s.w, a: r, c: n.give ? 0 : Ki[Lt[s.w].r].coin }));
          }
      }
      msg(t, e) {
        let n = this.P.get(t);
        if (n) {
          if (!n.bot && e.c == null && e.t != "s") {
            let s = Math.floor(this.T);
            if ((n.ms !== s && ((n.ms = s), (n.mc = 0)), ++n.mc > 160)) return this.sus(n, 0.1, "mesaj yağmuru");
          }
          // Yerdeki oyuncu yalnız sürünür
          if (n.down && /^(sh|fr|op|ce|us|sw|rv|jmp|rs)$/.test(e.t)) return;
          switch (e.t) {
            case "rv":
              this.M.bb && this.sqRev(n, e.id);
              break;
            case "sqn":
              this.M.bb && this.sqSwap(n);
              break;
            case "pg":
              this.M.bb && this.sqPing(n, e);
              break;
            case "s": {
              let s = e.a;
              if (
                !n.al ||
                !Array.isArray(s) ||
                s.some((a) => typeof a != "number" || !isFinite(a)) ||
                (e.n !== void 0 && this.T < (n.tp || 0))
              )
                return;
              let r = e.rt ?? this.T;
              // Uçakta ve arabada yer sunucudan gelir; yalnız bakış ve silah alınır
              if (this.M.bb && (n.inp || n.car != null)) {
                e.c != null && ((n.lc = e.c), (n.lr = r), (n.pg = e.pg || 0));
                (([, , , n.yaw, n.pt] = s), (n.fl = s[6] & 1536), (n.w = s[7]), (n.ts = 0));
                n.sp && e.sa != null && !(n.saT > this.T) && ((n.sp.a = Math.min(n.sp.a, e.sa)), n.sp.a <= 0 && ((n.saT = this.T + 0.6), this.bgSp(n)));
                return;
              }
              if (e.c != null) {
                if (e.c < (n.lc || -1) || !this.moveOk(n, s) || !this.clkOk(n, e.c, r)) return;
                ((n.lc = e.c), (n.lr = r), (n.pg = e.pg || 0));
                let a = (n.ck || (n.ck = new lr())).add(r - e.c, r);
                n.ts = Math.min(e.c + a, r);
              } else n.ts = r;
              // Dolum bayrağı: şarjör sayacı buradan sıfırlanır
              (s[6] & 512 ? (n.rlT = (n.rlT || 0) + Math.min(0.2, this.T - (n.rlL ?? this.T))) : (n.rlT = 0), (n.rlL = this.T));
              n.rlT > 0.45 && (n.mg = {});
              (n.yh || (n.yh = [])).push(s[3]);
              n.yh.length > 12 && n.yh.shift();
              (([n.x, n.y, n.z, n.yaw, n.pt, n.h, n.fl, n.w] = s),
                (n.x = St(n.x, 0, this.v.X)),
                (n.z = St(n.z, 0, this.v.Z)),
                n.sp && e.sa != null && !(n.saT > this.T) && ((n.sp.a = Math.min(n.sp.a, e.sa)), n.sp.a <= 0 && (this.M.bb ? ((n.saT = this.T + 0.6), this.bgSp(n)) : (n.sp = null))));
              break;
            }
            case "sh": {
              if (!n.al || this.phase == "end" || (n.car != null && !n.seat)) return;
              let s = Lt[e.w];
              if (!s || !s.cd || (this.M.zm && n.team == 1 && e.w != 2) || this.ng(n, e.w)) return;
              if (!this.owns(n, e.w)) {
                this.sus(n, 0.5, "olmayan silahla ateş");
                return;
              }
              if (n.sp && n.sp.w == e.w && e.w != n.start && !this.ur("am") && ((n.sp.m = (n.sp.m ?? n.sp.a) - 1), n.sp.m < -8 - (this.M.bb ? 400 : 0))) {
                ((n.sp = null), (n.ow = null), this.sus(n, 1, "sınırsız mermi"));
                return;
              }
              if (
                ((n.bk = Math.min(s.cd > 0.45 ? 3 : 14, (n.bk ?? 3) + ((this.T - (n.bt || 0)) / s.cd) * 1.15)), (n.bt = this.T), n.bk < 1)
              ) {
                this.sus(n, 0.12, "hızlı ateş");
                return;
              }
              if (!this.magOk(n, s, e.w)) return;
              (n.bk--, this.all({ t: "sh", id: t, w: e.w, e: Array.isArray(e.e) ? e.e.slice(0, 48).map((r) => +r || 0) : [] }, t), (n.prot = 0), (n.noise = this.T));
              s.mag && this.hsOk(n, e.h);
              this.M.bb && this.carShot(n, e.e, s);
              let hk = {};
              for (let r of (e.h || []).slice(0, s.pel || 1)) {
                let a = this.P.get(r[0]);
                if (a && a.al && this.foe(n, a) && (hk[r[0]] ?? (hk[r[0]] = this.hitOk(n, a, s)))) {
                  let o = Math.hypot(a.x - n.x, a.y - n.y, a.z - n.z);
                  if (o > (s.rng || 100) + 4) continue;
                  this.hurt(a, this.dmgOf(s, o, r[1]), n, e.w, r[1]);
                }
              }
              for (let r of (e.b || []).slice(0, 12)) {
                let a = this.bar.find((o) => o.id == r);
                a && this.hitBar(a, s.dmg);
              }
              break;
            }
            case "fr": {
              if (
                !n.al ||
                !Lt[e.w] ||
                Lt[e.w].k != "proj" ||
                this.phase == "end" ||
                (this.M.zm && n.team == 1) ||
                this.T - (n.lf || -9) < Lt[e.w].cd * 0.7
              )
                return;
              if (!this.owns(n, e.w)) {
                this.sus(n, 0.5, "olmayan silahla ateş");
                return;
              }
              if (!Array.isArray(e.o) || !Array.isArray(e.d) || ![...e.o, ...e.d].every(Number.isFinite)) return;
              if (this.ac !== !1 && !n.bot && Math.hypot(e.o[0] - n.x, e.o[1] - n.y, e.o[2] - n.z) > 7) {
                this.sus(n, 0.5, "uzaktan ateş");
                return;
              }
              {
                let s = Math.hypot(...e.d) || 1;
                e.d = e.d.map((r) => r / s);
              }
              ((n.lf = this.T), (n.prot = 0), (n.noise = this.T), this.fire(n, e.w, e.o, e.d));
              break;
            }
            case "rs":
              n.al &&
                this.T - (n.rs || -9) > 0.8 &&
                ((n.rs = this.T),
                this.M.bb || (n.sp = null),
                this.send(t, { t: "sp", x: n.x, y: n.y, z: n.z, yaw: n.yaw, w: n.start, eq: n.eq }),
                this.M.bb && (n.inp && this.send(t, { t: "pln", p: this.pl }), n.sky && this.send(t, { t: "sky", x: n.x, y: n.y, z: n.z }), this.bgInv(n)));
              break;
            case "ce":
              this.M.bb && this.carIn(n, e.i | 0);
              break;
            case "cx":
              this.M.bb && n.car != null && this.carOut(n);
              break;
            case "cd":
              this.M.bb && n.car != null && this.carDr(n, e);
              break;
            case "jmp":
            case "sw":
              this.M.bb && this.bgMsg(n, e);
              break;
            case "ujp":
              n.al && this.uk && this.T - (n.jpT || -9) > 0.15 && ((n.jpT = this.T), this.uk.fire("e_jump", n));
              break;
            case "uky":
              n.al && this.uk && this.phase == "play" && !(n.fz > this.T) && this.T - (n.kyT || -9) > 0.25 && ((n.kyT = this.T), this.uk.fire("e_key", n));
              break;
            case "utk": {
              let o = this.uo && this.uo.m.get(e.id | 0);
              if (o && this.uk && n.al && !n.aI && this.phase == "play" && !o.hid && o.t == 68 && this.T - (n.tkT || -9) > 0.4 && Math.hypot(o.x + 0.5 - n.x, o.z + 0.5 - n.z) < 4) ((n.tkT = this.T), this.uk.fire("e_talk", n, o.nm, o.id));
              break;
            }
            case "uan":
              n.aI && n.aI == e.i && (n.aV = e.v == 1 ? 1 : 2);
              break;
            case "pkr":
              this.map == 5 && this.o.um && this.o.um.r.pk && n.al && this.T - (n.prT || -9) > 0.5 && ((n.prT = this.T), this.pkR(n));
              break;
            case "us":
              this.use(n);
              break;
            case "op":
              this.openC(n, e.i | 0);
              break;
            case "fa":
              this.ur("fd") || this.hurt(n, St(e.n, 0, 60), null, -1);
              break;
            case "em":
              if (n.cht != null && this.T - n.cht < 0.9) break;
              ((n.cht = this.T), this.all({ t: "feed", s: n.name + ": " + chF(String(e.s).replace(/[<>&]/g, "")).slice(0, 80), c: 1 }));
              break;
            case "cfg":
              (e.sw != null && Lt[e.sw]?.mag && (n.sw = e.sw),
                (n.eq0 = e.eq || null),
                e.skin != null && (n.skin = St(e.skin | 0, 0, qa.length - 1)),
                e.kn != null && (n.kn = St(e.kn | 0, 0, en.length - 1)),
                e.cos && (n.cos = Wm(e.cos)));
              break;
            case "rit":
              n.al && !this.sk() && this.T - (n.rq || -9) > 0.3 && ((n.rq = this.T), this.rit(n));
              break;
            case "ab":
              this.sk() || this.ab(n, e.d);
              break;
            case "ins":
              n.al && this.T - (n.iT || -9) > 0.6 && ((n.iT = this.T), this.all({ t: "ins", id: n.id }, n.id));
              break;
            case "ge":
              n.al &&
                this.T - (n.gt_ || -9) > 0.4 &&
                ((n.gt_ = this.T), this.all({ t: "ge", id: n.id, i: St(e.i | 0, 0, Vr.length - 1) }));
              break;
            case "da":
              n.al &&
                this.T - (n.dt_ || -9) > 0.5 &&
                ((n.dt_ = this.T), this.all({ t: "da", id: n.id, i: St(e.i | 0, 0, vi.da.length - 1) }));
              break;
          }
        }
      }
      dmgOf(t, e, n) {
        let s = t.dmg;
        return (t.fall && (s *= St(1.15 - (e - t.fall) / 22, 0.25, 1)), s * (n ? t.head || 1.6 : 1));
      }
      bot(t, e) {
        if (this.M.bb && this.bgBot(t, e)) return;
        let n = t.ai,
          s = this.T,
          r = this.v,
          a = Um[St(this.o.diff | 0, 0, 2)],
          o = this.o.diff > 1 ? 1 : 0,
          l = (k) => (a.foc > 2 || !k || k.bot ? 1 : St(1 + (k.d - k.k) * 0.07, 1, 1.8)),
          c = [t.x, t.y + Yf(t.h), t.z],
          h = Lt[t.w];
        if (s > n.ts) {
          n.ts = s + 0.18 + ve() * 0.08;
          let k = null,
            q = 1e9;
          for (let L of this.P.values()) {
            if (this.ng(t) || !this.foe(t, L) || (L.iv > s && Math.hypot(L.x - t.x, L.z - t.z) > 3)) continue;
            let tt = L.x - t.x,
              V = L.z - t.z,
              Z = Math.hypot(tt, V, L.y - t.y);
            if (Z > (this.M.bb ? (L.bot ? (s - this.t0 < 200 ? 24 : 38) : s - this.t0 < 80 ? 30 : 60) : this.M.br ? (s - this.t0 < 30 ? 20 : 52) : a.see)) continue;
            if (a.foc < 9 && !L.bot) {
              if (L.prot > s) continue;
              if (n.see != L.id && n.foe != L.id) {
                let ce = 0;
                for (let J of this.P.values()) J.bot && J.al && J !== t && J.ai.see == L.id && ce++;
                if (ce >= a.foc) continue;
              }
            }
            let at = Math.abs(Ji(t.yaw, Math.atan2(tt, V))),
              rt = s - (L.noise || -9) < 1.2 && Z < 40;
            if (
              (at > 1.25 && Z > 5 && !rt && n.foe != L.id) ||
              (!r.los(c, [L.x, L.y + L.h * 0.75, L.z]) && !r.los(c, [L.x, L.y + L.h - 0.1, L.z]))
            )
              continue;
            let Nt = Z + (n.foe == L.id ? -12 : 0) + (L.down ? 30 : 0);
            Nt < q && ((q = Nt), (k = L));
          }
          (k
            ? (n.see != k.id && (n.aw = Math.max(0, n.aw * 0.4)),
              (n.see = k.id),
              (n.lx = k.x),
              (n.lz = k.z),
              (n.ly = k.y),
              (n.lt = s))
            : n.see && (n.see = null),
            n.foe && s - n.hurt > 4 && (n.foe = null));
        }
        let u = n.see && this.P.get(n.see),
          f,
          m,
          x,
          p = 99,
          g = { f: 0, r: 0, yaw: t.yaw, jump: 0, crouch: 0, slow: (h.slow || 1) * (t.slw > this.T ? 0.5 : 1) };
        if (((n.aw = St(n.aw + (u ? a.aw / l(u) : -0.8) * e, 0, 1)), (n.re -= e), u && u.al)) {
          ((p = Math.hypot(u.x - t.x, u.y - t.y, u.z - t.z)), (n.err += e));
          let k = a.dif * l(u),
            q = h.k == "proj" ? p / h.spd : 0.02,
            L = k * (0.5 + 0.5 * (1 - n.aw)) * (1 + Math.min(1, Math.hypot(u.vx || 0, u.vz || 0) / 9) * 0.6);
          ((f = u.x + (u.ex || 0) * q + Math.sin(n.err * 2.1 + t.ord) * L * 0.35),
            (x = u.z + (u.ez || 0) * q + Math.cos(n.err * 1.7) * L * 0.35),
            (m =
              u.y +
              u.h * (o ? 0.78 : 0.62) +
              Math.sin(n.err * 2.9) * L * 0.22 +
              (h.grav ? h.grav * q * q * 0.5 : 0) -
              (h.spl && !h.fuse ? u.h * 0.5 : 0)));
          let tt = f - t.x,
            V = m - c[1],
            Z = x - t.z;
          ((n.ay = Math.atan2(tt, Z)), (n.ap = Math.atan2(V, Math.hypot(tt, Z))));
        }
        let d = a.ts * (n.re > 0 ? 0.4 : 1);
        if (
          ((t.yaw += Ji(t.yaw, n.ay) * Math.min(1, d * e)),
          (t.pt += (n.ap - t.pt) * Math.min(1, d * e)),
          s > n.np || !n.path || n.pi >= n.path.length)
        ) {
          n.np = s + 1.1 + ve() * 0.7;
          let k = null,
            q = t.hp < 38 && t.hp > 0,
            L = this.zone;
          if (t.go && !(u && p < 14 && !this.ng(t))) {
            let Z = t.go.p,
              at = 1e9;
            if (t.go.n && this.uk)
              for (let rt of this.uo.m.values()) {
                if (rt.hid || rt.nm != t.go.n) continue;
                let Nt = this.uk.mid(rt),
                  ce = Math.hypot(Nt[0] - t.x, Nt[2] - t.z);
                ce < at && ((at = ce), (Z = Nt));
              }
            Z && (k = t.go.n ? Z : [Z[0] + (ve() - 0.5) * 5, Z[1], Z[2] + (ve() - 0.5) * 5]);
          } else if (this.M.bb && (k = this.bgGoal(t)));
          else if (this.M.br && !this.M.bb && Math.hypot(t.x - L.x, t.z - L.z) > Math.min(L.r, L.to) * 0.85)
            k = [L.x + (ve() - 0.5) * L.to * 0.6, t.y, L.z + (ve() - 0.5) * L.to * 0.6];
          else if ((!u || p > 26) && !(this.M.zm && t.team == 1)) {
            let Z = null,
              at = this.M.bb ? (t.sp ? (t.bag ? 16 : n.sqL && !n.sqL.bot ? 14 : 45) : 120) : t.sp || t.slot == 3 ? 14 : this.M.br ? 60 : 34;
            for (let rt of this.ch)
              if (!rt.open && !(n.bc && n.bc.has(rt.i))) {
                let Nt = Math.hypot(rt.x - t.x, rt.z - t.z) + Math.abs(rt.y - t.y) * (this.M.bb ? 5 : 2);
                Nt < at && ((at = Nt), (Z = rt));
              }
            Z && (!t.sp || Z.k != 0) && ((k = [Z.x, Z.y, Z.z]), (n.ci = Z.i));
          }
          if (!k && !u && this.orbs) {
            let Z = null,
              at = 22;
            for (let rt of this.orbs)
              if (!rt.at) {
                let Nt = Math.hypot(rt.x - t.x, rt.z - t.z) + Math.abs(rt.y - t.y) * 2;
                Nt < at && ((at = Nt), (Z = rt));
              }
            Z && (k = [Z.x, Z.y, Z.z]);
          }
          if (!k && q && u && ve() < 0.6) {
            let Z = Math.atan2(t.x - u.x, t.z - u.z) + (ve() - 0.5);
            k = [t.x + Math.sin(Z) * 14, t.y, t.z + Math.cos(Z) * 14];
          }
          if ((!k && n.lt && s - n.lt < 7 && (k = [n.lx, n.ly, n.lz]), !k && n.foe)) {
            let Z = this.P.get(n.foe);
            Z && (k = [Z.x, Z.y, Z.z]);
          }
          if (!k) {
            let Z = null,
              at = 1e9;
            for (let rt of this.P.values())
              if (this.foe(t, rt)) {
                let Nt = Math.hypot(rt.x - t.x, rt.z - t.z) * (1 + ((rt.ord + t.ord) % 3) * 0.4);
                Nt < at && ((at = Nt), (Z = rt));
              }
            k =
              Z && ve() < (this.M.zm && t.team == 1 ? 1 : this.M.bb ? (s - this.t0 < 240 ? 0.02 : 0.25) : this.M.br ? (s - this.t0 < 70 ? 0.03 : 0.3) : a.hunt)
                ? [Z.x, Z.y, Z.z]
                : this.bgR(t);
          }
          n.gx = k;
          let tt = this.nav.near(t.x, t.y, t.z),
            V = this.nav.near(...k);
          ((n.path = this.nav.path(tt, V, this.M.bb ? 600 : this.M.br ? 2600 : 4e3)), (n.pi = 1));
          if (!n.path || n.path.length < 2)
            if (this.M.zm && t.team == 1 && Math.hypot(k[0] - t.x, k[2] - t.z) > 2.5) n.path = [[t.x, t.y, t.z], k];
            else {
              let Z = this.bgR(t);
              ((n.path = this.nav.path(tt, this.nav.near(...Z), this.M.bb ? 300 : 4e3)), (n.np = s + 0.6));
            }
        }
        let v = n.path,
          M = v && v[n.pi],
          y = 0,
          A = 0;
        if (M) {
          let k = M[0] - t.x,
            q = M[2] - t.z,
            L = Math.hypot(k, q);
          (L < (n.stc ? 0.85 : 0.45) && Math.abs(M[1] - t.y) < 1.3) || (L < 1.3 && t.y - M[1] > 1.3)
            ? n.pi++
            : ((y = k / L), (A = q / L), M[1] - t.y > 0.55 && L < 1.7 && t.gr && (g.jump = 1));
        }
        if (!M && r.vd && r.um && !u) (s > (n.wt || 0) && ((n.wt = s + 0.5 + ve()), (n.wa = ve() * 6.28)), (y = Math.sin(n.wa)), (A = Math.cos(n.wa)));
        // Hedefin son adımı: yol bitince noktaya kadar düz yürür
        if (!M && t.go && t.go.n && n.gx) {
          let k = Math.hypot(n.gx[0] - t.x, n.gx[2] - t.z);
          k > 0.3 && k < 4 && ((y = (n.gx[0] - t.x) / k), (A = (n.gx[2] - t.z) / k));
        }
        if (u && h.k == "melee" && p < 6 && Math.abs(u.y - t.y) < 1.5) {
          let k = Math.hypot(u.x - t.x, u.z - t.z) || 1;
          ((y = (u.x - t.x) / k), (A = (u.z - t.z) / k));
        }
        if (u && p < (h.k == "melee" ? 0 : h.fall ? 9 : 24)) {
          ((n.j -= e), n.j < 0 && ((n.j = 0.5 + ve() * 0.9), (n.str = -n.str), ve() < a.jmp && t.gr && (g.jump = 1)));
          let k = Math.cos(t.yaw) * n.str,
            q = -Math.sin(t.yaw) * n.str,
            L = h.spl && p < 7 ? -0.9 : p < 5 ? -0.4 : p > 14 ? 0.55 : 0.1;
          ((y = k + Math.sin(t.yaw) * L), (A = q + Math.cos(t.yaw) * L));
          let tt = Math.hypot(y, A);
          ((y /= tt), (A /= tt));
          let V = r.floor(t.x + y * 1.1, t.y + 0.6, t.z + A * 1.1);
          t.y - V > 2.2 && ((n.str = -n.str), (y = A = 0));
        }
        (u ||
          ((y || A) && (n.ay = Math.atan2(y, A)),
          (n.ap = 0),
          t.gr && t.sl <= 0 && v && v.length - n.pi > 9 && ve() < e * (o ? 0.9 : 0.35) && (g.crouch = 1)),
          t.daCd <= 0 &&
            (y || A) &&
            ve() < e * a.dash * (u ? (s - (n.hurt || -9) < 1.2 ? 1 : 0.2) : 0.08) &&
            t.y - r.floor(t.x + y * 4.5, t.y + 0.6, t.z + A * 4.5) < 1.5 &&
            t.y - r.floor(t.x + y * 2.5, t.y + 0.6, t.z + A * 2.5) < 1.5 &&
            (g.dash = 1),
          t.sl > 0.2 && (g.crouch = 1));
        n.esc > s && !u && ((y = Math.sin(n.ea)), (A = Math.cos(n.ea)), (n.ay = n.ea));
        if (this.mvs && this.mvs.length) {
          let k = this.dodge(t, r, [1.5, 2.4, 3.6][St(this.o.diff | 0, 0, 2)]);
          k && ((y = k[0]), (A = k[1]), k[2] && t.gr && (g.jump = 1), (g.crouch = 0), (g.dash = 0));
        }
        // Boşluklu haritada kenardan yürüyüp düşmez
        if (r.vd && t.y > -1) {
          let k = (q, L, tt) => this.solid(t.x + t.vx * 0.2 * tt + q * 0.9, t.y, t.z + t.vz * 0.2 * tt + L * 0.9);
          g.dash && !(this.solid(t.x + y * 2.5, t.y, t.z + A * 2.5) && this.solid(t.x + y * 5, t.y, t.z + A * 5)) && (g.dash = 0);
          g.crouch && !(this.solid(t.x + t.vx * 0.5, t.y, t.z + t.vz * 0.5) && this.solid(t.x + t.vx, t.y, t.z + t.vz)) && (g.crouch = 0);
          if (!k(y, A, 1)) {
            let q = Math.atan2(y, A),
              L = 0;
            for (let tt of [0.6, -0.6, 1.2, -1.2, 1.9, -1.9, 2.6, -2.6, 3.14]) {
              let V = Math.sin(q + tt),
                Z = Math.cos(q + tt);
              if (k(V, Z, 0.5)) {
                ((y = V), (A = Z), (L = 1));
                break;
              }
            }
            if (!L) {
              let tt = Math.hypot(t.vx, t.vz) || 1;
              ((y = -t.vx / tt), (A = -t.vz / tt));
            }
            ((g.jump = 0), (n.np = Math.min(n.np, s + 0.3)));
          }
        }
        let T = Math.sin(t.yaw),
          C = Math.cos(t.yaw);
        ((g.f = y * T + A * C),
          (g.r = -y * C + A * T),
          n.re > 0.06 && ((g.f *= 0.5), (g.r *= 0.5)),
          (g.f *= a.mv),
          (g.r *= a.mv),
          this.M.zm && t.team == 1 && ((g.f *= 0.86), (g.r *= 0.86)));
        let b = t.x,
          S = t.z;
        t.fz > s && ((g.f = g.r = g.jump = g.dash = 0), (t.jb = t.da = 0));
        this.ur("ds") == 2 && (g.dash = 0);
        (Hc(t, g, e, r),
          (y || A) && Math.hypot(t.x - b, t.z - S) < 2 * e
            ? ((n.stk = (n.stk || 0) + e),
              n.stk > 0.35 && t.gr && ((t.jb = 0.1), (n.str = -n.str)),
              n.stk > 1.1 &&
                ((n.stk = 0),
                (n.path = null),
                (n.np = 0),
                ++n.stc > 2 && ((n.stc = 0), (n.esc = s + 0.8), (n.ea = ve() * 6.2832))))
            : ((n.stk = 0), n.stc && ve() < e * 0.3 && (n.stc = 0)),
          t.jumped && this.uk && this.uk.fire("e_jump", t),
          t.land > 15 && !this.ur("fd") && this.hurt(t, (t.land - 15) * 5, null, -1),
          (t.fl = (t.gr ? 0 : 1) | (t.sl > 0 ? 2 : 0) | (g.crouch ? 4 : 0) | (t.da > 0 ? 128 : 0) | (this.ng(t) ? 1024 : 0)));
        for (let k of this.ch)
          if (!k.open && Math.hypot(k.x - t.x, k.z - t.z) < 1.5 && Math.abs(k.y - t.y) < 1.2 && (!u || p > 18)) {
            this.openC(t, k.i);
            break;
          }
        if (t.eq && ve() < e * a.eq) {
          let k = t.eq;
          ((k == "medkit" && t.hp < 50) ||
            (k == "shield" && u && t.hp < 85) ||
            (k == "power" && u && p < 30) ||
            (k == "barrier" && u && t.hp < 55 && p > 8) ||
            (k == "beacon" && !t.sp && !u)) &&
            this.use(t);
        }
        if (
          (t.slot == 3 && (!t.sp || t.sp.a <= 0)
            ? this.M.bb && t.bag
              ? this.bgSp(t)
              : ((t.slot = 1), (t.w = t.start), (t.mag = Lt[t.w].mag), (t.sp = null))
            : t.slot == 1 && t.sp && ((t.slot = 3), (t.w = t.sp.w), (t.mag = Math.min(t.sp.a, Lt[t.w].mag))),
          t.rel > 0)
        ) {
          ((t.rel -= e), t.rel <= 0 && (t.mag = t.slot == 3 ? Math.min(t.sp?.a || 0, h.mag) : h.mag));
          return;
        }
        if (t.mag <= 0 || (!u && t.mag < h.mag * 0.4 && s - (n.lt || 0) > 2)) {
          t.rel = h.rel;
          return;
        }
        if (
          !u ||
          !u.al ||
          this.ng(t) ||
          t.fz > s ||
          n.aw < a.th ||
          n.re > 0 ||
          s < t.nf ||
          this.phase != "play" ||
          Math.hypot(Ji(t.yaw, n.ay), t.pt - n.ap) > (h.fall ? 0.14 : 0.09) + 0.6 / Math.max(4, p) ||
          (h.fall && p > 26) ||
          (h.spl && p < 4)
        )
          return;
        if (!o && ve() > 0.55 && !h.auto) return void (t.nf = s + 0.12);
        ((t.nf = s + h.cd * (h.auto ? 1 : a.cd) + (h.auto && ve() < a.pz ? 0.4 + ve() * 0.6 : 0)),
          this.ur("am") || (t.mag--, t.slot == 3 && t.sp && !(this.M.bb && t.sp.a < 6) && t.sp.a--),
          (t.noise = h.silent ? -9 : s),
          (t.prot = 0));
        let W = [t.x - Math.cos(t.yaw) * 0.15, c[1] - 0.08, t.z + Math.sin(t.yaw) * 0.15];
        if (h.k == "proj") return this.fire(t, t.w, W, Qo(Xr(t.yaw, t.pt), a.prj));
        let G = [];
        for (let k = 0; k < (h.pel || 1); k++) {
          let q = Qo(Xr(t.yaw, t.pt), (h.adsSpr ?? h.spr ?? 0.3) + a.sp),
            L = c,
            tt = h.rng;
          for (let V = 0; V <= (h.bounce || 0); V++) {
            let Z = r.ray(L[0], L[1], L[2], q[0], q[1], q[2], tt),
              at = Z ? Z.t : tt,
              rt = null;
            for (let st of this.P.values())
              if (this.foe(t, st)) {
                let Mt = jo(L, q, st, st.h);
                Mt && Mt.t < at && (!rt || Mt.t < rt.t) && (rt = { ...Mt, f: st });
              }
            let Nt = rt ? rt.t : at,
              ce = [L[0] + q[0] * Nt, L[1] + q[1] * Nt, L[2] + q[2] * Nt];
            if ((G.push(...ce.map(oe), Z && !rt ? 1 : 0), rt)) {
              this.hurt(
                rt.f,
                (this.dmgOf(h, p, a.head && rt.head) * (rt.f.bot ? Math.max(a.dmg, 0.9) : a.dmg)) / l(rt.f),
                t,
                t.w,
                a.head && rt.head,
              );
              break;
            }
            if (Z && Z.dyn) {
              let st = this.bar.find((Mt) => Mt.q === Z.dyn);
              st && this.hitBar(st, h.dmg);
            }
            if (!Z || !h.bounce) break;
            tt -= Nt;
            let J = 2 * (q[0] * Z.n[0] + q[1] * Z.n[1] + q[2] * Z.n[2]);
            ((q = [q[0] - J * Z.n[0], q[1] - J * Z.n[1], q[2] - J * Z.n[2]]),
              (L = [ce[0] + Z.n[0] * 0.01, ce[1] + Z.n[1] * 0.01, ce[2] + Z.n[2] * 0.01]));
          }
        }
        this.all({ t: "sh", id: t.id, w: t.w, e: G });
        this.M.bb && this.carShot(t, G, h);
      }
      // Üstüne gelen duvarı görür: alçaksa atlar, değilse en yakın boşluğa koşar
      solid(t, e, n) {
        return this.v.hit(t - 0.15, e - 5, n - 0.15, t + 0.15, e + 0.1, n + 0.15);
      }
      dodge(t, e, n) {
        let s = null,
          r = [];
        for (let a of this.mvs) {
          let o = a.mv,
            l = o.t1 - o.t0,
            c = (o.tx - o.fx) / l,
            h = (o.tz - o.fz) / l;
          if (Math.abs(c) + Math.abs(h) < 0.5) continue;
          let u = Math.abs(h) >= Math.abs(c) ? "z" : "x",
            f = u == "z" ? h : c;
          for (let m of a.q) {
            if (m.y1 < t.y + 0.15 || m.y0 > t.y + 1.75) continue;
            let x = f > 0 ? t[u] - 0.35 - m[u + "1"] : m[u + "0"] - t[u] - 0.35,
              p = x / Math.abs(f);
            if (x < -1.2 || p > n) continue;
            let g = u == "z" ? "x" : "z";
            (r.push({ u, w: g, a: m[g + "0"] - 0.55, b: m[g + "1"] + 0.55, p, h: m.y1 - t.y, f }), t[g] > m[g + "0"] - 0.5 && t[g] < m[g + "1"] + 0.5 && (!s || p < s.p) && (s = r[r.length - 1]));
          }
        }
        if (!s) return null;
        let a = s.w,
          o = r.filter((m) => m.u == s.u && Math.abs(m.p - s.p) < 0.8),
          l = (7.5 * 7.5) / (2 * (e.gr || 20)) - 0.15;
        // Atlanabilir yükseklikte
        if (s.h <= l && o.every((m) => t[a] <= m.a + 0.05 || t[a] >= m.b - 0.05 || m.h <= l)) {
          let m = s.f > 0 ? -1 : 1;
          return s.p < 0.34 ? (a == "x" ? [0, m, 1] : [m, 0, 1]) : [0, 0, 0];
        }
        let c = null,
          h = 1e9;
        for (let m = -14; m <= 14; m += 0.5) {
          let x = t[a] + m;
          if (o.some((g) => x > g.a && x < g.b)) continue;
          let p = a == "x" ? [x, t.z] : [t.x, x];
          if (!this.solid(p[0], t.y, p[1])) continue;
          Math.abs(m) < h && ((h = Math.abs(m)), (c = m));
        }
        if (c == null) return s.p < 0.4 ? (a == "x" ? [0, s.f > 0 ? 1 : -1, 1] : [s.f > 0 ? 1 : -1, 0, 1]) : null;
        let u = Math.sign(c);
        return a == "x" ? [u, 0, 0] : [0, u, 0];
      }
      // Işınlayıcı aynı renkteki sıradakine götürür; can paketi 50 can verir, 12 saniyede geri gelir
      telT(t) {
        if ((this.tlA = (this.tlA || 0) + t) < 0.08) return;
        this.tlA = 0;
        let e = this.v.tel || [],
          n = this.v.kit || [];
        for (let s of this.P.values()) {
          if (!s.al) continue;
          let r = e.findIndex((a) => Math.abs(s.x - a[0]) < 0.8 && Math.abs(s.z - a[2]) < 0.8 && s.y - a[1] > -0.3 && s.y - a[1] < 0.5);
          // Yeniden ışınlanmak için pedin çevresinden iyice çıkmak gerekir
          if (r < 0) e.some((a) => Math.abs(s.x - a[0]) < 1.7 && Math.abs(s.z - a[2]) < 1.7 && Math.abs(s.y - a[1]) < 2.5) || (s.tlI = 0);
          else if (!s.tlI) {
            let a = r;
            do a = (a + 1) % e.length;
            while (e[a][3] != e[r][3]);
            if (a != r) {
              let [o, l, c] = e[a];
              (this.all({ t: "utl", a: [s.x, s.y, s.z], b: [o, l, c], i: s.id }), Object.assign(s, { x: o, y: l + 0.02, z: c, vx: 0, vy: 0, vz: 0, lg: [o, l + 0.02, c], airT: 0, yq: [] }), (s.tlI = 1), (s.tg = 0), s.bot || this.back(s, o, l + 0.02, c));
            }
          }
          if (s.hp < this.mh()) {
            let a = n.findIndex((o, l) => !(this.kitT[l] > this.T) && Math.abs(s.x - o[0]) < 0.9 && Math.abs(s.z - o[2]) < 0.9 && Math.abs(s.y - o[1]) < 1.2);
            a >= 0 && ((s.hp = Math.min(this.mh(), s.hp + 50)), (this.kitT[a] = this.T + 12), this.all({ t: "ukt", i: a, v: 0, p: s.id }));
          }
        }
        this.kitT.forEach((s, r) => s && s <= this.T && ((this.kitT[r] = 0), this.all({ t: "ukt", i: r, v: 1 })));
      }
      lavT(t) {
        if ((this.lvA = (this.lvA || 0) + t) < 0.4) return;
        this.lvA = 0;
        for (let e of this.P.values())
          if (e.al)
            for (let n of this.v.lava)
              if (e.x > n[0] - 0.3 && e.x < n[3] + 0.3 && e.z > n[2] - 0.3 && e.z < n[4] + 0.3 && e.y - n[1] < 0.35 && e.y - n[1] > -0.6) {
                this.hurt(e, 20, null, -1);
                break;
              }
      }
      tick(t) {
        this.T += t;
        let e = this.T;
        if (this.phase == "fin") {
          if (e > this.finT) {
            this.done(this.fw);
            return;
          }
          t *= 0.28;
        }
        (this.abTick(t), this.kitT || (this.kitT = []), (this.v.tel || this.v.kit) && this.phase == "play" && this.telT(t), this.v.lava && this.phase == "play" && this.lavT(t));
        if (this.uo) {
          ((this.mvs = [...this.uo.m.values()].filter((n) => n.mv && !n.hid && n.solid && n.mv.t1 > this.T)), this.uo.step(this.T, [...this.P.values()].filter((n) => n.bot)), this.uk && this.uk.tick(t));
          !this.uk && this.dq.length && (this.dq = []);
          this.uq.length && (this.all({ t: "uo", a: this.uq }), (this.uq = []));
        }
        for (let n of this.P.values())
          n.al &&
            (n.sus && (n.sus = Math.max(0, n.sus - t * 0.12)),
            n.sp && (n.ow = { w: n.sp.w, t: e }),
            e - (n.ht || 0) > 0.1 &&
              ((n.ht = e), (n.hs || (n.hs = [])).push([n.x, n.y, n.z]), n.hs.length > 13 && n.hs.shift()));
        this.phase == "rnd" && e > this.rdT && this.rdGo();
        if (this.phase == "warm" && e >= this.t0) {
          if (((this.phase = "play"), this.M.zm)) {
            let n = [...this.P.values()].sort(() => ve() - 0.5);
            for (let s of n.slice(0, Math.max(1, Math.floor(n.length / 7)) - n.filter((r) => r.team == 1).length))
              ((s.team = 1), this.spawn(s));
          }
          (this.all({ t: "go" }), this.M.bb && this.bgGo(), this.uk && this.uk.fire("e_start", null));
        }
        if (this.phase == "end") {
          e > this.next && this.start(this.mode, this.nm);
          return;
        }
        if (this.phase == "play" && e > this.end)
          return this.finish(
            this.M.br ? ([...this.P.values()].filter((n) => n.al).sort((n, s) => s.hp - n.hp)[0]?.id ?? null) : void 0,
          );
        this.M.bb && (this.carTick(t), this.sqTick(t));
        this.M.bb && this.pl && e < this.pl[6] + 1 && this.phase == "play" && this.bgTick(t);
        for (let n of [...this.P.values()]) {
          if (!n.al) {
            n.at && e > n.at && (!this.M.br || this.M.bb) && this.phase != "fin" && this.phase != "rnd" && (this.spawn(n), this.uk && this.uk.fire("e_spawn", n));
            continue;
          }
          // Boşluğa düşen ölür; son vuran varsa öldürme onundur
          if (this.map == 5 && (this.v.fin || this.v.cpl || (this.o.um && this.o.um.r.pk))) this.uyZ(n);
          if (this.v.vd && n.y < -8 && this.phase == "play") {
            let a = null,
              o = 0;
            for (let l in n.hb) n.hb[l] > o && ((o = n.hb[l]), (a = l));
            this.kill(n, a && this.T - o < 6 ? this.P.get(a) || null : null, -1);
            continue;
          }
          let s = (n.x - (n.ox ?? n.x)) / t,
            r = (n.z - (n.oz ?? n.z)) / t;
          ((n.ox = n.x),
            (n.oz = n.z),
            (n.ex = Ft(n.ex || 0, Math.abs(s) < 20 ? s : 0, 0.3)),
            (n.ez = Ft(n.ez || 0, Math.abs(r) < 20 ? r : 0, 0.3)),
            n.bot && (this.phase == "play" || this.phase == "fin" || this.phase == "rnd") && this.bot(n, t),
            n.al &&
              (n.md > e
                ? n.hp < this.mh() && (n.hp = Math.min(this.mh(), n.hp + 12 * t))
                : (this.ur("rg") ?? 1) && n.hp < this.mh() && e - n.lh > (this.ur("rg") == 2 ? 2 : 6) && (n.hp = Math.min(this.mh(), n.hp + (this.ur("rg") == 2 ? 30 : 10) * t))));
        }
        if (this.phase == "play")
          for (let n of this.orbs || []) {
            if (n.at) {
              e > n.at && ((n.at = 0), this.all({ t: "ob", i: n.i, on: 1 }));
              continue;
            }
            for (let s of this.P.values())
              if (s.al && Math.hypot(s.x - n.x, s.z - n.z) < 1.1 && Math.abs(s.y - n.y) < 1.6) {
                ((n.at = e + 20),
                  n.k == "power"
                    ? (s.pw = e + 8)
                    : n.k == "shield"
                      ? ((s.sh = 50), (s.shT = e + 10))
                      : (s.hp = Math.min(this.M.zm && s.team == 1 ? 200 : 100, s.hp + 50)),
                  this.all({ t: "ob", i: n.i, on: 0, by: s.id, k: n.k }));
                break;
              }
          }
        for (let n of this.proj) {
          let s = n.x,
            r = n.y,
            a = n.z,
            o = this.P.get(n.by);
          $f(n, t, this.v);
          let l = n.x - s,
            c = n.y - r,
            h = n.z - a,
            u = Math.hypot(l, c, h);
          if (u > 1e-4) {
            let f = [l / u, c / u, h / u],
              m = null;
            for (let x of this.P.values()) {
              if (!x.al || x.id == n.by || (o && (this.M.team || this.sqN()) && x.team == o.team)) continue;
              let p = jo([s, r, a], f, x, x.h);
              p && p.t <= u && (!m || p.t < m.t) && (m = { ...p, q: x });
            }
            if (m) {
              ((n.dead = 1), (n.x = s + f[0] * m.t), (n.y = r + f[1] * m.t), (n.z = a + f[2] * m.t));
              let x = Lt[n.w];
              x.spl ? this.splash(n.x, n.y, n.z, o, n.w) : this.hurt(m.q, this.dmgOf(x, 0, m.head), o, n.w, m.head);
            }
          }
          if (!n.dead && n.hit) {
            if (((n.dead = 1), Lt[n.w].spl))
              this.splash(n.x + n.hit.n[0] * 0.1, n.y + n.hit.n[1] * 0.1, n.z + n.hit.n[2] * 0.1, o, n.w);
            else if (n.hit.dyn) {
              let f = this.bar.find((m) => m.q === n.hit.dyn);
              f && this.hitBar(f, Lt[n.w].dmg);
            }
          }
          n.dead && this.all({ t: "px", id: n.id, x: oe(n.x), y: oe(n.y), z: oe(n.z) });
        }
        if (((this.proj = this.proj.filter((n) => !n.dead)), (this.sl = (this.sl || 0) + t), this.sl > 0.25)) {
          let n = this.sl;
          this.sl = 0;
          for (let s of this.ch)
            s.open &&
              e > s.at &&
              !s.tmp &&
              ((s.open = 0), (s.k = ve() < 0.15 ? 1 : ve() < 0.3 ? 2 : 0), this.all({ t: "cc", i: s.i, k: s.k }));
          for (let s of this.bar.slice()) e > s.till && this.hitBar(s, 999);
          if (this.M.bb) this.phase == "play" && (this.bgTick(n), this.bgZone(n));
          else if (this.M.br && this.phase == "play") {
            let s = this.zone;
            (e > s.nx && ((s.fr = s.r), (s.to = Math.max(9, s.r * 0.62)), (s.s = e), (s.e = e + 16), (s.nx = e + 32)),
              (s.r = e < s.e ? Ft(s.fr, s.to, (e - s.s) / (s.e - s.s)) : s.to));
            for (let r of [...this.P.values()])
              r.al && Math.hypot(r.x - s.x, r.z - s.z) > s.r && this.hurt(r, (3 + 8 * (1 - s.r / 104)) * n, null, -2);
          }
        }
      }
      roster() {
        return [...this.P.values()].map((t) => [
          t.num,
          t.id,
          t.name,
          t.skin,
          t.team,
          t.bot ? 1 : 0,
          t.ord,
          t.kn,
          t.cos,
        ]);
      }
      snap() {
        let t = this.zone;
        return {
          t: "S",
          T: Math.round(this.T * 1e3) / 1e3,
          ph: this.phase,
          e: oe(this.end),
          sc: this.score,
          z: this.M.br ? [oe(t.x), oe(t.z), oe(t.r), oe(t.to), this.T < t.e ? 1 : 0, oe(t.nx), oe(t.tx ?? t.x), oe(t.tz ?? t.z)] : 0,
          p: [...this.P.values()].map((e) => [
            e.id,
            e.name,
            e.skin,
            e.team,
            e.bot ? 1 : 0,
            e.al,
            oe(e.x),
            oe(e.y),
            oe(e.z),
            oe(e.yaw),
            oe(e.pt),
            oe(e.h),
            e.fl |
              (e.bot && e.rel > 0 ? 512 : 0) |
              (e.prot > this.T ? 8 : 0) |
              (e.sh > 0 && e.shT > this.T && e.al ? 16 : 0) |
              (e.pw > this.T ? 32 : 0) |
              (e.md > this.T ? 64 : 0) |
              (e.gd > this.T ? 8 : 0) |
              (e.iv > this.T ? 2048 : 0) |
              (e.inp ? 12288 : e.sky ? e.sky * 4096 : 0) |
              (e.car != null ? 16384 : 0) |
              (e.down ? 32768 : 0),
            e.w,
            Math.ceil(e.hp),
            e.k,
            e.d,
            e.ord,
            Math.max(0, oe(e.at - this.T)),
            e.kn,
            e.bot || !e.ts ? this.T : e.ts,
            e.pg,
            e.num,
            e.cos,
          ]),
        };
      }
    };
var BGZ = [[205, 70, 55, 1], [118, 50, 45, 2], [64, 40, 38, 4], [32, 30, 30, 6], [14, 22, 24, 9], [0, 15, 25, 12]];
var BGR = "YNE";
var bgPl = (p, t) => {
      let e = St((t - p[5]) / (p[6] - p[5]), 0, 1.4);
      return [Ft(p[0], p[2], e), p[4], Ft(p[1], p[3], e)];
    };
Object.assign(Gc.prototype, {
    bgInit() {
      let t = (this.zone = { x: 256, z: 256, r: 375, fr: 375, fx: 256, fz: 256, to: 375, tx: 256, tz: 256, s: 0, e: 0, nx: this.t0 + 40 + BGZ[0][1], i: 0, mv: 0 });
      ((this.pl = null), (this.bgS = 0), this.bgNext(t));
      for (let e of this.P.values()) this.bgClr(e);
    },
    bgClr(t) {
      ((t.inp = 0), (t.sky = 0), (t.bag = null), (t.rv = 0), (t.shL = 0), (t.car = null));
    },
    // Sıradaki çember hep şimdikinin içindedir
    bgNext(t) {
      let e = BGZ[t.i][0],
        n = t.i ? Math.max(0, t.r - e) * 0.85 : 95;
      for (let s = 0; s < 30; s++) {
        let r = ve() * 6.283,
          a = Math.sqrt(ve()) * n;
        ((t.tx = St(t.x + Math.sin(r) * a, 60, 452)), (t.tz = St(t.z + Math.cos(r) * a, 60, 452)));
        if (this.v.hy(t.tx, t.tz) > 6.5) break;
      }
      t.to = e;
    },
    bgZone(t) {
      let e = this.zone,
        n = this.T;
      if (!e.mv && n > e.nx && e.i < BGZ.length) ((e.mv = 1), (e.s = n), (e.e = n + BGZ[e.i][2]), (e.fr = e.r), (e.fx = e.x), (e.fz = e.z), e.i < 4 && this.bgAir(e));
      if (e.mv) {
        let s = St((n - e.s) / (e.e - e.s), 0, 1);
        ((e.r = Ft(e.fr, e.to, s)), (e.x = Ft(e.fx, e.tx, s)), (e.z = Ft(e.fz, e.tz, s)));
        if (s >= 1) {
          ((e.mv = 0), e.i++);
          e.i < BGZ.length ? (this.bgNext(e), (e.nx = n + BGZ[e.i][1])) : (e.nx = 1e9);
        }
      }
      let s = BGZ[Math.min(e.i, BGZ.length - 1)][3] * t;
      for (let r of [...this.P.values()]) r.al && !r.inp && Math.hypot(r.x - e.x, r.z - e.z) > e.r && this.hurt(r, s, null, -2);
    },
    // Hava yardımı: her daralmada sıradaki çembere değerli bir sandık iner
    bgAir(e) {
      for (let t = 0; t < 60; t++) {
        let n = ve() * 6.283,
          s = Math.sqrt(ve()) * e.to * 0.8,
          r = Math.floor(e.tx + Math.sin(n) * s) + 0.5,
          a = Math.floor(e.tz + Math.cos(n) * s) + 0.5,
          o = this.v.hy(r, a);
        if (o < 7 || this.v.floor(r, 60, a) > o + 0.1 || this.v.hit(r - 0.6, o + 0.05, a - 0.6, r + 0.6, o + 2, a + 0.6)) continue;
        this.addChest(r, o, a, null, 1);
        let l = this.ch[this.ch.length - 1];
        ((l.air = 1), this.all({ t: "air", i: l.i, x: r, y: o, z: a }));
        return;
      }
    },
    bgGo() {
      let t = ve() * 6.283,
        e = Math.sin(t),
        n = Math.cos(t),
        s = (ve() - 0.5) * 150,
        r = 256 + n * s,
        a = 256 - e * s,
        o = 330;
      this.pl = [r - e * o, a - n * o, r + e * o, a + n * o, 92, this.T, this.T + 40].map((l) => Math.round(l * 100) / 100);
      for (let l of this.P.values()) l.al && ((l.inp = 1), (l.ts = 0), l.ai && this.bgPick(l));
      this.sqPlane();
      this.all({ t: "pln", p: this.pl });
    },
    // Bot nereye atlayacağını seçer: uçağın yoluna yakın bir sandık
    bgPick(t) {
      let e = this.pl,
        n = e[2] - e[0],
        s = e[3] - e[1],
        r = n * n + s * s;
      for (let a = 0; a < 40; a++) {
        let o = Jo(this.ch);
        if (o.tmp) continue;
        let l = ((o.x - e[0]) * n + (o.z - e[1]) * s) / r,
          c = Math.hypot(e[0] + n * l - o.x, e[1] + s * l - o.z);
        if (l < 0.12 || l > 0.9 || (c > 95 && a < 30)) continue;
        return ((t.ai.tg = [o.x, o.z]), (t.ai.jt = e[5] + (e[6] - e[5]) * St(l - 0.03 + (ve() - 0.5) * 0.05, 0.1, 0.94)));
      }
      ((t.ai.tg = [256, 256]), (t.ai.jt = e[5] + 20));
    },
    bgSky(t, e, n, s) {
      ((t.inp = 0), (t.sky = 1), (t.x = e), (t.y = n), (t.z = s), (t.vx = t.vz = 0), (t.vy = -4), (t.mt = this.T), (t.gr = 0), (t.hs = []));
      t.bot || this.send(t.id, { t: "sky", x: oe(e), y: oe(n), z: oe(s) });
    },
    bgSpawn(t) {
      if (this.phase == "warm") return;
      // Dönen ya da geç gelen oyuncu bölgenin üstünden iner
      let e = this.zone,
        n = Math.min(e.r, 200) * 0.7 * Math.sqrt(ve()),
        s = ve() * 6.283,
        r = St(e.x + Math.sin(s) * n, 50, 460),
        a = St(e.z + Math.cos(s) * n, 50, 460);
      let o = this.sqN() && this.sqUp(t.team).find((l) => l !== t && !l.sky && !l.inp);
      o && ((r = St(o.x + (ve() - 0.5) * 24, 20, 492)), (a = St(o.z + (ve() - 0.5) * 24, 20, 492)));
      t.ai && (t.ai.tg = [r + (ve() - 0.5) * (o ? 14 : 60), a + (ve() - 0.5) * (o ? 14 : 60)]);
      this.bgSky(t, r, 92, a);
    },
    bgTick(t) {
      let e = this.pl;
      if (e && this.T < e[6] + 1) {
        let n = bgPl(e, this.T);
        for (let s of this.P.values()) {
          if (!s.inp) continue;
          (([s.x, s.y, s.z] = n), (s.ts = 0), (s.vx = s.vz = 0));
          (this.T > e[6] - 1.5 || (s.bot && this.T > s.ai.jt)) && this.bgSky(s, n[0] + (ve() - 0.5) * 4, n[1] - 3, n[2] + (ve() - 0.5) * 4);
        }
      }
      for (let n of this.P.values()) {
        let s = Math.ceil(n.shT > this.T ? n.sh : 0);
        s !== n.shL && ((n.shL = s), n.bot || this.send(n.id, { t: "shd", v: s }));
      }
    },
    // Botun gökte ve uzaktayken davranışı; 1 dönerse normal davranış çalışmaz
    bgBot(t, e) {
      if (t.inp) return 1;
      if (this.sqN() && !t.sky && this.sqBt(t, e)) return 1;
      if (t.car != null) return 1;
      this.sqN() && t.sky && this.sqSky(t);
      if (!t.sky) {
        // Ulaşamadığı sandığı bırakır
        let a = t.ai;
        a.ci !== a.cl ? ((a.cl = a.ci), (a.ct = this.T)) : a.ci != null && this.T - a.ct > 13 && ((a.bc || (a.bc = new Set())).add(a.ci), (a.ci = a.cl = null));
        return 0;
      }
      let n = t.ai.tg || [t.x, t.z],
        s = Math.hypot(n[0] - t.x, n[1] - t.z);
      ((t.yaw = Math.atan2(n[0] - t.x, n[1] - t.z)), (t.ai.ay = t.yaw));
      Hc(t, { f: s > 1.5 ? 1 : s / 1.5, r: 0, yaw: t.yaw, pit: s < 40 ? -1 : 0, jump: 0, crouch: 0 }, e, this.v);
      t.sky || Object.assign(t.ai, { path: null, np: 0 });
      return 1;
    },
    bgGoal(t) {
      let q = this.sqN() ? this.sqGoal(t) : null;
      if (q) return q;
      let e = this.zone,
        n = Math.hypot(t.x - e.x, t.z - e.z) > e.r * 0.92,
        s = (e.mv || this.T > e.nx - 28) && Math.hypot(t.x - e.tx, t.z - e.tz) > Math.max(3, e.to * 0.85);
      if (!n && !s) return null;
      let r = e.tx + (ve() - 0.5) * e.to,
        a = e.tz + (ve() - 0.5) * e.to,
        o = [r, this.v.hy(r, a), a];
      return t.sp || n ? this.carPick(t, o) || o : o;
    },
    bgR(t) {
      if (!this.M.bb) return Jo(this.v.spawns);
      let e = null,
        n = 1e9;
      for (let s = 0; s < 12; s++) {
        let r = Jo(this.ch),
          a = Math.hypot(r.x - t.x, r.z - t.z) + (Math.hypot(r.x - this.zone.x, r.z - this.zone.z) > this.zone.r ? 500 : 0) + (r.open ? 60 : 0);
        a > 6 && a < n && ((n = a), (e = r));
      }
      return e ? [e.x, e.y, e.z] : [t.x + 5, t.y, t.z + 5];
    },
    // Uçakta, gökte ve arabada konum denetimi ayrıdır; null: yerdeki kurallar geçerli
    bgMove(t, e) {
      if (t.inp || t.car != null) return !1;
      if (!t.sky) return null;
      let n = St(this.T - (t.mt ?? this.T), 0, 2);
      t.mt = this.T;
      t.db = Math.min(40, (t.db ?? 10) + n * 19);
      let s = Math.hypot(e[0] - t.x, e[2] - t.z),
        r = e[1] - t.y;
      if (s > t.db + 1 || r > 1.2 || -r > 42 * n + 14) return (this.back(t, t.x, t.y, t.z), !1);
      t.db -= s;
      !(e[6] & 1) &&
        this.v.hit(e[0] - 0.4, e[1] - 0.7, e[2] - 0.4, e[0] + 0.4, e[1] + 0.05, e[2] + 0.4) &&
        ((t.sky = 0), (t.airT = 0), (t.yq = []), (t.lg = [e[0], e[1], e[2]]), (t.db = Ja.buf), (t.ub = 14));
      return !0;
    },
    bgRank(t) {
      return BGR.indexOf(Lt[t].r || "Y");
    },
    bgInv(t, e, n) {
      let s = (r) => (r ? [r.w, r.a] : 0);
      t.saT = this.T + 0.7;
      t.sp && t.bot && ((t.slot = 3), (t.w = t.sp.w), (t.mag = Math.min(t.sp.a, Lt[t.sp.w].mag)));
      t.bot || this.send(t.id, { t: "inv", s: s(t.sp), b: s(t.bag), n: e, m: n || 0 });
    },
    // Silah alma: boş yuvaya girer; ikisi de doluysa kötü olanın yerini alır, daha iyisi yoksa mermiye dönüşür
    bgGet(t, e, n, s) {
      let r = { w: e, a: n },
        a = 1;
      if (!t.sp) t.sp = r;
      else if (t.sp.w == e) ((t.sp.a += n), (a = 2));
      else if (t.bag && t.bag.w == e) ((t.bag.a += n), (a = 2));
      else if (!t.bag) t.bag = r;
      else {
        let o = this.bgRank(t.sp.w) <= this.bgRank(t.bag.w) ? "sp" : "bag";
        if (this.bgRank(e) + (s ? 0 : 1) > this.bgRank(t[o].w)) (this.addChest(t.x, t.y, t.z, t[o]), (t[o] = r));
        else ((t.sp.a += Math.ceil(Lt[t.sp.w].chest * 0.7)), (a = 2));
      }
      // İyi silah eline gelir
      t.bag && !s && (t.sp === r || this.bgRank(t.bag.w) > this.bgRank(t.sp.w)) && t.sp !== r && (([t.sp, t.bag] = [t.bag, t.sp]));
      return a;
    },
    bgOpen(t, e) {
      let n = [];
      if (e.give) {
        let r = this.bgGet(t, e.give.w, e.give.a, 1);
        return this.bgInv(t, e.give.w, r == 2 ? ["am"] : []);
      }
      if (e.air) {
        let r = Jo(Lt.filter((a) => a.chest && a.r == "E")).id;
        ((t.sh = 100), (t.shT = 1e9), (t.hp = 100), (t.eq = Jo(Qn).id), t.bot || this.send(t.id, { t: "give", eq: t.eq, c: 15 }));
        this.bgGet(t, r, Lt[r].chest * 2);
        return this.bgInv(t, r, ["am", "sh", "hp"]);
      }
      let s = null;
      if (e.k == 2 && (t.sp || ve() < 0.4)) {
        ((t.eq = Jo(Qn).id), t.bot || this.send(t.id, { t: "give", eq: t.eq, c: 4 }), n.push("sh"));
        ((t.sh = Math.min(100, (t.shT > this.T ? t.sh : 0) + 50)), (t.shT = 1e9));
      } else {
        s = Nm(Dm[e.k == 1 ? 1 : 0], ve);
        this.bgGet(t, s, Math.ceil(Lt[s].chest * 1.25)) == 2 && n.push("am");
        (e.k == 1 || ve() < 0.3) && ((t.sh = Math.min(100, (t.shT > this.T ? t.sh : 0) + 25)), (t.shT = 1e9), n.push("sh"));
      }
      if (t.sp && (s == null || ve() < 0.4)) {
        for (let r of [t.sp, t.bag]) r && (r.a += Math.ceil(Lt[r.w].chest * 0.25));
        n.includes("am") || n.push("am");
      }
      t.hp < 100 && ((t.hp = Math.min(100, t.hp + 25)), n.push("hp"));
      this.bgInv(t, s, n);
    },
    bgSp(t) {
      t.sp = t.bag || null;
      t.bag = null;
      t.bot && t.sp && ((t.slot = 3), (t.w = t.sp.w), (t.mag = Math.min(t.sp.a, Lt[t.sp.w].mag)));
    },
    bgMsg(t, e) {
      if (e.t == "jmp") t.inp && this.pl && this.T > this.pl[5] + 1.5 && this.sqJmp(t), t.inp && this.pl && this.T > this.pl[5] + 1.5 && this.bgSky(t, ...((n) => [n[0], n[1] - 3, n[2]])(bgPl(this.pl, this.T)));
      else if (e.t == "sw") t.al && t.sp && t.bag && (([t.sp, t.bag] = [t.bag, t.sp]), (t.saT = this.T + 0.7), (t.ow = { w: t.bag.w, t: this.T }));
    },
  });
var carK = [
      { n: ["Araba", "Car"], v: 21, a: 11, hp: 320, s: 4 },
      { n: ["Spor araba", "Sports car"], v: 29, a: 16, hp: 230, s: 2 },
      { n: ["Kamyonet", "Pickup"], v: 17.5, a: 9.5, hp: 480, s: 4 },
    ];
var carKS = [[-0.45, 0.15], [0.45, 0.15], [-0.45, -0.95], [0.45, -0.95]];
var carP = (c, s) => {
      let t = Math.sin(c.yaw),
        e = Math.cos(c.yaw),
        [n, r] = carKS[s];
      return [c.x + t * r - e * n, c.y + 0.42, c.z + e * r + t * n];
    };
var carQ = (c) => {
      let t = Math.sin(c.yaw),
        e = Math.cos(c.yaw);
      c.q || (c.q = [-1.25, 0, 1.25].map((n) => ({ o: n, car: c.i })));
      for (let n of c.q) {
        let s = c.x + t * n.o,
          r = c.z + e * n.o;
        ((n.x0 = s - 0.85), (n.x1 = s + 0.85), (n.z0 = r - 0.85), (n.z1 = r + 0.85), (n.y0 = c.y), (n.y1 = c.y + 1));
      }
      return c.q;
    };
var carL = (c, x, z) => {
      let t = Math.sin(c.yaw),
        e = Math.cos(c.yaw),
        n = x - c.x,
        s = z - c.z;
      return [-e * n + t * s, t * n + e * s];
    };
function carSim(c, t, dt, v) {
    let K = carK[c.k],
      n = Math.max(1, Math.ceil(dt / 0.017)),
      e = dt / n;
    c.bp = 0;
    let hitAt = (x, y, z, w, p) => {
      let s = Math.sin(w),
        o = Math.cos(w);
      for (let q of [1.4, 0, -1.4]) {
        let X = x + s * q,
          Z = z + o * q,
          Y = y + p * (q + Math.sign(q) * 0.8) + 1.02;
        if (v.hit(X - 0.8, Y, Z - 0.8, X + 0.8, Y + 0.42, Z + 0.8)) return 1;
      }
      return 0;
    };
    for (let i = 0; i < n; i++) {
      let m = v.M[St(c.x | 0, 0, 511) + (St(c.z | 0, 0, 511) << 9)],
        w = c.y < v.wl - 0.3,
        top = K.v * (m == 2 || m == 1 || m == 18 || c.y > v.hy(c.x, c.z) + 0.4 ? 1 : c.k == 2 ? 0.9 : 0.74) * (w ? 0.3 : 1),
        go2 = c.f > 0,
        f = t.f;
      if (f > 0.05 && (go2 || c.v < 0)) c.v += K.a * f * e * (c.v < 0 ? 2.4 : Math.max(0, 1.15 - c.v / top));
      else if (f < -0.05) c.v += (c.v > 0 ? 26 : go2 && c.v > -7.5 ? 9 : 0) * f * e;
      else c.v -= Math.sign(c.v) * Math.min(Math.abs(c.v), 3.4 * e);
      c.v > top && (c.v -= (c.v - top) * 2.4 * e);
      t.br && (c.v -= Math.sign(c.v) * Math.min(Math.abs(c.v), 30 * e));
      c.s += (t.r - c.s) * Math.min(1, 8 * e);
      let a = Math.abs(c.v),
        y = c.yaw - c.s * 2.15 * Math.min(1, a / 6) * (1 - 0.42 * Math.min(1, a / 28)) * Math.sign(c.v) * (t.br && a > 5 ? 1.5 : 1) * e;
      hitAt(c.x, c.y, c.z, y, c.p) || (c.yaw = y);
      let s = Math.sin(c.yaw),
        o = Math.cos(c.yaw),
        X = c.x + s * c.v * e,
        Z = c.z + o * c.v * e;
      if (!hitAt(X, c.y, Z, c.yaw, c.p)) ((c.x = X), (c.z = Z));
      else {
        let sx = Math.abs(s) > 0.35 && !hitAt(X, c.y, c.z, c.yaw, c.p),
          sz = Math.abs(o) > 0.35 && !hitAt(c.x, c.y, Z, c.yaw, c.p);
        if (sx || sz) (sx ? (c.x = X) : (c.z = Z), (c.v *= 1 - 2.2 * e));
        else ((c.bp = Math.max(c.bp, a)), (c.v *= -0.28), Math.abs(c.v) < 0.6 && (c.v = 0));
      }
      ((c.x = St(c.x, 3, 509)), (c.z = St(c.z, 3, 509)));
      let h = (a, b) => v.floor(c.x + s * b - o * a, c.y + 1.4, c.z + o * b + s * a),
        fl = h(-0.8, 1.35),
        fr = h(0.8, 1.35),
        bl = h(-0.8, -1.35),
        br = h(0.8, -1.35),
        F = Math.max(fl, fr),
        B = Math.max(bl, br),
        G = (F + B) / 2;
      if (c.y > G + 0.12) ((c.vy -= 22 * e), (c.y = Math.max(G, c.y + c.vy * e)), c.y <= G + 0.001 && (c.vy = 0));
      else ((c.y += (G - c.y) * Math.min(1, 15 * e)), (c.vy = 0));
      ((c.p += (St((F - B) / 2.7, -0.7, 0.7) - c.p) * Math.min(1, 9 * e)), (c.r += (St((fr + br - fl - bl) / 3.2, -0.5, 0.5) - c.r) * Math.min(1, 9 * e)));
    }
  }
Object.assign(Gc.prototype, {
    carInit() {
      ((this.cars = this.v.cars.map((c, i) => ({ i, x: c[0], y: c[1], z: c[2], yaw: c[3], k: c[4], v: 0, hp: carK[c[4]].hp, f: 50, st: Array(carK[c[4]].s).fill(null), dead: 0, d: 0 }))),
        (this.pmp = this.v.pumps.map((p) => ({ x: p[0], y: p[1], z: p[2], hp: 70, at: 0 }))),
        (this.cuT = 0));
      for (let c of this.cars) this.v.dyn.push(...carQ(c));
    },
    carR(c) {
      return [c.i, oe(c.x), oe(c.y), oe(c.z), Math.round(c.yaw * 1e3) / 1e3, oe(c.v), Math.round(c.f * 10) / 10, Math.ceil(c.hp)];
    },
    carS(c) {
      this.all({ t: "cst", i: c.i, s: c.st });
    },
    carIn(t, i) {
      let c = this.cars && this.cars[i];
      if (!c || c.dead || !t.al || t.inp || t.sky || t.car != null || Math.hypot(c.x - t.x, c.z - t.z) > 4.6 || Math.abs(c.y - t.y) > 2.5) return;
      let s = c.st.indexOf(null);
      if (s < 0) return void this.send(t.id, { t: "say", s: 1 });
      ((c.st[s] = t.id), (t.car = i), (t.seat = s), s || ((c.mt = this.T), (c.v = 0), Object.assign(c, { s: 0, p: 0, r: 0, vy: 0 })));
      this.carS(c);
    },
    carOut(t, e) {
      let c = this.cars && this.cars[t.car];
      if (t.car == null) return;
      t.car = null;
      if (!c) return;
      ((c.st[t.seat] = null), t.seat || ((c.v = 0), (c.d = 1)));
      let n = null;
      for (let [s, r] of [[-1.9, 0], [1.9, 0], [-1.9, -1.5], [1.9, -1.5], [0, -3.2], [0, 3.2]]) {
        let a = Math.sin(c.yaw),
          o = Math.cos(c.yaw),
          l = c.x + a * r - o * s,
          h = c.z + o * r + a * s,
          u = this.v.floor(l, c.y + 1.6, h);
        if (Math.abs(u - c.y) < 2.5 && !this.v.hit(l - 0.35, u + 0.02, h - 0.35, l + 0.35, u + 1.85, h + 0.35)) {
          n = [l, u + 0.02, h];
          break;
        }
      }
      n = n || [c.x, c.y + 1.1, c.z];
      (([t.x, t.y, t.z] = n), Object.assign(t, { hs: [], yq: [], airT: 0, inT: 0, lg: null, mt: this.T, tg: this.T + 0.6, db: Ja.buf, ub: 14 }));
      (this.carS(c), e || t.bot || this.send(t.id, { t: "cxo", x: oe(n[0]), y: oe(n[1]) + 0.01, z: oe(n[2]) }));
    },
    carDr(t, e) {
      let c = this.cars && this.cars[t.car],
        n = e.a;
      if (!c || t.seat || !Array.isArray(n) || n.length < 5 || !n.every(Number.isFinite)) return;
      let s = St(this.T - (c.mt || 0), 0, 1),
        r = carK[c.k].v;
      c.mt = this.T;
      c.bd = Math.min(r * 1.2, (c.bd ?? 6) + s * (r + 5));
      let a = Math.hypot(n[0] - c.x, n[2] - c.z);
      // Işınlanan ya da duvara giren araba eski yerine çekilir
      if (a > c.bd + 1.5 || n[1] - c.y > 3 + 14 * s || this.v.g(Math.floor(n[0] * 2), Math.floor((n[1] + 1.4) * 2), Math.floor(n[2] * 2))) return void this.send(t.id, { t: "cbk", a: this.carR(c) });
      c.bd -= a;
      ((c.x = St(n[0], 2, 510)), (c.y = St(n[1], 0, 90)), (c.z = St(n[2], 2, 510)), (c.yaw = n[3] % 6.2832), (c.v = St(n[4], -9, r * 1.1)), (c.d = 1), carQ(c));
      n[5] > 9 && this.carHit(c, (n[5] - 8) * 7, null);
    },
    carHit(c, e, n) {
      if (c.dead || this.phase != "play") return;
      ((c.hp -= e), (c.d = 1), n && (c.by = n.id));
      if (c.hp > 0) return;
      ((c.dead = 1), (this.v.dyn = this.v.dyn.filter((s) => s.car !== c.i)));
      let s = c.st.map((r) => r && this.P.get(r)).filter(Boolean),
        r = this.P.get(c.by) || null;
      for (let a of s) this.carOut(a);
      this.all({ t: "cb", i: c.i });
      for (let a of s) a.al && this.hurt(a, 85, r && r !== a ? r : null, -5);
      this.splash(c.x, c.y + 0.8, c.z, r, this.splW());
    },
    splW() {
      return this.sw_ ?? (this.sw_ = Lt.find((t) => t.spl && !t.fall)?.id ?? Lt.find((t) => t.spl).id);
    },
    pmpHit(p, e, n) {
      if (p.at > this.T || this.phase != "play") return;
      if ((p.hp -= e) > 0) return;
      ((p.at = this.T + 60), (p.hp = 70), this.all({ t: "pmp", i: this.pmp.indexOf(p), on: 0 }), this.splash(p.x, p.y + 0.3, p.z, n, this.splW()));
    },
    // Mermi uçlarının arabaya ya da pompaya gelip gelmediği
    carShot(t, e, n) {
      if (!this.cars || !Array.isArray(e)) return;
      for (let s = 0; s + 2 < e.length && s < 48; s += 4) {
        let [r, a, o] = [+e[s], +e[s + 1], +e[s + 2]];
        for (let c of this.cars) {
          if (c.dead || Math.abs(c.x - r) > 3 || Math.abs(c.z - o) > 3) continue;
          let l = carL(c, r, o);
          if (Math.abs(l[0]) < 1.3 && Math.abs(l[1]) < 2.4 && a > c.y - 0.3 && a < c.y + 1.3) {
            this.carHit(c, n.dmg, t);
            break;
          }
        }
        for (let p of this.pmp) Math.hypot(p.x - r, p.z - o) < 0.95 && Math.abs(p.y + 0.3 - a) < 1.6 && this.pmpHit(p, n.dmg, t);
      }
    },
    carSpl(t, e, n, s, r) {
      if (!this.cars) return;
      let a = Lt[r];
      for (let c of this.cars) {
        let o = Math.hypot(c.x - t, c.y + 0.5 - e, c.z - n);
        c.dead || o > a.spl + 1.6 || this.carHit(c, a.dmg * 1.7 * (1 - (0.6 * o) / (a.spl + 1.6)), s);
      }
      for (let p of this.pmp) Math.hypot(p.x - t, p.y - e, p.z - n) < a.spl && this.pmpHit(p, a.dmg, s);
    },
    // Bot uzaktaki bölgeye arabayla gider: hedefe döner, önü kapalıysa boş tarafa kırar, sıkışırsa geri çıkar
    carBot(c, b, t) {
      let e = b.ai.dr || (b.ai.dr = { x: this.zone.tx, z: this.zone.tz, rv: 0, st: 0, n: 0, ck: 0 }),
        n = this.T,
        s = Ji(c.yaw, Math.atan2(e.x - c.x, e.z - c.z)),
        r = (o, l) => {
          let u = this.v.ray(c.x, c.y + 1.35, c.z, Math.sin(c.yaw + o), 0.02, Math.cos(c.yaw + o), l);
          return u ? u.t : l;
        },
        a = 5 + Math.abs(c.v) * 0.8,
        f = Math.abs(s) > 0.8 && c.v > 7 ? -0.6 : c.v > 15 ? 0.2 : 1,
        o = St(-s * 2, -1, 1);
      if (n > e.ck) {
        e.ck = n + 0.12;
        e.o = null;
        if (r(0, a) < a || r(0.22, a * 0.8) < a * 0.8 || r(-0.22, a * 0.8) < a * 0.8) ((e.o = r(0.6, a) > r(-0.6, a) ? -1 : 1), (e.b = c.v > 9));
        // Yakında düşman gören bot iner
        for (let l of this.P.values()) if (l !== b && l.al && l.car == null && !l.sky && !l.inp && Math.hypot(l.x - c.x, l.z - c.z) < 24 && ve() < 0.25 && this.v.los([c.x, c.y + 1.6, c.z], [l.x, l.y + 1.4, l.z])) e.end = 1;
      }
      e.o != null && ((o = e.o), e.b && (f = -0.7));
      e.rv > n && ((f = -1), (o = e.n % 2 ? 1 : -1));
      (carSim(c, { f, r: o, br: 0 }, t, this.v), carQ(c), (c.mt = n), (c.d = 1), c.bp > 9 && this.carHit(c, (c.bp - 8) * 5, null));
      if (c.dead) return;
      Math.abs(c.v) < 1 && e.rv < n ? (e.st += t) : (e.st = Math.max(0, e.st - t));
      e.st > 1 && ((e.st = 0), (e.rv = n + 1.2), e.n++);
      if (e.end || e.n > 4 || c.f <= 0 || Math.hypot(e.x - c.x, e.z - c.z) < 20) ((b.ai.dr = null), (b.ai.nc = n + (e.n > 4 ? 70 : 25)), (b.ai.path = null), (b.ai.np = 0), this.carOut(b));
    },
    // Uzun yolu olan bot yakındaki boş arabaya yürür ya da biner
    carPick(t, e) {
      let n = t.ai;
      if (!this.cars || (n.sqL && (!n.sqL.bot || n.sqL.num < t.num)) || this.T < (n.nc || 0) || n.see || Math.hypot(e[0] - t.x, e[2] - t.z) < 85) return null;
      let s = 0,
        r = null,
        a = 34;
      for (let c of this.cars) {
        c.st[0] && String(c.st[0])[0] == "b" && s++;
        let o = Math.hypot(c.x - t.x, c.z - t.z);
        !c.dead && !c.st[0] && c.f > 15 && Math.abs(c.y - t.y) < 6 && o < a && ((a = o), (r = c));
      }
      if (!r || s > 5) return null;
      if (a < 4.4) {
        n.dr = { x: e[0], z: e[2], rv: 0, st: 0, n: 0, ck: 0 };
        return (this.carIn(t, r.i), t.car == null && ((n.nc = this.T + 20), (n.dr = null)), null);
      }
      return [r.x, r.y, r.z];
    },
    carTick(t) {
      if (!this.cars) return;
      for (let c of this.cars) {
        if (c.dead) continue;
        let e = c.st[0] && this.P.get(c.st[0]),
          n = Math.abs(c.v);
        if (e && e.bot) (this.carBot(c, e, t), (n = Math.abs(c.v)));
        if (e) {
          this.T - (c.mt || 0) > 1.2 && c.v && ((c.v = 0), (c.d = 1));
          c.f > 0 && ((c.f = Math.max(0, c.f - 1.11 * t * (0.06 + (0.94 * n) / carK[c.k].v))), (c.d = 1));
        }
        if (n < 5 && c.f < 100) {
          let s = this.v.zones.findIndex((r) => c.x > r[0] && c.x < r[3] && c.z > r[2] && c.z < r[4] && Math.abs(c.y - r[1]) < 1.5);
          s >= 0 && (!(this.pmp[s * 2].at > this.T) || !(this.pmp[s * 2 + 1].at > this.T)) && ((c.f = Math.min(100, c.f + 10 * t)), (c.d = 1));
        }
        for (let s = 0; s < c.st.length; s++) {
          let r = c.st[s] && this.P.get(c.st[s]);
          r ? (([r.x, r.y, r.z] = carP(c, s)), (r.ts = 0), (r.h = 1.3), s || (r.yaw = c.yaw)) : c.st[s] && ((c.st[s] = null), this.carS(c));
        }
        // Çarpma
        if (n > 6 && this.phase == "play")
          for (let s of this.P.values()) {
            if (!s.al || s.car != null || s.inp || s.sky || Math.abs(s.x - c.x) > 3.4 || Math.abs(s.z - c.z) > 3.4 || s.y > c.y + 1 || s.y < c.y - 1.6 || (s.cT || 0) > this.T) continue;
            let r = carL(c, s.x, s.z);
            if (Math.abs(r[0]) > 1.3 || Math.abs(r[1]) > 2.7) continue;
            s.cT = this.T + 0.9;
            s.bot && ((s.vx += Math.sin(c.yaw) * c.v * 0.8), (s.vz += Math.cos(c.yaw) * c.v * 0.8), (s.vy = 5), (s.gr = 0));
            s.bot || this.send(s.id, { t: "psh", x: oe(Math.sin(c.yaw) * c.v * 0.8), z: oe(Math.cos(c.yaw) * c.v * 0.8) });
            s.tg = this.T + 0.8;
            this.hurt(s, n * 4.2, e || null, -5);
          }
      }
      for (let p of this.pmp) p.at && p.at < this.T && ((p.at = 0), this.all({ t: "pmp", i: this.pmp.indexOf(p), on: 1 }));
      if ((this.cuT += t) > 0.062) {
        this.cuT = 0;
        let e = [];
        for (let c of this.cars) c.d && !c.dead && (e.push(this.carR(c)), (c.d = 0));
        e.length && this.all({ t: "cu", a: e });
      }
    },
  });
Object.assign(Gc.prototype, {
    // Şimdi giren maçın bitmesini mi bekler
    bek() {
      return this.M.br && this.phase == "play" && this.T - this.t0 > (this.M.bb ? 150 : 12) ? 1 : 0;
    },
    // Takım boyu: 0 tek, 2 ya da 4
    sqN() {
      return this.M.bb && (this.o.sq == 2 || this.o.sq == 4) ? this.o.sq : 0;
    },
    mate(t, e) {
      return t !== e && !!this.sqN() && t.team == e.team;
    },
    sqAll(t) {
      return [...this.P.values()].filter((e) => e.team == t);
    },
    // Ayakta: yaşıyor ve yere düşmemiş
    sqUp(t) {
      return this.sqAll(t).filter((e) => e.al && !e.down);
    },
    sqClr(t) {
      ((t.down = 0), (t.rvv = null), (t.dhp = 0), (t.dwBy = null));
    },
    sqLead(t) {
      let e = this.sqAll(t.team).filter((n) => n !== t && n.al);
      return e.find((n) => !n.bot && !n.down) || e.find((n) => !n.bot) || e.filter((n) => !n.down && n.num < t.num).sort((n, s) => n.num - s.num)[0] || null;
    },
    // Önce partiler, sonra önceki maçın takımları, sonra yeni gelenler; kalan yerleri botlar doldurur
    sqAssign() {
      let N = this.sqN(),
        H2 = this.humans(),
        B = [...this.P.values()].filter((t) => t.bot),
        G = [],
        m = new Map();
      for (let t of H2) {
        let e = t.pty ? "p" + t.pty : t.sqk != null ? "s" + t.sqk : "x";
        m.has(e) || m.set(e, []);
        m.get(e).push(t);
      }
      let x = m.get("x") || [];
      m.delete("x");
      for (let t of m.values()) for (let e = 0; e < t.length; e += N) G.push(t.slice(e, e + N));
      for (let t of x) {
        let e = G.find((n) => n.length < N);
        e ? e.push(t) : G.push([t]);
      }
      // Bot yoksa herkes aynı takımda kalmasın
      if (!this.o.bots && G.length < 2) {
        let t = G[0] || [];
        G = t.length > 1 ? [t.filter((e, n) => n % 2 == 0), t.filter((e, n) => n % 2)] : [t, []];
      }
      for (let t of B) {
        let e = this.o.bots ? G.find((n) => n.length < N) : G.filter((n) => n.length < N).sort((n, s) => n.length - s.length)[0];
        e ? e.push(t) : G.push([t]);
      }
      G.forEach((t, e) => t.forEach((n) => ((n.team = e), (n.sqk = e))));
    },
    // Maça sonradan giren: arkadaşının takımına, yoksa insan bulunan boş yerli takıma; dolu takımdan bir bot çıkar
    sqPick(t) {
      let N = this.sqN(),
        c = new Map();
      for (let e of this.P.values()) {
        if (e === t) continue;
        let n = c.get(e.team) || c.set(e.team, { n: 0, h: 0, p: 0 }).get(e.team);
        (n.n++, e.bot || n.h++, t.pty && e.pty == t.pty && (n.p = 1));
      }
      let e = [...c.entries()];
      if (!e.length) return 0;
      if (t.bot) {
        let n = e.filter((s) => s[1].n < N).sort((s, r) => r[1].h - s[1].h || s[1].n - r[1].n)[0];
        return n ? n[0] : Math.max(...e.map((s) => s[0])) + 1;
      }
      let n = e.filter((s) => s[1].h < N);
      // Kopup dönen oyuncu eski takımına girer
      if (t.sqk != null && n.some((s) => s[0] == t.sqk)) return t.sqk;
      if (!this.o.bots) {
        if (e.length < 2) return e[0][0] + 1;
        n.sort((s, r) => r[1].p - s[1].p || s[1].h - r[1].h);
        return n.length ? n[0][0] : Math.max(...e.map((s) => s[0])) + 1;
      }
      n = n.sort((s, r) => r[1].p - s[1].p || r[1].h - s[1].h)[0];
      return n ? n[0] : Math.max(...e.map((s) => s[0])) + 1;
    },
    sqBot(t) {
      return this.sqAll(this.sqW).find((n) => n.bot);
    },
    sqJoin(t) {
      let e = t.bot ? this.sqPick(t) : (this.sqW ?? this.sqPick(t));
      ((t.team = e), (t.sqk = e));
      if (t.bot) return;
      this.sqW = null;
      let n = this.sqAll(e);
      if (n.length > this.sqN()) {
        let s = n.find((r) => r.bot);
        s && (s.car != null && this.carOut(s, 1), this.P.delete(s.id), this.all({ t: "left", id: s.id }));
      }
    },
    // Bekleme adasında takım değiştirme: önce insanların olduğu takımlar, sonra yalnız botlu bir takım
    sqSwap(t) {
      if (!this.sqN() || this.phase != "warm" || this.T - (t.sqT || -9) < 0.6) return;
      t.sqT = this.T;
      let e = new Map();
      for (let r of this.P.values()) {
        let a = e.get(r.team) || e.set(r.team, { b: null, h: 0, n: 0 }).get(r.team);
        (a.n++, r.bot ? (a.b = r) : r !== t && a.h++);
      }
      let n = [...e.entries()].filter((r) => r[0] != t.team && (r[1].b || r[1].n < this.sqN())),
        s = n.filter((r) => r[1].h).sort((r, a) => r[0] - a[0]);
      s = s.find((r) => r[0] > t.team) || (e.get(t.team).h ? n.find((r) => !r[1].h) : s[0]);
      if (!s) return;
      let r = t.team;
      (s[1].b && (s[1].b.team = r), (t.team = s[0]), (t.sqk = s[0]));
    },
    // Can bitince: takımda ayakta biri varsa ölmez, yere düşer
    bgDown(t, e, n) {
      if (!this.sqN() || t.down || this.phase != "play" || t.inp || t.sky) return 0;
      if (!this.sqUp(t.team).some((s) => s !== t)) return 0;
      t.car != null && this.carOut(t);
      ((t.down = 1), (t.hp = t.dhp = 100), (t.rvv = null), (t.dwBy = e && e !== t ? e.id : null), (t.dwW = n), (t.pw = 0), (t.h = Om));
      this.all({ t: "dwn", id: t.id, a: t.dwBy, w: n, on: 1 });
      return 1;
    },
    sqRev(t, e) {
      let n = this.P.get(e);
      if (!n || !n.al || !n.down || !t.al || t.down || t.car != null || !this.mate(t, n) || Math.hypot(t.x - n.x, t.z - n.z) > 3.3 || Math.abs(t.y - n.y) > 2) return;
      if (n.rvv && n.rvv != t.id && this.P.get(n.rvv)) return;
      ((n.rvv = t.id), (n.rvE = this.T + 4.5));
      for (let s of [t, n]) s.bot || this.send(s.id, { t: "rvp", id: n.id, by: t.id, d: 4.5 });
    },
    sqTick(t) {
      if (!this.sqN() || this.phase != "play") return;
      for (let e of [...this.P.values()]) {
        if (!e.al || !e.down) continue;
        let n = e.rvv && this.P.get(e.rvv);
        if (e.rvv && (!n || !n.al || n.down || Math.hypot(n.x - e.x, n.z - e.z) > 3.6 || Math.abs(n.y - e.y) > 2.2)) {
          for (let s of [n, e]) s && !s.bot && this.send(s.id, { t: "rvp", id: e.id, by: e.rvv, d: 0 });
          e.rvv = n = null;
        }
        if (n && this.T >= e.rvE) {
          (this.sqClr(e), (e.hp = 40), (e.lh = this.T), (e.prot = this.T + 1));
          (this.all({ t: "dwn", id: e.id, by: n.id, on: 0 }), n.bot || this.send(n.id, { t: "rvp", id: e.id, by: n.id, d: 0 }));
          continue;
        }
        // Kendiliğinden iyileşmez; kaldırılmazsa 36 saniyede ölür
        e.dhp = Math.min(e.dhp, e.hp) - (n ? 0 : 2.8 * t);
        e.hp = e.dhp;
        e.hp <= 0 && this.kill(e, this.P.get(e.dwBy) || null, e.dwW ?? -2);
      }
    },
    // Biri kesin ölünce: ayakta kimse yoksa yerdekiler de ölür, takım elenir ve sırası belli olur
    sqOut(t) {
      let e = this.sqAll(t.team),
        n = (s) => s.al || (s.at > 0 && s.at < 1e8);
      if (t.at < 1e8) t.bot || this.send(t.id, { t: "bgr" });
      if (e.some(n)) {
        t.at < 1e8 || t.bot || this.send(t.id, { t: "outs" });
        if (!e.some((s) => s.al && !s.down)) for (let s of e) s.al && s.down && this.kill(s, this.P.get(s.dwBy) || null, s.dwW ?? -2);
        return;
      }
      let s = new Set([...this.P.values()].filter(n).map((r) => r.team)).size + 1;
      for (let r of e) ((r.rank = s), r.bot || this.send(r.id, { t: "out", r: s }));
    },
    // Takım botu: arkadaşını kaldırır, liderinin arabasına biner, yanından ayrılmaz
    sqBt(t, e) {
      let n = this.T,
        s = t.ai;
      if (t.down) {
        let r = this.sqUp(t.team).sort((l, c) => Math.hypot(l.x - t.x, l.z - t.z) - Math.hypot(c.x - t.x, c.z - t.z))[0],
          a = r ? Math.atan2(r.x - t.x, r.z - t.z) : t.yaw,
          o = r && !t.rvv && Math.hypot(r.x - t.x, r.z - t.z) > 2;
        ((t.yaw = a), Hc(t, { f: o ? 1 : 0, r: 0, yaw: a, pit: 0, jump: 0, crouch: 1, dash: 0, slow: 0.3 }, e, this.v));
        return 1;
      }
      if (n > (s.sqT || 0)) {
        s.sqT = n + 0.4;
        s.sqL = this.sqLead(t);
        s.sqD = null;
        let r = 45;
        for (let a of this.sqAll(t.team)) {
          if (a === t || !a.al || !a.down || (a.rvv && a.rvv != t.id)) continue;
          let o = Math.hypot(a.x - t.x, a.z - t.z) + Math.abs(a.y - t.y) * 3;
          o < r && ((r = o), (s.sqD = a));
        }
        let a = s.sqL;
        if (a && a.car != null && t.car == null && this.cars) {
          let o = this.cars[a.car];
          o && Math.abs(o.v) < 5 && Math.hypot(o.x - t.x, o.z - t.z) < 9 && o.st.includes(null) && this.carIn(t, a.car);
        }
        t.car != null && t.seat && (!a || a.car !== t.car) && this.carOut(t);
      }
      let r = s.sqD;
      if (r && r.al && r.down && t.car == null && Math.hypot(r.x - t.x, r.z - t.z) < 2.1 && Math.abs(r.y - t.y) < 1.6) {
        r.rvv || this.sqRev(t, r.id);
        if (r.rvv == t.id) {
          ((t.yaw = Math.atan2(r.x - t.x, r.z - t.z)), Hc(t, { f: 0, r: 0, yaw: t.yaw, pit: 0, jump: 0, crouch: 1, dash: 0, slow: 0.3 }, e, this.v));
          return 1;
        }
      }
      return 0;
    },
    sqGoal(t) {
      let e = t.ai,
        n = e.sqD;
      if (n && n.al && n.down && !(e.see && Math.hypot(n.x - t.x, n.z - t.z) > 14)) return [n.x, n.y, n.z];
      let s = e.sqL;
      if (!s || !s.al || s.inp || s.sky) return null;
      let r = Math.hypot(s.x - t.x, s.z - t.z);
      if (r < (s.bot ? 26 : t.sp ? 13 : 24)) return null;
      return [s.x + (ve() - 0.5) * 5, s.y, s.z + (ve() - 0.5) * 5];
    },
    // Uçakta: insan lider atlayınca botları da atlar; botlu takımlar birlikte iner
    sqPlane() {
      if (!this.sqN()) return;
      for (let t of this.P.values()) {
        if (!t.bot || !t.inp) continue;
        let e = this.sqLead(t);
        if (!e) continue;
        e.bot ? ((t.ai.jt = e.ai.jt + 0.15 + ve() * 0.3), (t.ai.tg = [e.ai.tg[0] + (ve() - 0.5) * 16, e.ai.tg[1] + (ve() - 0.5) * 16])) : ((t.ai.jt = 1e9), (t.ai.fl = e.id));
      }
    },
    sqJmp(t) {
      for (let e of this.sqAll(t.team)) e.bot && e.inp && e.ai.fl == t.id && (e.ai.jt = this.T + 0.3 + ve() * 0.9);
    },
    sqSky(t) {
      let e = t.ai.fl && this.P.get(t.ai.fl);
      if (!e || !e.al || e.inp) return;
      let n = t.num * 2.4;
      t.ai.tg = [e.x + Math.sin(n) * 6, e.z + Math.cos(n) * 6];
    },
    sqPing(t, e) {
      if (![e.x, e.y, e.z].every(Number.isFinite) || this.T - (t.pgT || -9) < 0.4) return;
      t.pgT = this.T;
      for (let n of this.humans()) (n === t || this.mate(t, n)) && this.send(n.id, { t: "png", id: t.id, x: oe(St(e.x, 0, 512)), y: oe(St(e.y, 0, 100)), z: oe(St(e.z, 0, 512)) });
    },
  });
var Zm = [
    {
      top: 5086176,
      mid: 11130095,
      hor: 15266290,
      sun: [0.5, 0.72, 0.35],
      sc: 16773590,
      si: 2.6,
      sky: 10470378,
      si2: 1.15,
      lamp: 1,
      fog: 13624302,
      fd: 0.0055,
      gnd: 4030373,
      water: 1,
    },
    {
      top: 4161488,
      mid: 10274798,
      hor: 16771529,
      sun: [-0.55, 0.6, 0.45],
      sc: 16769968,
      si: 2.8,
      sky: 11124712,
      si2: 1.1,
      lamp: 1.1,
      fog: 15129803,
      fd: 0.005,
      gnd: 8165978,
    },
    {
      top: 5935049,
      mid: 15320986,
      hor: 16767392,
      sun: [0.7, 0.42, -0.4],
      sc: 16764816,
      si: 3,
      sky: 13219e3,
      si2: 1.05,
      lamp: 1.2,
      fog: 15781791,
      fd: 0.006,
      gnd: 14729094,
    },
    {
      top: 461340,
      mid: 1776712,
      hor: 5909106,
      sun: [-0.4, 0.75, -0.5],
      sc: 9414399,
      si: 0.75,
      sky: 4016783,
      si2: 0.75,
      lamp: 2.1,
      fog: 2038852,
      fd: 0.009,
      gnd: 921892,
      night: 1,
    },
    {
      top: 4887772,
      mid: 11458798,
      hor: 15791338,
      sun: [0.45, 0.68, 0.5],
      sc: 16773328,
      si: 2.7,
      sky: 10864874,
      si2: 1.15,
      lamp: 1.1,
      fog: 13887212,
      fd: 0.0075,
      gnd: 7051858,
    },
  ];
var eM = [
    { c: [16777215, 14150911], v: [0.5, -0.05, 0.3], s: 0.06, n: 650, a: 0.6 },
    { c: [16757711, 16773365], v: [0.35, -0.55, 0.2], s: 0.13, n: 650, a: 0.95 },
    { c: [16769702, 15318392], v: [1.5, -0.04, 0.5], s: 0.08, n: 900, a: 0.7 },
    { c: [5235711, 16736208], v: [0.08, 0.32, 0.05], s: 0.085, n: 700, a: 1, g: 2.4 },
    { c: [10474330, 15778382], v: [0.45, -0.6, 0.25], s: 0.15, n: 650, a: 0.95 },
  ];
var e0 = [
      (i) => ({
        skin: "#e0a577",
        head: (t, e, n) =>
          n == "t" || e > 6 || (n == "b" && e > 1) || ((n == "l" || n == "r") && e > 4)
            ? (t + e) % 3
              ? "#a8452a"
              : "#c25a36"
            : n == "f" && e == 4 && (t == 1 || t == 2 || t == 5 || t == 6)
              ? t % 3 == 1
                ? "#ffffff"
                : "#26323f"
              : n == "f" && e == 1 && t > 2 && t < 6
                ? "#a5583f"
                : "#e0a577",
        body: (t, e, n) =>
          ((n == "f" || n == "b") && (t == 1 || t == 6) && e > 5) || e < 6
            ? n == "f" && e == 6 && (t == 1 || t == 6)
              ? "#ffd447"
              : "#3c5f8f"
            : i,
        arm: (t, e) => (e < 3 ? "#8a5a38" : e < 5 ? "#e0a577" : i),
        leg: (t, e) => (e < 3 ? "#5a3a22" : "#3c5f8f"),
        ex: (t) =>
          t
            .head(-4.5, 5, 3.6, 9, 1.2, 1, "#4a3322")
            .head(-3.4, 4.6, 4.2, 2.6, 2, 0.6, "#8fe0ff")
            .head(0.8, 4.6, 4.2, 2.6, 2, 0.6, "#8fe0ff"),
      }),
      (i) => ({
        skin: "#9fb0ba",
        head: (t, e, n) =>
          n == "f" && e > 2 && e < 6 && t > 0 && t < 7
            ? t > 2 && t < 5
              ? "#ffce4a"
              : "#202a33"
            : n == "f" && e == 1 && t % 2
              ? "#39464f"
              : e == 0 || e == 7
                ? "#70818c"
                : "#b9c7cf",
        body: (t, e, n) =>
          n == "f" && t > 1 && t < 6 && e > 3 && e < 8
            ? e == 7
              ? "#202a33"
              : (t + e) % 2
                ? "#ff6a52"
                : "#6dffa8"
            : e == 0 || e == 9
              ? "#70818c"
              : e == 2
                ? i
                : "#a9b8c1",
        arm: (t, e) => (e < 3 ? "#4b5a64" : e == 7 || e == 8 ? i : e % 2 ? "#95a5af" : "#b3c1c9"),
        leg: (t, e) => (e < 3 ? "#4b5a64" : e % 3 ? "#a9b8c1" : "#7d8e99"),
        ex: (t) =>
          t
            .head(-0.5, 8, -0.5, 1, 3, 1, "#70818c")
            .head(-1, 11, -1, 2, 2, 2, i)
            .head(-5, 2, -1.5, 1, 4, 3, "#70818c")
            .head(4, 2, -1.5, 1, 4, 3, "#70818c"),
      }),
      (i) => ({
        skin: "#3f9a52",
        head: (t, e, n) =>
          n == "f" && (e == 4 || e == 5) && (t == 1 || t == 6)
            ? "#17301c"
            : n == "f" && e == 2 && t > 1 && t < 6
              ? t == 2 || t == 5
                ? "#2c6f3a"
                : "#17301c"
              : t % 3 == 1 && e % 3 == 0
                ? "#f3f1c9"
                : t % 3 == 0
                  ? "#348546"
                  : "#49ad5e",
        body: (t, e, n) =>
          e > 3 && e < 6
            ? (t + e) % 2
              ? i
              : "#ffe9a8"
            : t % 3 == 1 && e % 3 == 0
              ? "#f3f1c9"
              : t % 3 == 0
                ? "#348546"
                : "#49ad5e",
        arm: (t, e) => (t % 3 == 1 && e % 3 == 0 ? "#f3f1c9" : "#43a357"),
        leg: (t, e) => (e < 3 ? "#c06a3a" : e == 3 ? "#d9844f" : t % 3 == 0 ? "#348546" : "#49ad5e"),
        ex: (t) =>
          t
            .head(-1.5, 8, -1.5, 3, 1, 3, "#ff5f93")
            .head(-0.6, 9, -0.6, 1.2, 1, 1.2, "#ffd447")
            .head(4, 1, -1.5, 2.5, 2, 3, "#43a357")
            .head(5, 3, -1.5, 2, 3, 3, "#43a357"),
      }),
      (i) => ({
        skin: "#c9973f",
        head: (t, e, n) =>
          n == "f" && t > 0 && t < 7 && e > 1 && e < 7
            ? t == 1 || t == 6 || e == 2 || e == 6
              ? "#8a5f1e"
              : t + e == 7
                ? "#d9f6ff"
                : "#4fb3cf"
            : (n == "l" || n == "r") && t > 2 && t < 6 && e > 2 && e < 6
              ? "#4fb3cf"
              : e % 4 == 0
                ? "#a87828"
                : "#d3a24a",
        body: (t, e, n) => (e > 7 ? "#a87828" : e < 2 ? "#1f2b33" : t == 0 || t == 7 ? i : "#2d4450"),
        arm: (t, e) => (e < 3 ? "#c9563a" : e == 3 ? "#1f2b33" : e > 7 ? i : "#2d4450"),
        leg: (t, e) => (e < 3 ? "#6b7178" : e == 3 ? "#a87828" : "#2d4450"),
        ex: (t) =>
          t
            .body(-3, 1, -4.6, 2.6, 8, 2.4, i)
            .body(0.4, 1, -4.6, 2.6, 8, 2.4, i)
            .head(-4.6, -0.6, -4.6, 9.2, 1.2, 9.2, "#a87828"),
      }),
      (i) => ({
        skin: "#c98d63",
        head: (t, e, n) =>
          n == "f" && e == 5 && (t == 1 || t == 2 || t == 5 || t == 6)
            ? t % 3 == 1
              ? "#fff"
              : "#231a14"
            : (n == "f" && e == 6 && (t < 3 || t > 4)) ||
                (n == "f" && ((e == 2 && t > 0 && t < 7) || (e == 1 && (t < 2 || t > 5)))) ||
                n == "b" ||
                ((n == "l" || n == "r") && t > 4 && e > 2)
              ? "#3a2417"
              : "#c98d63",
        body: (t, e, n) =>
          n == "f" && e < 7 && t > 0 && t < 7
            ? e == 6
              ? i
              : "#f4f1ea"
            : n == "f" && (t == 2 || t == 5) && e % 2
              ? "#2b2f38"
              : e > 8
                ? i
                : "#e8e4da",
        arm: (t, e) => (e < 2 ? "#c98d63" : e < 4 ? "#f4f1ea" : "#e8e4da"),
        leg: (t, e) => (e < 2 ? "#22252c" : (t + e) % 2 ? "#4a5060" : "#6d7486"),
        ex: (t) =>
          t
            .head(-4.3, 7.4, -4.3, 8.6, 2.2, 8.6, "#f4f1ea")
            .head(-5, 9.6, -5, 10, 4, 10, "#ffffff")
            .head(-1.2, 12.8, -5.6, 4, 2, 4, "#f4f1ea"),
      }),
      (i) => ({
        skin: "#eef5fb",
        head: (t, e, n) =>
          (n == "f" && e == 5 && (t == 2 || t == 5)) ||
          (n == "f" && e == 2 && t > 1 && t < 6 && t != 3) ||
          (n == "f" && e == 1 && t > 2 && t < 5)
            ? "#1c222b"
            : (t * 3 + e) % 7 == 0
              ? "#d5e4f0"
              : "#f2f8fd",
        body: (t, e, n) =>
          e > 7
            ? (t + e) % 3
              ? i
              : "#ffffff"
            : n == "f" && (t == 3 || t == 4) && (e == 5 || e == 2)
              ? "#1c222b"
              : (t * 3 + e) % 7 == 0
                ? "#d5e4f0"
                : "#f2f8fd",
        arm: (t, e) => (e < 3 ? i : (t + e) % 4 ? "#6b4a2e" : "#5a3d26"),
        leg: (t, e) => (e < 3 ? "#c3d7e6" : (t * 3 + e) % 5 == 0 ? "#d5e4f0" : "#f2f8fd"),
        ex: (t) =>
          t
            .head(-0.7, 3, 4, 1.4, 1.2, 3.4, "#ff8a2b")
            .head(-3.6, 8, -3.6, 7.2, 4.5, 7.2, "#5c6b7a")
            .head(-4.6, 7.6, -4.6, 9.2, 0.9, 9.2, "#74879a")
            .body(1.4, 3, 2.2, 2, 6, 1, i),
      }),
      (i) => ({
        skin: "#5a4a78",
        head: (t, e, n) =>
          n == "f" && e > 3 && e < 7 && (t < 3 || t > 4)
            ? (t == 1 || t == 6) && e == 5
              ? "#16111f"
              : "#ffd75a"
            : n == "f" && (t == 3 || t == 4) && e > 1 && e < 4
              ? "#ff9a3d"
              : (t + e * 2) % 4 == 0
                ? "#463864"
                : "#6b5992",
        body: (t, e, n) =>
          n == "f" && t > 1 && t < 6
            ? (t + e) % 2
              ? "#d9cfee"
              : "#b8a9dc"
            : e == 0
              ? i
              : (t + e * 2) % 4 == 0
                ? "#463864"
                : "#5a4a78",
        arm: (t, e) => (e < 2 ? "#ff9a3d" : e > 7 ? i : e % 3 ? "#5a4a78" : "#463864"),
        leg: (t, e) => (e < 3 ? "#ff9a3d" : "#332848"),
        ex: (t) =>
          t
            .head(-4, 8, -1, 2, 2.6, 2, "#463864")
            .head(2, 8, -1, 2, 2.6, 2, "#463864")
            .body(-4.6, -5, -3.2, 9.2, 15, 1, i)
            .body(-5.2, 8, -3.4, 10.4, 2.4, 5.4, "#463864"),
      }),
      (i) => ({
        skin: "#e9edf4",
        head: (t, e, n) =>
          n == "f" && t > 0 && t < 7 && e > 1 && e < 7
            ? e == 6 || (t == 1 && e == 5)
              ? "#ffe6a8"
              : e > 3
                ? "#ff9f4a"
                : "#c94f7c"
            : (n == "l" || n == "r") && t == 4
              ? i
              : e == 0
                ? "#aab4c4"
                : "#f3f6fa",
        body: (t, e, n) =>
          n == "f" && t > 1 && t < 6 && e > 3 && e < 7
            ? e == 5 && t % 2
              ? "#ff5f6d"
              : e == 4 && t % 2 == 0
                ? "#5fe0ff"
                : "#39415a"
            : e == 1
              ? i
              : e > 8
                ? "#c5cedb"
                : "#f3f6fa",
        arm: (t, e) => (e < 3 ? "#39415a" : e == 6 ? i : "#f3f6fa"),
        leg: (t, e) => (e < 3 ? "#39415a" : e == 5 ? i : "#e4e9f1"),
        ex: (t) =>
          t
            .body(-3.4, 0, -5, 6.8, 9, 3, "#aab4c4")
            .body(-2.6, -1.6, -4.6, 1.8, 1.8, 2.2, "#ff9f4a")
            .body(0.8, -1.6, -4.6, 1.8, 1.8, 2.2, "#ff9f4a")
            .head(4.2, 4, -1, 1, 3.6, 1, "#aab4c4"),
      }),
    ];
var n0 = ["#e4573d", "#f2b632", "#ff5f93", "#e8b13d", "#d8433b", "#d8433b", "#7d5cff", "#3f7dff"];
var ae = "#2b3038";
var ti = "#59636f";
var Yr = "#8b97a5";
var ei = "#b5763b";
var _n = "#e94560";
var ts = "#a76bff";
var pn = "#ffcf6b";
var Di = {
      0: [
        [-1, 0, -6, 2, 3.4, 14, ae],
        [-0.6, 1, 8, 1.2, 1.2, 7, ti],
        [-0.8, -5, 1, 1.6, 5, 2.6, pn],
        [-0.7, -4, -5, 1.4, 4, 2.2, ei],
        [-0.8, 0, -12, 1.6, 2.6, 6, ei],
        [-0.3, 3.4, -4, 0.6, 1.2, 6, ti],
        [-1.1, 0.8, -2, 0.2, 1, 7, _n],
        [0.9, 0.8, -2, 0.2, 1, 7, _n],
      ],
      1: [
        [-0.9, 0, -4, 1.8, 2.3, 11, ti],
        [-0.7, -1, -3, 1.4, 1, 8, ae],
        [-0.7, -5, -4, 1.4, 4.6, 2.6, ei],
        [-0.2, 2.3, 5.8, 0.4, 0.7, 0.6, _n],
        [-0.92, 0.5, -3, 1.84, 0.5, 4, pn],
      ],
      2: [
        [-0.5, -0.6, -5, 1, 1.4, 6, ei],
        [-1.2, -0.9, 1, 2.4, 2, 0.7, pn],
        [-0.25, -0.6, 1.7, 0.5, 2, 9, "#dfe7ee"],
        [-0.25, 0.2, 10.7, 0.5, 1.2, 1.6, "#f5fafd"],
      ],
      3: [
        [-2.2, -1, -13, 4.4, 4.4, 24, "#5c7a4b"],
        [-2.8, -1.6, 11, 5.6, 5.6, 3, ae],
        [-2.8, -1.6, -16, 5.6, 5.6, 3, ae],
        [-0.8, -5.6, -2, 1.6, 5, 2.4, ei],
        [-0.8, -5.2, 5, 1.6, 4.4, 2, ae],
        [1.6, 3.2, -1, 1.2, 2, 4, _n],
        [-2.3, -0.2, 2, 4.6, 0.8, 4, pn],
      ],
      4: [
        [-0.9, 0, -8, 1.8, 2.8, 18, "#3d4f7a"],
        [-0.55, 0.9, 10, 1.1, 1.1, 15, ae],
        [-0.9, 0.5, 24, 1.8, 1.9, 2.6, ti],
        [-0.8, -1.2, -16, 1.6, 4, 9, "#3d4f7a"],
        [-0.7, -4.6, -6, 1.4, 4.6, 2.4, ae],
        [-1, 4, -5, 2, 2, 9, ae],
        [-0.75, 4.25, 3.8, 1.5, 1.5, 0.5, "#6fd8ff"],
        [-0.6, 2.8, -2, 1.2, 1.3, 2, ti],
        [-0.7, -3, 1, 1.4, 3, 3, ti],
      ],
      5: [
        [-1.2, 0, -5, 2.4, 3, 9, ae],
        [-1.2, 1, 4, 1.1, 1.3, 12, ti],
        [0.1, 1, 4, 1.1, 1.3, 12, ti],
        [-1.3, -0.6, 6, 2.6, 1.6, 5, ei],
        [-0.9, -1.4, -13, 1.8, 3.8, 8, ei],
        [-0.7, -4, -6, 1.4, 4, 2.2, ei],
        [-1.25, 0.4, -3, 0.1, 1.2, 4, _n],
      ],
      6: [
        [-0.8, 0, -4, 1.6, 2.1, 9, "#c7ced8"],
        [-0.65, -4.6, -4, 1.3, 4.6, 2.4, ae],
        [-0.82, 0.4, -2, 1.64, 0.5, 5, ts],
      ],
      7: [
        [-1, 0, -7, 2, 3, 15, "#57785a"],
        [-0.6, 1, 8, 1.2, 1.2, 9, ae],
        [-0.9, 0.7, 16, 1.8, 1.8, 2, ti],
        [-0.8, -5.4, 0, 1.6, 5.4, 3, ae],
        [-0.7, -4, -6, 1.4, 4, 2.2, ae],
        [-0.8, -0.4, -14, 1.6, 3.2, 8, "#57785a"],
        [-0.5, 3, -4, 1, 1, 9, ti],
        [-0.7, 4, -2, 1.4, 1.5, 2, ae],
        [-0.4, 4.3, -2.1, 0.8, 0.8, 0.2, "#ff6a89"],
      ],
      8: [
        [-2.2, -1.4, -8, 4.4, 4.6, 10, ti],
        [-1.8, -1, 2, 3.6, 3.8, 1.6, ae],
        [-1.5, 1.2, 3.6, 1.1, 1.1, 15, Yr],
        [0.4, 1.2, 3.6, 1.1, 1.1, 15, Yr],
        [-1.5, -0.7, 3.6, 1.1, 1.1, 15, Yr],
        [0.4, -0.7, 3.6, 1.1, 1.1, 15, Yr],
        [-1.9, -1.1, 13, 3.8, 3.8, 1.2, ae],
        [-0.7, -5.6, -7, 1.4, 4.4, 2.4, ae],
        [-1, 3.2, -6, 2, 2.6, 6, ae],
        [2.2, -3, -6, 3, 4, 5, pn],
      ],
      9: [
        [-0.8, 0, -9, 1.6, 2, 20, ei],
        [-8, 0.6, 8, 16, 1, 1.4, "#7a4c28"],
        [-8.6, 0.4, 6, 1.4, 1.2, 2.4, "#7a4c28"],
        [7.2, 0.4, 6, 1.4, 1.2, 2.4, "#7a4c28"],
        [-0.25, 2.1, -2, 0.5, 0.5, 16, "#e9e3cf"],
        [-0.5, 1.9, 14, 1, 0.9, 1.6, _n],
        [-0.7, -4, -6, 1.4, 4, 2.2, ae],
        [-0.8, -1, -14, 1.6, 3.4, 6, ei],
        [-7.6, 1, 5.8, 15.2, 0.2, 0.2, "#f3ead2"],
      ],
      10: [
        [-1, 0, -8, 2, 2.6, 10, ae],
        [-2.4, -1.8, -3, 4.8, 4.8, 6, "#8a5a3a"],
        [-1.6, -0.4, 3, 3.2, 3.2, 11, ti],
        [-1.9, -0.7, 12.6, 3.8, 3.8, 2, ae],
        [-0.7, -5, -7, 1.4, 5, 2.4, ei],
        [-0.8, -0.6, -14, 1.6, 3, 7, ei],
        [-2.5, 0, -1, 5, 1, 2, _n],
      ],
      11: [
        [-1.2, 0, -8, 2.4, 3.2, 16, "#e6e2f2"],
        [-0.7, 0.7, 8, 1.4, 1.4, 9, "#4a3f6e"],
        [-1.2, 0.2, 10, 2.4, 2.4, 1, ts],
        [-1.2, 0.2, 13, 2.4, 2.4, 1, ts],
        [-0.9, 0.4, 16.6, 1.8, 1.8, 1.2, "#e3c6ff"],
        [-0.7, -4.6, -5, 1.4, 4.6, 2.4, "#4a3f6e"],
        [-0.6, 3.2, -5, 1.2, 1, 8, ts],
        [-0.9, -2.6, 1, 1.8, 2.6, 4, "#4a3f6e"],
        [-0.8, -0.4, -14, 1.6, 3, 6, "#4a3f6e"],
      ],
      12: [
        [-1.1, 0, -7, 2.2, 3, 14, "#2f8f84"],
        [-0.7, 0.9, 7, 1.4, 1.4, 10, ae],
        [-1.4, 0.2, 15, 2.8, 2.8, 1.4, "#6ee7d7"],
        [-0.8, -4.4, -5, 1.6, 4.4, 2.4, ae],
        [-0.8, -0.6, -13, 1.6, 3.2, 6, "#226a62"],
        [-1.3, 0.8, -4, 2.6, 1.4, 2, "#6ee7d7"],
        [-1.3, 0.8, 0, 2.6, 1.4, 2, "#6ee7d7"],
        [-0.8, -3.4, 1, 1.6, 3.4, 3, pn],
      ],
      13: [
        [-0.9, 0, -4, 1.8, 2.8, 10, "#3a3f4a"],
        [-0.5, 0.9, 6, 1, 1, 5, ae],
        [-0.7, -5, 1, 1.4, 5, 2.2, "#59616e"],
        [-0.7, -4, -4, 1.4, 4, 2.2, ae],
        [-0.6, 0.4, -9, 1.2, 1.6, 5, ti],
        [-0.95, 0.8, -2, 1.9, 0.6, 6, "#ff8a2a"],
      ],
      14: [
        [-0.9, 0, -8, 1.8, 2.8, 17, "#6b5a3d"],
        [-0.5, 0.9, 9, 1, 1, 12, ae],
        [-0.8, -1, -16, 1.6, 3.6, 8, "#6b5a3d"],
        [-0.7, -4.4, -5, 1.4, 4.4, 2.4, ae],
        [-0.6, -4.2, 1, 1.2, 4.2, 2.2, ti],
        [-0.8, 3.6, -4, 1.6, 1.6, 7, ae],
        [-0.6, 3.85, 3, 1.2, 1.2, 0.4, pn],
      ],
      15: [
        [-0.8, 0, -3, 1.6, 2.4, 7, Yr],
        [-0.5, 0.8, 4, 1, 1, 7, Yr],
        [-1.2, -0.2, -1, 2.4, 2.8, 3.4, ti],
        [-0.65, -4.6, -4, 1.3, 4.6, 2.4, "#7a4c28"],
        [-0.2, 2.4, 9.5, 0.4, 0.6, 0.6, _n],
      ],
      16: [
        [-1.3, -0.2, -6, 2.6, 3.2, 11, "#3b2f4a"],
        [-0.6, 1, 5, 1.2, 1.2, 11, ae],
        [-0.6, -0.6, 5, 1.2, 1.2, 9, ti],
        [-1.4, -5.2, -1, 2.8, 5, 3.2, "#ff5f3d"],
        [-0.7, -4.2, -6, 1.4, 4, 2.2, ae],
        [-0.9, -0.6, -13, 1.8, 3, 7, "#3b2f4a"],
      ],
    };
var SZT = [
      { n: ["Altın Ejder", "Golden Dragon"], b: "#ffd34d", e: "#fff4b0", g: "#c0392b", h: "#3a2414", j: "#ff3b3b", f: ["#ffcf3a", "#ff7a1a", "#fff4b0"], k: 0 },
      { n: ["Buz Fırtınası", "Frost Storm"], b: "#8fe6ff", e: "#ffffff", g: "#3a6fd8", h: "#1d2a4a", j: "#d8f6ff", f: ["#bfefff", "#ffffff", "#6fc8ff"], k: 1 },
      { n: ["Zümrüt Yılan", "Emerald Serpent"], b: "#38e07b", e: "#d4ffe4", g: "#1c6b3c", h: "#14261b", j: "#b6ff3b", f: ["#38e07b", "#b6ff3b", "#e9fff1"], k: 2 },
      { n: ["Kızıl Ay", "Crimson Moon"], b: "#ff3b5c", e: "#ffd0d8", g: "#2a0d14", h: "#120608", j: "#ffffff", f: ["#ff3b5c", "#ff9aa8", "#ffffff"], k: 0 },
      { n: ["Galaksi", "Galaxy"], b: "#b06bff", e: "#ffb8f5", g: "#2b1a5c", h: "#140b2c", j: "#5ff6ff", f: ["#b06bff", "#ff5fd2", "#5ff6ff"], k: 1 },
      { n: ["Şimşek", "Thunder"], b: "#fff15c", e: "#ffffff", g: "#1f8fff", h: "#0f1c33", j: "#5fd0ff", f: ["#fff15c", "#5fd0ff", "#ffffff"], k: 2 },
      { n: ["Gölge", "Shadow"], c: "#c9a6ff", b: "#4a4366", e: "#c9a6ff", g: "#0d0b14", h: "#07060b", j: "#9b5cff", f: ["#9b5cff", "#c9a6ff", "#ffffff"], k: 0 },
      { n: ["Güneş", "Sun"], b: "#ff9a1f", e: "#fff1c9", g: "#ffffff", h: "#4a2a0a", j: "#ffde59", f: ["#ff9a1f", "#ffde59", "#ffffff"], k: 1 },
    ];
var SZN = 16;
var SZ0 = en.length;
var szTh = (i) => (i > 96 ? SPT[i] : SZT[(i - 1) % SZT.length]);
var szName = (i) => szTh(i).n[LG == "en" ? 1 : 0];
for (let i = 1; i <= SZN; i++) {
    let t = szTh(i),
      e = SZ0 + i - 1,
      n = [];
    if (t.k == 0)
      n.push(
        [-0.55, -0.6, -7.5, 1.1, 1.2, 7, t.h],
        [-0.62, -0.68, -6.6, 1.24, 1.36, 0.6, t.g],
        [-0.62, -0.68, -4.6, 1.24, 1.36, 0.6, t.g],
        [-0.62, -0.68, -2.6, 1.24, 1.36, 0.6, t.g],
        [-0.95, -0.95, -9.4, 1.9, 1.9, 1.9, t.g],
        [-0.55, -0.55, -9.9, 1.1, 1.1, 0.6, t.j, 2.3],
        [-0.9, -4.2, -0.7, 1.8, 8.4, 1.3, t.g],
        [-1.05, -5.2, -1.1, 2.1, 1.3, 2, t.e, 1.5],
        [-1.05, 3.9, -1.1, 2.1, 1.3, 2, t.e, 1.5],
        [-1.1, -0.65, -0.5, 2.2, 1.3, 0.9, t.j, 2.4],
        [-0.25, -1.7, 0.6, 0.5, 3.4, 18, t.b, 1.15],
        [-0.3, -1.95, 0.6, 0.6, 0.38, 18, t.e, 1.9],
        [-0.3, 1.57, 0.6, 0.6, 0.38, 18, t.e, 1.9],
        [-0.25, -1.2, 18.6, 0.5, 2.4, 2, t.b, 1.15],
        [-0.27, -0.65, 20.6, 0.54, 1.3, 1.6, t.e, 1.8],
        [-0.2, -0.22, 22.2, 0.4, 0.44, 0.9, t.e, 2.2],
      );
    else if (t.k == 1) {
      n.push(
        [-0.55, -0.6, -7, 1.1, 1.2, 6.6, t.h],
        [-0.62, -0.68, -5.5, 1.24, 1.36, 0.5, t.g],
        [-0.62, -0.68, -3.3, 1.24, 1.36, 0.5, t.g],
        [-0.85, -0.85, -8.6, 1.7, 1.7, 1.6, t.g],
        [-0.5, -0.5, -9.1, 1, 1, 0.6, t.j, 2.3],
        [-1.25, -2.6, -0.7, 2.5, 5.2, 1.3, t.g],
        [-1.4, -1.6, -0.5, 2.8, 3.2, 0.9, t.e, 1.4],
        [-1.45, -0.6, -0.3, 2.9, 1.2, 0.6, t.j, 2.4],
      );
      for (let s = 0; s < 6; s++) {
        let r = s * 0.28 * s * 0.5;
        n.push([-0.25, -1.55 + r, 0.6 + s * 3.2, 0.5, 3.1, 3.3, t.b, 1.15], [-0.3, -1.8 + r, 0.6 + s * 3.2, 0.6, 0.4, 3.3, t.e, 1.9]);
      }
      n.push([-0.25, 1.3, 19.8, 0.5, 2.1, 1.8, t.b, 1.15], [-0.25, 2.1, 21.6, 0.5, 1.2, 1.2, t.e, 2], [-0.2, 2.5, 22.8, 0.4, 0.5, 0.8, t.e, 2.2]);
    } else
      n.push(
        [-0.6, -0.6, -7.2, 1.2, 1.2, 6.8, t.h],
        [-0.68, -0.68, -6.2, 1.36, 1.36, 0.5, t.g],
        [-0.68, -0.68, -4.4, 1.36, 1.36, 0.5, t.g],
        [-0.68, -0.68, -2.6, 1.36, 1.36, 0.5, t.g],
        [-0.8, -1.2, -9.2, 1.6, 2.4, 2, t.g],
        [-0.45, -0.45, -9.6, 0.9, 0.9, 0.5, t.j, 2.3],
        [-0.9, -3, -0.8, 1.8, 6, 1.4, t.g],
        [-0.8, -5.2, 0.2, 1.6, 2.4, 1.2, t.g],
        [-0.8, 2.8, 0.2, 1.6, 2.4, 1.2, t.g],
        [-0.7, -6.2, 1.2, 1.4, 1.4, 1.6, t.e, 1.6],
        [-0.7, 4.8, 1.2, 1.4, 1.4, 1.6, t.e, 1.6],
        [-1.05, -0.7, -0.6, 2.1, 1.4, 1, t.j, 2.4],
        [-0.25, -2, 0.6, 0.5, 4, 7, t.b, 1.15],
        [-0.25, -1.6, 7.6, 0.5, 3.2, 7, t.b, 1.15],
        [-0.25, -1.25, 14.6, 0.5, 2.5, 5, t.b, 1.15],
        [-0.3, -2.25, 0.6, 0.6, 0.4, 7, t.e, 1.9],
        [-0.3, 1.85, 0.6, 0.6, 0.4, 7, t.e, 1.9],
        [-0.3, -1.85, 7.6, 0.6, 0.4, 7, t.e, 1.9],
        [-0.3, 1.45, 7.6, 0.6, 0.4, 7, t.e, 1.9],
        [-0.3, -1.5, 14.6, 0.6, 0.4, 5, t.e, 1.9],
        [-0.3, 1.1, 14.6, 0.6, 0.4, 5, t.e, 1.9],
        [-0.25, -0.7, 19.6, 0.5, 1.4, 2.2, t.e, 1.8],
        [-0.2, -0.25, 21.8, 0.4, 0.5, 1, t.e, 2.2],
      );
    ((Di["k" + e] = n),
      en.push({
        n: L("Şampiyon Kılıcı", "Champion Sword") + " · " + szName(i),
        p: 0,
        s: 4,
        f: 3,
        c: t.c || t.b,
        d: L(`Dönem ${i} şampiyonunun kılıcı. Üstünde sahibinin adı yazar.`, `Season ${i} champion's sword. Its owner's name is written on it.`),
        ch: i,
      }));
  };
var SZY = { n: ["Ying-Yang", "Yin-Yang"], b: "#ffffff", e: "#ffffff", g: "#0b0b0d", h: "#0b0b0d", j: "#ffffff", f: ["#ffffff", "#08080a", "#ffffff", "#1c1c22"], k: 9 };
var SZF = { n: ["Ateş-Buz", "Fire-Ice"], b: "#ff7a2a", e: "#fff1d8", g: "#2a0f08", h: "#1a0a06", j: "#7fe0ff", f: ["#ff6a1f", "#7fe0ff", "#ffc24a", "#d8f6ff"], k: 9 };
var SZK = { n: ["Sakura", "Sakura"], b: "#ff9ad0", e: "#fff0f8", g: "#4a1830", h: "#2a0c1c", j: "#ff7ac0", f: ["#ff9ad0", "#ffd3ea", "#ffffff", "#ff6ab4"], k: 9 };
var SZR = { n: ["Sekiz Ruh", "Eight Spirits"], b: "#dfe9ff", e: "#ffffff", g: "#e8d49a", h: "#1c1c2c", j: "#ffffff", f: SZT.map((i) => i.b), k: 9 };
var SPT = { 97: SZF, 98: SZK, 99: SZY, 100: SZR };
var YYI = en.length;
{
    let mk = (W, B, g, h) => {
      let n = [
        [-0.65, -0.8, -3.8, 0.65, 1.8, 5, W, g * 0.65],
        [0, -0.8, -3.8, 0.65, 1.8, 5, B, h * 0.8],
        [-0.4, 0.6, -7.2, 0.8, 0.8, 3.4, W, g],
        [-0.4, -0.2, -7.2, 0.8, 0.9, 0.8, W, g],
        [-0.4, -2.2, -7.2, 0.8, 0.8, 3.4, B, h],
        [-0.4, -1.5, -7.2, 0.8, 1.3, 0.8, B, h],
        [-0.4, -1.5, -4.6, 0.8, 1, 0.8, B, h],
      ];
      for (let [y, z, a, l] of [[-1.3, 1.2, 2.6, 3], [-0.9, 4, 2.7, 2.8], [-0.1, 6.6, 2.8, 2.5], [1.2, 8.8, 2.7, 2.2], [3, 10.6, 2.5, 1.8]])
        n.push([-0.32, y, z, 0.64, a * 0.55, l, B, h], [-0.24, y + a * 0.5, z, 0.48, a * 0.5, l, W, g * 1.1], [-0.36, y - 0.16, z, 0.72, 0.22, l, W, g * 1.3]);
      n.push([-0.22, 5, 11.8, 0.44, 2, 1.1, W, g * 1.4], [-0.16, 6.6, 12.5, 0.32, 1.2, 0.7, W, g * 1.6]);
      return n;
    };
    ((Di["k" + YYI] = mk("#ffffff", "#08080b", 1.75, 1)),
      en.push({ n: L("Ying-Yang Pençe", "Yin-Yang Claw"), p: 0, s: 4, f: 3, c: "#ffffff", ch: 99, d: L("Dengenin pençesi. Satılmaz: 4 kez üst üste şampiyon olana üç pençeden biri çıkar.", "The claw of balance. Not for sale: win 4 seasons in a row to get one of the three claws.") }));
    let f = mk("#ff5a14", "#4fc4f0", 1.9, 1.35);
    // Alev dilleri ve buz dikenleri
    for (let i = 0; i < 4; i++) (f.push([-0.2, 1.3 + i * 0.7, 2.4 + i * 2.3, 0.4, 1.3, 0.7, "#ffc24a", 2.2]), f.push([-0.2, -2.1 + i * 0.75, 3.2 + i * 2.2, 0.4, 1, 0.5, "#e4fbff", 1.9]));
    ((Di["k" + (YYI + 1)] = f), en.push({ n: L("Ateş-Buz Pençe", "Fire-Ice Claw"), p: 0, s: 4, f: 3, c: "#ff7a2a", ch: 97, d: L("Bir yanı alev, bir yanı buz. Satılmaz: 4 kez üst üste şampiyon olana üç pençeden biri çıkar.", "Half flame, half ice. Not for sale: win 4 seasons in a row to get one of the three claws.") }));
    let k = mk("#ff8cc8", "#3a1228", 1.6, 1.1);
    // Dal üstünde açmış çiçekler
    for (let [y, z] of [[1.7, 1.6], [2.4, 5.2], [3.6, 8.4], [-2, 3]]) (k.push([-0.75, y, z, 1.5, 0.5, 0.5, "#ffd3ea", 1.7]), k.push([-0.25, y - 0.45, z, 0.5, 1.4, 0.5, "#ffd3ea", 1.7]), k.push([-0.45, y, z + 0.05, 0.9, 0.42, 0.42, "#ffe36a", 1.9]));
    ((Di["k" + (YYI + 2)] = k), en.push({ n: L("Sakura Pençe", "Sakura Claw"), p: 0, s: 4, f: 3, c: "#ff9ad0", ch: 98, d: L("Kiraz çiçekleriyle açar. Satılmaz: 4 kez üst üste şampiyon olana üç pençeden biri çıkar.", "Blooms with cherry blossoms. Not for sale: win 4 seasons in a row to get one of the three claws.") }));
    // Sekiz Ruh: kristal gövde, sekiz renk damar
    let r = [
      [-0.55, -0.6, -7.6, 1.1, 1.2, 6.8, "#2a2a44"],
      [-0.95, -0.95, -9.4, 1.9, 1.9, 1.9, "#f2dc9c", 1.4],
      [-0.5, -0.5, -10, 1, 1, 0.7, "#ffffff", 2.4],
      [-1, -3.9, -0.8, 2, 7.8, 1.5, "#f2dc9c", 1.2],
      [-0.7, -5, -0.2, 1.4, 1.5, 2.2, "#ffffff", 1.6],
      [-0.7, 3.5, -0.2, 1.4, 1.5, 2.2, "#ffffff", 1.6],
      [-1.15, -1, -1, 2.3, 2, 2, "#ffffff", 2.4],
      [-0.34, -1.5, 0.7, 0.68, 3, 9, "#cfdcff", 1.25],
      [-0.32, -1.2, 9.7, 0.64, 2.4, 7.4, "#dbe6ff", 1.35],
      [-0.28, -0.8, 17.1, 0.56, 1.6, 4.4, "#eef3ff", 1.5],
      [-0.2, -0.4, 21.5, 0.4, 0.8, 2, "#ffffff", 2.4],
    ];
    SZT.forEach((i, t) => {
      (r.push([-0.42, -0.42, 1.2 + t * 2.4, 0.84, 0.84, 2, i.b, 2]), r.push([-0.3, 1.5 - t * 0.09, 1 + t * 2.1, 0.6, 0.42, 1.8, i.b, 2.1], [-0.3, -1.92 + t * 0.09, 1 + t * 2.1, 0.6, 0.42, 1.8, i.b, 2.1]));
      (r.push([-0.6, -0.65, -7.4 + t * 0.8, 1.2, 1.3, 0.35, i.b, 1.5]));
    });
    ((Di["k" + (YYI + 3)] = r), en.push({ n: L("Sekiz Ruh", "Eight Spirits"), p: 0, s: 4, f: 3, c: "#ffffff", ch: 100, d: L("Sekiz şampiyon kılıcının birleşimi. Satılmaz: sekizine de sahip olana gelir.", "All eight champion swords in one. Not for sale: own all eight to unlock it.") }));
  };
var RTC = { 97: "#ff6a1f", 98: "#ff6ab4", 99: "#c8c8d8", 100: "#ffcf3a" };
var CH0 = qa.length;
var CHT = [1, 2, 3, 4, 5, 6, 7, 8, 97, 98, 99, 100];
var chB = ["tttttttt", "taattaat", "ttaaaatt", "ttawwatt", "ttaaaatt", "tttaattt", "tttttttt", "dddddddd", "tttttttt", "tttttttt"];
var chR = ["wtttttta", "twttttat", "ttwttatt", "tttwattt", "tttwattt", "tttwattt", "aaaaaaaa", "kkkkkkkk", "ttttattt", "ttttattt"];
var chD = [
      // 1 Ejder Şövalyesi: boynuzlu altın miğfer, kanatlar
      { n: ["Ejder Şövalyesi", "Dragon Knight"], skin: "#e0a577", hair: "#e8b020", hair2: "#c98a12", eye: "#ff3b1a", a: "#ffcf3a", top: "#a8281c", dark: "#6e1610", leg: "#5c1410", boot: "#e8b020", arm: "#e8b020", mask: "#c98a12",
        f: ["hhhhhhhh", "hhhaahhh", "hhhaahhh", "kkkkkkkk", "keekkeek", "h......h", "hmmmmmmh", "hmmmmmmh"], b: chB,
        ex: (t) => {
          for (let s of [-1, 1]) (t.head(s * 4.2 - 0.7, 6, -1, 1.4, 3, 1.6, "#fff0c0"), t.head(s * 5.2 - 0.6, 8.4, -1.8, 1.2, 3, 1.4, "#fff0c0"), t.body(s * 5.4 - 1.6, 8.4, -2.6, 3.2, 2.4, 5.2, "#ffcf3a"), t.body(s * 5.5 - 2.5, 3.5, -4, 5, 7, 0.7, "#c0392b"), t.body(s * 8.8 - 1.8, 5.5, -4.4, 3.6, 6.5, 0.7, "#e8b020"));
          (t.head(-0.6, 7.5, -4, 1.2, 2.4, 8, "#ff7a1a"), t.body(-1, -4, -5.4, 2, 2.4, 3.6, "#c0392b"));
        } },
      // 2 Buz Muhafızı: buz tacı, beyaz pelerin
      { n: ["Buz Muhafızı", "Frost Guardian"], skin: "#cfe8ff", hair: "#ffffff", hair2: "#bfe4ff", eye: "#1f7bff", a: "#8fe6ff", top: "#2f5fc0", dark: "#1d3a80", leg: "#20407f", boot: "#dff6ff", mask: "#8fe6ff",
        f: ["hhhhhhhh", "hhhhhhhh", "hh....hh", "h......h", ".we..ew.", "........", "..aaaa..", ".hhhhhh."], b: chB,
        ex: (t) => {
          for (let s = 0; s < 5; s++) t.head(-4 + s * 1.75, 7.8, 2.6, 1.1, [2, 3.2, 4.6, 3.2, 2][s], 1.1, s % 2 ? "#ffffff" : "#8fe6ff");
          for (let s of [-1, 1]) (t.body(s * 5.4 - 1.5, 9, -1.5, 3, 3.4, 3, "#bfefff"), t.body(s * 6.6 - 0.6, 11, -0.6, 1.2, 2.6, 1.2, "#ffffff"), t.head(s * 4.2 - 0.4, -1, -2, 0.9, 7, 4, "#ffffff"));
          (t.body(-4.8, -8, -3.4, 9.6, 18, 0.9, "#eaf8ff"), t.body(-4.8, -8.6, -3.5, 9.6, 1.6, 1.1, "#8fe6ff"));
        } },
      // 3 Zümrüt Ninja: maske, kobra başlığı, uzun atkı
      { n: ["Zümrüt Ninja", "Emerald Ninja"], skin: "#caa27a", hair: "#12402a", hair2: "#1c6b3c", eye: "#b6ff3b", a: "#38e07b", top: "#143524", dark: "#0b1f15", leg: "#10291c", mask: "#0f3020", ml: 4, hand: "#0b1f15",
        f: ["hhhhhhhh", "haaaaaah", "hhhaahhh", "h......h", ".ek..ke.", "mmmmmmmm", "mmmmmmmm", "mmmmmmmm"], b: chR,
        ex: (t) => {
          for (let s of [-1, 1]) (t.head(s * 5.6 - 1.4, -0.5, -3.4, 2.8, 8, 1.2, "#1c6b3c"), t.head(s * 5.4 - 0.7, 1.5, -3, 1.4, 4, 1, "#b6ff3b"), t.body(s * 5.3 - 1.3, 8.8, -2, 2.6, 1.4, 4, "#38e07b"));
          (t.head(-4.3, 4.9, -4.3, 8.6, 1.3, 8.6, "#38e07b"), t.head(-1.6, 3.2, -8.5, 1.2, 1, 4.6, "#38e07b"), t.head(0.5, 1.8, -8, 1.2, 1, 4, "#38e07b"), t.body(-4.4, 9, -2.6, 8.8, 1.6, 5.2, "#38e07b"));
        } },
      // 4 Ay Vampiri: yüksek yaka, kanat pelerin
      { n: ["Ay Vampiri", "Moon Vampire"], skin: "#efe3ea", hair: "#17070c", hair2: "#2c0a14", eye: "#ff1f3d", a: "#ff3b5c", top: "#1d0b12", dark: "#0c0408", leg: "#14070c", boot: "#5c0a1c",
        f: ["hhhhhhhh", "hhhhhhhh", "hhh..hhh", "hk....kh", ".ew..we.", "........", "..kkkk..", "..w..w.."], b: ["awttttwa", "tawttwat", "ttawwatt", "tttwwttt", "tttaattt", "tttwwttt", "tttwwttt", "aaaaaaaa", "tttttttt", "tttttttt"],
        ex: (t) => {
          for (let s of [-1, 1]) (t.head(s * 5 - 0.6, -1.5, -4.4, 1.2, 6, 5, "#a01530"), t.body(s * 5.4 - 2.8, -7, -3.6, 5.6, 17, 0.8, "#17070c"), t.body(s * 8.6 - 1.2, -3, -3.9, 2.4, 13, 0.7, "#8a1028"), t.body(s * 9.4 - 0.5, 9.4, -4, 1, 3.4, 0.9, "#17070c"));
          (t.body(-3.2, -7, -3.3, 6.4, 17, 0.6, "#a01530"), t.body(-1, 8.6, 2, 2, 2, 0.7, "#ff3b5c"));
        } },
      // 5 Galaksi Gezgini: cam başlık içinde yıldızlar, halka
      { n: ["Galaksi Gezgini", "Galaxy Voyager"], skin: "#2b1a5c", hair: "#3a2480", hair2: "#5a3ac0", eye: "#5ff6ff", a: "#ff5fd2", top: "#efe9ff", dark: "#c3b4f0", leg: "#e2d9ff", boot: "#7a4ce0", hand: "#7a4ce0", mask: "#2b1a5c",
        f: ["hhhhhhhh", "hkkkkkkh", "hkwkkakh", "hkkkkkkh", "heekkeeh", "hkkakkwh", "hkwkkkkh", "hhhhhhhh"], b: ["tttttttt", "tkkkkkkt", "tkakkekt", "tkkwkkkt", "tkekkakt", "tkkkkkkt", "tttttttt", "aaaaaaaa", "tttttttt", "tttttttt"],
        ex: (t) => {
          (t.head(-6.6, 3.4, -6.6, 13.2, 0.7, 1.4, "#ff5fd2"), t.head(-6.6, 3.4, 5.2, 13.2, 0.7, 1.4, "#ff5fd2"), t.head(-6.6, 3.4, -5.4, 1.4, 0.7, 10.8, "#5ff6ff"), t.head(5.2, 3.4, -5.4, 1.4, 0.7, 10.8, "#5ff6ff"));
          (t.body(-3.4, 0.5, -5.4, 6.8, 9, 3.4, "#7a4ce0"), t.body(-2.6, -1.4, -5, 2, 2, 2.4, "#5ff6ff"), t.body(0.6, -1.4, -5, 2, 2, 2.4, "#5ff6ff"), t.head(-0.4, 8, -0.4, 0.8, 2.6, 0.8, "#c3b4f0"), t.head(-0.9, 10.4, -0.9, 1.8, 1.8, 1.8, "#ffe08a"));
        } },
      // 6 Fırtına Savaşçısı: havaya dikilmiş saç, sırtında davullar
      { n: ["Fırtına Savaşçısı", "Storm Warrior"], skin: "#d79a6a", hair: "#fff15c", hair2: "#ffffff", eye: "#5fd0ff", a: "#fff15c", top: "#163a78", dark: "#0c2148", leg: "#122f60", boot: "#fff15c",
        f: ["hhhhhhhh", "hhhhhhhh", "h.hhh.hh", "aaaaaaaa", ".we..ew.", "...ii...", "........", "..wwww.."], b: ["tttttttt", "tttttaat", "ttttaatt", "tttaattt", "ttaaaaat", "ttttaatt", "tttaattt", "taattttt", "dddddddd", "tttttttt"],
        ex: (t) => {
          for (let s = 0; s < 7; s++) t.head([-4.4, -2.6, -0.8, 1, 2.8, -1.8, 1.6][s], 7.4, [-1, 1.4, -1, 1.4, -1, -3.6, -3.6][s], 1.7, [3, 4.4, 6, 4.4, 3, 4.6, 4.6][s], 1.7, s % 2 ? "#ffffff" : "#fff15c");
          for (let s = 0; s < 5; s++) {
            let r = (s / 4) * Math.PI;
            t.body(Math.cos(r) * 7.5 - 1.3, 6 + Math.sin(r) * 7 - 1.3, -4.6, 2.6, 2.6, 1.6, s % 2 ? "#5fd0ff" : "#fff15c");
          }
          for (let s of [-1, 1]) t.body(s * 5.4 - 1.5, 9, -2.2, 3, 1.8, 4.4, "#5fd0ff");
        } },
      // 7 Gölge Suikastçısı: kukuleta, yalnız mor gözler
      { n: ["Gölge Suikastçısı", "Shadow Assassin"], skin: "#0d0b14", hair: "#17131f", hair2: "#231c33", eye: "#b06bff", a: "#5a3aa0", top: "#17131f", dark: "#0b0910", leg: "#100d17", hand: "#0b0910",
        f: ["hhhhhhhh", "hhhhhhhh", "hkkkkkkh", "hkkkkkkh", "heekkeeh", "hkkkkkkh", "hkkkkkkh", "hhkkkkhh"], b: chR,
        ex: (t) => {
          (t.head(-4.7, 5.5, -4.7, 9.4, 3.3, 9.9, "#17131f"), t.head(-2.6, 8.4, -4.6, 5.2, 1.6, 6.6, "#231c33"), t.head(-1.2, 7, -6.4, 2.4, 2.6, 2.4, "#17131f"));
          for (let s of [-1, 1]) (t.head(s * 4.5 - 0.5, -1, -4.6, 1, 7, 9, "#17131f"), t.body(s * 3.2 - 1.8, -9, -3.5, 3.2, 19, 0.8, s > 0 ? "#231c33" : "#17131f"), t.body(s * 5.4 - 1.4, 8.8, -2.2, 2.8, 1.8, 4.4, "#5a3aa0"), t.body(s * 3 - 0.4, 1, 2.2, 0.8, 5, 0.6, "#c9a6ff"));
          t.body(-4.6, 9, -2.6, 9.2, 2, 5.4, "#231c33");
        } },
      // 8 Güneş Kralı: ışınlı taç, beyaz-altın zırh
      { n: ["Güneş Kralı", "Sun King"], skin: "#b97a48", hair: "#ffb02e", hair2: "#ff8a1f", eye: "#ff8a1f", a: "#ffb02e", top: "#fff6df", dark: "#ead9ae", leg: "#f4e6c0", boot: "#ffb02e",
        f: ["hhhhhhhh", "aaawwaaa", "........", "kk....kk", ".we..ew.", "........", "..hhhh..", ".hhhhhh."], b: ["tttttttt", "taattaat", "ttaaaatt", "taawwaat", "taawwaat", "ttaaaatt", "taattaat", "aaaaaaaa", "tttttttt", "tttttttt"],
        ex: (t) => {
          for (let s = 0; s < 9; s++) {
            let r = (s / 8) * Math.PI;
            for (let a = 0; a < 3; a++) t.head(Math.cos(r) * (6 + a * 1.5) - 0.6, 4.5 + Math.sin(r) * (6 + a * 1.5) - 0.6, -3.4, 1.3, 1.3, 1, a == 2 ? "#ff6a1f" : s % 2 ? "#ffde59" : "#ffb02e");
          }
          (t.head(-4.3, 6.4, -4.3, 8.6, 1.4, 8.6, "#ffb02e"), t.head(-0.8, 7, 3.6, 1.6, 2.2, 1.2, "#ff3b3b"));
          for (let s of [-1, 1]) t.body(s * 5.4 - 1.7, 8.6, -2.5, 3.4, 2.2, 5, "#ffb02e");
          t.body(-4.4, -8, -3.4, 8.8, 18, 0.8, "#ff8a1f");
        } },
      // 97 Ateş-Buz Ustası: yarısı alev, yarısı buz
      { n: ["Ateş-Buz Ustası", "Fire-Ice Master"], skin: "#f0b98c", hair: "#ff5a14", hair2: "#ffc24a", eye: "#ffe08a", a: "#ff8a2b", top: "#3a1408", dark: "#58ccf5", leg: "#241018", boot: "#58ccf5", mask: "#58ccf5", hand: "#ff8a2b",
        f: ["hhhhmmmm", "hhhhmmmm", "h.h.m.mm", "h......m", ".we..kw.", "........", "..kkkk..", "........"], b: ["tttttttt", "aattttdd", "taattddt", "ttaaddtt", "ttaaddtt", "ttaaddtt", "taattddt", "aaaadddd", "tttttttt", "tttttttt"],
        ex: (t) => {
          for (let s = 0; s < 4; s++) (t.head(-4.4 + s * 1.1, 7.6, -2.5 + (s % 2) * 3, 1.5, 2.6 + s * 0.9, 1.6, s % 2 ? "#ffc24a" : "#ff3a10"), t.head(2.9 - s * 1.1, 7.6, -2.5 + (s % 2) * 3, 1.5, 2.6 + s * 0.9, 1.6, s % 2 ? "#e8fcff" : "#58ccf5"));
          for (let [s, r, a, o] of [[-1, "#ff5a14", "#ffc24a", "#ff2a12"], [1, "#58ccf5", "#e8fcff", "#2f9ad8"]]) (t.body(s * 5.5 - 1.6, 8.6, -2.2, 3.2, 2.6, 4.4, r), t.body(s * 5.6 - 2.4, 4, -3.9, 4.8, 5.6, 0.7, r), t.body(s * 9 - 1.7, 6, -4.2, 3.4, 5.6, 0.7, a), t.body(s * 11.4 - 1, 8.4, -4.4, 2, 5, 0.7, o));
        } },
      // 98 Sakura Samuray: geniş hasır şapka, pembe kimono
      { n: ["Sakura Samuray", "Sakura Samurai"], skin: "#f3cfb0", hair: "#2a1a24", hair2: "#3d2634", eye: "#c2307a", a: "#ff6ab4", top: "#ffb8de", dark: "#ff8cc8", leg: "#4a1c38", boot: "#2a1a24",
        f: ["hhhhhhhh", "hhhhhhhh", "hhhhhhhh", "h.hh.h.h", ".we..ew.", ".a....a.", "...kk...", "........"], b: ["wttttttw", "twttttwt", "ttwttwtt", "tttwwttt", "attwwtta", "ttttttat", "dddddddd", "kkkkkkkk", "kkkaakkk", "tttttttt"],
        ex: (t) => {
          for (let s = 0; s < 4; s++) t.head(-7.4 + s * 1.8, 6.6 + s * 1.05, -7.4 + s * 1.8, 14.8 - s * 3.6, 1.1, 14.8 - s * 3.6, s % 2 ? "#d8a860" : "#e8c078");
          for (let [s, r] of [[-3, 4], [-1.4, 4.8], [-2.2, 3.4]]) t.head(s - 0.8, r + 2.6, 6.4, 1.6, 1.6, 1.2, "#ff6ab4");
          for (let s of [-1, 1]) (t.body(s * 5.5 - 1.8, 7.4, -2.4, 3.6, 2.8, 4.8, "#ff8cc8"), t.head(s * 4.2 - 0.5, -2, -2, 1, 7, 4, "#2a1a24"));
          (t.body(-3, 1, -5.4, 6, 3.6, 3, "#ff6ab4"), t.body(-1, 0.6, -5.8, 2, 4.4, 3.4, "#ffffff"));
        } },
      // 99 Denge Ustası: ikiye bölünmüş siyah-beyaz, sırtında ying-yang halkası
      { n: ["Denge Ustası", "Balance Master"], skin: "#f4f4f8", hair: "#ffffff", hair2: "#e4e4ee", eye: "#0b0b10", a: "#c8c8d8", top: "#ffffff", dark: "#0b0b10", leg: "#0b0b10", boot: "#ffffff", mask: "#0b0b10", arm: "#ffffff", hand: "#0b0b10", sp: 1,
        f: ["kkkkhhhh", "kkkkhhhh", "kkkkhhhh", "kkkk....", "kwwkekke", "kkkk....", "kkkk.kk.", "kkkk...."], b: ["kkkkwwww", "kkkkwwww", "kkkkkwww", "kkwkkwww", "kkkkkwww", "kkkwwwww", "kkkwwkww", "kkkwwwww", "kkkkwwww", "kkkkwwww"],
        ex: (t) => {
          for (let s = 0; s < 16; s++) {
            let r = (s / 16) * Math.PI * 2;
            t.body(Math.cos(r) * 8 - 1.2, 6 + Math.sin(r) * 8 - 1.2, -4.8, 2.4, 2.4, 1.3, s < 4 || s > 11 ? "#ffffff" : "#0b0b10");
          }
          (t.head(-4.2, 7.6, -4.2, 4.2, 1.8, 8.4, "#0b0b10"), t.head(0, 7.6, -4.2, 4.2, 1.8, 8.4, "#ffffff"), t.head(-1.3, 9, -3.6, 2.6, 2.8, 2.6, "#0b0b10"), t.head(-0.7, 11.4, -3, 1.4, 1.6, 1.4, "#ffffff"));
          (t.body(-6.9, 8.4, -2.4, 3.2, 2.2, 4.8, "#0b0b10"), t.body(3.7, 8.4, -2.4, 3.2, 2.2, 4.8, "#ffffff"), t.body(-4.6, -8, -3.3, 4.6, 14, 0.7, "#0b0b10"), t.body(0, -8, -3.3, 4.6, 14, 0.7, "#ffffff"));
        } },
      // 100 Ruhların Efendisi: sekiz renkli taç ve sekiz ruh
      { n: ["Ruhların Efendisi", "Lord of Spirits"], skin: "#1a2244", hair: "#dfe9ff", hair2: "#a9bcf5", eye: "#ffffff", a: "#ffcf3a", top: "#2a2f5c", dark: "#171a38", leg: "#1c2048", boot: "#ffcf3a", hand: "#dfe9ff",
        f: ["hhhhhhhh", "haaaaaah", "hkkkkkkh", "hkkkkkkh", "hwwkkwwh", "hkkkkkkh", "hhkkkkhh", "hhhkkhhh"], b: chB,
        ex: (t) => {
          SZT.forEach((s, r) => {
            let a = (r / 8) * Math.PI * 2,
              o = (r / 7) * Math.PI;
            (t.head(Math.cos(a) * 4.2 - 0.7, 7.6, Math.sin(a) * 4.2 - 0.7, 1.4, 3.4, 1.4, s.j == "#ffffff" ? s.b : s.f[0]), t.body(Math.cos(o) * 9 - 0.9, 5 + Math.sin(o) * 9 - 0.9, -4.6, 1.8, 1.8, 1.8, s.f[0]), t.body(Math.cos(o) * 7 - 0.4, 5 + Math.sin(o) * 7 - 0.4, -4.2, 0.9, 0.9, 0.9, "#ffffff"));
          });
          for (let s of [-1, 1]) (t.body(s * 5.5 - 1.8, 8.6, -2.5, 3.6, 2.6, 5, "#ffcf3a"), t.body(s * 2.4 - 2.2, -9, -3.4, 4.4, 19, 0.8, s > 0 ? "#dfe9ff" : "#a9bcf5"));
        } },
    ];
chD.forEach((o, t) => {
    let e = CHT[t];
    (qa.push({ n: L(o.n[0], o.n[1]), p: 0, ch: e }), e0.push(chMk(o)), n0.push(e > 96 ? RTC[e] : SZT[e - 1].f[0]));
  });
var Ht = null;
var cwRun = (i) => {
      let t = 0,
        e = 0;
      for (let n = 1; n < 400; n++) {
        let s = chMap[n];
        if (!s) break;
        s[0] && i(s[0]) ? ++t == 4 && (e++, (t = 0)) : (t = 0);
      }
      return e;
    };
var cwNm = (i) => String(i || "").trim().toLowerCase();
var cwId = (i) => {
      for (let t of Object.values(chMap)) if (t && t[0] && cwNm(t[0].n) == cwNm(i)) return t[0].id;
      return "";
    };
var cwOrd = (i) => [97, 98, 99].map((t) => [sgH("pence|" + i + "|" + t), t]).sort((t, e) => (t[0] < e[0] ? -1 : 1)).map((t) => t[1]);
var cwOk = (i, t) => {
      if (i == 100) return SZT.every((n, s) => agSwOk(s + 1, t) || Object.entries(chMap).some(([r, a]) => (r - 1) % SZT.length == s && a && a[0] && cwNm(a[0].n) == cwNm(t)));
      if (i < 97 || i > 99) return !1;
      let e = cwRun((n) => cwNm(n.n) == cwNm(t));
      return e > 0 && cwOrd(cwId(t)).slice(0, e).includes(i);
    };
var RTD = 3;
var rtK = (i) => (i > 96 ? i : i ? ((i - 1) % 8) + 1 : 0);
var ABT = {
      1: { m: 20, v: 17, r: 1.3, d: 25 },
      2: { r: 6, d: 20, w: 0.25, s: 2.2 },
      3: { m: 13, v: 19, r: 1.1, d: 16 },
      4: { m: 16, v: 15, r: 2, d: 25 },
      5: { m: 11, r: 5, d: 25, w: 1.5 },
      6: { m: 16, d: 25 },
      7: { m: 8, r: 1.3, d: 25 },
      8: { m: 38, r: 0.7, d: 25, w: 0.35 },
      97: { m: 15, v: 17, r: 1.1, d: 14 },
      98: { m: 13, v: 7.5, r: 1.8, d: 8 },
      99: { r: 6.5, d: 20, w: 0.3, h: 20 },
      199: { r: 12, d: 8, w: 6 },
      100: { m: 22, v: 24, r: 0.9, d: 6 },
    };
var ABC = 3;
var AWD = 12;
var AWC = 45;
var abPos = (i, t, e, n) => {
      let s = i.o,
        r = i.d,
        k = i.kk || i.k,
        a = ABT[k],
        o = i.l;
      if (k == 3 || k == 97) {
        let l = (t * a.v) / o,
          c = l <= 1 ? Math.sin((l * Math.PI) / 2) : 1,
          h = [s[0] + r[0] * o * c, s[1] + r[1] * o * c, s[2] + r[2] * o * c];
        if (k == 97) {
          let u = Math.sin(Math.min(1, l / 2) * Math.PI) * 3 * (n ? -1 : 1);
          ((h[0] += -r[2] * u), (h[2] += r[0] * u));
        }
        if (l > 1) {
          let u = Math.min(1, l - 1);
          ((u = u * u * (3 - 2 * u)), (h = h.map((f, m) => f + (e[m] - f) * u)));
        }
        return [h, l / 2];
      }
      let l = Math.min(o, t * a.v);
      return [[s[0] + r[0] * l, s[1] + r[1] * l, s[2] + r[2] * l], l / o];
    };
Object.assign(Gc.prototype, {
    spK(t) {
      let e = t && en[t.kn | 0];
      return !e || e.ch == null || t.w != 2 || !t.al || this.M.gg || (this.M.zm && t.team == 1) || this.phase != "play" || !(t.id === Ht || chOk(t.kn | 0, t.name, t.did + "," + t.pi)) ? 0 : rtK(e.ch);
    },
    rit(t) {
      let e = this.spK(t),
        n = this.T;
      if (!e || n < (t.rc || 0) || !t.al) return void this.send(t.id, { t: "rno", s: Math.max(0, Math.ceil((t.rc || 0) - n)), g: e ? 0 : 1 });
      ((t.rc = n + AWC), (t.rT = n + RTD), (t.aw = n + RTD + AWD), (t.ac = n + RTD), (t.ul = e == 99 ? 1 : 0), this.all({ t: "rit", id: t.id, k: e }));
    },
    ab(t, e) {
      let n = this.spK(t),
        s = this.T;
      if (!n || !(t.aw > s) || s < (t.ac || 0) - 0.15 || !Array.isArray(e) || e.length != 3 || e.some((h) => typeof h != "number" || !isFinite(h))) return;
      let r = Math.hypot(...e);
      if (r < 0.5) return;
      if (n == 99 && t.ul) {
        // Ulti: her uyanışta bir kez, yere serilen 12 m'lik alan
        ((t.ul = 0), (t.ac = s + ABT[199].w), (t.prot = 0), (t.noise = s));
        let h = this.v.ray(t.x, t.y + 0.6, t.z, 0, -1, 0, 14),
          u = { k: 199, by: t.id, id: ++this.pid, t: 0, o: [oe(t.x), oe(h ? t.y + 0.6 - h.t : t.y), oe(t.z)], d: [0, 0, 1], l: 0, h: {}, n: 1 };
        (this.abl || (this.abl = [])).push(u);
        return void this.all({ t: "ab", id: t.id, k: 199, o: u.o, d: u.d, l: 0 });
      }
      ((e = e.map((h) => h / r)), (t.ac = s + ABC), (t.prot = 0), (t.noise = s));
      let a = ABT[n],
        o = [t.x, t.y + 1.3, t.z],
        l = a.m || 0;
      if (l) {
        if (n == 7) ((e[1] = 0), (r = Math.hypot(e[0], e[2]) || 1), (e = [e[0] / r, 0, e[2] / r]));
        let h = this.v.ray(o[0], o[1], o[2], e[0], e[1], e[2], l);
        l = Math.max(0.6, (h ? h.t : l) - (n == 7 ? 0.6 : 0.2));
      }
      let c = { k: n, by: t.id, id: ++this.pid, t: 0, o: o.map(oe), d: e.map((h) => Math.round(h * 1e3) / 1e3), l: oe(l), h: {} };
      if (n == 7) {
        // Gölge atılışı: düşmeyecek bir yere kadar kısalt
        let h = l,
          u = null;
        for (; h > 0.5; h -= 0.5) {
          let f = t.x + e[0] * h,
            m = t.z + e[2] * h;
          if (!this.v.hit(f - 0.34, t.y + 0.06, m - 0.34, f + 0.34, t.y + 1.75, m + 0.34)) {
            u = [f, t.y + 0.02, m];
            break;
          }
        }
        if (!u) u = [t.x, t.y, t.z];
        c.l = oe(Math.hypot(u[0] - t.x, u[2] - t.z));
        ((t.x = u[0]), (t.z = u[2]), (t.tg = s + 0.6), (t.db = Math.max(t.db ?? 0, 20)), this.send(t.id, { t: "tp", x: u[0], y: u[1], z: u[2] }));
      }
      if (n == 6 || n == 100) {
        // Koni içindeki en yakın hedefler
        let h = [...this.P.values()]
          .filter((u) => this.foe(t, u))
          .map((u) => {
            let f = [u.x - o[0], u.y + u.h * 0.6 - o[1], u.z - o[2]],
              m = Math.hypot(...f);
            return { u, m, a: (f[0] * e[0] + f[1] * e[1] + f[2] * e[2]) / (m || 1) };
          })
          .filter((u) => u.m < a.m && u.a > (n == 6 ? 0.9 : 0.8) && this.v.los(o, [u.u.x, u.u.y + u.u.h * 0.6, u.u.z]))
          .sort((u, f) => u.m - u.a * 6 - (f.m - f.a * 6));
        c.q = h.slice(0, n == 6 ? 1 : 3).map((u) => u.u.id);
        if (n == 6 && h[0]) {
          let u = h[0].u;
          for (let f = 0; f < 2; f++) {
            let m = [...this.P.values()].filter((x) => this.foe(t, x) && !c.q.includes(x.id) && Math.hypot(x.x - u.x, x.y - u.y, x.z - u.z) < 7 && this.v.los([u.x, u.y + 1.2, u.z], [x.x, x.y + 1.2, x.z]))[0];
            if (!m) break;
            (c.q.push(m.id), (u = m));
          }
        }
      }
      (this.abl || (this.abl = [])).push(c);
      this.all({ t: "ab", id: t.id, k: n, o: c.o, d: c.d, l: c.l, q: c.q });
    },
    abHit(t, e, n, s) {
      // Bir hedefe tek yetenekten en çok n kez
      let r = this.P.get(t.by);
      if (!r || !this.foe(r, e) || (t.h[e.id] || 0) >= (s || 1)) return !1;
      t.h[e.id] = (t.h[e.id] || 0) + 1;
      this.hurt(e, n, r, 2, 0);
      return !0;
    },
    abNear(t, e) {
      return [...this.P.values()].filter((n) => {
        if (!n.al) return !1;
        let s = St(t[1], n.y, n.y + n.h);
        return Math.hypot(n.x - t[0], s - t[1], n.z - t[2]) < e + 0.3 && this.v.los(t, [n.x, n.y + n.h * 0.6, n.z]);
      });
    },
    abTick(t) {
      if (!this.abl || !this.abl.length) return;
      if (this.phase != "play") return void (this.abl = []);
      this.abl = this.abl.filter((e) => {
        e.t += t;
        let n = ABT[e.k],
          s = this.P.get(e.by),
          r = [e.o[0] + e.d[0] * e.l, e.o[1] + e.d[1] * e.l, e.o[2] + e.d[2] * e.l];
        if (!s) return !1;
        if (e.k == 1 || e.k == 4 || e.k == 98) {
          let [a, o] = abPos(e, e.t);
          for (let l of this.abNear(a, n.r)) {
            if (e.k == 98) {
              let c = "z" + l.id;
              (e[c] || 0) <= e.t && this.abHit(e, l, n.d, 3) && (e[c] = e.t + 0.4);
            } else this.abHit(e, l, n.d);
          }
          return o < 1;
        }
        if (e.k == 3 || e.k == 97) {
          let a = [s.x, s.y + 1.2, s.z],
            o = 0;
          for (let l = 0; l < (e.k == 97 ? 2 : 1); l++) {
            let [c, h] = abPos(e, e.t, a, l);
            o = h;
            // Yılan: gidişte bir, dönüşte bir. İkiz kuşlar: her kuş bir kez
            let u = e.k == 3 ? (h > 0.5 ? 1 : 0) : l;
            for (let f of this.abNear(c, n.r)) {
              let m = f.id + "|" + u;
              if (e.h[m]) continue;
              let x = e.h[f.id] || 0;
              ((e.h[f.id] = 0), this.abHit(e, f, n.d) && (e.h[m] = 1), (e.h[f.id] = x));
            }
          }
          return o < 1;
        }
        if (e.k == 2 || e.k == 99) {
          if (e.t < n.w) return !0;
          let a = [s.x, s.y + 1, s.z],
            o = 0;
          for (let l of this.abNear(a, n.r))
            this.abHit(e, l, n.d) && (o++, e.k == 2 && ((l.slw = this.T + n.s), l.bot || this.send(l.id, { t: "slo", d: n.s })));
          n.h && o && s.al && (s.hp = Math.max(s.hp, Math.min(this.mh(), s.hp + n.h)));
          return !1;
        }
        if (e.k == 5) {
          let a = this.abNear(r, n.r);
          for (let o of a)
            if (o.bot && this.foe(s, o)) {
              let l = r[0] - o.x,
                c = r[2] - o.z,
                h = Math.hypot(l, c) || 1;
              ((o.vx += (l / h) * 22 * t), (o.vz += (c / h) * 22 * t));
            }
          if (e.t < n.w) return !0;
          for (let o of a) this.abHit(e, o, n.d);
          return !1;
        }
        if (e.k == 6) {
          let a = 0;
          (e.q || []).forEach((o, l) => {
            let c = this.P.get(o);
            if (e.t < 0.08 + l * 0.14) a = 1;
            else c && c.al && this.abHit(e, c, [25, 18, 12][l]);
          });
          return !!a;
        }
        if (e.k == 7) {
          for (let a = 0; a <= e.l; a += 0.8) for (let o of this.abNear([e.o[0] + e.d[0] * a, e.o[1], e.o[2] + e.d[2] * a], n.r)) this.abHit(e, o, n.d);
          return !1;
        }
        if (e.k == 8) {
          if (e.t < n.w) return !0;
          let a = s.al ? [s.x, s.y + 1.3, s.z] : e.o;
          for (let o of this.P.values()) {
            if (!o.al) continue;
            let l = [o.x - a[0], o.y + o.h * 0.55 - a[1], o.z - a[2]],
              c = l[0] * e.d[0] + l[1] * e.d[1] + l[2] * e.d[2];
            if (c < 0 || c > n.m) continue;
            let h = Math.hypot(l[0] - e.d[0] * c, (l[1] - e.d[1] * c) * 0.6, l[2] - e.d[2] * c);
            h < n.r && this.v.los(a, [o.x, o.y + o.h * 0.55, o.z]) && this.abHit(e, o, n.d);
          }
          return !1;
        }
        if (e.k == 199) {
          // Her tam saniyede alandaki her rakibe 8
          if (e.t < e.n) return !0;
          for (let a of this.P.values()) a.al && Math.hypot(a.x - e.o[0], a.z - e.o[2]) < n.r && a.y > e.o[1] - 3 && a.y < e.o[1] + 6 && this.abHit(e, a, n.d, 6);
          return ++e.n <= n.w;
        }
        if (e.k == 100) {
          let a = 0,
            o = e.q || [];
          for (let l = 0; l < 8; l++) {
            if (e["s" + l]) continue;
            let c = o.length ? this.P.get(o[l % o.length]) : null,
              h = 0.35 + l * 0.09;
            if (e.t < h) {
              a = 1;
              continue;
            }
            if (!c || !c.al) {
              e["s" + l] = 1;
              continue;
            }
            if ((e.t - h) * n.v < Math.hypot(c.x - e.o[0], c.y - e.o[1], c.z - e.o[2])) {
              a = 1;
              continue;
            }
            ((e["s" + l] = 1), this.v.los([s.x, s.y + 1.6, s.z], [c.x, c.y + 1.1, c.z]) && this.abHit(e, c, n.d, 5));
          }
          return !!a && e.t < 3;
        }
        return !1;
      });
    },
  });
var CHK = "as3d_ch";
var chMap = (() => {
      try {
        return JSON.parse(localStorage.getItem(CHK)) || {};
      } catch {
        return {};
      }
    })();
var chOk = (i, t, d) => {
      let e = en[i];
      if (!e || e.ch == null || agSwOk(e.ch, t) || cwOk(e.ch, t)) return !0;
      // Ad değişse de kılıç hesabın numarasına bağlıdır
      for (let r of String(d || "").split(",").filter(Boolean)) {
        if (agSwOk(e.ch, "#" + r) || (chMap[e.ch] && chMap[e.ch][0] && chMap[e.ch][0].id == r)) return !0;
        if (e.ch >= 97 && e.ch <= 99) {
          let c = cwRun((h) => h.id == r);
          if (c > 0 && cwOrd(r).slice(0, c).includes(e.ch)) return !0;
        }
        if (e.ch == 100 && SZT.every((c, h) => agSwOk(h + 1, "#" + r) || Object.entries(chMap).some(([u, f]) => (u - 1) % SZT.length == h && f && f[0] && f[0].id == r))) return !0;
      }
      let n = chMap[e.ch];
      return !!n && n[0] && String(t || "").trim().toLowerCase() == String(n[0].n).trim().toLowerCase();
    };
var CHB = [
      "amk", "amq", "amına", "aminako", "amcık", "amcik", "orospu", "orosbu", "piç", "siktir", "sikerim", "sikeyim", "siktiğim", "siktigim", "sikik", "sikim", "yarrak", "yarak", "yarra", "ibne", "pezeveng", "pezevenk", "sikko", "sikiş", "sikis", "siker",
      "kahpe", "gavat", "şerefsiz", "serefsiz", "gerizekal", "götveren", "gotveren", "fuck", "fck", "shit", "bitch", "asshole", "cunt", "bastard", "nigg", "fagg", "whore", "slut", "motherf",
    ];
var CHX = ["aq", "amina", "sik", "göt", "salak", "aptal", "oç", "mk", "dick", "pic", "pussy", "dangalak", "embesil"];
var chN = (i) => i.toLocaleLowerCase("tr").replace(/[0@4]/g, (t) => ({ 0: "o", "@": "a", 4: "a" })[t]).replace(/1/g, "i").replace(/3/g, "e").replace(/\$/g, "s").replace(/(.)\1{2,}/g, "$1$1");
var chF = (i) =>
      String(i).replace(/[\p{L}\p{N}@$*]+/gu, (t) => {
        let e = chN(t),
          n = e.replace(/(.)\1+/g, "$1");
        return CHB.some((s) => e.startsWith(s) || n.startsWith(s)) || CHX.includes(e) || CHX.includes(n) ? "*".repeat(Math.min(6, t.length)) : t;
      });
var uyMAX = 1200;
var uyM = null;
var uyI = (i) => I[uyMat[i][0]];
var uyStair = (w, n) => Array.from({ length: n }, (t, e) => [0, 0, e * 0.5, w, (e + 1) * 0.5, 0.5]);
var uyP = {
      0: { n: ["Küp", "Cube"], s: [1, 1, 1], b: [[0, 0, 0, 1, 1, 1]] },
      1: { n: ["Büyük küp", "Big cube"], s: [2, 2, 2], b: [[0, 0, 0, 2, 2, 2]] },
      2: { n: ["Yarım blok", "Slab"], s: [1, 0.5, 1], b: [[0, 0, 0, 1, 0.5, 1]] },
      3: { n: ["Siper", "Cover"], s: [3, 1, 0.5], b: [[0, 0, 0, 3, 1, 0.5]] },
      4: { n: ["Duvar", "Wall"], s: [4, 3, 0.5], b: [[0, 0, 0, 4, 3, 0.5]] },
      5: { n: ["Uzun duvar", "Long wall"], s: [8, 3, 0.5], b: [[0, 0, 0, 8, 3, 0.5]] },
      6: { n: ["Kapılı duvar", "Doorway"], s: [4, 3, 0.5], b: [[0, 0, 0, 1, 3, 0.5], [3, 0, 0, 1, 3, 0.5], [1, 2.5, 0, 2, 0.5, 0.5]] },
      7: { n: ["Pencereli duvar", "Window wall"], s: [4, 3, 0.5], b: [[0, 0, 0, 4, 1, 0.5], [0, 2.5, 0, 4, 0.5, 0.5], [0, 1, 0, 1, 1.5, 0.5], [3, 1, 0, 1, 1.5, 0.5]] },
      8: { n: ["Zemin", "Floor"], s: [4, 0.5, 4], b: [[0, 0, 0, 4, 0.5, 4]] },
      9: { n: ["Büyük zemin", "Big floor"], s: [8, 0.5, 8], b: [[0, 0, 0, 8, 0.5, 8]] },
      20: { n: ["Kalın zemin", "Thick floor"], s: [4, 1, 4], b: [[0, 0, 0, 4, 1, 4]] },
      21: { n: ["Büyük kalın zemin", "Big thick floor"], s: [8, 1, 8], b: [[0, 0, 0, 8, 1, 8]] },
      22: { n: ["Çok kalın zemin", "Extra thick floor"], s: [4, 2, 4], b: [[0, 0, 0, 4, 2, 4]] },
      23: { n: ["Dar şerit", "Narrow strip"], s: [1, 0.5, 8], b: [[0, 0, 0, 1, 0.5, 8]] },
      24: { n: ["Şerit", "Strip"], s: [2, 0.5, 8], b: [[0, 0, 0, 2, 0.5, 8]] },
      25: { n: ["Uzun şerit", "Long strip"], s: [2, 0.5, 16], b: [[0, 0, 0, 2, 0.5, 16]] },
      26: { n: ["Dev zemin", "Huge floor"], s: [16, 0.5, 16], b: [[0, 0, 0, 16, 0.5, 16]] },
      10: { n: ["Merdiven", "Stairs"], s: [2, 3, 3], b: uyStair(2, 6) },
      11: { n: ["Sütun", "Pillar"], s: [1, 4, 1], b: [[0, 0, 0, 1, 4, 1]] },
      12: { n: ["Köprü", "Bridge"], s: [2.5, 1.5, 8], b: [[0, 0, 0, 2.5, 0.5, 8], [0, 0.5, 0, 0.5, 1, 8], [2, 0.5, 0, 0.5, 1, 8]] },
      13: {
        n: ["Ev", "House"],
        s: [7, 4, 7],
        b: [
          [0, 0, 0, 2.5, 3, 0.5], [4.5, 0, 0, 2.5, 3, 0.5], [2.5, 2.5, 0, 2, 0.5, 0.5],
          [0, 0, 6.5, 2.5, 3, 0.5], [4.5, 0, 6.5, 2.5, 3, 0.5], [2.5, 0, 6.5, 2, 1, 0.5], [2.5, 2.5, 6.5, 2, 0.5, 0.5],
          [0, 0, 0.5, 0.5, 3, 2], [0, 0, 4.5, 0.5, 3, 2], [0, 0, 2.5, 0.5, 1, 2], [0, 2.5, 2.5, 0.5, 0.5, 2],
          [6.5, 0, 0.5, 0.5, 3, 2], [6.5, 0, 4.5, 0.5, 3, 2], [6.5, 0, 2.5, 0.5, 1, 2], [6.5, 2.5, 2.5, 0.5, 0.5, 2],
          [0, 3, 0, 7, 0.5, 7, "roof"], [1, 3.5, 1, 5, 0.5, 5, "roof"],
        ],
      },
      14: {
        n: ["Kule", "Tower"],
        s: [5, 4.5, 8],
        b: [
          [0, 0, 0, 0.5, 3, 0.5], [4.5, 0, 0, 0.5, 3, 0.5], [0, 0, 4.5, 0.5, 3, 0.5], [4.5, 0, 4.5, 0.5, 3, 0.5], [0, 3, 0, 5, 0.5, 5],
          [0, 3.5, 0, 5, 1, 0.5], [0, 3.5, 0.5, 0.5, 1, 4.5], [4.5, 3.5, 0.5, 0.5, 1, 4.5], [0.5, 3.5, 4.5, 1, 1, 0.5], [3.5, 3.5, 4.5, 1, 1, 0.5],
          ...Array.from({ length: 6 }, (t, e) => [1.5, 0, 7.5 - e * 0.5, 2, (e + 1) * 0.5, 0.5]),
        ],
      },
      15: { n: ["Konteyner", "Container"], s: [6, 2.5, 2.5], b: [[0, 0, 0, 6, 2.5, 0.5], [0, 0, 2, 6, 2.5, 0.5], [0, 2, 0.5, 6, 0.5, 1.5]] },
      16: { n: ["Kasa", "Crate"], s: [1.5, 1.5, 1.5], b: [[0, 0, 0, 1.5, 1.5, 1.5, "crate"]] },
      17: { n: ["Ağaç", "Tree"], s: [3, 5, 3], b: [[1, 0, 1, 1, 3, 1, "bark"], [0, 2.5, 0, 3, 1.5, 3, "leaf"], [0.5, 4, 0.5, 2, 1, 2, "leaf"]] },
      18: { n: ["Çit", "Fence"], s: [4, 1, 0.5], b: [[0, 0.5, 0, 4, 0.5, 0.5], [0, 0, 0, 0.5, 0.5, 0.5], [1.5, 0, 0, 0.5, 0.5, 0.5], [3.5, 0, 0, 0.5, 0.5, 0.5]] },
      19: { n: ["Lamba", "Lamp"], s: [1, 4, 1], b: [[0.5, 0, 0.5, 0.5, 3.5, 0.5, "metal"], [0, 3.5, 0, 1, 0.5, 1, "lamp"]] },
      60: { n: ["Doğma yeri", "Spawn"], s: [1, 2, 1], b: [], c: "#5ac8ff" },
      61: { n: ["Sandık", "Chest"], s: [1, 1, 1], b: [], c: "#ffcf6b" },
      62: { n: ["Trambolin", "Jump pad"], s: [2, 0.5, 2], b: [], c: "#6fffa0" },
      63: { n: ["Lav", "Lava"], s: [2, 0.5, 2], b: [[0, 0, 0, 2, 0.5, 2, "nOr"]] },
      66: {
        n: ["Bitiş", "Finish"],
        s: [5, 4, 2],
        b: [...Array.from({ length: 10 }, (t, e) => [e % 5, 0, (e / 5) | 0, 1, 0.5, 1, ((e % 5) + ((e / 5) | 0)) % 2 ? "asph" : "marb"]), [0, 0.5, 0.5, 0.5, 3, 0.5, "metal"], [4.5, 0.5, 0.5, 0.5, 3, 0.5, "metal"], [0, 3.5, 0.5, 5, 0.5, 0.5, "haz"]],
      },
      67: { n: ["Kayıt noktası", "Checkpoint"], s: [2, 0.5, 2], b: [[0, 0, 0, 2, 0.5, 2, "nCy"]] },
      // Kod istemeyen parçalar: ışınlayıcılar aynı renktekine götürür, şerit okun yönüne iter
      69: { n: ["Işınlayıcı", "Teleporter"], s: [2, 0.5, 2], b: [[0, 0, 0, 2, 0.5, 2, "asph"], [0.5, 0, 0.5, 1, 0.5, 1]] },
      70: { n: ["Hız şeridi", "Speed strip"], s: [2, 0.5, 4], b: [[0, 0, 0, 2, 0.5, 4, "asph"], ...[0, 1].flatMap((t) => [[0, 0, t * 2 + 0.5, 0.5, 0.5, 0.5, "haz"], [1.5, 0, t * 2 + 0.5, 0.5, 0.5, 0.5, "haz"], [0.5, 0, t * 2 + 1, 1, 0.5, 0.5, "haz"]])] },
      71: { n: ["Can paketi", "Health pack"], s: [1, 1, 1], b: [], c: "#ff5a6e" },
      72: { n: ["Buz", "Ice"], s: [4, 0.5, 4], b: [[0, 0, 0, 4, 0.5, 4, "win"]] },
      64: { n: ["Düğme", "Button"], s: [1, 0.25, 1], b: [], c: "#ff3b3b" },
      65: { n: ["Bölge", "Zone"], s: [4, 3, 4], b: [], c: "#3bd5ff" },
      68: { n: ["Karakter", "Character"], s: [1, 2, 1], b: [], c: "#ffb37a" },
    };
var uySz = (i, t) => {
      let [e, n, s] = uyP[i].s;
      return t & 1 ? [s, n, e] : [e, n, s];
    };
var uyBx = (i) => {
      let t = uyP[i[0]],
        [e, , n] = t.s,
        r = i[3] / 2,
        a = i[4] / 2;
      return t.b.map(([o, l, c, h, u, f, m]) => {
        let [x, p, g, d] = i[5] == 1 ? [n - c - f, o, f, h] : i[5] == 2 ? [e - o - h, n - c - f, h, f] : i[5] == 3 ? [c, e - o - h, f, h] : [o, c, h, f];
        return [i[2] / 2 + x, r + l, a + p, g, u, d, m ? I[m] : uyI(i[1]), m];
      });
    };
var uyC = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
var uyPk = (i) =>
      i
        .map((t) => {
          let e = t[0] * 128 + t[1] * 4 + t[5],
            n = t[2] * 16384 + t[3] * 256 + t[4];
          return uyC[(e >> 12) & 63] + uyC[(e >> 6) & 63] + uyC[e & 63] + uyC[(n >> 18) & 63] + uyC[(n >> 12) & 63] + uyC[(n >> 6) & 63] + uyC[n & 63];
        })
        .join("");
var uyUn = (i) => {
      let t = [];
      if (typeof i != "string") return t;
      for (let e = 0; e + 7 <= i.length && t.length < uyMAX; e += 7) {
        let n = [...i.slice(e, e + 7)].map((o) => uyC.indexOf(o));
        if (n.some((o) => o < 0)) continue;
        let s = n[0] * 4096 + n[1] * 64 + n[2],
          r = n[3] * 262144 + n[4] * 4096 + n[5] * 64 + n[6],
          a = [s >> 7, (s >> 2) & 31, r >> 14, (r >> 8) & 63, r & 255, s & 3];
        uyIn(a) && t.push(a);
      }
      return t;
    };
var uyIn = (i) => {
      if (!uyP[i[0]] || !uyMat[i[1]]) return !1;
      let [t, e, n] = uySz(i[0], i[5]);
      return i[2] >= 2 && i[4] >= 2 && i[3] >= 2 && i[2] / 2 + t <= 63 && i[4] / 2 + n <= 63 && i[3] / 2 + e <= 18.5;
    };
var uyNm = (i) =>
      String(i || "")
        .replace(/[<>&"'`\\\u0000-\u001f\u200b-\u200f\u202a-\u202e]/g, "")
        .trim()
        .slice(0, 22) || L("Haritam", "My map");
var uyNum = (i, t, e, n) => (Number.isFinite(+i) ? St(Math.round(+i), t, e) : n);
var uyCl = (i) => {
      i = i && typeof i == "object" ? i : {};
      let t = i.r && typeof i.r == "object" ? i.r : {};
      return {
        n: uyNm(i.n),
        d: typeof i.d == "string" ? i.d.slice(0, uyMAX * 7) : "",
        f: uyNum(i.f, 0, uyMat.length - 1, 0),
        th: uyNum(i.th, 0, 3, 0),
        r: {
          m: ["dm", "tdm", "gg", "zm", "duel"].includes(t.m) ? t.m : "dm",
          t: uyNum(t.t, 60, 900, 150),
          b: uyNum(t.b, 0, 9, 5),
          df: uyNum(t.df, 0, 2, 0),
          w: t.sk ? 0 : uyNum(t.w, 0, (1 << Lt.length) - 1, 0),
          sk: t.sk ? 1 : 0,
          g: [32, 20, 13, 8, 4].includes(t.g) ? t.g : 20,
          e: uyNum(t.e, 0, 2, 0),
          fl: t.fl === 0 ? 0 : 1,
          sw: uyNum(t.sw, 2, 64, 64),
          sl: uyNum(t.sl, 2, 64, 64),
          el: t.el ? 1 : 0,
          pv: t.pv ? 1 : 0,
          pk: t.pk ? 1 : 0,
          tu: [1, 2, 3, 5, 7, 10].includes(t.tu) ? t.tu : 1,
          hz: t.hz ? 1 : 0,
          // Can ve savaş
          hp: [1, 50, 100, 150, 200].includes(t.hp) ? t.hp : 100,
          rg: [0, 1, 2].includes(t.rg) ? t.rg : 1,
          rs: [0, 1, 3, 5, 10].includes(t.rs) ? t.rs : 0,
          dm: [0.5, 1, 2, 99].includes(t.dm) ? t.dm : 1,
          hs: t.hs ? 1 : 0,
          vk: [0, 25, 50, 200].includes(t.vk) ? t.vk : 0,
          am: t.am ? 1 : 0,
          sc: [0, 5, 10, 20, 30, 50, 100].includes(t.sc) ? t.sc : 0,
          // Hareket
          sp: [70, 100, 130, 160, 200].includes(t.sp) ? t.sp : 100,
          jp: [0, 100, 130, 160, 200].includes(t.jp) ? t.jp : 100,
          dj: uyNum(t.dj, 0, 2, 0),
          ds: uyNum(t.ds, 0, 3, 0),
          fd: t.fd ? 1 : 0,
          // Görünüm
          cm: uyNum(t.cm, 0, 2, 0),
          fg: uyNum(t.fg, 0, 3, 0),
          nt: uyNum(t.nt, 0, 2, 0),
          nm: t.nm ? 1 : 0,
        },
        ki: /^[a-zA-Z0-9_]{1,30}$/.test(i.ki || "") ? i.ki : "",
        o: uoCl(i.o),
        k: uoKl(i.k),
      };
    };
var uySet = (i) => {
      uyM = uyCl(i);
      $a[5] = uyM.n;
      Zm[5] = Zm[uyM.th];
      eM[5] = eM[uyM.th];
      return uyM;
    };
function uyBuild(i) {
    let t = i || uySet(null),
      e = new Gr(64, 20, 64),
      n = uyUn(t.d);
    let w = [3, 1, 0][t.r.e];
    // Taban ortada durur; küçükse çevresi boşluktur
    t.r.fl && e.b(32 - Math.floor(t.r.sw / 2), 0, 32 - Math.floor(t.r.sl / 2), t.r.sw, 1, t.r.sl, uyI(t.f));
    w && e.b(0, 1, 0, 64, w, 1, I.metal).b(0, 1, 63, 64, w, 1, I.metal).b(0, 1, 0, 1, w, 64, I.metal).b(63, 1, 0, 1, w, 64, I.metal);
    ((e.um = 1), (e.gr = t.r.g), (e.ws = t.r.sp / 100), (e.wj = t.r.jp / 100), (e.aj = t.r.dj), (e.nw = t.r.e == 2), (e.vd = e.nw || !t.r.fl || t.r.sw < 64 || t.r.sl < 64), (e.pk = t.o.length ? 16 : 0));
    for (let r of n) for (let a of uyBx(r)) e.b(a[0], a[1], a[2], a[3], a[4], a[5], a[6]);
    for (let r of n) {
      let a = r[2] / 2,
        o = r[3] / 2,
        l = r[4] / 2;
      if (r[0] == 63) {
        let [c, , h] = uySz(63, r[5]);
        (e.lava || (e.lava = [])).push([a, o + 0.5, l, a + c, l + h]);
        // Botlar lavın üstünü yürünecek yer saymaz
        for (let u = Math.floor(a); u < a + c; u++) for (let f = Math.floor(l); f < l + h; f++) (e.lvc || (e.lvc = new Map())).set(u + f * 64, o + 0.5);
      } else if (r[0] == 66) {
        let [c, , h] = uySz(66, r[5]);
        (e.fin || (e.fin = [])).push([a, o, l, a + c, o + 3.4, l + h]);
      } else if (r[0] == 67) (e.cpl || (e.cpl = [])).push([a, o + 0.3, l, a + 2, o + 1.6, l + 2]);
      else if (r[0] == 62) e.pads.push([a + 1, o + 0.5, l + 1, 12]);
      else if (r[0] == 69) (e.tel || (e.tel = [])).push([a + 1, o + 0.5, l + 1, r[1]]);
      else if (r[0] == 71) (e.kit || (e.kit = [])).push([a + 0.5, o, l + 0.5]);
      else if (r[0] == 70 || r[0] == 72) {
        let [c, , h] = uySz(r[0], r[5]),
          u = (r[5] * Math.PI) / 2;
        r[0] == 70 ? (e.bst || (e.bst = [])).push([a, o + 0.5, l, a + c, l + h, Math.round(Math.sin(u)), Math.round(Math.cos(u))]) : (e.ice || (e.ice = [])).push([a, o + 0.5, l, a + c, l + h]);
      }
      else if (r[0] == 61) e.chests.length < 24 && e.chests.push([a + 0.5, o, l + 0.5, (r[5] * Math.PI) / 2]);
      else if (r[0] == 60) e.spawns.length < 24 && uyFree(e, a + 0.5, o, l + 0.5) && e.spawns.push([a + 0.5, o, l + 0.5, (r[5] * Math.PI) / 2]);
    }
    // Yeterince doğma yeri konmadıysa boş yerlerden tamamla
    let sf = t.r.pk && e.spawns.length;
    if (!sf && e.spawns.length < 2)
      for (let r of [7, 57, 20, 44, 32])
        for (let a of [7, 57, 32, 20, 44]) {
          if (e.spawns.length >= 10) break;
          for (let o of [1, e.floor(a + 0.5, 18, r + 0.5)])
            if (o > 0.4 && e.hit(a + 0.2, o - 0.3, r + 0.2, a + 0.8, o - 0.01, r + 0.8) && uyFree(e, a + 0.5, o, r + 0.5)) {
              e.spawns.push([a + 0.5, o, r + 0.5, Math.atan2(32 - a, 32 - r)]);
              break;
            }
        }
    // Küçük tabanda doğma yerlerini tabanın içinden ara
    if (!sf && e.spawns.length < 6)
      for (let r = 2; r < 32 && e.spawns.length < 10; r += 3)
        for (let a = 0; a < 8 && e.spawns.length < 10; a++) {
          let o = Math.floor(32 + Math.sin((a * Math.PI) / 4) * r),
            l = Math.floor(32 + Math.cos((a * Math.PI) / 4) * r),
            c = e.floor(o + 0.5, 18, l + 0.5);
          c > 0.4 && e.hit(o + 0.2, c - 0.3, l + 0.2, o + 0.8, c - 0.01, l + 0.8) && uyFree(e, o + 0.5, c, l + 0.5) && !e.spawns.some((h) => Math.hypot(h[0] - o - 0.5, h[2] - l - 0.5) < 2.5) && e.spawns.push([o + 0.5, c, l + 0.5, Math.atan2(32 - o, 32 - l)]);
        }
    // Hiç basılacak yer yoksa ortaya küçük bir başlangıç adası
    e.spawns.length || (e.floor(32, 19.9, 32) || e.b(29, 0, 29, 6, 1, 6, uyI(t.f)), e.spawns.push([32, e.floor(32, 19.9, 32), 32, 0]));
    return e;
  }
var uyFree = (i, t, e, n) => !i.hit(t - 0.4, e + 0.05, n - 0.4, t + 0.4, e + 1.8, n + 0.4);
var uyW = (i, t) => {
      let n = i.map == 5 && i.o.um && !i.M.gg ? i.o.um.r.w : 0;
      if (!n || (n >> t) & 1) return t;
      // Bıçak zaten herkeste var: yalnız tek başına seçildiyse başlangıç silahı olur
      let s = Lt.map((r, a) => a).filter((r) => (n >> r) & 1 && r != 2);
      return s.length ? s[(ve() * s.length) | 0] : 2;
    };
var uoMAX = 150;
var uoTM = 80;
var UK = {
      e_start: ["oyun başlayınca", "when the game starts", "e", ""],
      e_every: ["her %n saniyede", "every %n seconds", "e", "n"],
      e_btn: ["%o düğmesine basılınca", "when button %o is pressed", "e", "o"],
      e_zin: ["oyuncu %o bölgesine girince", "when a player enters zone %o", "e", "o"],
      e_zout: ["oyuncu %o bölgesinden çıkınca", "when a player leaves zone %o", "e", "o"],
      e_kill: ["oyuncu birini öldürünce", "when a player gets a kill", "e", ""],
      e_touch: ["oyuncu %o nesnesine değince", "when a player touches %o", "e", "o"],
      e_talk: ["oyuncu %o ile konuşunca", "when a player talks to %o", "e", "o"],
      e_got: ["%s haberi gelince", "when I receive %s", "e", "s"],
      e_die: ["oyuncu ölünce", "when a player dies", "e", ""],
      e_spawn: ["oyuncu doğunca", "when a player spawns", "e", ""],
      e_jump: ["oyuncu zıplayınca", "when a player jumps", "e", ""],
      e_hurt: ["oyuncu hasar alınca", "when a player is hurt", "e", ""],
      e_join: ["oyuncu oyuna katılınca", "when a player joins", "e", ""],
      e_key: ["oyuncu özel tuşa (V) basınca", "when a player presses the special key (V)", "e", ""],
      e_time: ["%n saniye kalınca", "when %n seconds are left", "e", "n"],
      e_cond: ["%B olunca", "when %B becomes true", "e", "B"],
      c_wait: ["%n saniye bekle", "wait %n seconds", "c", "n"],
      c_until: ["%B olana kadar bekle", "wait until %B", "c", "B"],
      c_rep: ["%n kez tekrarla", "repeat %n times", "c", "nC"],
      c_whl: ["%B olduğu sürece tekrarla", "repeat while %B", "c", "BC"],
      c_ever: ["sürekli tekrarla", "forever", "c", "C"],
      c_all: ["hayattaki her oyuncu için", "for each player alive", "c", "C"],
      c_obs: ["her %o kopyası için", "for each copy of %o", "c", "oC"],
      c_brk: ["döngüden çık", "leave the loop", "c", ""],
      c_if: ["eğer %B ise", "if %B then", "c", "BC"],
      c_ife: ["eğer %B ise", "if %B then", "c", "BCC"],
      c_one: ["şu bloklardan birini rastgele çalıştır", "run one of these at random", "c", "C"],
      c_send: ["%s haberini gönder", "broadcast %s", "c", "s"],
      c_stop: ["bu kodu durdur", "stop this script", "c", ""],
      o_spawn: ["%T nesnesinden x: %n y: %n z: %n konumunda yarat", "create %T at x: %n y: %n z: %n", "o", "Tnnn"],
      o_go: ["%O nesnesini x: %n y: %n z: %n konumuna götür", "move %O to x: %n y: %n z: %n", "o", "Onnn"],
      o_glide: ["%O nesnesini %n saniyede x: %n y: %n z: %n konumuna kaydır", "glide %O in %n secs to x: %n y: %n z: %n", "o", "Onnnn"],
      o_slide: ["%O nesnesini %n saniyede x: %n y: %n z: %n konumuna kaydırmaya başla", "start gliding %O in %n secs to x: %n y: %n z: %n", "o", "Onnnn"],
      o_by: ["%O nesnesini x: %n y: %n z: %n kadar kaydır", "move %O by x: %n y: %n z: %n", "o", "Onnn"],
      o_rot: ["%O nesnesini %n derece çevir", "turn %O %n degrees", "o", "On"],
      o_col: ["%O nesnesinin rengini %K yap", "set %O color to %K", "o", "OK"],
      o_say: ["%O üstünde %s yazsın", "above %O write %s", "o", "Os"],
      o_hide: ["%O nesnesini gizle", "hide %O", "o", "O"],
      o_show: ["%O nesnesini göster", "show %O", "o", "O"],
      o_del: ["%O nesnesini yok et", "delete %O", "o", "O"],
      o_delin: ["%O nesnesini %n saniye sonra yok et", "delete %O after %n secs", "o", "On"],
      o_dal: ["%o nesnesinin tüm kopyalarını yok et", "delete all copies of %o", "o", "o"],
      o_sz: ["%O boyutunu yüzde %n yap", "set %O size to %n percent", "o", "On"],
      o_pas: ["%O içinden geçilebilsin", "let players walk through %O", "o", "O"],
      o_sol: ["%O katı olsun", "make %O solid", "o", "O"],
      o_chs: ["%O nesnesi %P peşinden %n hızla gitsin", "%O chases %P at speed %n", "o", "OPn"],
      o_stp: ["%O dursun", "stop %O", "o", "O"],
      o_top: ["%O nesnesini %P yanına götür", "move %O to %P", "o", "OP"],
      p_msg: ["%P ekranına %s yaz", "show %s to %P", "p", "Ps"],
      p_hp: ["%P canını %n değiştir", "change %P health by %n", "p", "Pn"],
      p_shp: ["%P canını %n yap", "set %P health to %n", "p", "Pn"],
      p_shl: ["%P %n kalkan alsın", "give %P a shield of %n", "p", "Pn"],
      p_god: ["%P %n saniye hasar almasın", "%P takes no damage for %n secs", "p", "Pn"],
      p_kill: ["%P öldür", "eliminate %P", "p", "P"],
      p_tp: ["%P x: %n y: %n z: %n konumuna ışınla", "teleport %P to x: %n y: %n z: %n", "p", "Pnnn"],
      p_tpo: ["%P %O nesnesinin üstüne ışınla", "teleport %P onto %O", "p", "PO"],
      p_rsp: ["%P baştan doğsun", "respawn %P", "p", "P"],
      p_gun: ["%P eline %W ver", "give %P a %W", "p", "PW"],
      p_ung: ["%P kodla verilen silahını al", "take the given weapon from %P", "p", "P"],
      p_pts: ["%P puanını %n değiştir", "change %P score by %n", "p", "Pn"],
      p_spt: ["%P puanını %n yap", "set %P score to %n", "p", "Pn"],
      p_ask: ["olaydaki oyuncuya sor: %s 1: %s 2: %s", "ask event player: %s 1: %s 2: %s", "p", "sss"],
      p_save: ["%P bulunduğu yerde yeniden doğsun", "%P respawns from here", "p", "P"],
      p_spd: ["%P hızını yüzde %n yap", "set %P speed to %n percent", "p", "Pn"],
      p_jmp: ["%P zıplama gücünü yüzde %n yap", "set %P jump power to %n percent", "p", "Pn"],
      p_push: ["%P x: %n y: %n z: %n gücüyle fırlat", "launch %P with x: %n y: %n z: %n", "p", "Pnnn"],
      p_frz: ["%P %n saniye donsun", "freeze %P for %n secs", "p", "Pn"],
      p_inv: ["%P %n saniye görünmez olsun", "make %P invisible for %n secs", "p", "Pn"],
      p_big: ["%P ekranına büyük %s yaz", "show big text %s to %P", "p", "Ps"],
      p_tnt: ["%P ekranını %K renge yüzde %n boya", "tint the screen of %P %K by %n percent", "p", "PKn"],
      p_shk: ["%P ekranını salla", "shake the screen of %P", "p", "P"],
      p_c3: ["%P arkadan görünsün", "%P uses third person view", "p", "P"],
      p_c1: ["%P kendi gözünden baksın", "%P uses first person view", "p", "P"],
      p_bxy: ["%P içindeki botlar x: %n y: %n z: %n noktasına gitsin", "bots in %P go to x: %n y: %n z: %n", "p", "Pnnn"],
      p_bgo: ["%P içindeki botlar en yakın %o nesnesine gitsin", "bots in %P go to the nearest %o", "p", "Po"],
      p_bfr: ["%P içindeki botlar serbest kalsın", "bots in %P are free again", "p", "P"],
      p_team: ["%P karşı takıma geçsin", "%P switches team", "p", "P"],
      g_snd: ["%S sesini çal", "play sound %S", "g", "S"],
      p_snd: ["%P için %S sesini çal", "play sound %S for %P", "g", "PS"],
      g_time: ["kalan süreyi %n saniye değiştir", "change time left by %n seconds", "g", "n"],
      g_tms: ["kalan süreyi %n saniye yap", "set time left to %n seconds", "g", "n"],
      g_grv: ["yer çekimini yüzde %n yap", "set gravity to %n percent", "g", "n"],
      g_fog: ["sisi yüzde %n yap", "set fog to %n percent", "g", "n"],
      g_bum: ["x: %n y: %n z: %n konumunda %n hasarlı patlama", "explosion at x: %n y: %n z: %n with damage %n", "g", "nnnn"],
      g_fx: ["%K parçacıklar saç x: %n y: %n z: %n", "%K particles at x: %n y: %n z: %n", "g", "Knnn"],
      g_end: ["oyunu bitir, kazanan: %P", "end the game, winner: %P", "g", "P"],
      g_def: ["%g grubu", "group %g", "k", "g"],
      g_run: ["%g grubunu çalıştır", "run group %g", "k", "g"],
      v_set: ["%V değişkenini %n yap", "set %V to %n", "v", "Vn"],
      v_add: ["%V değişkenini %n değiştir", "change %V by %n", "v", "Vn"],
      v_show: ["%V değişkenini ekranda göster", "show variable %V", "v", "V"],
      v_hide: ["%V değişkenini ekrandan gizle", "hide variable %V", "v", "V"],
      pv_set: ["%P için %V değişkenini %n yap", "for %P set %V to %n", "v", "PVn"],
      pv_add: ["%P için %V değişkenini %n değiştir", "for %P change %V by %n", "v", "PVn"],
      pv_shw: ["%V herkese kendi değeriyle görünsün", "show each player their own %V", "v", "V"],
      r_pv: ["olaydaki oyuncunun %V değeri", "event player's %V", "v", "V"],
      r_add: ["%n + %n", "%n + %n", "r", "nn"],
      r_sub: ["%n - %n", "%n - %n", "r", "nn"],
      r_mul: ["%n × %n", "%n × %n", "r", "nn"],
      r_div: ["%n ÷ %n", "%n ÷ %n", "r", "nn"],
      r_mod: ["%n mod %n", "%n mod %n", "r", "nn"],
      r_rou: ["%n yuvarla", "round %n", "r", "n"],
      r_flo: ["%n aşağı yuvarla", "round down %n", "r", "n"],
      r_abs: ["%n mutlak değeri", "absolute value of %n", "r", "n"],
      r_min: ["%n ile %n küçük olanı", "smaller of %n and %n", "r", "nn"],
      r_max: ["%n ile %n büyük olanı", "larger of %n and %n", "r", "nn"],
      r_sqr: ["%n karekökü", "square root of %n", "r", "n"],
      r_sin: ["%n derecenin sinüsü", "sin of %n degrees", "r", "n"],
      r_cos: ["%n derecenin kosinüsü", "cos of %n degrees", "r", "n"],
      r_rnd: ["%n ile %n arasında rastgele", "pick random %n to %n", "r", "nn"],
      r_join: ["%s ile %s birleştir", "join %s %s", "r", "ss"],
      r_var: ["%V", "%V", "v", "V"],
      r_time: ["kalan süre", "time left", "a", ""],
      r_ans: ["verilen cevap", "answer", "a", ""],
      r_el: ["oyun başından beri geçen süre", "seconds since start", "a", ""],
      r_alive: ["canlı oyuncu sayısı", "players alive", "a", ""],
      r_php: ["olaydaki oyuncunun canı", "event player's health", "a", ""],
      r_ppts: ["olaydaki oyuncunun puanı", "event player's score", "a", ""],
      r_px: ["olaydaki oyuncunun x konumu", "event player's x", "a", ""],
      r_py: ["olaydaki oyuncunun y konumu", "event player's y", "a", ""],
      r_pz: ["olaydaki oyuncunun z konumu", "event player's z", "a", ""],
      r_spd: ["olaydaki oyuncunun hızı", "event player's speed", "a", ""],
      r_nm: ["olaydaki oyuncunun adı", "event player's name", "a", ""],
      r_rnk: ["olaydaki oyuncunun sırası", "event player's rank", "a", ""],
      r_tm: ["olaydaki oyuncunun takımı (1 ya da 2)", "event player's team (1 or 2)", "a", ""],
      r_onm: ["diğer oyuncunun adı", "other player's name", "a", ""],
      r_num: ["oyuncu sayısı", "number of players", "a", ""],
      r_tops: ["en yüksek puan", "highest score", "a", ""],
      r_topn: ["birincinin adı", "leader's name", "a", ""],
      r_rd: ["kaçıncı tur", "round number", "a", ""],
      r_ox: ["%O x konumu", "x of %O", "a", "O"],
      r_oy: ["%O y konumu", "y of %O", "a", "O"],
      r_oz: ["%O z konumu", "z of %O", "a", "O"],
      r_ocn: ["%o kopya sayısı", "copies of %o", "a", "o"],
      r_dst: ["olaydaki oyuncunun %O nesnesine uzaklığı", "event player's distance to %O", "a", "O"],
      b_lt: ["%n < %n", "%n < %n", "b", "nn"],
      b_gt: ["%n > %n", "%n > %n", "b", "nn"],
      b_eq: ["%n = %n", "%n = %n", "b", "nn"],
      b_ne: ["%n ≠ %n", "%n ≠ %n", "b", "nn"],
      b_le: ["%n ≤ %n", "%n ≤ %n", "b", "nn"],
      b_ge: ["%n ≥ %n", "%n ≥ %n", "b", "nn"],
      b_chn: ["yüzde %n ihtimal", "%n percent chance", "b", "n"],
      b_touch: ["olaydaki oyuncu %o nesnesine değiyor", "event player is touching %o", "a", "o"],
      b_nr: ["olaydaki oyuncu %O nesnesine %n metreden yakın", "event player is within %n m of %O", "a", "On"],
      b_alv: ["olaydaki oyuncu hayatta", "event player is alive", "a", ""],
      b_gnd: ["olaydaki oyuncu yerde", "event player is on the ground", "a", ""],
      b_gun: ["olaydaki oyuncunun elinde %W var", "event player holds %W", "a", "W"],
      b_bot: ["olaydaki oyuncu bot", "event player is a bot", "a", ""],
      b_and: ["%B ve %B", "%B and %B", "b", "BB"],
      b_or: ["%B veya %B", "%B or %B", "b", "BB"],
      b_not: ["%B değil", "not %B", "b", "B"],
    };
var uoSn = [["beep", "Zil", "Beep"], ["coin", "Para", "Coin"], ["lvl", "Seviye", "Level up"], ["win", "Kazanma", "Win"], ["lose", "Kaybetme", "Lose"], ["boom", "Patlama", "Boom"], ["pad", "Zıplama", "Bounce"], ["brk", "Kırılma", "Break"]];
var uoCo = [["#e23b3b", "Kırmızı", "Red"], ["#ff8a2a", "Turuncu", "Orange"], ["#f2c21b", "Sarı", "Yellow"], ["#2eb35b", "Yeşil", "Green"], ["#22c8e6", "Camgöbeği", "Cyan"], ["#2f6fd0", "Mavi", "Blue"], ["#8e4fe0", "Mor", "Purple"], ["#ff5fae", "Pembe", "Pink"], ["#f4f6ff", "Beyaz", "White"], ["#23252e", "Siyah", "Black"]];
var uoRep = (i) => /^[rb]_/.test(i);
var uoKl = (i) => {
      let t = 0,
        e = (r) => (typeof r == "string" ? uoNm(r).slice(0, 40) : ""),
        n = (r) => (Number.isFinite(+r) ? Math.max(-1e6, Math.min(1e6, +r)) : 0),
        s = (r, a) => {
          if (!Array.isArray(r) || typeof r[0] != "string" || !UK[r[0]] || ++t > 400 || a > 9) return null;
          let o = UK[r[0]][3],
            l = [r[0]];
          for (let c = 0; c < o.length; c++) {
            let h = o[c],
              u = r[c + 1];
            if (h == "C") l.push({ b: Array.isArray(u && u.b) ? u.b.map((f) => s(f, a + 1)).filter((f) => f && !uoRep(f[0]) && f[0] != "g_def" && f[0][0] != "e") : [] });
            else if (h == "B") l.push(Array.isArray(u) ? s(u, a + 1) : null);
            else if (h == "n") l.push(Array.isArray(u) ? s(u, a + 1) || 0 : n(u));
            else if (h == "s") l.push(Array.isArray(u) ? s(u, a + 1) || "" : typeof u == "number" ? u : typeof u == "string" ? uoTx(u, r[0]) : "");
            else if (h == "S" || h == "K") l.push(St(n(u) | 0, 0, (h == "S" ? uoSn : uoCo).length - 1));
            else if (h == "W") l.push(St(n(u) | 0, 0, Lt.length - 1));
            else l.push(e(u));
          }
          return l;
        };
      i = i && typeof i == "object" ? i : {};
      let r = Array.isArray(i.v) ? [...new Set(i.v.map(e).filter(Boolean))].slice(0, 20) : [],
        g = Array.isArray(i.g) ? [...new Set(i.g.map((o) => e(o).slice(0, 16)).filter(Boolean))].slice(0, 20) : [],
        a = (Array.isArray(i.s) ? i.s : [])
          .slice(0, 40)
          .map((o) => {
            if (!o || typeof o != "object") return null;
            let l = o.e ? s(o.e, 0) : null,
              c = Array.isArray(o.b) ? o.b.map((h) => s(h, 1)).filter((h) => h && !uoRep(h[0]) && h[0][0] != "e" && h[0] != "g_def") : [],
              h = { e: l && (l[0][0] == "e" || l[0] == "g_def") ? l : null, b: c };
            typeof o.i == "string" && /^[a-z0-9]{1,8}$/.test(o.i) && (h.i = o.i);
            Number.isFinite(+o.x) && Number.isFinite(+o.y) && ((h.x = Math.max(0, Math.min(4e3, Math.round(+o.x)))), (h.y = Math.max(0, Math.min(4e3, Math.round(+o.y)))));
            return h.e || h.b.length ? h : null;
          })
          .filter(Boolean);
      for (let o of a) o.e && o.e[0] == "g_def" && o.e[1] && !g.includes(o.e[1]) && g.length < 20 && g.push(o.e[1]);
      return { v: r, s: a, g };
    };
var uoTx = (i, t) => {
      let e = String(i ?? "").replace(/[<>&"'`\\\u0000-\u001f\u200b-\u200f\u202a-\u202e]/g, "").slice(0, 80);
      return t == "c_send" || t == "e_got" ? e.trim() : e;
    };
var uoNm = (i) =>
      String(i ?? "")
        .replace(/[<>&"'`\\\u0000-\u001f\u200b-\u200f\u202a-\u202e]/g, "")
        .trim()
        .slice(0, 80);
var uoCl = (i) =>
      (Array.isArray(i) ? i : [])
        .slice(0, uoTM)
        .map((t) => {
          // Birleştirilmiş nesne birden çok parçadan oluşur; düğme ve bölge tek başınadır
          let e = Array.isArray(t) ? uyUn(String(t[1] || "")).slice(0, 60) : [];
          return e.length && e.every((n) => n[0] < 60 || n[0] >= 63) && (e.length == 1 || !e.some((n) => n[0] == 64 || n[0] == 65 || n[0] == 68)) ? [uoNm(t[0]).slice(0, 16) || "nesne", uyPk(e), t[2] ? 1 : 0] : null;
        })
        .filter(Boolean);
var uoBxs = (i) => {
      let t = 1e9,
        e = 1e9,
        n = 1e9,
        s = [];
      for (let r of i) ((t = Math.min(t, r[2])), (e = Math.min(e, r[3])), (n = Math.min(n, r[4])));
      for (let r of i) {
        let a = uyBx(r);
        a.length || (a = [[r[2] / 2, r[3] / 2, r[4] / 2, ...uySz(r[0], r[5]), 0]]);
        for (let o of a) s.push([o[0] - t / 2, o[1] - e / 2, o[2] - n / 2, o[3], o[4], o[5], uoCol(o, r)]);
      }
      return { bx: s, mn: [t / 2, e / 2, n / 2], pk: uyPk(i.map((r) => [r[0], r[1], r[2] - t + 2, r[3] - e + 2, r[4] - n + 2, r[5]])) };
    };
var uoCol = (i, t) => uyP[t[0]].c || (i[7] ? (uyMat.find((e) => e[0] == i[7]) || [0, "#6b4a30"])[1] : uyMat[t[1]][1]);
class UOb {
    constructor(i, t) {
      ((this.v = i), (this.r = t), (this.m = new Map()), (this.n = 0));
    }
    // Haritadaki nesneleri sırayla kurar; numaraları her cihazda aynı olur
    init(i) {
      for (let t of uoCl(i)) {
        let e = uyUn(t[1]);
        this.add(++this.n, t[0], e, ...uoBxs(e).mn, t[2], 1);
      }
    }
    add(i, t, e, n, s, r, a, o) {
      if (this.m.size >= uoMAX || !Array.isArray(e) || !e.length) return null;
      let c = uoBxs(e),
        h = { id: i, nm: t, ops: e, op: e[0], t: e[0][0], bx: c.bx, pk: c.pk, x: n, y: s, z: r, hid: a ? 1 : 0, orig: o, q: [], mv: null, rq: 0 };
      // Düğme ve bölge katı değildir: içinden geçilir
      ((h.solid = e[0] != 64 && e[0] != 65), this.m.set(i, h), this.r && this.mesh(h), this.place(h));
      return h;
    }
    mesh(i) {
      if (i.t == 65) return;
      if (i.t == 68) {
        i.npc && ie.remove(i.npc.g);
        ((i.npc = new Ts(i.op[1] % e0.length, null)), i.npc.g.position.set(i.x + 0.5, i.y, i.z + 0.5), i.npc.g.scale.setScalar(i.sc || 1), ie.add(i.npc.g));
        return;
      }
      let t = new Ve();
      for (let e of i.bx) {
        let n = new kt(Sr, uoMat(i.col != null ? uoCo[i.col][0] : e[6], 0));
        (n.scale.set(e[3], e[4], e[5]), n.position.set(e[0] + e[3] / 2, e[1] + e[4] / 2, e[2] + e[5] / 2), (n.castShadow = !0), t.add(n));
      }
      ((i.g = t), ie.add(t));
    }
    place(i) {
      let t = this.v.dyn;
      if ((i.q.length && (this.v.dyn = t = t.filter((e) => !i.q.includes(e))), (i.q = []), !i.hid && i.solid))
        for (let e of i.bx) {
          let n = { id: "u" + i.id, uo: 1, x0: i.x + e[0], y0: i.y + e[1], z0: i.z + e[2] };
          ((n.x1 = n.x0 + e[3]), (n.y1 = n.y0 + e[4]), (n.z1 = n.z0 + e[5]), i.q.push(n), t.push(n));
        }
      i.g && (i.g.position.set(i.x, i.y, i.z), (i.g.visible = !i.hid));
    }
    // Kutunun konumu değişince dinamik çarpışma kutuları da kayar
    move(i, t, e, n) {
      let s = t - i.x,
        r = e - i.y,
        a = n - i.z;
      ((i.x = t), (i.y = e), (i.z = n));
      for (let o of i.q) ((o.x0 += s), (o.x1 += s), (o.y0 += r), (o.y1 += r), (o.z0 += a), (o.z1 += a));
      i.g && i.g.position.set(t, e, n);
      return [s, r, a];
    }
    paint(i, t) {
      ((i.col = St(t | 0, 0, uoCo.length - 1)), this.r && (i.g && ie.remove(i.g), (i.g = null), this.mesh(i), this.place(i)));
    }
    // Çeyrek tur: kutular kendi alanında döner; oda sahibi ayrıca ortayı sabit tutacak şekilde kaydırır
    zoom(i, t, e) {
      t = St(+t || 1, 0.1, 6);
      let n = t / (i.sc || 1),
        [s, r] = this.ext(i);
      ((i.sc = t), (i.bx = i.bx.map((a) => [a[0] * n, a[1] * n, a[2] * n, a[3] * n, a[4] * n, a[5] * n, a[6]])));
      e && ((i.x -= s * (n - 1)), (i.z -= r * (n - 1)));
      (i.g && (ie.remove(i.g), (i.g = null)), this.r && this.mesh(i), this.place(i));
    }
    turn(i, t, e) {
      for (let n = 0; n < (((t % 4) + 4) % 4); n++) {
        let s = 0,
          r = 0;
        for (let a of i.bx) ((s = Math.max(s, a[0] + a[3])), (r = Math.max(r, a[2] + a[5])));
        ((i.bx = i.bx.map((a) => [r - (a[2] + a[5]), a[1], a[0], a[5], a[4], a[3], a[6]])), (i.rq = (i.rq + 1) & 3));
        e && ((i.x += (s - r) / 2), (i.z += (r - s) / 2));
      }
      (i.g && (ie.remove(i.g), (i.g = null)), this.r && this.mesh(i), this.place(i));
    }
    del(i) {
      let t = this.m.get(i);
      t && ((t.hid = 1), this.place(t), npOff(t), t.g && (ie.remove(t.g), (t.g = null)), this.m.delete(i));
    }
    ext(i) {
      let t = 0,
        e = 0;
      for (let n of i.bx) ((t = Math.max(t, n[0] + n[3])), (e = Math.max(e, n[2] + n[5])));
      return [t / 2, e / 2];
    }
    box(i) {
      let t = 1e9,
        e = 1e9,
        n = 1e9,
        s = -1e9,
        r = -1e9,
        a = -1e9;
      for (let o of i.bx)
        ((t = Math.min(t, i.x + o[0])), (e = Math.min(e, i.y + o[1])), (n = Math.min(n, i.z + o[2])), (s = Math.max(s, i.x + o[0] + o[3])), (r = Math.max(r, i.y + o[1] + o[4])), (a = Math.max(a, i.z + o[2] + o[5])));
      return [t, e, n, s, r, a];
    }
    // Hareket: kayan nesne önündeki oyuncuyu iter, üstündekini taşır
    step(i, t) {
      for (let e of this.m.values()) {
        if (!e.mv) continue;
        let n = e.mv,
          s = n.t1 > n.t0 ? St((i - n.t0) / (n.t1 - n.t0), 0, 1) : 1,
          r = [];
        if (!e.hid && e.solid)
          for (let l of t) {
            if (!l || !l.al) continue;
            let c = e.q.some((h) => Math.abs(l.y - h.y1) < 0.12 && l.x + 0.32 > h.x0 && l.x - 0.32 < h.x1 && l.z + 0.32 > h.z0 && l.z - 0.32 < h.z1);
            r.push([l, c]);
          }
        let [a, o, l] = this.move(e, n.fx + (n.tx - n.fx) * s, n.fy + (n.ty - n.fy) * s, n.fz + (n.tz - n.fz) * s);
        for (let [c, h] of r) {
          let u = e.q.some((f) => c.x + 0.34 > f.x0 && c.x - 0.34 < f.x1 && c.y + (c.h || 1.8) > f.y0 + 1e-3 && c.y < f.y1 - 1e-3 && c.z + 0.34 > f.z0 && c.z - 0.34 < f.z1);
          if (h || u) {
            ((c.x += a), (c.z += l), (h || o > 0) && (c.y += Math.max(0, o)));
            // İtme yetmediyse oyuncuyu kutunun dışına, hareket yönüne doğru çıkar
            for (let f of e.q)
              if (c.x + 0.34 > f.x0 && c.x - 0.34 < f.x1 && c.y + (c.h || 1.8) > f.y0 + 1e-3 && c.y < f.y1 - 1e-3 && c.z + 0.34 > f.z0 && c.z - 0.34 < f.z1) {
                Math.abs(a) >= Math.abs(l) ? (c.x = a > 0 ? f.x1 + 0.35 : f.x0 - 0.35) : (c.z = l > 0 ? f.z1 + 0.35 : f.z0 - 0.35);
                ((c.vx = a / 0.016), (c.vz = l / 0.016));
              }
          }
        }
        s >= 1 && (e.mv = null);
      }
    }
    // Yeni gelen oyuncuya tam durum
    dump(i) {
      let t = [["c"]];
      for (let e of this.m.values()) (t.push(["a", e.id, e.nm, e.pk, oe(e.x), oe(e.y), oe(e.z), e.hid]), e.col != null && t.push(["k", e.id, e.col]), e.sc && t.push(["z", e.id, e.sc]), e.sf && t.push(["s", e.id, e.solid ? 1 : 0]), e.say && t.push(["b", e.id, e.say]), e.rq && t.push(["r", e.id, e.rq]), e.mv && t.push(["m", e.id, e.mv.fx, e.mv.fy, e.mv.fz, e.mv.tx, e.mv.ty, e.mv.tz, e.mv.t0, e.mv.t1]));
      return t;
    }
    apply(i) {
      for (let t of Array.isArray(i) ? i.slice(0, 600) : []) {
        if (!Array.isArray(t)) continue;
        let e = this.m.get(t[1]);
        if (t[0] == "c") for (let n of [...this.m.keys()]) this.del(n);
        else if (t[0] == "a") {
          let n = uyUn(String(t[3] || "")).slice(0, 60);
          n.length && !this.m.has(t[1]) && this.add(t[1], uoNm(t[2]).slice(0, 16), n, +t[4] || 0, +t[5] || 0, +t[6] || 0, t[7]);
        } else if (!e) continue;
        else if (t[0] == "m") e.mv = { fx: +t[2], fy: +t[3], fz: +t[4], tx: +t[5], ty: +t[6], tz: +t[7], t0: +t[8], t1: +t[9] };
        else if (t[0] == "h") ((e.hid = t[2] ? 1 : 0), this.place(e));
        else if (t[0] == "b") ((e.say = uoNm(t[2]).slice(0, 80)), e.bb && (ie.remove(e.bb), e.bb.material.map.dispose(), (e.bb = null)));
        else if (t[0] == "k") this.paint(e, t[2]);
        else if (t[0] == "r") this.turn(e, t[2] | 0, 0);
        else if (t[0] == "z") this.zoom(e, +t[2], 0);
        else if (t[0] == "s") ((e.solid = !!t[2]), this.place(e));
        else if (t[0] == "d") this.del(t[1]);
      }
    }
    kill() {
      for (let i of [...this.m.keys()]) this.del(i);
    }
  }
class UKr {
    constructor(i, t) {
      ((this.g = i), (this.k = uoKl(t)), (this.th = []), (this.vars = {}), (this.ev = {}), (this.zn = new Map()), (this.bt = new Map()), (this.tc = new Map()), (this.mq = 0), (this.sq = 0), (this.sg = 0), (this.sh = []), (this.shS = ""), (this.shT = 0));
      for (let e of this.k.v) this.vars[e] = 0;
      for (let e of this.k.s) e.e && (this.ev[e.e[0]] || (this.ev[e.e[0]] = [])).push(e);
      for (let e of this.ev.e_every || []) e.acc = 0;
      this.gd = {};
      for (let e of this.ev.g_def || []) this.gd[e.e[1]] = e.b;
      ((this.pv = {}), (this.psh = []), (this.cs = 0), (this.fq = 0), (this.rm = 1e9));
      for (let e of this.k.v) this.pv[e] = {};
      // Yeni oyun ya da tur: kodla değişen her şey kuraldaki haline döner
      for (let e of i.P.values()) ((e.gd = e.iv = e.fz = 0), (e.go = null), (e.uvS = ""));
      ((i.wst = null), (this.gr0 = (i.o && i.o.um && i.o.um.r.g) || i.v.gr || 20), i.v && (i.v.gr = this.gr0));
    }
    run(i, t, e, s) {
      this.th.length < 80 && this.th.push({ it: this.b(i.b), wt: 0, p: t ? t.id : null, last: null, tch: e ?? null, ot: s ? s.id : null });
    }
    fire(i, t, e, s, r) {
      for (let n of this.ev[i] || []) (e == null || n.e[1] == e) && this.run(n, t, s, r);
      // Oyun başındaki herkes de katılmış sayılır
      if (i == "e_start" && this.ev.e_join) for (let n of this.g.P.values()) this.fire("e_join", n);
    }
    top() {
      return [...this.g.P.values()].sort((i, t) => t.k - i.k || i.d - t.d);
    }
    // Nesnenin orta noktası
    mid(i) {
      let [t, e, n, s, r, a] = this.g.uo.box(i);
      return [(t + s) / 2, i.y, (n + a) / 2, r];
    }
    dst(i, t, h) {
      let e = this.obs(t, h)[0];
      if (!e || !i) return 1e3;
      let [n, s, r, a, o, l] = this.g.uo.box(e),
        c = (m, u, f) => Math.max(u - m, 0, m - f);
      return Math.hypot(c(i.x, n, a), c(i.y + 0.9, s - 0.9, o + 0.9), c(i.z, r, l));
    }
    num(i, t) {
      let e = this.val(i, t);
      return Number.isFinite(+e) ? +e : 0;
    }
    val(i, t) {
      if (!Array.isArray(i)) return i ?? 0;
      let e = this.g,
        n = (s) => this.num(i[s], t),
        s = e.P.get(t.p);
      switch (i[0]) {
        case "r_add":
          return n(1) + n(2);
        case "r_sub":
          return n(1) - n(2);
        case "r_mul":
          return n(1) * n(2);
        case "r_div":
          return n(2) ? n(1) / n(2) : 0;
        case "r_rnd": {
          let r = Math.min(n(1), n(2)),
            a = Math.max(n(1), n(2));
          return Number.isInteger(r) && Number.isInteger(a) ? r + Math.floor(ve() * (a - r + 1)) : r + ve() * (a - r);
        }
        case "r_join":
          return String(this.val(i[1], t)).slice(0, 60) + String(this.val(i[2], t)).slice(0, 60);
        case "r_var":
          return this.vars[i[1]] ?? 0;
        case "r_time":
          return Math.max(0, Math.ceil(e.end - e.T));
        case "r_ans":
          return t.ans | 0;
        case "r_el":
          return Math.floor(e.T - e.t0);
        case "r_py":
          return s ? Math.round(s.y * 10) / 10 : 0;
        case "b_touch":
          return !!s && [...e.uo.m.values()].some((r) => r.nm == i[1] && this.tch(s, r));
        case "r_alive":
          return [...e.P.values()].filter((r) => r.al).length;
        case "r_php":
          return s ? Math.ceil(s.hp) : 0;
        case "r_ppts":
          return s ? s.k : 0;
        case "r_px":
          return s ? Math.round(s.x * 10) / 10 : 0;
        case "r_pz":
          return s ? Math.round(s.z * 10) / 10 : 0;
        case "b_lt":
          return n(1) < n(2);
        case "b_gt":
          return n(1) > n(2);
        case "b_eq":
          return this.val(i[1], t) == this.val(i[2], t);
        case "b_ne":
          return this.val(i[1], t) != this.val(i[2], t);
        case "b_le":
          return n(1) <= n(2);
        case "b_ge":
          return n(1) >= n(2);
        case "b_chn":
          return ve() * 100 < n(1);
        case "b_alv":
          return !!s && !!s.al;
        case "b_bot":
          return !!s && !!s.bot;
        case "b_gnd":
          return !!s && !!s.al && !(s.fl & 1);
        case "b_gun":
          return !!s && !!s.al && s.w == i[1] && !e.ng(s, s.w);
        case "b_nr":
          return this.dst(s, i[1], t) < n(2);
        case "r_dst":
          return Math.round(this.dst(s, i[1], t) * 10) / 10;
        case "r_mod": {
          let r = n(2);
          return r ? ((n(1) % r) + r) % r : 0;
        }
        case "r_rou":
          return Math.round(n(1));
        case "r_flo":
          return Math.floor(n(1));
        case "r_abs":
          return Math.abs(n(1));
        case "r_min":
          return Math.min(n(1), n(2));
        case "r_max":
          return Math.max(n(1), n(2));
        case "r_sqr":
          return Math.sqrt(Math.max(0, n(1)));
        case "r_sin":
          return Math.round(Math.sin((n(1) * Math.PI) / 180) * 1e4) / 1e4;
        case "r_cos":
          return Math.round(Math.cos((n(1) * Math.PI) / 180) * 1e4) / 1e4;
        case "r_spd":
          return s && s.al ? Math.round((s.bot ? Math.hypot(s.vx, s.vz) : Math.hypot(s.ex || 0, s.ez || 0)) * 10) / 10 : 0;
        case "r_nm":
          return s ? s.name : "";
        case "r_onm": {
          let r = e.P.get(t.ot);
          return r ? r.name : "";
        }
        case "r_rnk":
          return s ? this.top().indexOf(s) + 1 : 0;
        case "r_tm":
          return s ? (s.team | 0) + 1 : 0;
        case "r_num":
          return e.P.size;
        case "r_tops":
          return this.top()[0]?.k ?? 0;
        case "r_topn":
          return this.top()[0]?.name ?? "";
        case "r_rd":
          return e.rn || 1;
        case "r_pv":
          return (this.pv[i[1]] && this.pv[i[1]][t.p]) ?? 0;
        case "r_ocn":
          return [...e.uo.m.values()].filter((r) => !r.orig && r.nm == i[1]).length;
        case "r_ox":
        case "r_oy":
        case "r_oz": {
          let r = this.obs(i[1], t)[0];
          return r ? Math.round(this.mid(r)[i[0] == "r_ox" ? 0 : i[0] == "r_oy" ? 1 : 2] * 10) / 10 : 0;
        }
        case "b_and":
          return !!this.val(i[1], t) && !!this.val(i[2], t);
        case "b_or":
          return !!this.val(i[1], t) || !!this.val(i[2], t);
        case "b_not":
          return !this.val(i[1], t);
      }
      return 0;
    }
    // Nesne adı: haritadaki ilk nesne; "son yaratılan": bu kodun yarattığı son kopya
    obs(i, t) {
      let e = this.g.uo;
      if (i == "@t") return t.tch != null && e.m.has(t.tch) ? [e.m.get(t.tch)] : [];
      if (i == "@") return t.last != null && e.m.has(t.last) ? [e.m.get(t.last)] : [];
      for (let n of e.m.values()) if (n.orig && n.nm == i) return [n];
      return [];
    }
    // Oyuncu nesneye değiyor mu: üstünde durmak da sayılır
    tch(i, t) {
      if (t.hid || !i.al) return !1;
      if (!t.solid) {
        let [e, n, s, r, a, o] = this.g.uo.box(t);
        return i.x > e - 0.3 && i.x < r + 0.3 && i.z > s - 0.3 && i.z < o + 0.3 && i.y > n - 0.6 && i.y < a + 0.5;
      }
      return t.q.some((e) => i.x + 0.5 > e.x0 && i.x - 0.5 < e.x1 && i.z + 0.5 > e.z0 && i.z - 0.5 < e.z1 && i.y < e.y1 + 0.15 && i.y + (i.h || 1.8) > e.y0 - 0.1);
    }
    who(i, t) {
      let e = [...this.g.P.values()].filter((n) => n.al);
      if (i == "@alive") return e;
      if (i == "@oth") return e.filter((n) => n.id != t.p);
      if (i == "@att") return this.g.P.has(t.ot) ? [this.g.P.get(t.ot)] : [];
      if (i == "@top") return this.top().slice(0, 1);
      if (i == "@last") return this.top().slice(-1);
      if (i == "@bots") return e.filter((n) => n.bot);
      if (i == "@hum") return e.filter((n) => !n.bot);
      if (i == "@rnd") return e.length ? [Jo(e)] : [];
      return i == "@all" ? [...this.g.P.values()] : this.g.P.has(t.p) ? [this.g.P.get(t.p)] : [];
    }
    *b(i) {
      for (let t of i || []) {
        let e = yield* this.s(t);
        if (e === "stop" || e === "brk") return e;
      }
    }
    // Her blok bir adım; döngüler her turda sırayı başka kodlara bırakır, oyun donmaz
    *s(i) {
      let e = this.g,
        n = this.cur,
        s = (r) => this.num(i[r], n);
      if (++n.ops > 300) (yield 0, (n.ops = 0));
      switch (i[0]) {
        case "c_wait": {
          let r = e.T + Math.max(0, Math.min(3600, s(1))) / (e.sm || 1);
          for (; e.T < r;) yield 0;
          return;
        }
        case "c_until":
          for (; i[1] && !this.val(i[1], n);) yield 0;
          return;
        case "c_send": {
          let r = String(this.val(i[1], n));
          if (r && this.sg < 60) (this.sg++, this.fire("e_got", e.P.get(n.p) || null, r, n.tch));
          return;
        }
        case "c_rep": {
          let r = Math.min(1e4, Math.max(0, Math.floor(s(1))));
          for (let a = 0; a < r; a++) {
            let o = yield* this.b(i[2].b);
            if (o === "stop") return o;
            if (o === "brk") return;
            yield 0;
          }
          return;
        }
        case "c_whl":
          for (; i[1] && this.val(i[1], n);) {
            let r = yield* this.b(i[2].b);
            if (r === "stop") return r;
            if (r === "brk") return;
            yield 0;
          }
          return;
        case "c_ever":
          for (;;) {
            let r = yield* this.b(i[1].b);
            if (r === "stop") return r;
            if (r === "brk") return;
            yield 0;
          }
        // Listedeki her oyuncu sırayla "olaydaki oyuncu" olur, bitince eskisi geri gelir
        case "c_all": {
          let r = n.p,
            a;
          for (let o of [...e.P.values()].filter((l) => l.al).map((l) => l.id)) {
            if (!e.P.has(o)) continue;
            n.p = o;
            a = yield* this.b(i[1].b);
            if (a === "stop" || a === "brk") break;
          }
          n.p = r;
          return a === "stop" ? a : void 0;
        }
        case "c_obs": {
          let r = n.tch,
            a;
          for (let o of [...e.uo.m.values()].filter((l) => !l.orig && l.nm == i[1]).map((l) => l.id)) {
            if (!e.uo.m.has(o)) continue;
            n.tch = o;
            a = yield* this.b(i[2].b);
            if (a === "stop" || a === "brk") break;
          }
          n.tch = r;
          return a === "stop" ? a : void 0;
        }
        case "c_brk":
          return "brk";
        case "c_if":
          return this.val(i[1], n) ? yield* this.b(i[2].b) : void 0;
        case "c_ife":
          return yield* this.b(this.val(i[1], n) ? i[2].b : i[3].b);
        case "c_one": {
          let r = i[1].b;
          return r.length ? yield* this.s(r[Math.floor(ve() * r.length)]) : void 0;
        }
        case "c_stop":
          return "stop";
        case "g_run": {
          // Grup kendini (doğrudan ya da dolaylı) çağıramaz
          let r = this.gd[i[1]],
            a = n.gs || (n.gs = []);
          if (!r || a.includes(i[1]) || a.length > 8) return;
          a.push(i[1]);
          let o = yield* this.b(r);
          a.pop();
          return o === "stop" ? o : void 0;
        }
        case "o_spawn": {
          let r = this.obs(i[1], n)[0];
          if (!r) return;
          let a = e.uo.add(++e.uo.n, r.nm, r.ops, s(2), s(3), s(4), 0, 0);
          if (a) {
            let [o, l] = e.uo.ext(a);
            (e.uo.move(a, a.x - o, a.y, a.z - l), (a.mv = null));
          }
          a && ((n.last = a.id), e.uq.push(["a", a.id, a.nm, r.pk, a.x, a.y, a.z, 0]));
          return;
        }
        case "o_go":
        case "o_by":
          for (let r of this.obs(i[1], n)) {
            let [c, h] = e.uo.ext(r),
              [a, o, l] = i[0] == "o_go" ? [s(2) - c, s(3), s(4) - h] : [r.x + s(2), r.y + s(3), r.z + s(4)];
            ((a = St(a, -40, 104)), (o = St(o, -40, 60)), (l = St(l, -40, 104)));
            ((r.mv = { fx: r.x, fy: r.y, fz: r.z, tx: a, ty: o, tz: l, t0: e.T, t1: e.T }), e.uq.push(["m", r.id, r.x, r.y, r.z, a, o, l, e.T, e.T]));
          }
          return;
        case "o_delin":
          for (let r of this.obs(i[1], n)) e.dq.length < 300 && e.dq.push([r.id, e.T + Math.max(0, Math.min(600, s(2))) / (e.sm || 1)]);
          return;
        case "o_slide":
        case "o_glide": {
          let r = Math.max(0, Math.min(600, s(2))) / (e.sm || 1);
          for (let a of this.obs(i[1], n)) {
            let [h, u] = e.uo.ext(a),
              [o, l, c] = [St(s(3) - h, -40, 104), St(s(4), -40, 60), St(s(5) - u, -40, 104)];
            ((a.mv = { fx: a.x, fy: a.y, fz: a.z, tx: o, ty: l, tz: c, t0: e.T, t1: e.T + r }), e.uq.push(["m", a.id, oe(a.x), oe(a.y), oe(a.z), o, l, c, e.T, e.T + r]));
          }
          if (i[0] == "o_slide") return;
          let a = e.T + r;
          for (; e.T < a;) yield 0;
          return;
        }
        case "o_rot": {
          let r = Math.round(s(2) / 90);
          if (!(r % 4)) return;
          for (let a of this.obs(i[1], n)) ((a.mv = null), e.uo.turn(a, r, 1), e.uq.push(["r", a.id, ((r % 4) + 4) % 4], ["m", a.id, a.x, a.y, a.z, a.x, a.y, a.z, e.T, e.T]));
          return;
        }
        case "o_col":
          for (let r of this.obs(i[1], n)) (e.uo.paint(r, i[2]), e.uq.push(["k", r.id, r.col]));
          return;
        case "o_say": {
          let r = uoNm(String(this.val(i[2], n))).slice(0, 80);
          for (let a of this.obs(i[1], n)) (a.say || "") !== r && ((a.say = r), e.uq.push(["b", a.id, r]));
          return;
        }
        case "o_hide":
        case "o_show":
          for (let r of this.obs(i[1], n)) ((r.hid = i[0] == "o_hide" ? 1 : 0), e.uo.place(r), e.uq.push(["h", r.id, r.hid]));
          return;
        case "o_dal":
          for (let r of [...e.uo.m.values()]) !r.orig && r.nm == i[1] && (e.uo.del(r.id), e.uq.push(["d", r.id]));
          return;
        case "o_sz": {
          let r = St(s(2) / 100, 0.1, 6);
          for (let a of this.obs(i[1], n)) {
            if ((a.sc || 1) == r) continue;
            ((a.mv = null), e.uo.zoom(a, r, 1), e.uq.push(["z", a.id, r], ["m", a.id, a.x, a.y, a.z, a.x, a.y, a.z, e.T, e.T]));
          }
          return;
        }
        case "o_pas":
        case "o_sol":
          for (let r of this.obs(i[1], n)) r.t != 64 && r.t != 65 && ((r.solid = i[0] == "o_sol"), (r.sf = 1), e.uo.place(r), e.uq.push(["s", r.id, r.solid ? 1 : 0]));
          return;
        case "o_chs":
          for (let r of this.obs(i[1], n)) r.ch = { w: i[2], p: n.p, o: n.ot, v: St(s(3), 0, 30) };
          return;
        case "o_stp":
          for (let r of this.obs(i[1], n)) ((r.ch = null), (r.mv = null), e.uq.push(["m", r.id, r.x, r.y, r.z, r.x, r.y, r.z, e.T, e.T]));
          return;
        case "o_top": {
          let r = this.who(i[2], n)[0];
          return r ? yield* this.s(["o_go", i[1], r.x, r.y, r.z]) : void 0;
        }
        case "o_del":
          for (let r of this.obs(i[1], n)) (e.uo.del(r.id), e.uq.push(["d", r.id]));
          return;
        case "p_msg": {
          if (this.mq > 6) return;
          this.mq++;
          let r = String(this.val(i[2], n)).slice(0, 80);
          for (let a of this.who(i[1], n)) a.bot || e.send(a.id, { t: "umsg", s: r });
          return;
        }
        case "p_hp":
          for (let r of this.who(i[1], n)) {
            let a = s(2);
            a < 0 ? e.hurt(r, -a, null, -4) : r.al && (r.hp = Math.max(r.hp, Math.min(e.mh(), r.hp + a)));
          }
          return;
        case "p_shp":
          for (let r of this.who(i[1], n)) {
            if (!r.al) continue;
            let a = Math.min(200, s(2));
            a <= 0 ? e.phase == "play" && e.kill(r, null, -4) : (a < r.hp && (r.lh = e.T), (r.hp = a));
          }
          return;
        case "p_shl":
          for (let r of this.who(i[1], n)) r.al && ((r.sh = St(s(2), 0, 500)), (r.shT = e.end + 60));
          return;
        case "p_god":
          for (let r of this.who(i[1], n)) r.gd = e.T + St(s(2), 0, 3600);
          return;
        case "p_inv":
          for (let r of this.who(i[1], n)) r.iv = e.T + St(s(2), 0, 3600);
          return;
        case "p_frz":
          for (let r of this.who(i[1], n)) {
            if (!r.al) continue;
            let a = St(s(2), 0, 60);
            ((r.fz = e.T + a), r.bot ? (r.vx = r.vz = 0) : e.send(r.id, { t: "ufz", n: a }));
          }
          return;
        case "p_tnt":
          for (let r of this.who(i[1], n)) r.bot || e.send(r.id, { t: "utnt", c: i[2], n: St(s(3), 0, 100) });
          return;
        case "p_shk":
          for (let r of this.who(i[1], n)) r.bot || e.send(r.id, { t: "ushk" });
          return;
        case "p_c1":
        case "p_c3":
          for (let r of this.who(i[1], n)) r.bot || e.send(r.id, { t: "ucam", v: i[0] == "p_c3" ? 1 : 0 });
          return;
        case "p_bxy":
        case "p_bgo":
        case "p_bfr":
          for (let r of this.who(i[1], n)) {
            if (!r.bot) continue;
            r.go = i[0] == "p_bxy" ? { p: [St(s(2), 0, 64), St(s(3), 0, 40), St(s(4), 0, 64)] } : i[0] == "p_bgo" ? { n: i[2] } : null;
            r.ai && (r.ai.np = 0);
          }
          return;
        case "p_team":
          if (!e.M.team) return;
          for (let r of this.who(i[1], n)) r.team = r.team ? 0 : 1;
          return;
        case "p_big": {
          if (this.mq > 6) return;
          this.mq++;
          let r = String(this.val(i[2], n)).slice(0, 40);
          for (let a of this.who(i[1], n)) a.bot || e.send(a.id, { t: "ubig", s: r });
          return;
        }
        case "p_snd":
          if (this.sq > 6) return;
          this.sq++;
          for (let r of this.who(i[1], n)) r.bot || e.send(r.id, { t: "usnd", s: uoSn[i[2]][0] });
          return;
        case "p_rsp":
          for (let r of this.who(i[1], n)) ((r.out = 0), e.spawn(r));
          return;
        case "p_tpo": {
          let r = this.obs(i[2], n)[0];
          if (!r) return;
          let [a, , o, l] = this.mid(r);
          return yield* this.s(["p_tp", i[1], a, (r.solid ? l : r.y) + 0.02, o]);
        }
        case "p_kill":
          for (let r of this.who(i[1], n)) r.al && e.phase == "play" && e.kill(r, null, -4);
          return;
        case "p_tp":
          for (let r of this.who(i[1], n)) {
            if (!r.al) continue;
            let [a, o, l] = [St(s(2), -40, 104), St(s(3), -10, 60), St(s(4), -40, 104)];
            (Object.assign(r, { x: a, y: o, z: l, vx: 0, vy: 0, vz: 0, lg: [a, o, l], airT: 0, yq: [] }), (r.tg = 0), r.bot || e.back(r, a, o, l));
          }
          return;
        case "p_gun":
          for (let r of this.who(i[1], n)) {
            if (!r.al) continue;
            let a = St(i[2] | 0, 0, Lt.length - 1),
              o = a == 2 ? 999 : Lt[a].chest || Lt[a].mag || 1;
            ((r.sp = { w: a, a: o }), r.bot ? ((r.slot = 3), (r.w = a), (r.mag = Math.min(o, Lt[a].mag || 1))) : e.send(r.id, { t: "give", w: a, a: o, c: 0 }));
          }
          return;
        case "p_ung":
          for (let r of this.who(i[1], n)) ((r.sp = null), (r.ow = null), r.bot ? r.slot == 3 && ((r.slot = 1), (r.w = r.start), (r.mag = Lt[r.w].mag)) : e.send(r.id, { t: "ung" }));
          return;
        case "p_ask": {
          let r = e.P.get(n.p);
          n.ans = 0;
          if (!r || r.bot || !r.al) return;
          let a = (this.aq = (this.aq | 0) + 1),
            o = e.T + 20;
          ((r.aI = a), (r.aV = 0), e.send(r.id, { t: "uask", i: a, q: String(this.val(i[1], n)).slice(0, 80), a: String(this.val(i[2], n)).slice(0, 30), b: String(this.val(i[3], n)).slice(0, 30) }));
          for (; e.T < o && r.al && e.P.has(r.id) && r.aI == a && !r.aV;) yield 0;
          r.aI == a && ((n.ans = r.aV), r.aV || e.send(r.id, { t: "uask", i: 0 }), (r.aI = 0));
          return;
        }
        case "p_save":
          for (let r of this.who(i[1], n)) r.al && ((r.cp = [r.x, r.y, r.z, r.yaw]), r.bot || e.send(r.id, { t: "ucpt" }));
          return;
        case "p_spd":
        case "p_jmp": {
          let r = i[0] == "p_spd" ? "ks" : "kj",
            a = St(s(2) / 100, r == "ks" ? 0.1 : 0, 3);
          for (let o of this.who(i[1], n)) o[r] !== a && ((o[r] = a), o.bot || e.send(o.id, { t: "uks", s: o.ks ?? 1, j: o.kj ?? 1 }));
          return;
        }
        case "p_push":
          for (let r of this.who(i[1], n)) {
            if (!r.al) continue;
            let a = [2, 3, 4].map((o) => St(s(o), -40, 40));
            ((r.xt = e.T + 3.5), (r.airT = -a[1] / 10), (r.yq = []));
            r.bot ? ((r.vx = a[0]), (r.vy = a[1]), (r.vz = a[2]), (r.gr = 0)) : e.send(r.id, { t: "upush", v: a });
          }
          return;
        case "g_snd":
          this.sq < 4 && (this.sq++, e.all({ t: "usnd", s: uoSn[i[1]][0] }));
          return;
        case "g_time":
          e.end = Math.min(e.t0 + 3600, Math.max(e.T + 0.5, e.end + s(1)));
          return;
        case "g_tms":
          e.end = Math.min(e.t0 + 3600, e.T + Math.max(0.5, s(1)));
          return;
        case "g_grv":
        case "g_fog":
          (e.wst || (e.wst = {}))[i[0] == "g_grv" ? "g" : "f"] = i[0] == "g_grv" ? (e.v.gr = St((this.gr0 * s(1)) / 100, 2, 60)) : St(s(1), 0, 100);
          e.all({ t: "uw", ...e.wst });
          return;
        case "g_bum": {
          if (this.fq > 8) return;
          this.fq++;
          let [r, a, o, l] = [St(s(1), -40, 104), St(s(2), -20, 60), St(s(3), -40, 104), St(s(4), 0, 500)],
            c = 5;
          e.all({ t: "boom", x: oe(r), y: oe(a), z: oe(o), r: c });
          for (let h of [...e.P.values()]) {
            if (!h.al || !l) continue;
            let u = Math.hypot(h.x - r, h.y + 0.8 - a, h.z - o);
            if (u >= c + 1) continue;
            ((h.xt = e.T + 2), (h.airT = -1), (h.yq = []));
            u < c && e.hurt(h, l * (1 - (0.75 * u) / c), null, -4);
          }
          return;
        }
        case "g_fx":
          if (this.fq > 12) return;
          (this.fq++, e.all({ t: "ufx", c: i[1], x: oe(St(s(2), -40, 104)), y: oe(St(s(3), -20, 60)), z: oe(St(s(4), -40, 104)) }));
          return;
        case "v_show":
          i[1] in this.vars && !this.sh.includes(i[1]) && this.sh.length < 4 && this.sh.push(i[1]);
          return;
        case "v_hide":
          ((this.sh = this.sh.filter((r) => r != i[1])), (this.psh = this.psh.filter((r) => r != i[1])));
          return;
        case "pv_shw":
          i[1] in this.pv && !this.psh.includes(i[1]) && this.psh.length < 4 && this.psh.push(i[1]);
          return;
        case "pv_set":
        case "pv_add": {
          let r = this.pv[i[2]];
          if (r) for (let a of this.who(i[1], n)) r[a.id] = Math.max(-1e9, Math.min(1e9, (i[0] == "pv_add" ? r[a.id] || 0 : 0) + s(3)));
          return;
        }
        case "p_pts":
          for (let r of this.who(i[1], n)) r.k = Math.max(0, Math.min(9999, r.k + Math.round(s(2))));
          e.check();
          return;
        case "p_spt":
          for (let r of this.who(i[1], n)) r.k = Math.max(0, Math.min(9999, Math.round(s(2))));
          e.check();
          return;
        case "g_end": {
          let r = i[1] == "@all" ? void 0 : n.p;
          e.phase == "play" && e.finish(r);
          return "stop";
        }
        case "v_set":
        case "v_add":
          i[1] in this.vars && (this.vars[i[1]] = Math.max(-1e9, Math.min(1e9, (i[0] == "v_add" ? this.vars[i[1]] : 0) + s(2))));
          return;
      }
    }
    // Her oyun adımında: zamanlayıcılar, düğmeler, bölgeler, kodlar
    tick(i) {
      let t = this.g;
      if (t.phase != "play") return;
      this.mq = Math.max(0, this.mq - i * 4);
      ((this.sq = Math.max(0, this.sq - i * 4)), (this.sg = 0));
      if ((this.shT += i) > 0.2) {
        this.shT = 0;
        let n = this.sh.map((r) => [r, Math.round(this.vars[r] * 100) / 100]),
          s = JSON.stringify(n);
        if (this.psh.length || this.pso) {
          this.pso = this.psh.length;
          for (let r of t.P.values()) {
            if (r.bot) continue;
            let a = [...this.psh.map((l) => [l, Math.round((this.pv[l][r.id] || 0) * 100) / 100]), ...n].slice(0, 4),
              o = JSON.stringify(a);
            o != r.uvS && ((r.uvS = o), t.send(r.id, { t: "uv", l: a }));
          }
        } else s != this.shS && ((this.shS = s), t.all({ t: "uv", l: n }));
      }
      this.fq = Math.max(0, this.fq - i * 8);
      // Kalan süre ve koşul olayları yalnız ilk gerçekleştikleri an çalışır
      if (this.ev.e_time) {
        let n = t.end - t.T;
        for (let s of this.ev.e_time) {
          let r = this.num(s.e[1], { p: null });
          this.rm > r && n <= r && this.run(s, null);
        }
        this.rm = n;
      }
      for (let n of this.ev.e_cond || []) {
        let s = !!n.e[1] && !!this.val(n.e[1], { p: null });
        (s && !n.on && this.run(n, null), (n.on = s));
      }
      // Kovalayan nesneler en yakın hedefe doğru adım adım kayar
      if ((this.cs += i) > 0.2) {
        this.cs = 0;
        let n = 0;
        for (let s of t.uo.m.values()) {
          if (!s.ch || s.hid || ++n > 24) continue;
          let [r, a, o] = this.mid(s),
            l = null,
            c = 1e9;
          for (let h of this.who(s.ch.w, { p: s.ch.p, ot: s.ch.o })) {
            let u = Math.hypot(h.x - r, h.y - a, h.z - o);
            h.al && !(h.iv > t.T) && u < c && ((c = u), (l = h));
          }
          if (!l || c < 0.15) continue;
          let h = Math.min(1, (s.ch.v * 0.25 * (t.sm || 1)) / c),
            [u, f, m] = [s.x + (l.x - r) * h, s.y + (l.y - a) * h, s.z + (l.z - o) * h];
          ((s.mv = { fx: s.x, fy: s.y, fz: s.z, tx: u, ty: f, tz: m, t0: t.T, t1: t.T + 0.25 }), t.uq.push(["m", s.id, oe(s.x), oe(s.y), oe(s.z), oe(u), oe(f), oe(m), t.T, t.T + 0.25]));
        }
      }
      // Dokunma olayı: aynı adı taşıyan kopyalar da sayılır
      if (this.ev.e_touch) {
        let n = new Set(this.ev.e_touch.map((s) => s.e[1]));
        for (let s of t.uo.m.values()) {
          if (!n.has(s.nm)) continue;
          let r = this.tc.get(s.id) || new Set(),
            a = new Set();
          for (let o of t.P.values()) this.tch(o, s) && a.add(o.id);
          for (let o of a) r.has(o) || this.fire("e_touch", t.P.get(o), s.nm, s.id);
          a.size ? this.tc.set(s.id, a) : this.tc.delete(s.id);
        }
      }
      for (let n of t.dq) n[1] <= t.T && t.uo.m.has(n[0]) && (t.uo.del(n[0]), t.uq.push(["d", n[0]]));
      t.dq = t.dq.filter((n) => n[1] > t.T);
      for (let n of this.ev.e_every || []) {
        let s = Math.max(0.2, +n.e[1] || 1);
        (n.acc += i * (t.sm || 1)) >= s && ((n.acc -= s), this.run(n, null));
      }
      if (this.ev.e_btn || this.ev.e_zin || this.ev.e_zout)
        for (let n of t.uo.m.values()) {
          if ((n.t != 64 && n.t != 65) || n.hid) continue;
          let [s, r, a, o, l, c] = t.uo.box(n),
            h = n.t == 64 ? this.bt : this.zn,
            u = h.get(n.id) || new Set(),
            f = new Set();
          for (let m of t.P.values())
            m.al && m.x > s - 0.3 && m.x < o + 0.3 && m.z > a - 0.3 && m.z < c + 0.3 && m.y > r - 0.6 && m.y < (n.t == 64 ? l + 0.5 : l) && f.add(m.id);
          for (let m of f) u.has(m) || this.fire(n.t == 64 ? "e_btn" : "e_zin", t.P.get(m), n.nm, n.id);
          if (n.t == 65) for (let m of u) f.has(m) || !t.P.has(m) || this.fire("e_zout", t.P.get(m), n.nm, n.id);
          h.set(n.id, f);
        }
      for (let n of this.th.slice()) {
        if (n.done) continue;
        ((this.cur = n), (n.ops = 0));
        let s;
        try {
          s = n.it.next();
        } catch {
          s = { done: !0 };
        }
        s.done && (n.done = 1);
      }
      this.th = this.th.filter((n) => !n.done);
    }
  }
var npOff = (i) => {
      i.bb && (ie.remove(i.bb), i.bb.geometry.dispose(), i.bb.material.map.dispose(), i.bb.material.dispose(), (i.bb = null));
      i.npc && (ie.remove(i.npc.g), (i.npc = null));
    };
var AG = { h: "", ad: new Map(), adL: [], adT: 0, own: "", rH: null, rS: null, k: null, v: null, to: null, un: [], hide: new Set(), sw: new Set(), log: [] };
var agSwK = (i, t) => i + "|" + String(t || "").trim().toLowerCase();
var agSwOk = (i, t) => AG.sw.has(agSwK(i, t)) || AG.sw.has(agSwK(i, "*"));
export function dil(l){LG=l=='en'?'en':'tr'}
export {Gc,Vm,Wf,ue};
