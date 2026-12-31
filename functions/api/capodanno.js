// /api/capodanno — motore della cena con delitto (pagina /capodanno). Lo stato di ogni partita è una riga JSON in D1
// (tabella capodanno, creata da sola). Le risposte contengono solo quello che quel giocatore può vedere in quel momento.
import * as S from '../_capodanno.js';

const json = (d, status = 200) => new Response(JSON.stringify(d), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
class Stop extends Error { constructor(msg, status = 400) { super(msg); this.status = status; } }
const LETTERE = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
const rnd = (n) => { const m = Math.floor(4294967296 / n) * n; let x; do { x = crypto.getRandomValues(new Uint32Array(1))[0]; } while (x >= m); return x % n; };
const uno = (a) => a[rnd(a.length)];
const mescola = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const testo = (v, max) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, max) : '');
const IDS = Object.keys(S.P);

let pronta = false;
async function tabella(env) {
  if (pronta) return;
  await env.DB.prepare('CREATE TABLE IF NOT EXISTS capodanno (codice TEXT PRIMARY KEY, v INTEGER NOT NULL, stato TEXT NOT NULL, creata INTEGER NOT NULL)').run();
  pronta = true;
}
async function leggi(env, codice) {
  const r = await env.DB.prepare('SELECT v, stato FROM capodanno WHERE codice = ?').bind(testo(codice, 8).toUpperCase()).first();
  if (!r) throw new Stop('Partita non trovata. Controlla il codice.', 404);
  return { v: r.v, s: JSON.parse(r.stato) };
}
/** Modifica lo stato senza perdere le modifiche contemporanee degli altri telefoni. */
async function cambia(env, codice, fn) {
  codice = testo(codice, 8).toUpperCase();
  for (let i = 0; i < 12; i++) {
    const { v, s } = await leggi(env, codice);
    const esito = fn(s);
    const r = await env.DB.prepare('UPDATE capodanno SET stato = ?, v = v + 1 WHERE codice = ? AND v = ?').bind(JSON.stringify(s), codice, v).run();
    if (r.meta.changes) return { v: v + 1, s, esito };
    await new Promise((ok) => setTimeout(ok, 30 + rnd(120)));
  }
  throw new Stop('Troppe richieste insieme, riprova.', 503);
}
const chi = (s, token) => { const g = s.g.find((x) => x.t === token); if (!g || !token) throw new Stop('Non sei in questa partita.', 403); return g; };

function entra(s, nome, sesso) {
  nome = testo(nome, 20);
  if (!nome) throw new Stop('Scrivi il tuo nome.');
  if (s.fase > 0) throw new Stop('La partita è già iniziata. Se eri dentro, usa «Rientro con il PIN».');
  if (s.g.some((x) => x.n.toLowerCase() === nome.toLowerCase())) throw new Stop('Questo nome c\'è già. Aggiungi un\'iniziale.');
  const liberi = IDS.filter((id) => !s.g.some((x) => x.p === id));
  if (!liberi.length) throw new Stop('Il cast è al completo.');
  const adatti = liberi.filter((id) => S.P[id].sesso === sesso);
  let pin; do { pin = String(1000 + rnd(9000)); } while (s.g.some((x) => x.pin === pin));
  const g = { t: crypto.randomUUID(), pin, n: nome, p: uno(adatti.length ? adatti : liberi) };
  s.g.push(g);
  if (!s.regia) s.regia = g.t;
  return g;
}

function estrai(s) {
  const vivi = mescola(s.g.map((x) => x.p));
  s.k = uno(vivi);
  s.talpa = uno(vivi.filter((x) => x !== s.k));
  s.arma = uno(Object.keys(S.ARMI));
  // Ognuno riceve in segreto un movente e un alibi, mai i propri
  s.mov = {}; s.ali = {};
  vivi.forEach((p, i) => { s.mov[p] = vivi[(i + 1) % vivi.length]; s.ali[p] = vivi[(i + 2) % vivi.length]; });
  s.ordine = mescola(IDS);
  s.mostrate = [];
  s.post = [];
  s.voti = {};
  s.passo = 0;
}

