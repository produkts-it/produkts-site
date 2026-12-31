// CHE BOTTO! — telefono del giocatore. Chiede lo stato a /api/capodanno e disegna solo quello che riceve.
(() => {
  // Video che aprono ogni fase: file .mp4 e copertina .jpg in /capodanno/video/ (0 = invito nella pagina d'ingresso)
  const VIDEO = { 0: '0-invito', 1: '1-sigla', 2: '2-delitto', 3: '3-chef', 4: '4-candela', 6: '6-finale' };
  const video = (n, attr = '') => VIDEO[n] ? `<video src="/capodanno/video/${VIDEO[n]}.mp4" poster="/capodanno/video/${VIDEO[n]}.jpg" width="720" height="1280" controls playsinline ${attr}></video>` : '';
  // Suona solo il telefono di chi ha la regia: gli altri lo vedono muto, altrimenti a tavola partono sei audio sfasati
  const parti = (v, audio) => { if (!v) return; v.muted = !audio; v.play().catch(() => { v.muted = true; v.play().catch(() => {}); }); };
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ps = (a) => a.map((t) => `<p>${esc(t)}</p>`).join('');
  const mem = { get(k) { try { return JSON.parse(localStorage.getItem('botto-' + k)); } catch { return null; } }, set(k, v) { try { localStorage.setItem('botto-' + k, JSON.stringify(v)); } catch { /* navigazione privata */ } } };
  let io = mem.get('io'), st = null, scheda = 'io', aperta = false, occupato = false, modo = null, timerAvviso, ultimoPasso = -1;
  const bozze = {}; // testo scritto e scelte non ancora inviate: sopravvivono ai ridisegni
  const invito = (new URLSearchParams(location.search).get('p') || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 5);
  if (invito && io && io.codice !== invito) io = null;

  // ---- Ritratti ----
  const PELLE = { dodo: '#e9a878', ludo: '#f6cda8', asteria: '#d99c72', katiuscia: '#efb68c', brando: '#dca07a', ruggero: '#f1c9ab' };
  const FONDO = { dodo: '#0f8a94', ludo: '#e85d8a', asteria: '#3b2f9e', katiuscia: '#e07a1f', brando: '#2f8a4c', ruggero: '#7a5a3a' };
  const DIETRO = {
    dodo: '<path d="M18 74C10 20 34 4 62 6s52 22 42 70c10 14-2 30-16 26H32C16 104 8 88 18 74Z" fill="#f4d35e"/>',
    ludo: '<path d="M30 56C28 22 44 14 60 14s34 8 31 42l5 74H24Z" fill="#6b3a1f"/>',
    asteria: '<path d="M22 66C16 22 38 8 60 8s46 14 38 60l10 48H12Z" fill="#8d8aa8"/>',
    katiuscia: '<circle cx="60" cy="48" r="44" fill="#a3152f"/><circle cx="24" cy="66" r="20" fill="#a3152f"/><circle cx="96" cy="66" r="20" fill="#a3152f"/>',
    brando: '', ruggero: '',
  };
  const DAVANTI = {
    dodo: '<path d="M33 48c6-22 44-28 55-2-14-10-38-6-55 2Z" fill="#f4d35e"/><circle cx="32" cy="78" r="5" fill="#fff"/><circle cx="88" cy="78" r="5" fill="#fff"/>',
    ludo: '<path d="M32 54c0-26 26-30 28-30s28 4 28 30c-10-6-22-14-28-22-6 8-18 16-28 22Z" fill="#6b3a1f"/><rect x="84" y="92" width="22" height="38" rx="4" fill="#15122e"/><circle cx="95" cy="101" r="3" fill="#35d6e6"/>',
    asteria: '<path d="M30 46c8-26 52-26 60 0-18-9-42-9-60 0Z" fill="#241c78"/><path d="m60 20 3 8 8 1-6 5 2 8-7-5-7 5 2-8-6-5 8-1Z" fill="#ffc61a"/>',
    katiuscia: '<path d="M33 48c2-20 24-24 30-22 16 0 24 12 25 22-14-2-22-10-26-15-6 8-18 14-29 15Z" fill="#a3152f"/><path d="M92 128 82 100" stroke="#222" stroke-width="7" stroke-linecap="round"/><circle cx="80" cy="95" r="9" fill="#c9c9d6"/>',
    brando: '<path d="M33 70c0 34 14 42 27 42s27-8 27-42c-4 12-12 14-27 14s-23-2-27-14Z" fill="#3a2214"/><path d="M34 40C16 30 30 6 46 14 52 0 74 2 76 14c18-6 28 18 10 26v12H34Z" fill="#fff"/><path d="M34 46h52" stroke="#c9c9d6" stroke-width="3"/>',
    ruggero: '<path d="M32 50c-2-14 4-20 8-22M88 50c2-14-4-20-8-22" stroke="#6a6a72" stroke-width="7" fill="none" stroke-linecap="round"/><g fill="none" stroke="#1d1a33" stroke-width="3.5"><circle cx="48" cy="60" r="10"/><circle cx="72" cy="60" r="10"/><path d="M58 60h4"/></g><path d="m84 46 18-10" stroke="#15122e" stroke-width="6" stroke-linecap="round"/>',
  };
  const ABITO = {
    dodo: '<path d="M14 140c2-26 22-32 46-32s44 6 46 32Z" fill="#cfd6e6"/><g fill="#fff"><circle cx="34" cy="126" r="2.5"/><circle cx="50" cy="132" r="2.5"/><circle cx="68" cy="124" r="2.5"/><circle cx="84" cy="131" r="2.5"/><circle cx="58" cy="119" r="2"/></g>',
    ludo: '<path d="M18 140c2-24 20-30 42-30s40 6 42 30Z" fill="#fff"/>',
    asteria: '<path d="M8 140c4-30 26-36 52-36s48 6 52 36Z" fill="#1f56b8"/><g fill="#ffc61a"><circle cx="30" cy="126" r="2.5"/><circle cx="88" cy="124" r="2.5"/><circle cx="60" cy="130" r="2.5"/></g>',
    katiuscia: '<path d="M14 140c2-26 22-32 46-32s44 6 46 32Z" fill="#b9c3da"/><g fill="#fff"><circle cx="30" cy="130" r="2.5"/><circle cx="46" cy="122" r="2.5"/><circle cx="64" cy="132" r="2.5"/></g>',
    brando: '<path d="M10 140c2-26 24-32 50-32s48 6 50 32Z" fill="#fff"/><path d="M60 112v28" stroke="#c9c9d6" stroke-width="2"/><path d="M80 118v16" stroke="#15122e" stroke-width="5" stroke-linecap="round"/>',
    ruggero: '<path d="M12 140c2-26 22-32 48-32s46 6 48 32Z" fill="#46506b"/><path d="m60 114-7 8 7 18 7-18Z" fill="#e8233a"/>',
  };
  const ritratto = (id, nome = '') => {
    const donna = 'dodo ludo asteria katiuscia'.includes(id);
    const occhi = id === 'ludo' || id === 'dodo' ? '<path d="M42 58q6-6 12 0M66 58q6-6 12 0" stroke="#1d1a33" stroke-width="3" fill="none" stroke-linecap="round"/>' : '';
    return `<svg class="quadro" viewBox="0 0 120 140" preserveAspectRatio="xMidYMax meet" ${nome ? `role="img" aria-label="${esc(nome)}"` : 'aria-hidden="true"'}><rect x="-300" y="-200" width="720" height="340" fill="${FONDO[id]}"/><g fill="#ffffff22">${[-246, -194, -142, -90, -38, 14, 66, 118, 170, 222, 274].map((x) => `<rect x="${x}" y="-200" width="26" height="340"/>`).join('')}</g>${DIETRO[id]}${ABITO[id]}<path d="M50 92h20v20q-10 9-20 0Z" fill="${PELLE[id]}" style="filter:brightness(.88)"/><ellipse cx="60" cy="64" rx="28" ry="33" fill="${PELLE[id]}"/><circle cx="48" cy="62" r="3.4" fill="#1d1a33"/><circle cx="72" cy="62" r="3.4" fill="#1d1a33"/>${occhi}<path d="M60 64l-3 11h5" stroke="#00000055" stroke-width="2" fill="none"/>${DAVANTI[id]}${donna ? '<path d="M50 83q5-5 10-1 5-4 10 1-10 10-20 0Z" fill="#d0163a"/>' : id === 'brando' ? '<path d="M50 84q10 7 20 0" stroke="#f4d9c4" stroke-width="3.5" fill="none" stroke-linecap="round"/>' : '<path d="M51 86q9-5 18 1" stroke="#7a3b2a" stroke-width="3" fill="none" stroke-linecap="round"/>'}</svg>`;
  };

  // ---- Voce narrante ----
  const parla = (testi) => {
    document.querySelectorAll('video').forEach((x) => x.pause());
    const v = window.speechSynthesis; if (!v) return avviso('Questo telefono non sa leggere ad alta voce.');
    if (v.speaking) { v.cancel(); return; }
    const voce = v.getVoices().find((x) => x.lang.startsWith('it'));
    for (const t of [].concat(testi)) { const u = new SpeechSynthesisUtterance(t); u.lang = 'it-IT'; if (voce) u.voice = voce; u.rate = .98; v.speak(u); }
  };
  const zitto = () => window.speechSynthesis && speechSynthesis.cancel();
  const avviso = (t) => { const a = $('#avviso'); a.textContent = t; a.classList.add('su'); clearTimeout(timerAvviso); timerAvviso = setTimeout(() => a.classList.remove('su'), 3800); };

  // ---- Server ----
  async function api(op, dati = {}) {
    let r;
    try { r = await fetch('/api/capodanno', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ op, codice: io && io.codice, token: io && io.token, ...dati }), signal: AbortSignal.timeout(12000) }); }
    catch { throw new Error('Connessione persa. Riprova.'); }
    const d = await r.json().catch(() => ({ errore: 'Il server non risponde bene. Riprova.' }));
    if (!r.ok) { const e = new Error(d.errore || 'Errore'); e.stato = r.status; throw e; }
    return d;
  }
  function ricevi(d) {
    if (d.token) { io = { token: d.token, codice: d.stato.codice }; mem.set('io', io); history.replaceState(null, '', '/capodanno/?p=' + io.codice); }
    if (!d.stato || (st && d.stato.codice === st.codice && d.stato.v < st.v)) return;
    const prima = st; st = d.stato;
    disegna();
    cartelli(prima);
  }
  async function fai(op, dati) {
    if (occupato) return false;
    occupato = true;
    try { ricevi(await api(op, dati)); return true; } catch (e) { avviso(e.message); return false; } finally { occupato = false; }
  }
  async function giro() {
    if (io && !document.hidden && !occupato) {
      try { ricevi(await api('stato', { v: st ? st.v : 0 })); }
      catch (e) { if (e.stato === 403 || e.stato === 404) { io = null; st = null; mem.set('io', null); disegna(); avviso(e.message); } else if (!st) avviso(e.message); }
    }
    setTimeout(giro, 3500);
  }

  // ---- Prove ----
  const righe = (r, c = '') => `<div class="log ${c}">${r.map(([a, b]) => `<div><span>${esc(a)}</span><span>${esc(b)}</span></div>`).join('')}</div>`;
  const oggetti = `<svg class="oggetti" viewBox="0 0 360 250" role="img" aria-label="Una statuetta a forma di pavone con base quadrata, una magnum di spumante bagnata, un microfono d'epoca con base rotonda"><rect width="360" height="250" fill="#8b8577"/><path d="M0 170h360v80H0z" fill="#6d6658"/>
  <g><path d="M60 128C18 112 20 50 62 42c42 8 44 70 2 86Z" fill="#d9a514"/><g fill="#0f8a94"><circle cx="40" cy="78" r="6"/><circle cx="62" cy="58" r="6"/><circle cx="84" cy="78" r="6"/></g><path d="M56 78c0-10 12-10 12 0l4 70H52Z" fill="#f2c230"/><path d="M30 148h64v32H30z" fill="#f1ece2"/><path d="M30 148h64l10 9v32l-10-9Z" fill="#c9c1b0"/></g>
  <g><path d="M170 46h20v38c0 14 16 16 16 40v62h-52v-62c0-24 16-26 16-40Z" fill="#1d5a34"/><path d="M168 40h24v28h-24z" fill="#d9a514"/><path d="M156 128h48v34h-48z" fill="#f6ecd0"/><g fill="#d8f3ff"><circle cx="164" cy="112" r="2.5"/><circle cx="196" cy="118" r="2.5"/><circle cx="178" cy="98" r="2"/><circle cx="200" cy="174" r="2.5"/><circle cx="162" cy="176" r="2"/></g><ellipse cx="180" cy="188" rx="40" ry="6" fill="#b5d6de88"/></g>
  <g><rect x="272" y="44" width="42" height="56" rx="20" fill="#b9bcc4"/><path d="M274 60h38M273 70h40M274 82h38" stroke="#55585f" stroke-width="4"/><path d="M293 100v74" stroke="#2b2b30" stroke-width="7"/><ellipse cx="293" cy="180" rx="42" ry="13" fill="#17171a"/><ellipse cx="293" cy="175" rx="42" ry="13" fill="#2b2b30"/></g>
  <g font-family="Barlow,sans-serif" font-weight="700" font-size="14" fill="#fff" text-anchor="middle"><text x="64" y="218">Pavone d'Oro</text><text x="64" y="236" font-weight="400">base in marmo</text><text x="180" y="218">Magnum</text><text x="180" y="236" font-weight="400">dal secchiello</text><text x="293" y="218">Microfono d'epoca</text><text x="293" y="236" font-weight="400">ghisa verniciata</text></g></svg>`;
  const REPERTI = {
    paillettes: '<g fill="#e8edf7" stroke="#8d98b3" stroke-width="2"><ellipse cx="150" cy="78" rx="24" ry="19"/><ellipse cx="214" cy="104" rx="22" ry="24"/></g><circle cx="150" cy="78" r="4" fill="#5b5444"/><circle cx="214" cy="104" r="4" fill="#5b5444"/>',
    cera: '<path d="M140 92c-8-32 32-44 52-28 32-4 44 24 26 40-14 18-66 16-78-12Z" fill="#fbeecb"/><path d="M160 76c8-9 24-8 30-2" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>',
    pennarello: '<g transform="rotate(-18 180 90)"><rect x="126" y="70" width="104" height="38" rx="8" fill="#17171a"/><rect x="150" y="60" width="66" height="9" rx="4" fill="#17171a"/><path d="M136 80h78" stroke="#55555c" stroke-width="4" stroke-linecap="round"/></g>',
  };
  function corpoProva(c) {
    switch (c.tipo) {
      case 'log': return righe(c.righe, c.id === 'agenzia' ? 'ore' : '');
      case 'carta': return `<div class="foglio">${ps(c.testo)}</div>`;
      case 'mano': return `<div class="mano">${ps(c.testo)}</div>`;
      case 'chat': return `<div class="chat"><b>${esc(c.con)}</b><ul>${c.msgs.map(([m, t, o]) => `<li${m ? ' class="io"' : ''}>${esc(t)}<small>${esc(o)}</small></li>`).join('')}</ul></div>`;
      case 'vocale': return `<div class="vocale"><button data-act="ascolta" data-t="${esc(c.testo)}" aria-label="Ascolta il vocale"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M7 4v16l13-8Z" fill="currentColor"/></svg></button><svg viewBox="0 0 200 34" preserveAspectRatio="none" aria-hidden="true">${Array.from({ length: 40 }, (_, i) => { const h = 6 + Math.abs(Math.sin(i * 1.7) * 14 + Math.cos(i * .6) * 9); return `<rect x="${i * 5}" y="${17 - h / 2}" width="2.6" height="${h}" fill="#bfeee1"/>`; }).join('')}</svg><span>${esc(c.durata)}</span></div><p class="nota"><b>Trascrizione:</b> «${esc(c.testo)}»</p>`;
      case 'scontrino': return `<div class="scontrino"><b>${esc(c.sub)}</b>${c.righe.map(([a, b]) => `<div><span>${esc(a)}</span><span>${esc(b)}</span></div>`).join('')}</div>`;
      case 'video': return `<svg class="fermo" viewBox="0 0 360 215" role="img" aria-label="Fermo immagine: alle spalle di Dodò un monitor segna ${esc(c.monitor)}"><rect width="360" height="215" fill="#3a2b3f"/><path d="M0 24h230" stroke="#999" stroke-width="5"/><g><path d="M20 26h34l8 120H12Z" fill="#c43d58"/><path d="M66 26h30l10 108H60Z" fill="#2c7f86"/><path d="M106 26h28l8 128h-42Z" fill="#d9a514"/><path d="M146 26h30l6 100h-40Z" fill="#6a56b8"/></g><rect x="222" y="30" width="122" height="78" fill="#0a0a12" stroke="#777" stroke-width="5"/><text x="283" y="52" fill="#fff" font-family="Barlow,sans-serif" font-size="12" text-anchor="middle">ALLA MEZZANOTTE</text><text x="283" y="86" fill="#ff4a5c" font-family="VT323,monospace" font-size="28" text-anchor="middle">${esc(c.monitor)}</text><svg x="110" y="62" width="130" height="153" viewBox="0 0 120 140">${DIETRO.dodo}${ABITO.dodo}<path d="M50 92h20v20q-10 9-20 0Z" fill="#cf9264"/><ellipse cx="60" cy="64" rx="28" ry="33" fill="${PELLE.dodo}"/><circle cx="48" cy="62" r="4" fill="#1d1a33"/><circle cx="72" cy="62" r="4" fill="#1d1a33"/>${DAVANTI.dodo}<ellipse cx="60" cy="84" rx="8" ry="10" fill="#7d0d1c"/></svg><circle cx="20" cy="196" r="6" fill="#e8233a"/><text x="33" y="201" fill="#fff" font-family="VT323,monospace" font-size="19">REC 04:00</text></svg>${righe(c.righe)}`;
      case 'mixer': return righe([['Canale', c.canale], ['Sorgente', c.sorgente], ...c.righe]);
      case 'post': return postCard(c.testo);
      case 'orologio': return `<div class="orologio">${c.righe.map(([a, b]) => `<div><span>${esc(a)}</span><span>${esc(b)}</span></div>`).join('')}</div>`;
      case 'oggetti': return oggetti;
      case 'reperto': return `<svg class="reperto" viewBox="0 0 360 180" aria-hidden="true"><rect width="360" height="180" fill="#a3927a"/><path d="M0 40h360M0 90h360M0 140h360" stroke="#95846c" stroke-width="3"/>${REPERTI[c.disegno]}<path d="M262 122h56v38h-56z" fill="#ffc61a"/><text x="290" y="151" font-family="Barlow,sans-serif" font-weight="700" font-size="28" text-anchor="middle" fill="#1d1a33">9</text></svg><p class="nota">${esc(c.testo)}</p>`;
    }
    return '';
  }
  const postCard = (t) => `<div class="postcard"><b><i><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 11c2-3 5-4 8-1 3-3 6-2 8 1-1 5-6 5-8 2-2 3-7 3-8-2Z" fill="#ffc61a"/></svg></i>spifferi_sfarzo</b><p>${esc(t)}</p></div>`;
  const prova = (c) => `<article class="prova"><header><h3>${esc(c.titolo)}</h3>${c.tipo === 'scontrino' ? '' : `<p>${esc(c.sub || '')}</p>`}${c.mostrata ? `<p>Mostrata a tutti da ${esc(c.mostrata)}</p>` : ''}</header>${corpoProva(c)}${c.nota ? `<p class="nota">${esc(c.nota)}</p>` : ''}</article>`;

  // ---- Schermate ----
  const vistaTutte = () => mem.get('viste-' + (io && io.codice)) || [];
  const nuove = () => { const v = vistaTutte(); return [...st.pubbliche || [], ...st.private || []].some((c) => !v.includes(c.id)) || (st.post || []).length > (mem.get('post-' + io.codice) || 0); };

  function ingresso() {
    const m = modo || (invito ? 'entra' : 'home');
    const nome = `<label for="nome">Il tuo nome</label><input type="text" id="nome" data-b="nome" maxlength="20" autocomplete="given-name">`;
    const cod = `<label for="cod">Codice della partita</label><input type="text" id="cod" data-b="cod" maxlength="5" autocapitalize="characters" autocomplete="off">`;
    const sesso = `<label>Che personaggio vuoi?</label><div class="scelte riga"><label><input type="radio" name="sesso" value="F" data-b="sesso">Femminile</label><label><input type="radio" name="sesso" value="M" data-b="sesso">Maschile</label></div>`;
    if (invito && !bozze.cod) bozze.cod = invito;
    const corpi = {
      home: `<p style="margin-top:26px">Corrado Splendori conduce il Capodanno di Rete Sfarzo da ventidue edizioni. Stasera non arriverà a mezzanotte. Voi siete il suo cast, e uno di voi sa perché.</p><p class="tenue">Da 4 a 6 persone, due o tre ore, un telefono a testa. L'assassino lo sceglie il gioco: può essere anche chi organizza.</p><button class="btn" data-act="modo" data-m="crea">Crea una partita</button><button class="btn due" data-act="modo" data-m="entra">Entra con un codice</button><button class="link" data-act="modo" data-m="rientra">Rientro con il PIN</button><h2>Un messaggio da Corrado</h2>${video(0, 'preload="none"')}`,
      crea: `<h2>Nuova partita</h2>${nome}${sesso}<br><button class="btn" data-act="crea">Crea la partita</button><button class="link" data-act="modo" data-m="home">Indietro</button>`,
      entra: `<h2>${invito ? 'Sei nel cast' : 'Entra nel cast'}</h2><p>Scrivi come ti chiami: il personaggio te lo assegna la produzione.</p>${invito ? '' : cod}${nome}${sesso}<br><button class="btn" data-act="entra">Dammi il personaggio</button><button class="link" data-act="modo" data-m="rientra">Ero già dentro: rientro con il PIN</button><h2>Un messaggio da Corrado</h2>${video(0, 'preload="none"')}`,
      rientra: `<h2>Rientra in partita</h2>${cod}${nome}<label for="pin">PIN (è in fondo alla tua scheda)</label><input type="text" id="pin" data-b="pin" inputmode="numeric" maxlength="4" autocomplete="off"><br><br><button class="btn" data-act="rientra">Rientra</button><button class="link" data-act="modo" data-m="${invito ? 'entra' : 'home'}">Indietro</button>`,
    };
    return `<div class="lampadine" aria-hidden="true">${'<i></i>'.repeat(18)}</div><div class="insegna"><h1>Che<br>botto!</h1><p>Cena con delitto di Capodanno</p></div><div class="lampadine" aria-hidden="true">${'<i></i>'.repeat(18)}</div>${corpi[m]}`;
  }
  const testata = () => `<div class="sottopancia">${ritratto(st.io.id, st.io.nome)}<div class="fascia"><h1>${esc(st.io.nome)}</h1></div><div class="sotto">${esc(st.io.ruolo)}</div></div>`;
  const pubblicoIo = () => `<dl class="dl"><dt>Chi sei</dt><dd>${esc(st.io.chi)}</dd><dt>Come parli</dt><dd>${esc(st.io.vezzo)}</dd><dt>Cosa hai addosso</dt><dd>${esc(st.io.addosso)}</dd></dl><p class="tenue picc">Fin qui puoi raccontarlo a tutti.</p>`;
  const pin = () => `<p class="tenue picc" style="margin-top:22px">Se cambi telefono o si chiude la pagina: codice <b>${esc(st.codice)}</b>, nome <b>${esc(st.io.n)}</b>, PIN <b>${esc(st.io.pin)}</b>.</p>${st.regia ? '' : `<button class="link" data-act="regia">Prendi tu la regia (adesso ce l'ha ${esc(st.registaNome)})</button>`}`;

  function attesa() {
    const url = location.origin + '/capodanno/?p=' + st.codice; let qr = '';
    try { const q = qrcode(0, 'M'); q.addData(url); q.make(); const n = q.getModuleCount(); let d = ''; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x} ${y}h1v1h-1z`; qr = `<svg class="qr" viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges" role="img" aria-label="QR per entrare nella partita"><path d="${d}" fill="#000"/></svg>`; } catch { /* resta il codice */ }
    return `${testata()}${pubblicoIo()}<h2>Fai entrare gli altri</h2><p>Fate inquadrare questo QR, una persona alla volta: ognuno riceve il suo personaggio sul proprio telefono.</p>${qr}<p class="codice">${esc(st.codice)}</p><button class="link" style="display:block;margin:0 auto" data-act="condividi" data-u="${esc(url)}">Manda il link</button>
    <h2>Nel cast: ${st.cast.length} su 6</h2><ul class="dentro">${st.cast.map((c) => `<li>${ritratto(c.id)}<div><b>${esc(c.giocatore)}</b><br><span class="tenue">${esc(c.nome)}</span></div>${st.regia && c.id !== st.io.id ? `<button class="link" data-act="esci" data-p="${c.id}" data-n="${esc(c.giocatore)}">Togli</button>` : ''}</li>`).join('')}</ul>
    ${st.regia ? `<br><button class="btn" data-act="avanti" ${st.cast.length < 4 ? 'disabled' : ''}>${st.cast.length < 4 ? 'Servono almeno 4 persone' : 'Andiamo in onda'}</button><p class="tenue picc" style="margin-top:14px">Dopo l'inizio non può entrare nessun altro. In questo momento il gioco estrae l'assassino: non lo saprai nemmeno tu.</p>` : `<p class="tenue" style="margin-top:18px">Quando siete tutti, ${esc(st.registaNome)} manda in onda la serata.</p>`}${pin()}`;
  }
  const COMPITI = {
    1: () => ['Aperitivo', 'Presentati agli altri come il tuo personaggio: chi sei, che rapporto avevi con Corrado, chi sopporti meno. Niente segreti, per ora.'],
    2: () => ['Round 1', `Racconta dov'eri alle 23:37 con queste parole: ${st.io.dichiara} Non dire ancora la verità.`],
    3: () => ['Round 2', st.io.r2],
    4: () => ['Round 3', st.io.r3 + ' Poi difendi la prova che ti riguarda e attacca quelle degli altri.'],
  };
  function schedaIo() {
    const c = COMPITI[Math.min(st.fase, 4)](), io_ = st.io;
    const busta = !aperta ? `<br><button class="btn" data-act="apri">Apri la scheda segreta</button><p class="tenue picc" style="margin-top:12px">Assicurati che nessuno guardi lo schermo.</p>` : `<div class="busta">
      ${io_.assassino ? `<div class="colpevole"><h3>L'assassino sei tu</h3>${ps(io_.verita)}<p><b>Il tuo punto debole.</b> ${esc(io_.debole)}</p><p style="margin:0">Puoi mentire su tutto. Vinci se meno di metà del tavolo ti accusa.</p></div>` : st.fase >= 2 ? '<div class="salvo"><b>Non sei stato tu.</b> Cioè: non hai ucciso nessuno. Il resto lo hai fatto eccome.</div>'.replace('stato tu', 'dodo ludo asteria katiuscia'.includes(io_.id) ? 'stata tu' : 'stato tu') : ''}
      <h3>Cosa devi fare adesso: ${esc(c[0])}</h3><p>${esc(c[1])}</p>
      <h3>Il tuo segreto</h3><p>${esc(io_.segreto)}</p>
      ${st.fase >= 2 ? `<h3>${io_.assassino ? 'Il tuo secondo alibi' : 'Dov\'eri davvero'}</h3><p>${esc(io_.vero)}${io_.assassino ? ' Questo è quello che dovrai «confessare» nel Round 3: è la tua copertura.' : ' Per ora tienilo per te.'}</p>` : ''}
      <h3>Cosa sai degli altri</h3><ul>${io_.sa.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
      <h3>Missione segreta (1 punto)</h3><p>${esc(io_.missione)}</p>
      ${io_.talpa ? `<div class="riga2"><h3>Sei anche la Talpa</h3><p>Gestisci di nascosto @spifferi_sfarzo. Una volta per round puoi pubblicare un post anonimo che arriva su tutti i telefoni. Imita lo stile di un altro per confondere: se meno di metà del tavolo ti scopre, prendi 2 punti.</p>${io_.postato || st.fase > 5 ? '<p><b>Per questo round hai già pubblicato.</b></p>' : `<label for="post">Il tuo post</label><textarea id="post" data-b="post" maxlength="220" style="background:#fff;border-color:#b8a77d"></textarea><button class="btn" data-act="post">Pubblica in anonimo</button>`}</div>` : ''}
      <button class="btn due" data-act="chiudi">Chiudi la scheda</button></div>`;
    return testata() + busta + pubblicoIo() + `<h2>La serata</h2>${ps(st.prologo)}` + pin();
  }
  function schedaProve() {
    const priv = (st.private || []).map((c) => `<div class="privata"><div class="etic">Ce l'hai solo tu, e riguarda ${esc((st.cast.find((x) => x.id === c.su) || {}).nome)}</div>${prova(c)}<p class="picc">Puoi mostrarla, usarla per trattare o tenertela. Al prossimo round la vedranno tutti comunque.</p><button class="btn" data-act="mostra" data-id="${c.id}">Mostra a tutti</button></div>`).join('');
    const post = (st.post || []).slice().reverse().map((p) => `<article class="prova">${postCard(p.testo)}<p class="nota tenue">${esc(st.fasi[p.fase])}</p></article>`).join('');
    const gruppi = [[4, 'Round 3'], [3, 'Round 2'], [2, 'Round 1']].map(([f, t]) => { const a = (st.pubbliche || []).filter((c) => c.fase === f); return a.length ? `<h2>${t}</h2>${a.map(prova).join('')}` : ''; }).join('');
    return (priv ? `<h2>Affidata a te</h2>${priv}` : '') + (post ? `<h2>Gossip</h2>${post}` : '') + (gruppi || '<h2>Prove</h2><p>Ancora niente. Corrado, per il momento, sta benissimo.</p>');
  }
  const schedaCast = () => `<h2>Il cast</h2>${st.cast.map((c) => `<article class="persona">${ritratto(c.id)}<div><h3>${esc(c.nome)}</h3><p style="color:var(--giallo);font-weight:600">${c.giocatore ? esc(c.giocatore) : 'Assente: in collegamento'}</p><p>${esc(c.chi)}</p><p class="tenue">${esc(c.vezzo)}</p><p class="tenue">${esc(c.addosso)}</p></div></article>`).join('')}`;
  const schedaAppunti = () => `<h2>I tuoi appunti</h2><p class="tenue">Restano solo su questo telefono.</p><label for="note">Sospetti, bugie, orari che non tornano</label><textarea id="note" data-b="note" style="min-height:46vh"></textarea>`;
  function voto() {
    const persone = (n, senza) => `<div class="scelte">${st.cast.filter((c) => c.id !== senza).map((c) => `<label><input type="radio" name="${n}" value="${c.id}" data-b="${n}">${ritratto(c.id)}<span><b>${esc(c.nome)}</b><br><span class="tenue">${esc(c.giocatore || 'assente')}</span></span></label>`).join('')}</div>`;
    const v = st.voto; if (v) for (const [k, x] of [['chi', v.chi], ['arma', v.arma], ['talpa', v.talpa], ['missione', v.missione]]) if (!(k in bozze)) bozze[k] = x;
    const n = st.cast.filter((c) => c.votato).length, tot = st.cast.filter((c) => c.giocatore).length;
    return `<h2>Televoto</h2><p>Prima ognuno fa la sua accusa ad alta voce, un minuto a testa. Poi si vota in segreto.</p><p><b>Hanno votato ${n} su ${tot}.</b>${v ? ' Il tuo voto è dentro; puoi ancora cambiarlo.' : ''}</p>
    <h2>Chi ha ucciso Corrado?</h2>${persone('chi', st.io.id)}<h2>Con cosa?</h2><div class="scelte">${st.armi.map((a) => `<label><input type="radio" name="arma" value="${a.id}" data-b="arma">${esc(a.nome)}</label>`).join('')}</div><h2>Chi è la Talpa?</h2>${persone('talpa')}
    <h2>La tua missione</h2><p>${esc(st.io.missione)}</p><div class="scelte"><label><input type="checkbox" data-b="missione">Missione compiuta, parola mia</label></div><br><button class="btn" data-act="voto">${v ? 'Cambia il voto' : 'Vota'}</button>`;
  }
  function finale() {
    const f = st.finale, gi = (x) => (x.giocatore ? esc(x.giocatore) : 'assente');
    const bott = ['L\'arma del delitto', 'Chi è innocente', 'Il nome dell\'assassino', 'La Talpa e la classifica', 'Che fine fanno tutti'][f.passo];
    const b = [];
    if (f.passo === 0) b.push(`<section><h1>Il televoto è chiuso</h1><p>I voti sono arrivati. Appoggiate i telefoni, riempite i bicchieri. Chi ha la regia svela un pezzo alla volta.</p></section>`);
    if (f.arma) b.push(`<section ${f.passo === 1 ? 'class="colpo"' : ''}><h2>L'arma</h2><p>Corrado è stato colpito con <b>${esc(f.arma.nome)}</b>.</p></section>`);
    if (f.innocenti && f.passo === 2) b.push(`<section><h2>Potete respirare</h2>${f.innocenti.map((x) => `<div class="innocente">${ritratto(x.id)}<div><h3>${esc(x.nome)}</h3><p>${esc(x.perche)}</p></div></div>`).join('')}</section><section><h1>Ne restano due</h1><ul class="cast">${f.rimasti.map((x) => `<li>${ritratto(x.id)}<strong>${esc(x.nome)}</strong></li>`).join('')}</ul></section>`);
    if (f.colpevole) b.unshift(`<section class="${f.passo === 3 ? 'colpo' : ''}"><div class="bara">${ritratto(f.colpevole.id)}<h1>${esc(f.colpevole.nome)}</h1><p>${gi(f.colpevole)}, spegni il microfono. Sei in arresto.</p></div></section><section>${ps(f.colpevole.testo)}<button class="link" data-act="leggi" data-c="finale">Fallo leggere al telefono</button><p>E ${esc(f.ultimo.nome)}? ${esc(f.ultimo.perche)}</p></section><section><h2>Chi avete accusato</h2>${righe(f.accuse.map((a) => [a.n, a.chi + (a.giusto ? '. Giusto!' : '')]))}</section>`);
    if (f.talpa) b.unshift(`<section><h2>La Talpa era ${esc(f.talpa.nome)}</h2><p>${gi(f.talpa)} ha riempito i telefoni di veleno per tutta la sera.</p></section><section><h2>Classifica</h2><ol class="punti">${f.classifica.map((g) => `<li><span class="n">${g.tot}</span><div><b>${esc(g.n)}</b><small>${g.voci.length ? g.voci.map(([a, x]) => `${esc(a)} +${x}`).join(', ') : 'Ha partecipato con entusiasmo'}</small></div></li>`).join('')}</ol></section>`);
    if (f.destini) b.unshift(`<section><h1>Fine della diretta</h1><p>Rete Sfarzo ringrazia il cast, gli sponsor e le forze dell'ordine. Buon anno!</p></section><section><h2>Che fine hanno fatto</h2>${f.destini.map((x) => `<div class="innocente">${ritratto(x.id)}<div><h3>${esc(x.nome)}</h3><p>${esc(x.testo[0].toUpperCase() + x.testo.slice(1))}</p></div></div>`).join('')}</section>`);
    return `<div class="finale">${bott && st.regia ? `<button class="btn" style="margin-bottom:26px" data-act="avanti">Svela: ${bott}</button>` : ''}${b.join('')}${f.passo === 5 ? '<button class="btn due" data-act="nuova">Esci e torna all\'inizio</button>' : ''}</div>`;
  }
  const PROSSIMA = { 1: 'Via al delitto (Round 1)', 2: 'Passa al Round 2', 3: 'Passa al Round 3', 4: 'Apri il televoto', 5: 'Chiudi il televoto' };
  const barra = () => `<div class="barra"><span class="onda">IN ONDA</span><b>${esc(st.fasi[st.fase])}</b><span class="ora" data-ora></span></div>`;

  function disegna() {
    const app = $('#app'), att = document.activeElement, fuoco = att && att.id, cur = fuoco && 'selectionStart' in att ? [att.selectionStart, att.selectionEnd] : null, y = scrollY;
    if (io && !st) return;
    app.className = !st || st.fase === 0 || st.fase === 6 ? 'solo' : '';
    if (!st) app.innerHTML = ingresso();
    else if (st.fase === 0) app.innerHTML = barra() + attesa();
    else if (st.fase === 6) app.innerHTML = barra() + finale();
    else {
      const v = st.fase === 5, schede = [['io', v ? 'Voto' : 'Scheda'], ['prove', 'Prove'], ['cast', 'Cast'], ['note', 'Appunti']];
      app.innerHTML = barra() + { io: v ? voto : schedaIo, prove: schedaProve, cast: schedaCast, note: schedaAppunti }[scheda]() +
        `<div class="piede">${st.regia ? `<div class="regia"><button class="btn" data-act="avanti">${PROSSIMA[st.fase]}</button></div>` : ''}<nav class="menu">${schede.map(([k, t]) => `<button data-act="scheda" data-s="${k}" aria-current="${k === scheda}">${t}${k === 'prove' && scheda !== 'prove' && nuove() ? '<i aria-label="novità"></i>' : ''}</button>`).join('')}</nav></div>`;
      if (scheda === 'prove') { mem.set('viste-' + io.codice, [...st.pubbliche, ...st.private].map((c) => c.id)); mem.set('post-' + io.codice, st.post.length); }
    }
    if (!('note' in bozze)) bozze.note = mem.get('note-' + (io && io.codice)) || '';
    app.querySelectorAll('[data-b]').forEach((e) => { const x = bozze[e.dataset.b]; if (x === undefined) return; if (e.type === 'radio') e.checked = e.value === x; else if (e.type === 'checkbox') e.checked = !!x; else e.value = x; });
    if (fuoco) { const e = document.getElementById(fuoco); if (e) { e.focus({ preventScroll: true }); if (cur && e.setSelectionRange) try { e.setSelectionRange(...cur); } catch { /* campo senza cursore */ } } }
    scrollTo(0, y); orologi();
  }

  // ---- Cartelli a tutto schermo al cambio di fase ----
  function cartelli(prima) {
    if (st.fase === 6 && st.finale.passo !== ultimoPasso) { const nuovo = ultimoPasso >= 0; ultimoPasso = st.finale.passo; if (nuovo) { scrollTo(0, 0); if (st.finale.passo === 3 && navigator.vibrate) navigator.vibrate([300, 120, 300, 120, 700]); if (st.finale.passo >= 3) fuochi(st.finale.passo === 5 ? 9000 : 3500); } }
    const k = 'fase-' + st.codice, vista = mem.get(k) || 0;
    if (st.fase <= vista) return;
    mem.set(k, st.fase); scheda = 'io'; aperta = false; zitto(); disegna(); scrollTo(0, 0);
    const reg = st.regia ? '<p class="picc">Hai la regia: leggilo ad alta voce, oppure fallo leggere al telefono.</p>' : '';
    const T = {
      1: ['Signore e signori', st.prologo, 'Vai alla mia scheda'], 2: ['Edizione straordinaria', st.delitto, 'Vediamo chi è stato'],
      3: ['Torniamo in studio', ["È arrivato il referto. Sappiamo l'ora esatta della morte e sul computer della redazione c'era un post mai pubblicato.", 'Ognuno di voi ha ricevuto in privato una prova sul vero alibi di qualcun altro. Mostratela, barattatela o tenetevela.', 'Nella vostra scheda c\'è una cosa da confessare.'], 'Alle prove'],
      4: ['Fine della pubblicità', ['Basta bugie: ognuno ammetta dov\'era davvero alle 23:37.', 'Adesso le sei prove sugli alibi sono sul tavolo, per tutti. Cinque reggono. Una no.'], 'Guardiamole bene'],
      5: ['Televoto', ['Un minuto a testa per la propria accusa, ad alta voce. Poi si vota in segreto dal telefono.'], 'Al voto'],
      6: ['Ci siamo', ['Il televoto è chiuso. Bicchieri pieni.'], 'Avanti'],
    }[st.fase];
    if (navigator.vibrate) navigator.vibrate(st.fase === 2 ? [500, 150, 500] : 120);
    $('#sopra').innerHTML = `<div class="cartello ${st.fase === 2 ? 'nera' : ''}" role="dialog" aria-modal="true" aria-label="${T[0]}"><div>${video(st.fase, 'preload="auto"')}${VIDEO[st.fase] && !st.regia ? `<p class="picc tenue">L'audio esce dal telefono di ${esc(st.registaNome)}.</p>` : ''}<h1>${T[0]}</h1>${ps(T[1])}${st.fase < 3 ? reg + `<button class="btn due" data-act="leggi" data-c="${st.fase === 1 ? 'prologo' : 'delitto'}">Fallo leggere al telefono</button>` : ''}<button class="btn" data-act="via">${T[2]}</button></div></div>`;
    $('#sopra .btn:last-child').focus({ preventScroll: true });
    parti($('#sopra video'), st.regia);
  }

  // ---- Orologi e fuochi ----
  const pad = (n) => String(n).padStart(2, '0');
  function orologi() {
    const d = new Date(); document.querySelectorAll('[data-ora]').forEach((e) => { e.textContent = pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds()); });
  }
  setInterval(orologi, 1000);
  function fuochi(ms) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || $('.fuochi')) return;
    const c = document.createElement('canvas'); c.className = 'fuochi'; document.body.append(c);
    const w = c.width = innerWidth, h = c.height = innerHeight, x = c.getContext('2d'), col = ['#ffc61a', '#e8233a', '#35d6e6', '#fff3d6', '#ff7ab0']; let p = [], t0 = performance.now(), ult = 0;
    (function passo(t) {
      if (t - ult > 420 && t - t0 < ms) { ult = t; const cx = w * (.15 + Math.random() * .7), cy = h * (.12 + Math.random() * .4), k = col[Math.floor(Math.random() * 5)]; for (let i = 0; i < 46; i++) { const a = Math.random() * 6.283, v = 1 + Math.random() * 4; p.push({ x: cx, y: cy, a: Math.cos(a) * v, b: Math.sin(a) * v, l: 1, k }); } }
      x.clearRect(0, 0, w, h); p = p.filter((q) => q.l > 0);
      for (const q of p) { q.x += q.a; q.y += q.b; q.b += .045; q.a *= .985; q.l -= .014; x.globalAlpha = Math.max(0, q.l); x.fillStyle = q.k; x.fillRect(q.x, q.y, 3.5, 3.5); }
      if (t - t0 < ms || p.length) requestAnimationFrame(passo); else c.remove();
    })(t0);
  }

  // ---- Comandi ----
  const AZ = {
    modo(d) { modo = d.m; disegna(); scrollTo(0, 0); },
    async entrata(op) { if (!bozze.nome || (op !== 'rientra' && !bozze.sesso)) return avviso(op === 'rientra' ? 'Scrivi il tuo nome.' : 'Servono il nome e il tipo di personaggio.'); await fai(op, { nome: bozze.nome, sesso: bozze.sesso, codice: (bozze.cod || '').trim().toUpperCase(), pin: bozze.pin }); scrollTo(0, 0); },
    crea() { AZ.entrata('crea'); }, entra() { AZ.entrata('entra'); }, rientra() { AZ.entrata('rientra'); },
    async condividi(d) { try { if (navigator.share) await navigator.share({ title: 'Che botto!', text: 'Stasera muore il conduttore. Entra nel cast:', url: d.u }); else { await navigator.clipboard.writeText(d.u); avviso('Link copiato.'); } } catch { /* annullato */ } },
    esci(d) { if (confirm('Togliere ' + d.n + ' dal cast?')) fai('esci', { p: d.p }); },
    avanti() {
      const manca = st.fase === 5 && st.cast.some((c) => c.giocatore && !c.votato);
      if (st.fase < 6 && st.fase > 0 && !confirm(manca ? 'Qualcuno non ha ancora votato. Chiudo lo stesso?' : PROSSIMA[st.fase] + '? Vale per tutti i telefoni e non si torna indietro.')) return;
      fai('avanti', { fase: st.fase, passo: st.finale && st.finale.passo });
    },
    regia() { if (confirm('Prendere la regia? Da adesso sarai tu a far avanzare i round.')) fai('regia'); },
    apri() { aperta = true; disegna(); }, chiudi() { aperta = false; disegna(); scrollTo(0, 0); },
    scheda(d) { scheda = d.s; aperta = false; disegna(); scrollTo(0, 0); },
    mostra(d) { if (confirm('Mostrarla a tutti? Comparirà il tuo nome.')) fai('mostra', { id: d.id }); },
    async post() { if (confirm('Pubblicare il post su tutti i telefoni?') && await fai('post', { testo: bozze.post || '' })) { delete bozze.post; avviso('Pubblicato. Faccia tranquilla.'); } },
    async voto() { if (!bozze.chi || !bozze.arma || !bozze.talpa) return avviso('Rispondi a tutte e tre le domande.'); if (await fai('voto', { chi: bozze.chi, arma: bozze.arma, talpa: bozze.talpa, missione: !!bozze.missione })) { avviso('Voto registrato.'); scrollTo(0, 0); } },
    ascolta(d) { parla(d.t); }, leggi(d) { parla({ prologo: st.prologo, delitto: st.delitto, finale: st.finale && st.finale.colpevole && st.finale.colpevole.testo }[d.c]); },
    via() { zitto(); $('#sopra').innerHTML = ''; if (st.fase === 3 || st.fase === 4) { scheda = 'prove'; disegna(); scrollTo(0, 0); } },
    nuova() { if (!confirm('Uscire dalla partita su questo telefono?')) return; mem.set('io', null); location.href = '/capodanno/'; },
  };
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-act]'); if (b && !b.disabled) AZ[b.dataset.act](b.dataset); });
  document.addEventListener('input', (e) => { const k = e.target.dataset.b; if (!k) return; bozze[k] = e.target.type === 'checkbox' ? e.target.checked : e.target.value; if (k === 'note' && io) mem.set('note-' + io.codice, bozze.note); });
  // La scheda segreta si richiude quando si blocca il telefono o si cambia app
  document.addEventListener('visibilitychange', () => { if (document.hidden) { zitto(); if (aperta) { aperta = false; if (st) disegna(); } } });
  disegna(); giro();
})();
