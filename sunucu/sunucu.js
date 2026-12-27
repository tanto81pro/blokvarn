import { DurableObject } from "cloudflare:workers";
import { Gc, Vm, Wf, ue, dil } from "./oda.gen.js";
const SURUM = 10;
const ALFA = "ABCDEFGHJKLMNPRSTUVYZ23456789";
const bolge = (cf) => {
  const k = (cf && cf.continent) || "EU", c = cf && cf.country;
  if (c === "TR" || k === "EU" || k === "AF") return "weur";
  if (k === "NA") return "enam";
  if (k === "SA") return "sam";
  if (k === "OC") return "oc";
  return "apac";
};
const metin = (s, n) => String(s ?? "").slice(0, n);

export class Oda extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.g = null;
    this.S = new Map(); // oyuncu -> {ws, son, say, pen}
  }
  // Oda kurulur; dolu koda denk gelirse false döner
  async kur(o, n, code) {
    if (this.g) return false;
    dil(o.dil);
    this.dl = o.dil;
    this.o = { mode: ue[o.mode] ? o.mode : "dm", map: o.map | 0, bots: Math.max(0, Math.min(9, o.bots | 0)), diff: Math.max(0, Math.min(3, o.diff | 0)), rot: o.rot ? 1 : 0, priv: o.priv ? 1 : 0, aa: o.aa ?? 1, af: o.af ?? 1, sq: [2, 4].includes(o.sq | 0) ? o.sq | 0 : 0 };
    if (this.o.map === 5) {
      if (!o.um || typeof o.um !== "object") return false;
      this.o.um = o.um;
      this.o.rot = 0;
    } else if (this.o.map < 0 || this.o.map > 4) this.o.map = 0;
    this.code = code;
    this.ad = metin(n, 16) || "Oyuncu";
    this.at = Date.now();
    this.own = null;
    this.ros = "";
    this.g = new Gc(this.o, (id, m) => this.yolla(id, m));
    this.bos = Date.now();
    this.son = Date.now();
    this.saat();
    return true;
  }
  saat() {
    clearInterval(this.h);
    this.h = setInterval(() => {
      try {
        this.adim();
      } catch (e) {
        console.error("adim", e && e.stack);
        if (++this.hata > 30) this.kapat();
      }
    }, 33);
    this.hata = 0;
    this.sonAdim = Date.now();
  }
  yolla(id, m) {
    const s = this.S.get(id);
    if (!s) return;
    try {
      s.ws.send(typeof m === "string" || m instanceof ArrayBuffer ? m : JSON.stringify(m));
    } catch {}
  }
  insan() {
    return this.g ? this.g.humans() : [];
  }
  bilgi() {
    const g = this.g;
    return { n: this.ad, mode: g.mode, map: g.map, p: this.insan().length, max: g.M.hm || g.M.max, sq: g.sqN(), bk: g.bek(), priv: this.o.priv, v: SURUM, at: this.at, sv: 1 };
  }
  async listele(sil) {
    const b = sil ? null : this.bilgi();
    const s = JSON.stringify(b);
    this.lt = Date.now();
    this.lb = s;
    try {
      await this.env.LISTE.get(this.env.LISTE.idFromName("liste"), { locationHint: "weur" }).yaz(this.code, b);
    } catch (e) {
      console.warn("liste", e.message);
    }
  }
  adim() {
    const g = this.g;
    if (!g) return clearInterval(this.h);
    const t = Date.now();
    let d = Math.min(0.25, (t - this.sonAdim) / 1000);
    this.sonAdim = t;
    if (!this.insan().length) {
      if (t - this.bos > 20000) this.kapat();
      return;
    }
    this.bos = t;
    dil(this.dl);
    for (; d > 0; ) {
      const n = Math.min(d, 0.04);
      g.tick(n);
      d -= n;
    }
    const e = g.snap(), r = g.roster(), j = JSON.stringify(r), y = j !== this.ros;
    this.ros = j;
    for (const p of g.P.values()) {
      if (p.bot) continue;
      if (y) this.yolla(p.id, { t: "ro", l: r });
      this.yolla(p.id, Vm(e, p.lc != null ? { c: p.lc * 1e3, hold: (g.T - p.lr) * 1e3 } : null));
    }
    if (t - this.kon > 3000 || !this.kon) {
      this.kon = t;
      for (const [id, s] of this.S) if (t - s.son > 15000) this.cik(id, s.ws, 1);
      const s = JSON.stringify(this.bilgi());
      if (s !== this.lb || t - this.lt > 20000) this.ctx.waitUntil(this.listele());
    }
  }
  kapat() {
    clearInterval(this.h);
    for (const s of this.S.values()) try { s.ws.close(1000, "kapandi"); } catch {}
    this.S.clear();
    if (this.g) this.ctx.waitUntil(this.listele(1));
    this.g = null;
  }
  sahip() {
    const h = this.insan();
    if (this.own && this.g.P.has(this.own)) return;
    const n = h.sort((a, b) => (a.ord || 0) - (b.ord || 0))[0];
    this.own = n ? n.id : null;
    if (n) {
      this.ad = n.name;
      this.yolla(n.id, { t: "sv", own: 1 });
    }
  }
  cik(id, ws, kapa) {
    const s = this.S.get(id);
    if (!s || s.ws !== ws) return;
    this.S.delete(id);
    if (kapa) try { ws.close(1000); } catch {}
    if (!this.g) return;
    dil(this.dl);
    this.g.leave(id);
    this.bos = Date.now();
    this.sahip();
    this.kon = 0;
  }
  async fetch(req) {
    const u = new URL(req.url);
    if (!this.g) return new Response("yok", { status: 404 });
    const id = metin(u.searchParams.get("u"), 40), an = metin(u.searchParams.get("s"), 40);
    if (!/^[\w-]{4,40}$/.test(id) || an.length < 6) return new Response("kimlik", { status: 400 });
    const es = this.S.get(id);
    this.anah || (this.anah = new Map());
    if (this.anah.has(id) && this.anah.get(id) !== an) return new Response("kimlik", { status: 403 });
    if (this.S.size >= 24) return new Response("dolu", { status: 503 });
    this.anah.set(id, an);
    if (es) this.cik(id, es.ws, 1);
    const [a, b] = Object.values(new WebSocketPair());
    b.accept();
    try { b.binaryType = "arraybuffer"; } catch {}
    const s = { ws: b, son: Date.now(), say: 0, pen: Date.now() };
    this.S.set(id, s);
    b.addEventListener("message", (e) => {
      try {
        this.gelen(id, s, e.data);
      } catch (x) {
        console.error("mesaj", x && x.stack);
      }
    });
    const c = () => this.cik(id, b);
    b.addEventListener("close", c);
    b.addEventListener("error", c);
    return new Response(null, { status: 101, webSocket: a });
  }
  gelen(id, s, m) {
    const g = this.g, t = Date.now();
    if (!g || this.S.get(id) !== s) return;
    s.son = t;
    if (t - s.pen > 1000) ((s.pen = t), (s.say = 0));
    if (++s.say > 160) return this.cik(id, s.ws, 1);
    dil(this.dl);
    if (typeof m !== "string") {
      if (m.byteLength > 2000 || !g.P.has(id)) return;
      const k = Wf(m);
      if (k) {
        k.rt = g.T + Math.min(0.1, (t - this.sonAdim) / 1000);
        g.msg(id, k);
      }
      return;
    }
    if (m.length > 20000) return;
    let k;
    try { k = JSON.parse(m); } catch { return; }
    if (!k || typeof k !== "object" || k.t === "s") return;
    if (k.t === "j") {
      if (k.v !== SURUM) return this.yolla(id, { t: "kick", s: this.dl === "en" ? "The game was updated. Refresh the page and join again." : "Oyun güncellendi. Sayfayı yenileyip tekrar gir." });
      if (g.ban && (g.ban.has(String(k.did || "")) || g.ban.has(id))) return this.yolla(id, { t: "kick", s: "Bu odadan atıldın." });
      const p = g.P.get(id);
      if (p && t - (p.jt || 0) < 6000) {
        this.ros = "";
        return this.yolla(id, { t: "start", me: id, ...g.info() });
      }
      if (p) g.leave(id);
      if (!g.join(id, k)) return this.yolla(id, { t: "full" });
      g.P.get(id).jt = t;
      this.ros = "";
      this.sahip();
      this.yolla(id, { t: "sv", own: this.own === id ? 1 : 0 });
      this.kon = 0;
      return;
    }
    if (!g.P.has(id)) return;
    if (k.t === "rq") return void (this.ros = "");
    if (k.t === "own") {
      if (this.own !== id) return;
      if (k.a === "at" && k.id !== id) g.kick(String(k.id), "Oda sahibi seni odadan çıkardı.");
      else if (k.a === "zor") g.o.diff = this.o.diff = Math.max(0, Math.min(3, k.d | 0));
      else if (k.a === "yeni" && k.o && ue[k.o.mode] && t - (this.ye || 0) > 2000) {
        this.ye = t;
        const o = k.o, mp = Math.max(0, Math.min(3, o.map | 0));
        Object.assign(g.o, { mode: o.mode, map: mp, bots: Math.max(0, Math.min(9, o.bots | 0)), diff: Math.max(0, Math.min(3, o.diff | 0)), rot: o.rot ? 1 : 0, sq: [2, 4].includes(o.sq | 0) ? o.sq | 0 : 0, um: void 0 });
        g.start(o.mode, o.mode === "br" ? 4 : mp);
        this.ros = "";
      }
      this.kon = 0;
      return;
    }
    if (k.t === "bye") return this.cik(id, s.ws, 1);
    g.msg(id, k);
  }
}