function prove(s, io) {
  const out = [], priv = [];
  const presenti = s.g.map((x) => x.p);
  const alibi = (p) => ({ id: 'a-' + p, fase: 3, su: p, ...S.ALIBI[p][p === s.k ? 1 : 0] });
  const movente = (p) => ({ id: 'm-' + p, fase: 2, su: p, ...S.MOVENTE[p] });
  for (let f = 2; f <= Math.min(s.fase, 4); f++) out.push(...S.PUBBLICHE[f].map((x) => ({ ...x, fase: f })));
  if (s.fase >= 3) {
    out.push({ id: 'referto', fase: 3, tipo: 'carta', titolo: 'Referto del medico', sub: 'Prima ispezione · Camerino 1', testo: S.REFERTO[s.arma] });
    out.push({ id: 'bozza', fase: 3, tipo: 'post', titolo: 'Una bozza mai pubblicata', sub: 'Trovata sul computer comune della redazione', testo: S.BOZZA[s.talpa], nota: 'Qualcuno del cast è la Talpa: gestisce il profilo di gossip @spifferi_sfarzo. Come scrive?' });
  }
  if (s.fase >= 4) out.push({ id: 'traccia', fase: 4, ...S.TRACCIA[S.TRACCIA_DI[s.k]] });
  const giro = (tipo, fase, mappa, fai) => {
    if (s.fase < fase) return;
    const dueno = {}; for (const p of presenti) dueno[mappa[p]] = p;
    for (const su of s.ordine) {
      const c = { ...fai(su), fase: Math.min(s.fase, fase + 1) }, da = dueno[su];
      const nome = da && s.g.find((x) => x.p === da).n;
      if (!da || s.fase > fase || s.mostrate.includes(c.id)) out.push({ ...c, mostrata: s.mostrate.includes(c.id) ? nome : null });
      else if (da === io.p) priv.push(c);
    }
  };
  giro('m', 2, s.mov, movente);
  giro('a', 3, s.ali, alibi);
  return { pubbliche: out, private: priv };
}

function classifica(s) {
  const altri = s.g.length - 1, presi = (campo, p) => Object.entries(s.voti).filter(([q, v]) => q !== p && v[campo] === p).length;
  const kLibero = presi('chi', s.k) * 2 < altri, tLibera = presi('talpa', s.talpa) * 2 < altri;
  return s.g.map((g) => {
    const v = s.voti[g.p] || {}, voci = [];
    if (g.p === s.k) { if (kLibero) voci.push(['Assassinio perfetto', 4]); }
    else { if (v.chi === s.k) voci.push(['Colpevole trovato', 3]); if (v.arma === s.arma) voci.push(['Arma giusta', 1]); }
    if (g.p === s.talpa) { if (tLibera) voci.push(['Talpa mai scoperta', 2]); } else if (v.talpa === s.talpa) voci.push(['Talpa smascherata', 1]);
    if (v.missione) voci.push(['Missione segreta', 1]);
    return { n: g.n, p: g.p, voci, tot: voci.reduce((a, x) => a + x[1], 0) };
  }).sort((a, b) => b.tot - a.tot);
}

function vista(s, v, io) {
  const pubblico = (p) => { const c = S.P[p]; return { id: p, nome: c.nome, ruolo: c.ruolo, chi: c.chi, vezzo: c.vezzo, addosso: c.addosso }; };
  const o = {
    v, codice: s.codice, fase: s.fase, fasi: S.FASI, regia: s.regia === io.t, registaNome: (s.g.find((x) => x.t === s.regia) || {}).n,
    io: { n: io.n, pin: io.pin, ...pubblico(io.p) },
    cast: (s.fase ? IDS : s.g.map((x) => x.p)).map((p) => { const g = s.g.find((x) => x.p === p); return { ...pubblico(p), giocatore: g ? g.n : null, votato: s.fase === 5 && g ? !!s.voti[p] : undefined }; }),
  };
  if (s.fase >= 1) {
    const c = S.P[io.p];
    o.prologo = S.PROLOGO;
    o.io.segreto = c.segreto; o.io.missione = c.missione; o.io.sa = c.sa; o.io.dichiara = c.dichiara; o.io.vero = c.vero;
    o.io.talpa = io.p === s.talpa;
    o.io.assassino = s.fase >= 2 && io.p === s.k;
    if (o.io.assassino) { const x = S.VERITA[io.p]; o.io.verita = x.scheda.map((t) => t.replace('{arma}', S.ARMI[s.arma].nome)); o.io.debole = x.debole; }
    if (s.fase >= 2) o.delitto = S.DELITTO;
    if (s.fase >= 3) o.io.r2 = c.r2;
    if (s.fase >= 4) o.io.r3 = c.r3;
    o.post = s.post.map((x) => ({ fase: x.f, testo: x.x }));
    if (o.io.talpa) o.io.postato = s.post.some((x) => x.f === s.fase);
    Object.assign(o, prove(s, io));
  }
  if (s.fase >= 5) { o.armi = Object.entries(S.ARMI).map(([id, a]) => ({ id, nome: a.breve })); o.voto = s.voti[io.p] || null; }
  if (s.fase === 6) {
    const f = { passo: s.passo }, nomeG = (p) => (s.g.find((x) => x.p === p) || {}).n || null;
    if (s.passo >= 1) f.arma = { id: s.arma, nome: S.ARMI[s.arma].nome, breve: S.ARMI[s.arma].breve };
    if (s.passo >= 2) f.innocenti = s.ordine.filter((p) => p !== s.k).slice(0, 4).map((p) => ({ id: p, nome: S.P[p].nome, giocatore: nomeG(p), perche: S.SCAGIONA[p] }));
    if (s.passo === 2) f.rimasti = s.ordine.filter((p) => !f.innocenti.some((x) => x.id === p)).map((p) => ({ id: p, nome: S.P[p].nome }));
    if (s.passo >= 3) {
      f.colpevole = { id: s.k, nome: S.P[s.k].nome, giocatore: nomeG(s.k), testo: S.VERITA[s.k].finale };
      const u = s.ordine.filter((p) => p !== s.k)[4]; f.ultimo = { nome: S.P[u].nome, perche: S.SCAGIONA[u] };
      f.accuse = s.g.filter((g) => s.voti[g.p]).map((g) => ({ n: g.n, chi: S.P[s.voti[g.p].chi].nome, giusto: s.voti[g.p].chi === s.k }));
    }
    if (s.passo >= 4) { f.talpa = { id: s.talpa, nome: S.P[s.talpa].nome, giocatore: nomeG(s.talpa) }; f.classifica = classifica(s); }
    if (s.passo >= 5) f.destini = IDS.map((p) => ({ id: p, nome: S.P[p].nome, testo: p === s.k ? S.VERITA[p].destino : S.P[p].destino }));
    o.finale = f;
  }
  return o;
}