// Açık odaların listesi
export class Liste extends DurableObject {
  async al() {
    const m = await this.ctx.storage.list({ limit: 200 }), t = Date.now(), o = [];
    for (const [k, v] of m) t - v.z < 60000 ? o.push({ code: k, ...v.b }) : t - v.z > 300000 && this.ctx.storage.delete(k);
    return o;
  }
  async yaz(k, b) {
    b ? await this.ctx.storage.put(k, { b, z: Date.now() }) : await this.ctx.storage.delete(k);
  }
}

const IZIN = /^https:\/\/tanto81pro\.github\.io$/;
let LC = null, LZ = 0;
export default {
  async fetch(req, env, ctx) {
    const u = new URL(req.url), og = req.headers.get("Origin") || "";
    const ok = IZIN.test(og) || env.DENE === "1";
    const H = { "access-control-allow-origin": ok ? og || "*" : "https://tanto81pro.github.io", "access-control-allow-headers": "content-type", "cache-control": "no-store", vary: "Origin" };
    if (req.method === "OPTIONS") return new Response(null, { headers: H });
    const J = (x, s = 200) => new Response(JSON.stringify(x), { status: s, headers: { ...H, "content-type": "application/json" } });
    if (u.pathname === "/durum") return J({ ok: 1, v: SURUM });
    if (!ok) return J({ e: "kaynak" }, 403);
    if (u.pathname === "/liste") {
      if (!LC || Date.now() - LZ > 2500) ((LC = await env.LISTE.get(env.LISTE.idFromName("liste"), { locationHint: "weur" }).al()), (LZ = Date.now()));
      return J(LC.filter((r) => !r.priv));
    }
    if (u.pathname === "/yeni" && req.method === "POST") {
      const t = await req.text();
      if (t.length > 400000) return J({ e: "buyuk" }, 413);
      let b;
      try { b = JSON.parse(t); } catch { return J({ e: "bozuk" }, 400); }
      if (!b || !b.o || b.v !== SURUM) return J({ e: "surum" }, 409);
      for (let i = 0; i < 6; i++) {
        const r = crypto.getRandomValues(new Uint8Array(3)), k = "W" + [...r].map((x) => ALFA[x % ALFA.length]).join("");
        if (await env.ODA.get(env.ODA.idFromName(k), { locationHint: bolge(req.cf) }).kur(b.o, b.n, k)) return J({ code: k });
      }
      return J({ e: "kurulamadi" }, 500);
    }
    if (u.pathname === "/ws") {
      const k = (u.searchParams.get("k") || "").toUpperCase();
      if (!/^W[A-Z2-9]{3}$/.test(k) || req.headers.get("Upgrade") !== "websocket") return J({ e: "kod" }, 400);
      return env.ODA.get(env.ODA.idFromName(k), { locationHint: bolge(req.cf) }).fetch(req);
    }
    return J({ e: "yok" }, 404);
  },
};