const AZIONI = {
  async crea(env, b) {
    const ora = Date.now();
    await env.DB.prepare('DELETE FROM capodanno WHERE creata < ?').bind(ora - 5 * 864e5).run();
    const c = await env.DB.prepare('SELECT COUNT(*) AS n FROM capodanno WHERE creata > ?').bind(ora - 36e5).first();
    if (c.n >= 60) throw new Stop('Troppe partite create in questo momento. Riprova tra un\'ora.', 429);
    const s = { fase: 0, g: [], regia: null };
    const g = entra(s, b.nome, b.sesso);
    for (let i = 0; i < 8; i++) {
      s.codice = Array.from({ length: 5 }, () => LETTERE[rnd(LETTERE.length)]).join('');
      const r = await env.DB.prepare('INSERT OR IGNORE INTO capodanno (codice, v, stato, creata) VALUES (?, 1, ?, ?)').bind(s.codice, JSON.stringify(s), ora).run();
      if (r.meta.changes) return { token: g.t, stato: vista(s, 1, g) };
    }
    throw new Stop('Riprova.', 503);
  },
  async entra(env, b) { const { v, s, esito } = await cambia(env, b.codice, (x) => entra(x, b.nome, b.sesso)); return { token: esito.t, stato: vista(s, v, esito) }; },
  async rientra(env, b) {
    const { v, s } = await leggi(env, b.codice);
    const g = s.g.find((x) => x.n.toLowerCase() === testo(b.nome, 20).toLowerCase() && x.pin === testo(b.pin, 4));
    if (!g) { await new Promise((ok) => setTimeout(ok, 700)); throw new Stop('Nome o PIN sbagliato.', 403); }
    return { token: g.t, stato: vista(s, v, g) };
  },
  /** Uscita volontaria: in sala d'attesa il personaggio torna libero; a partita iniziata resta e si rientra con il PIN. */
  async lascia(env, b) {
    await cambia(env, b.codice, (s) => {
      const g = chi(s, b.token);
      if (s.fase) return;
      s.g = s.g.filter((x) => x !== g);
      if (s.regia === g.t) s.regia = s.g.length ? s.g[0].t : null;
    });
    return { ok: true };
  },
  async stato(env, b) { const { v, s } = await leggi(env, b.codice); const g = chi(s, b.token); return b.v === v ? { uguale: true } : { stato: vista(s, v, g) }; },
};
// Azioni di chi è già in partita: modificano lo stato e restituiscono la vista aggiornata
const MOSSE = {
  regia(s, io) { s.regia = io.t; },
  esci(s, io, b) {
    if (s.regia !== io.t || s.fase) throw new Stop('Non si può adesso.');
    const g = s.g.find((x) => x.p === b.p); if (!g || g === io) throw new Stop('Non si può togliere.');
    s.g = s.g.filter((x) => x !== g);
  },
  avanti(s, io, b) {
    if (s.regia !== io.t) throw new Stop('Solo chi ha la regia può andare avanti.', 403);
    if (b.fase !== s.fase || (s.fase === 6 && b.passo !== s.passo)) return; // doppio tocco
    if (s.fase === 0) { if (s.g.length < 4) throw new Stop('Servono almeno 4 persone.'); estrai(s); s.fase = 1; }
    else if (s.fase < 6) { if (s.fase === 5 && !Object.keys(s.voti).length) throw new Stop('Nessuno ha ancora votato.'); s.fase++; }
    else if (s.passo < 5) s.passo++;
  },
  mostra(s, io, b) {
    const mia = prove(s, io).private.find((x) => x.id === b.id);
    if (mia && !s.mostrate.includes(mia.id)) s.mostrate.push(mia.id);
  },
  post(s, io, b) {
    const x = testo(b.testo, 220);
    if (io.p !== s.talpa || s.fase < 1 || s.fase > 5) throw new Stop('Non puoi pubblicare.', 403);
    if (!x) throw new Stop('Scrivi qualcosa.');
    if (s.post.some((p) => p.f === s.fase)) throw new Stop('Hai già pubblicato in questo round.');
    s.post.push({ f: s.fase, x });
  },
  voto(s, io, b) {
    if (s.fase !== 5) throw new Stop('Il televoto è chiuso.');
    if (!IDS.includes(b.chi) || !Object.hasOwn(S.ARMI, b.arma) || !IDS.includes(b.talpa)) throw new Stop('Rispondi a tutte e tre le domande.');
    if (b.chi === io.p) throw new Stop('Non puoi accusare te stesso. Nemmeno per rimorso.');
    s.voti[io.p] = { chi: b.chi, arma: b.arma, talpa: b.talpa, missione: b.missione === true };
  },
};

export async function onRequestPost({ request, env }) {
  try {
    const raw = await request.text();
    let b; try { b = raw.length < 4000 && JSON.parse(raw); } catch { /* sotto */ }
    if (!b || typeof b !== 'object') throw new Stop('Richiesta non valida.');
    await tabella(env);
    if (Object.hasOwn(AZIONI, b.op)) return json(await AZIONI[b.op](env, b));
    if (!Object.hasOwn(MOSSE, b.op)) throw new Stop('Azione sconosciuta.');
    const { v, s } = await cambia(env, b.codice, (x) => MOSSE[b.op](x, chi(x, b.token), b));
    return json({ stato: vista(s, v, chi(s, b.token)) });
  } catch (e) {
    if (e instanceof Stop) return json({ errore: e.message }, e.status);
    console.error(e);
    return json({ errore: 'Qualcosa è andato storto. Riprova.' }, 500);
  }
}
