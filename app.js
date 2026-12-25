{
const app = document.getElementById('app'), { map, clubs, cfg } = DATA, byId = Object.fromEntries(clubs.map(c => [c.id, c]));
// Title contenders without a page of their own. They count in the percentages but are never shown.
const field = [...clubs, ...DATA.others], missing = Math.round(DATA.others.reduce((s, c) => s + c.chance, 0));
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nf = new Intl.NumberFormat('sv-SE'), kr = n => nf.format(Math.round(n)) + ' kr';
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('ep27-' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('ep27-' + k, JSON.stringify(v)); } catch {} } };
const SV = { Ukraine: 'Ukraina', Croatia: 'Kroatien', Scotland: 'Skottland', Austria: 'Österrike', Switzerland: 'Schweiz', Hungary: 'Ungern', Israel: 'Israel', Cyprus: 'Cypern', Serbia: 'Serbien', Azerbaijan: 'Azerbajdzjan', Bulgaria: 'Bulgarien', Slovakia: 'Slovakien', Romania: 'Rumänien', Slovenia: 'Slovenien', Moldova: 'Moldavien', Ireland: 'Irland', Iceland: 'Island', Finland: 'Finland', Kazakhstan: 'Kazakstan', Latvia: 'Lettland', 'Faroe Islands': 'Färöarna', Estonia: 'Estland', Lithuania: 'Litauen', Belarus: 'Belarus', Armenia: 'Armenien', 'Bosnia and Herzegovina': 'Bosnien och Hercegovina', Kosovo: 'Kosovo', Albania: 'Albanien', 'North Macedonia': 'Nordmakedonien', Georgia: 'Georgien', Montenegro: 'Montenegro', Malta: 'Malta', 'Northern Ireland': 'Nordirland', Wales: 'Wales', Gibraltar: 'Gibraltar', Luxembourg: 'Luxemburg', Andorra: 'Andorra', 'San Marino': 'San Marino', Greece: 'Grekland', Poland: 'Polen', Denmark: 'Danmark', Norway: 'Norge' };
const guideOf = c => Object.keys(GUIDES).find(k => GUIDES[k].club === c.id), cityGuide = c => ({ hamrun: 'valletta', folgore: 'sanmarino', olympiacos: 'aten' })[c.id] || Object.keys(GUIDES).find(k => GUIDES[k].city === c.city.name);
// Addresses. The built site has one real page per key (/edinburgh/). Opened straight from src/ it falls back to #edinburgh.
const PATHS = 'paths' in document.documentElement.dataset, SLUG = { barmne: 'bar', sanmarino: 'san-marino', banjaluka: 'banja-luka', dunajska: 'dunajska-streda' };
globalThis.SITE = { SLUG };   // read by scripts/build-pages.mjs
const url = k => !PATHS ? '#' + k : k === 'hem' ? '/' : `/${SLUG[k] || k}/`;
const keyOf = path => { const s = path.replace(/^\/|\/(index\.html)?$/g, ''); return Object.keys(SLUG).find(k => SLUG[k] === s) || s || 'hem'; };
const bare = c => ['Israel', 'Ukraine', 'Belarus'].includes(c.assoc);   // unknown venue: nothing about travel, prices or the home town
const neutral = c => bare(c) || c.id === 'sheriff';   // clubs that cannot host at home
const href = c => url(guideOf(c) || 'klubb-' + c.id), sek = c => (c.venue || c.travel).sek, town = c => c.venue ? c.venue.city : c.city.name;
const src = k => k ? `<div class="src">Källa: ${k.split(' ').map(x => `<a href="${esc(SOURCES[x][1])}" title="${esc(SOURCES[x][2])}">${esc(SOURCES[x][0])}</a>`).join(', ')}</div>` : '';
// Map links point to the town the place is in, which is not always the club's own town.
const TOWNS = ['Prizren', 'Gjilan', 'Tuzi', 'Trefonen', 'Esch', 'Sliema', "St Julian's", 'Escaldes', 'Borgo Maggiore', 'Hoyvík', 'Tirana', 'Pireus', 'Nea Filadelfeia'];
// Only likely cities get a pin on the map. The rest are dots, so that small countries stay readable.
const pinned = k => NAMED.includes(k) || byId[GUIDES[k].club].chance >= 1;
const inTown = (a, g) => TOWNS.find(t => a.endsWith(t)) || g.base || g.city;
const gmap = (n, city) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(n + ' ' + city)}`;
const star = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .8l2.82 8.12 8.59.17-6.84 5.19 2.48 8.23L12 17.6l-7.05 4.91 2.48-8.23L.59 9.09l8.59-.17z"/></svg>';
// Cities with their name written on the start page map. The other guides are plain filled dots.
const NAMED = ['reykjavik', 'glasgow', 'dublin', 'tallinn', 'riga', 'budapest', 'belgrad', 'razgrad', 'baku', 'nicosia', 'sjymkent'];
const PIN = { dublin: ' l tight', belgrad: ' d', sjymkent: ' l' };
// Status tags: one for the title race, plus one for the current league leader.
const SRC = 'Titelchanserna bygger på spelbolagens odds i åtta ligor (Skottland, Österrike, Grekland, Polen, Danmark, Schweiz, Bulgarien och Wales). I övriga är de vår egen beräkning utifrån tabellerna, justerad efter hur oddsen ser ut. Allt är från december 2026.';
const TAG = { qualified: 'Klar mästare', favourite: 'Titelfavorit', contender: 'Titelkandidat', outsider: 'Outsider' };
const tagName = c => c.champion === false ? 'Trolig kvalplats' : TAG[c.odds];
const tags = c => `<span class="tag t-${c.odds}">${tagName(c)}</span>${c.leads ? `<span class="tag t-leads">${c.leads === 'autumn' ? 'Vann höstserien' : 'Leder ligan'}</span>` : ''}`;
const proc = p => p >= .95 ? Math.round(p) + ' %' : p >= .1 ? p.toFixed(1).replace('.', ',') + ' %' : '< 0,1 %';
let tagF = 'alla', trail = [], seed = 0, leg = '1', rare = false;
const ui = { q: '', sort: 'p' };
// ---------- our three ties: one picker drives the map, the list and the club pages ----------
const AUTUMN = false;   // the league phase from September: hidden for now, set to true to show it again
const TNAME = ['', 'Kval 2', 'Kval 3', 'Playoff', 'Hösten'];
const LEG = {
  1: { m: 1, node: 'Q2', t: 'Kval 2', h: 'Kval 2: de här kan vi få', top: 'Troligast i kval 2', d: 'juli', note: 'Procenten är chansen att klubben blir vår motståndare, enligt 40 000 simulerade lottningar.' },
  W: { m: 2, node: 'Q3', t: 'Kval 3 efter vinst', b: 'Vi vann kval 2', h: 'Kval 3, om vi vann kval 2', top: 'Troligast i kval 3, efter vinst', note: 'Ungefärliga procent, om vi når hit. Här gissar vi också vem som vinner de andra mötena.' },
  L: { m: 2, node: 'ELQ3', t: 'Kval 3 efter förlust', b: 'Vi förlorade kval 2', h: 'Kval 3, om vi förlorade kval 2', top: 'Troligast i kval 3, efter förlust', note: 'Ungefärliga procent, om vi hamnar här. Här gissar vi också vem som förlorar de andra mötena.' },
  WW: { m: 3, node: 'PO', t: 'Playoff efter två vinster', b: 'Två vinster', h: 'Playoff, efter två vinster', top: 'Troligast i playoff, efter två vinster', note: 'Så här långt fram är det för osäkert för procent, så klubbarna är indelade i tre nivåer.' },
  X: { m: 3, node: 'ELPO', t: 'Playoff efter en vinst', b: 'En vinst', h: 'Playoff, efter en vinst', top: 'Några av dem som kan vänta i playoff, efter en vinst', note: `Här väntar många cupvinnare och topplag från större ligor som inte finns bland våra ${DATA.clubs.length} klubbar. Listan visar bara vilka av våra klubbar som också kan vara med i omgången.` },
  LL: { m: 3, node: 'ECLPO', t: 'Playoff utan vinst', b: 'Ingen vinst', h: 'Playoff, utan vinst', top: 'Troligast i playoff, utan vinst', note: 'Så här långt fram är det för osäkert för procent, så klubbarna är indelade i tre nivåer.' },
  A3: { m: 4, comp: 'CL', t: 'Hösten efter tre vinster', b: 'Tre vinster', h: 'Hösten i Champions League', off: 'Champions League, ligafasen, 7 sep till 26 jan' },
  A2: { m: 4, comp: 'EL', t: 'Hösten efter två vinster', b: 'Två vinster', h: 'Hösten i Europa League', off: 'Europa League, ligafasen, datum ej klara' },
  A1: { m: 4, comp: 'ECL', t: 'Hösten efter en vinst', b: 'En vinst', h: 'Hösten i Conference League', off: 'Conference League, ligafasen, 14 okt till 16 dec' }
};
// ---------- the autumn: league phase, by number of summer wins ----------
const WIKI = 'https://en.wikipedia.org/wiki/2027–28_UEFA_', UEFAPDF = 'https://editorial.uefa.com/resources/';
const AUT = {
  CL: { note: 'Vinner vi alla tre mötena väntar Europas största klubbar. Vilka klubbar som är med avgörs i ligorna under våren.', n: 8, split: '4 hemma och 4 borta', how: 'Åtta olika lag, två från var och en av fyra seedningsgrupper.',
    draw: '26 augusti 2027', days: ['7–9 sep', '12–13 okt', '26–27 okt', '2–3 nov', '23–24 nov', '7–8 dec', '18–19 jan', '26 jan'], cap: 'Så många klubbar går direkt till ligafasen',
    more: ['Fyra platser till är inte knutna till ett visst land: förra säsongens vinnare av Champions League och Europa League, och två extraplatser till länder som gått bra i Europa.', 'Sju lag kommer från kvalet, fem av dem från samma väg som vi.'],
    src: [['Wikipedia, Champions League 2027/28', WIKI + 'Champions_League'], ['Uefa, så lottas ligafasen', UEFAPDF + '02a8-217222c78866-a38c70fc1193-1000/ucl_draw_procedure.pdf']] },
  EL: { note: 'Två vinster räcker till Europa League. Här väntar cupvinnare och lag strax bakom toppen i de stora ligorna.', n: 8, split: '4 hemma och 4 borta', how: 'Åtta olika lag, två från var och en av fyra seedningsgrupper.',
    draw: 'inte klart, 2026 var den 28 augusti', days: null, when: 'Datumen är inte klara. Säsongen innan spelades ligafasen från mitten av september till slutet av januari.', cap: 'Så många klubbar går direkt till ligafasen',
    more: ['Conference Leagues vinnare får också en direktplats.', 'Resten kommer från kvalet. Elva av dem är lag som åkt ur Champions League-kvalet, och där kan vi själva vara ett.'],
    src: [['Wikipedia, Europa League 2026/27', 'https://en.wikipedia.org/wiki/2026–27_UEFA_Europa_League'], ['Uefa, så lottas ligafasen', UEFAPDF + '02a8-2174223f469e-bb3a733f8002-1000/uel_league_phase_draw_procedure_-_final.pdf']], old: 'Platserna bygger på 2026/27 års regler och ländernas ranking inför 2027/28.' },
  ECL: { note: 'En enda vinst räcker till Conference League. Ingen klubb går direkt hit, så alla har kvalat sig in precis som vi.', n: 6, split: '3 hemma och 3 borta', how: 'Sex olika lag, ett från var och en av sex seedningsgrupper.',
    draw: 'slutet av augusti, dagen är inte klar', days: ['14 okt', '28 okt', '4 nov', '25 nov', '9 dec', '16 dec'], cap: 'De stora ligorna får en klubb var i playoff',
    more: ['De måste vinna sin playoff för att nå ligafasen.', '24 lag kommer från Conference Leagues playoff. Tolv till har förlorat i Europa Leagues playoff.', `Många kommer från mindre ligor, så flera av våra ${DATA.clubs.length} klubbar kan dyka upp igen.`],
    src: [['Wikipedia, Conference League 2027/28', WIKI + 'Conference_League'], ['Uefa, så lottas ligafasen', UEFAPDF + '02a8-217425aac927-ad12a6ac1d98-1000/uecl_league_phase_draw_procedure_-_final.pdf']] }
};
const nations = k => DATA.autumn.filter(c => c[k]).map(c => [c, c[k]]);
const places = k => `<h3 class="cap3">${AUT[k].cap}</h3><ul class="nats">${nations(k).map(([c, n]) => `<li><b>${n}</b><span>${c.sv}</span></li>`).join('')}</ul>`;
const autFacts = A => `<dl class="aut"><div><dt>Matcher</dt><dd>${A.n}<small>${A.split}</small></dd></div><div><dt>Lottning</dt><dd class="s">${A.draw.replace(/^./, x => x.toUpperCase())}</dd></div><div><dt>Motståndare</dt><dd class="s">${A.how} Aldrig svenska lag, och högst två från samma land.</dd></div></dl>`;
function autumn(k) {
  const A = AUT[k];
  return `${autFacts(A)}${places(k)}<ul class="plain">${A.more.map(x => `<li>${x}</li>`).join('')}</ul>
  <h3 class="cap3">Speldagar</h3>${A.days ? `<ol class="days">${A.days.map(d => `<li>${d}</li>`).join('')}</ol>` : `<p>${A.when}</p>`}
  <h3 class="cap3">Så går det vidare</h3><p>Alla 36 lag ligger i samma tabell. Plats 1–8 går till åttondelsfinal, plats 9–24 spelar playoff i februari och plats 25–36 är utslagna.</p>
  <p class="src" style="margin-top:22px">Vi anger inga procent, eftersom de flesta klubbarna inte är klara än. ${A.old || ''} Alla datum är preliminära. Källa: ${A.src.map(([t, u]) => `<a href="${u}">${t}</a>`).join(', ')}</p>`;
}
const TIE = { 1: 'juli', 2: 'augusti', 3: 'augusti', 4: 'från sept' }, FIRST = { 1: '1', 2: 'W', 3: 'WW', 4: 'A3' };   // months only: Uefa has not set the 2027 dates
const val = (c, k) => k === '1' ? c.chance ?? 0 : c.legs[k];
const canMeet = (c, k) => c.entry !== 'PO' || k === 'WW';
const seen = (c, k) => canMeet(c, k) && val(c, k) >= (k === 'X' ? 5 : k.length > 1 ? .3 : .1);
function odds(c, k) {
  if (!canMeet(c, k)) return 'Kan inte mötas';
  const v = val(c, k);
  if (k === '1') return proc(v);
  if (k === 'W' || k === 'L') return v < 1 ? 'under 1 %' : `ca ${Math.round(v)} %`;
  if (k === 'X') return v >= 25 ? 'Möjlig' : 'Mindre trolig';
  return v >= 4 ? 'Troligast' : v >= 1 ? 'Möjlig' : 'Mindre trolig';
}
const official = k => { if (LEG[k].off) return LEG[k].off; return cfg.rounds.find(r => r.id === LEG[k].node).label; };
const picker = () => { const m = LEG[leg].m; return `<div class="pick3" role="group" aria-label="Välj omgång">${(AUTUMN ? [1, 2, 3, 4] : [1, 2, 3]).map(i => `<button type="button" data-leg="${m === i ? leg : FIRST[i]}" aria-pressed="${m === i}"><b>${TNAME[i]}</b><small>${TIE[i]}</small></button>`).join('')}</div>${m > 1 ? `<div class="pick4" role="group" aria-label="Hur har det gått innan?">${Object.entries(LEG).filter(([, l]) => l.m === m).map(([k, l]) => `<button type="button" data-leg="${k}" aria-pressed="${k === leg}">${l.b}</button>`).join('')}</div>` : ''}<p class="offi">${esc(official(leg))}${m === 1 ? ". Som svenska mästare börjar vi här." : ""}</p>`; };
function setLeg(k) {
  if (k !== leg) rare = false;
  leg = k; hideCard();
  document.querySelectorAll('.picker').forEach(p => { const had = p.contains(document.activeElement); p.innerHTML = picker(); if (had) p.querySelector(`[data-leg="${k}"]`).focus({ preventScroll: true }); });
  const put = (id, t) => { const e = document.getElementById(id); if (e) e.textContent = t; };
  const A = AUT[LEG[k].comp], note = A ? A.note : LEG[k].note, el = id => document.getElementById(id);
  put('legh', LEG[k].h); put('legn', note); put('toph', LEG[k].top || LEG[k].h); put('topn', note);
  put('hint', A ? LEG[k].comp === 'ECL' ? 'Siffran visar hur många klubbar landet har direkt i playoff.' : 'Siffran visar hur många direktplatser landet har.' : 'Ju större ring, desto större chans att vi möts. Peka eller tryck på en prick för att se staden.');
  if (document.querySelector('.map')) dots();
  if (el('list')) { el('sok').hidden = !!A; el('host').innerHTML = A ? autumn(LEG[k].comp) : ''; if (!A) list(); }
  const top = el('top'); if (!top) return;
  top.hidden = !!A; el('topa').innerHTML = A ? autFacts(A) + places(LEG[k].comp) : ''; document.querySelector('#topm a').textContent = A ? 'Se hela hösten: speldagar och hur det går vidare' : 'Se alla klubbar vi kan möta';
  if (!A) top.innerHTML = clubs.filter(c => seen(c, k)).sort((a, c) => val(c, k) - val(a, k)).slice(0, 6).map(c => row(c)).join('');
}
// Map: bigger dot = more likely in the chosen tie, clubs we cannot meet there disappear.
function dots() {
  const comp = LEG[leg].comp;
  document.querySelector('.map').classList.toggle('west', !!comp);
  document.querySelectorAll('.map .nat').forEach((e, i) => { const n = DATA.autumn[i][comp]; e.hidden = !n; e.firstChild.textContent = n || ''; });
  if (comp) { document.querySelectorAll('.map [data-c]').forEach(a => a.querySelector('.dot') ? a.style.display = 'none' : a.classList.add('gone')); return; }
  const top = Math.max(...clubs.map(c => seen(c, leg) ? val(c, leg) : 0));
  document.querySelectorAll('.map [data-c]').forEach(a => {
    const c = byId[a.dataset.c], on = seen(c, leg), d = a.querySelector('.dot');
    if (d) { a.style.display = on ? '' : 'none'; d.setAttribute('r', on ? (3 + 8 * Math.sqrt(val(c, leg) / top)).toFixed(1) : 0); }
    else a.classList.toggle('gone', !on);
  });
}
const boxes = c => `<section class="band three" id="moten"><div class="in"><h2>När kan vi mötas?</h2><div class="box3">${[1, 2, 3].map(m => {
  const ks = Object.keys(LEG).filter(k => LEG[k].m === m), any = ks.some(k => canMeet(c, k));
  return `<div class="${any ? '' : 'no'}"><h3>${TNAME[m]} <small>${TIE[m]}</small></h3>${any ? `<dl>${ks.filter(k => canMeet(c, k)).map(k => `<div><dt>${m === 1 ? 'Chans' : m === 2 ? (k === 'W' ? 'Efter vinst' : 'Efter förlust') : ['WW', 'X', 'LL'].includes(k) ? 'Efter ' + { WW: '2 vinster', X: '1 vinst', LL: '0 vinster' }[k] : ''}</dt><dd>${odds(c, k)}</dd></div>`).join('')}</dl>` : `<p>Kan inte mötas. ${esc(c.name)} går in först i playoff.</p>`}</div>`;
}).join('')}</div><p class="src" style="margin-top:14px">Vår egen beräkning från december 2026. Vi räknar bara med klubben som mästare, och chansen att den vinner sin liga är inräknad. Kvalomgång 3 och playoff gäller om vi når dit, och är grövre ju längre fram de ligger. <a href="${url('vagar')}">Så hänger mötena ihop</a></p>${AUTUMN ? `<p class="src" style="margin-top:8px">Vi kan också mötas i höst, om båda når samma turnering. <a href="${url('klubbar')}" data-leg="A3">Se vilka som väntar i höst</a></p>` : ''}</div></section>`;


// ---------- start page ----------
function mapHtml() {
  const pc = ([x, y]) => `left:${x / map.w * 100}%;top:${y / map.h * 100}%`, [hx, hy] = map.home;
  const arcs = NAMED.map(k => GUIDES[k]).map(g => { const [x, y] = byId[g.club].xy; return `<path class="arc" data-c="${g.club}" d="M${hx} ${hy}Q${(hx + x) / 2 + (y - hy) * .12} ${(hy + y) / 2 - (x - hx) * .12} ${x} ${y}"/>`; }).join('');
  const dots = clubs.filter(c => !guideOf(c) || !pinned(guideOf(c))).map(c => `<a data-c="${c.id}" href="${href(c)}" aria-label="${esc(c.name)}, ${esc(town(c))}"><circle cx="${c.xy[0]}" cy="${c.xy[1]}" r="10" fill="transparent"/><circle class="dot" cx="${c.xy[0]}" cy="${c.xy[1]}" r="4"/></a>`).join('');
  const pins = Object.entries(GUIDES).filter(([k]) => pinned(k)).map(([k, g]) => `<a data-c="${g.club}" class="pin${PIN[k] || ''}${NAMED.includes(k) ? '' : ' sm'}" aria-label="${g.city}, ${esc(byId[g.club].name)}" style="${pc(byId[g.club].xy)}" href="${url(k)}"><i></i>${NAMED.includes(k) ? `<span>${g.city}</span>` : ''}</a>`).join('');
  return `<div class="map"><div class="fit" style="--ar:${map.w}/${map.h}"><svg viewBox="0 0 ${map.w} ${map.h}" role="group" aria-label="Karta över möjliga motståndare"><path class="land" d="${map.land}"/><path class="bord" d="${map.borders}"/>${arcs}${dots}</svg><a class="home" href="https://www.vastrasidan.se/bli-medlem" target="_blank" rel="noopener" aria-label="Bli medlem i Västra Sidan (öppnas i ny flik)" style="${pc(map.home)}">${star}</a><span class="hometxt" style="${pc(map.home)}">Uppsala</span>${pins}${DATA.autumn.map(c => `<span class="nat${{ England: ' l', Belgien: ' l', Frankrike: ' l', Portugal: ' d', Turkiet: ' d' }[c.sv] || ''}" hidden style="${pc(c.xy)}"><b></b><span>${c.sv}</span></span>`).join('')}</div><a class="mcard" id="mcard" tabindex="-1" hidden></a></div>`;
}
// A small card for the city you point at. Mouse: hover shows it, it waits a moment so you can move onto it, and a click on the card or the dot opens the guide. Touch: first tap shows it, next tap opens. Keyboard: focus shows it.
let hideCard = () => {};
addEventListener('pagehide', () => hideCard());   // so the card is gone if you come back with the back button
function mapCards() {
  const box = document.querySelector('.map'), card = document.getElementById('mcard'); if (!box) return;
  let cur = null, timer = 0, next = 0, want = null, touch = false;
  const stay = () => { clearTimeout(timer); timer = 0; };
  const drop = () => { clearTimeout(next); want = null; };
  const hide = hideCard = () => { stay(); drop(); card.hidden = true; cur?.classList.remove('cur'); cur = null; };
  const later = () => { if (!timer) timer = setTimeout(hide, 450); };   // time to move the mouse onto the card
  const show = a => {
    stay(); drop(); if (a === cur) return; hide(); cur = a; a.classList.add('cur');
    const c = byId[a.dataset.c], k = c && guideOf(c), beer = c && !bare(c) && c.city.beerSek;
    card.setAttribute('href', c ? href(c) : a.href); card.target = c ? '' : '_blank'; card.rel = c ? '' : 'noopener';
    card.innerHTML = !c ? `<div class="pic vs">${star}</div><div class="tx"><b>Bli medlem i Västra Sidan</b><u>Till medlemssidan</u></div>` : `<div class="pic">${k ? poster(k) : `<i style="background:linear-gradient(90deg,${c.col[0]} 50%,${c.col[1]} 50%)"></i>`}</div><div class="tx"><b>${esc(town(c))}</b><span>${esc(c.name)}</span><em>${leg === '1' ? 'Chans i kval 2' : LEG[leg].t}: ${odds(c, leg).toLowerCase()}</em>${beer ? `<em>Stor öl: ca ${beer.kr} kr</em>` : ''}<u>${k ? 'Läs guiden' : bare(c) ? 'Läs om klubben' : 'Se kortguiden'}</u></div>`;
    card.hidden = false;
    const m = box.getBoundingClientRect(), h = document.querySelector('.hero').getBoundingClientRect(), d = (a.querySelector('.dot') || a.querySelector('i') || a).getBoundingClientRect(), w = card.offsetWidth, H = card.offsetHeight, x = d.left + d.width / 2, side = document.querySelector('.hero .txt').getBoundingClientRect().right;   // keep clear of the heading when it sits beside the map
    const top = Math.max(h.top, 68, side < innerWidth * .6 ? 0 : m.top) + 8, up = d.top - H - 10, clamp = (v, lo, hi) => Math.max(lo, Math.min(v, hi));
    card.style.left = clamp(x - w / 2, Math.max(h.left + 10, side < innerWidth * .6 ? Math.min(d.left - 12, side) : 0), Math.min(h.right, innerWidth) - w - 10) - m.left + 'px';
    card.style.top = (up >= top ? up : d.bottom + 10) - m.top + 'px';
  };
  const aim = a => {   // another dot on the way to the card must not steal it, so switching takes a short pause
    if (a === cur) { stay(); drop(); return; }
    if (a === want) return;
    drop(); if (!cur) return show(a);
    want = a; next = setTimeout(() => show(a), 130);
  };
  const hit = e => e.target.closest('a[data-c], a.home');
  box.addEventListener('pointerdown', e => { touch = e.pointerType !== 'mouse'; });
  box.addEventListener('pointerover', e => { if (e.pointerType !== 'mouse') return; const a = hit(e); touch = false; if (a) aim(a); else { drop(); if (e.target.closest('.mcard')) stay(); else if (cur) later(); } });
  box.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const a = hit(e); if (a && a !== cur) aim(a); });   // brings the card back if it was hidden while the mouse stayed on the dot
  box.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') { drop(); later(); } });
  box.addEventListener('focusin', e => { const a = hit(e); if (a && a.matches(':focus-visible') && !touch) show(a); });
  box.addEventListener('focusout', e => { if (!touch && hit(e)) later(); });
  box.addEventListener('keydown', e => { touch = false; if (e.key === 'Escape') hide(); });
  box.addEventListener('click', e => { const a = hit(e); if (a && touch && a !== cur) { e.preventDefault(); e.stopPropagation(); show(a); } else if (!a && !e.target.closest('.mcard')) hide(); });
}
const dag = e => new Date(e + 'T12:00').toLocaleDateString('sv-SE', { day: 'numeric', month: 'short' }).replace('.', '');
function leagues() {
  const G = [['Redan färdigspelade', l => l.done], ['Slutar i april', l => !l.done && l.end?.startsWith('2027-04')], ['Slutar i maj', l => !l.done && l.end?.startsWith('2027-05')], ['Slutar i juni', l => !l.done && l.end?.startsWith('2027-06')], ['Slutdatum ej hittat', l => !l.end]];
  const key = l => (l.end || '').padEnd(10, '~') + SV[l.assoc];
  return G.map(([t, f], i) => {
    const r = DATA.leagues.filter(f).sort((a, b) => key(a) < key(b) ? -1 : 1);
    return `<details class="lgd"${i && innerWidth < 600 ? '' : ' open'}><summary><h3>${t} <span>${r.length} ${r.length === 1 ? 'liga' : 'ligor'}</span></h3></summary><ul class="lg">${r.map(l => {
      const c = byId[l.club], what = !l.done ? (c?.leads === 'autumn' ? 'Vann höstserien' : 'Leder') : c.champion === false ? 'Tvåa, får troligen kvalplatsen' : 'Mästare';
      return `<li><time${l.end ? ` datetime="${l.end}"` : ''}>${!l.end ? 'Okänt' : l.end.length > 7 ? dag(l.end) : 'Maj'}</time><div><b>${esc(SV[l.assoc])}</b> <a class="ln" href="${esc(l.src)}">${esc(l.name)}</a><p>${what}: ${c ? `<a href="${href(c)}">${esc(l.clubName)}</a>` : esc(l.clubName)}</p></div><em>${l.entry === 'PO' ? 'Playoff' : proc(l.chance)}</em></li>`;
    }).join('')}</ul></details>`;
  }).join('');
}
const postcard = (k, g) => `<a class="poster" href="${url(k)}">${poster(k)}<div><b>${g.city}</b><span>${esc(byId[g.club].name)}. ${esc(g.lead)}</span></div></a>`;
const more = (h, t) => `<p class="more"><a href="${url(h)}">${t}</a></p>`;
// ---------- pages in the menu ----------
function home() {
  const best = Object.entries(GUIDES).sort((a, b) => byId[b[1].club].chance - byId[a[1].club].chance).slice(0, 3), left = DATA.leagues.filter(l => !l.done), next = left.filter(l => l.end).sort((a, b) => a.end < b.end ? -1 : 1)[0];
  app.innerHTML = `<section class="hero"><div class="txt"><h1>Europaspel 2027</h1><div><p>Sirius är svenska mästare, och Europa väntar. Välj en stad och gräv ner dig i puben, resvägen och historierna.</p><div class="acts"><button class="btn" type="button" id="spin">Lotta kval 2</button></div></div><div class="picker"></div><p class="hint" id="hint"></p></div>${mapHtml()}</section>
  <section class="draw" id="drawn" aria-live="polite" ${seed ? '' : 'hidden'}></section>
  <section class="band"><div class="in"><h2 id="toph"></h2><p class="lede" id="topn"></p><p class="fun"><b>Gjort av supportrar, för supportrar.</b> Procenten är uppskattningar som AI har räknat fram från ligatabeller, odds och Uefas ranking. Vilka vi möter vet ingen förrän lottningen i juni.</p><ul class="clubs" id="top" style="margin-top:14px"></ul><div id="topa"></div><div id="topm">${more('klubbar', 'Se alla klubbar vi kan möta')}</div></div></section>
  <section class="band pathw"><div class="in"><h2>En förlust är inte slutet</h2><p class="lede">Vi spelar tre möten vad som än händer. Vinner vi minst ett av dem spelar vi i Europa hela hösten.</p><p style="margin-top:22px"><a class="btn" href="${url('vagar')}">Se våra åtta vägar</a></p></div></section>
  <section class="band"><div class="in"><h2>Börja med en stad</h2><p class="lede">Pubar, resväg och historier hos tre av de troligaste motståndarna.</p><div class="posters">${best.map(([k, g]) => postcard(k, g)).join('')}</div>${more('resmal', `Se alla ${Object.keys(GUIDES).length} städer`)}</div></section>
  <section class="band tint"><div class="in"><h2>${DATA.leagues.length - left.length} av ${DATA.leagues.length} ligor är färdigspelade</h2><p class="lede">Näst på tur är ${SV[next.assoc]}, som slutar ${dag(next.end)}. Där leder ${esc(next.clubName)}.</p>${more('ligor', 'Se alla ligor och slutdatum')}</div></section>`;
  setLeg(leg); drawn(); mapCards();
  document.getElementById('spin').onclick = () => { seed = 1 + Math.floor(Math.random() * 99999); drawn(); document.getElementById('drawn').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
}
function resmal() {
  const S = { p: ['Troligast först', (a, b) => b.c.chance - a.c.chance], b: ['Billigast öl', (a, b) => (a.c.city.beerSek?.kr ?? 999) - (b.c.city.beerSek?.kr ?? 999)], n: ['Närmast', (a, b) => a.c.km - b.c.km], a: ['A till Ö', (a, b) => a.g.city.localeCompare(b.g.city, 'sv')] };
  const all = Object.entries(GUIDES).map(([k, g]) => ({ k, g, c: byId[g.club] }));
  const say = { p: x => x.c.chance ? proc(x.c.chance) + ' i kval 2' : 'Tidigast i kval 3', b: x => x.c.city.beerSek ? 'Öl ca ' + x.c.city.beerSek.kr + ' kr' : 'Ölpris saknas', n: x => nf.format(x.c.km) + ' km', a: x => x.g.land };
  app.innerHTML = `<section class="band"><div class="in"><h1>${all.length} städer att försvinna i</h1><p class="lede">Hemma hos ${all.length} möjliga motståndare. Välj en och börja med ölen.</p><div class="chips" id="rs" role="group" aria-label="Sortera städerna">${Object.entries(S).map(([k, [t]]) => `<button type="button" data-s="${k}" aria-pressed="false">${t}</button>`).join('')}</div><input id="rq" type="search" placeholder="Sök stad, land eller klubb" aria-label="Sök stad, land eller klubb"><p id="rc" class="cnt" aria-live="polite"></p><div class="posters many" id="rl"></div><button type="button" class="btn ghost" id="ra" style="margin-top:18px"></button>${more('klubbar', 'Alla andra klubbar har en kortguide')}</div></section>`;
  const q = document.getElementById('rq'), btn = document.getElementById('ra'), FEW = 20; q.value = ui.cityQ || '';
  const draw = s => {
    ui.city = s; document.querySelectorAll('#rs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.s === s));
    const w = q.value.trim().toLowerCase(), hit = all.filter(x => [x.g.city, x.g.base, x.g.land, x.c.name].join(' ').toLowerCase().includes(w)).sort(S[s][1]), l = w || ui.cityAll ? hit : hit.slice(0, FEW);
    btn.hidden = l.length === hit.length; btn.textContent = `Visa alla ${hit.length} städer`;
    document.getElementById('rc').textContent = hit.length ? `Visar ${l.length} av ${all.length} städer` : 'Ingen stad matchar. Prova ett land eller en klubb.';
    document.getElementById('rl').innerHTML = l.map(x => `<a class="poster" href="${url(x.k)}">${poster(x.k)}<div><b>${x.g.city}</b><span>${esc(x.c.name)}</span><em>${say[s](x)}</em></div></a>`).join('');
  };
  document.getElementById('rs').onclick = e => { const b = e.target.closest('button'); if (b) draw(b.dataset.s); };
  q.oninput = () => { ui.cityQ = q.value; draw(ui.city); };
  btn.onclick = () => { ui.cityAll = true; draw(ui.city); };
  draw(ui.city || 'p');
}
function ligor() {
  app.innerHTML = `<section class="band"><div class="in"><h1>Ligorna vi kan möta</h1><p class="lede">Vi kan möta mästare från ${DATA.leagues.length} ligor. ${DATA.leagues.filter(l => l.done).length} är färdigspelade. Alla slutdatum vi har hittat ligger före lottningen i juni 2027.</p>${leagues()}<p class="src" style="margin-top:22px">Procenten är chansen att ligans lag blir vår motståndare i kvalomgång 2. Lagen från Norge, Danmark, Polen och Grekland kan vi möta först i playoff, efter två vinster. Slutdatum är sista planerade omgången, så titeln kan avgöras tidigare och datum kan flyttas. Tabelläge och datum hämtade i december 2026. Mästarna från de största ligorna går direkt till ligafasen och finns inte med här.${AUTUMN ? ` <a href="${url('klubbar')}" data-leg="A3">Se vilka länder som väntar i höst</a>` : ''}</p></div></section>`;
}
// Where everything comes from. Guide sources are read from SOURCES, so new ones show up here by themselves.
function kallor() {
  const A = (t, u) => `<a href="${esc(u)}">${esc(t)}</a>`, W = 'https://en.wikipedia.org/wiki/', host = u => u.split('/')[2], sv = (a, b) => a.localeCompare(b, 'sv');
  const OP = 'https://www.oddsportal.com/football/', used = [
    ['Tabeller och slutdatum', 'Främst ligornas sidor på Wikipedia, hämtade 23 december 2026. Hela listan finns längst ner.', []],
    ['Odds på ligaguld', 'Spelbolagens odds i åtta ligor, omräknade till procent. Hämtade 23 december 2026.', [A('Oddsportal', OP), A('Betting Lounge (Skottland)', 'https://bettinglounge.ie/odds/football/premiership/winner/')]],
    ['Uefas ranking', 'Klubbarnas poäng, som avgör seedningen. Läst 17 december 2026.', [A('Bert Kassies', 'https://kassiesa.net/uefa/data/method5/trank2027.html')]],
    ['Prognos för slutpoängen', 'Används för Ferencváros och Bodø/Glimt, från 2 december 2026.', [A('Football Meets Data', 'https://x.com/fmeetsdata/status/2128071728697876702')]],
    ['Regler, lottning och datum', 'Uefa har inte fastställt speldatumen för 2027 än, så vi anger bara månad. Där regler saknas utgår vi från säsongen 2026/27.', [A('Wikipedia, Champions League 2027/28', W + '2027–28_UEFA_Champions_League'), A('Wikipedia, Conference League 2027/28', W + '2027–28_UEFA_Conference_League'), A('Wikipedia, Europa League 2026/27', W + '2026–27_UEFA_Europa_League'), A('Wikipedia, kvalet 2026/27', W + '2026–27_UEFA_Champions_League_qualifying'), A('Uefa, datum 2026/27', 'https://www.uefa.com/uefachampionsleague/news/02a6-20d57cfcd03e-407c22a7f465-1000--2026-27-champions-league-teams-dates-draws-final/'), ...(AUTUMN ? [['CL', 'Champions League'], ['EL', 'Europa League'], ['ECL', 'Conference League']] : []).map(([k, n]) => A(`Uefa, lottningen av ligafasen i ${n}`, AUT[k].src[1][1]))]],
    ['Sirius guld', 'Svenska mästare 2026.', [A('Wikipedia, Allsvenskan 2026', W + '2026_Allsvenskan')]],
    ['Ölpriser', 'En halvliter inhemsk fatöl på restaurang. Priserna rapporteras in av vanliga användare och hämtades 23 december 2026. Landssnitten är från 4 december. Priset i Ulcinj kommer från Hostelworld.', [A('Numbeo, städer', SOURCES.nb[1]), A('Numbeo, länder', 'https://www.numbeo.com/cost-of-living/prices_by_country.jsp?displayCurrency=SEK&itemId=4')]],
    ['Kir-substitut', 'Våra egna förslag på vad som ersätter Caprice Kir, ett ganska sött bubbel med svarta vinbär. Wikipedia-länkarna handlar om drycken, tillverkaren eller råvaran. Kupinovo vino, cüpli med cassis, merlot med gazosa och Guinness and black är allmän kunskap som vi inte har hittat någon källa till.', [...new Map([...Object.values(KIRSRC), ...Object.values(KIRWIKI)].map(x => [x[1], x])).values()].map(x => A(...x))],
    ['Kartan', 'Kust och gränser, fria att använda.', [A('Natural Earth', 'https://www.naturalearthdata.com/')]]
  ];
  const ENDSRC = { Finland: 'https://www.bbc.com/sport/football/finnish-veikkausliiga/scores-fixtures/2026-11', Wales: 'https://faw.cymru/cymru-leagues/news/jd-cymru-leagues-2026-27-season-dates-confirmed/', Romania: 'https://evz.ro/superliga-2026-2027-va-incepe-pe-11-iulie-in-timpul-campionatului-mondial-de-fotbal.html', Slovakia: 'https://www.teraz.sk/futbal/nova-sezona-nike-ligy-odstartuje-v-z/969283-clanok.html', Montenegro: 'https://fscg.me/takmicenja/meridianbet-1-cfl/' };   // last round, where Wikipedia is wrong or silent
  const TABLE = { Malta: W + '2026–27_Maltese_Premier_League', Andorra: 'https://es.wikipedia.org/wiki/Primera_Divisi%C3%B3n_de_Andorra_2026-27', 'San Marino': 'https://it.wikipedia.org/wiki/Campionato_Sammarinese_2026-2027' };   // table and end date come from different pages
  const lent = {}; clubs.forEach(c => { const b = !bare(c) && c.city.beerSek; if (b && b.from.split(' – ')[0] !== town(c)) (lent[b.from.split(' – ')[0].replace(', snitt', ' (snitt för landet)')] ??= new Set()).add(town(c)); });
  const names = s => [...new Set([...s].flatMap(x => x.split('/')))].sort(sv).join(', ');
  const none = names(clubs.filter(c => !c.city.beerSek).map(town));
  const seenUrl = new Set(), site = { 'en.wikipedia.org': 'Wikipedia', 'liberoguide.com': 'LiberoGuide', 'en.wikivoyage.org': 'Wikivoyage' }, G = { Wikipedia: [], LiberoGuide: [], Wikivoyage: [], 'Övriga: klubbar, turistbyråer, kollektivtrafik, tidningar och bloggar': [] }, rest = Object.keys(G)[3];
  Object.entries(SOURCES).forEach(([k, s]) => { if (k !== 'nb' && !seenUrl.has(s[1])) { seenUrl.add(s[1]); G[site[host(s[1])] || rest].push(s); } });
  const about = { Wikipedia: 'Klubbar, arenor, städer och gamla matcher.', LiberoGuide: 'Engelsk reseguide för fotbollssupportrar. Pubar, biljetter och vägen till arenan.', Wikivoyage: 'Reseguide som vem som helst kan skriva i. Transporter, mat och sevärdheter.', [rest]: 'Används främst för priser, tider och enskilda pubar.' };
  const fold = (t, n, u, l) => `<details class="lgd"><summary><h3>${t} <span>${n}</span></h3></summary><p style="margin-top:6px">${u}</p><ul class="sl" style="margin-top:14px">${l.join('')}</ul></details>`;
  app.innerHTML = `<section class="band"><div class="in"><h1>Källor</h1><p class="lede">Här är allt vi bygger sidan på, och vad som är våra egna uppskattningar. Varje stadsguide visar också sina egna källor.</p></div></section>
  <section class="band tint"><div class="in"><h2>Siffrorna</h2>${items(used, ([t, u, l]) => `<li><h3>${t}</h3><p>${u}</p>${l.length ? `<div class="src">${l.join(', ')}</div>` : ''}</li>`)}</div></section>
  <section class="band"><div class="in"><h2>Det här är inte hämtat från en källa</h2>${items([
    ['Chansen att vi möts', 'Vår egen beräkning från tusentals simulerade lottningar. Den bygger på tabellerna, oddsen och rankingen ovan, men också på antaganden.'],
    ['Titelchanser utan odds', 'I ligor där vi inte har hittat odds har vi simulerat resten av säsongen.'],
    ['Klubbar utan egen sida', `${DATA.others.length} klubbar till har en liten chans att vinna sin liga. De räknas med i procenten men visas inte på sajten. Tillsammans är de motståndare i kval 2 i ungefär ${missing} av 100 lottningar. Knappen Lotta kval 2 hoppar över dem.`],
    ['Flygpriser', 'Grova uppskattningar. De är inte hämtade från något flygbolag.'],
    ['Klubbfakta och kortguider', 'Arenor, meriter, julitemperaturer och tipsen i kortguiderna är till stor del skrivna av AI och inte kontrollerade mot en källa.'],
    ['Punkter utan källa i guiderna', 'Våra egna råd, eller sådant vi har letat efter utan att hitta.'],
    ['Avstånd', 'Fågelvägen från Uppsala, uträknad av oss.']
  ], ([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`)}<p style="margin-top:26px;max-width:66ch">Texterna och beräkningarna är gjorda med hjälp av AI-modellen Claude Opus 5.6.</p></div></section>
  <section class="band tint"><div class="in"><h2>Lånade ölpriser</h2><p class="lede">Alla orter finns inte hos Numbeo. Då använder vi en stad i närheten eller snittet för landet.</p><table class="mini" style="max-width:720px"><tbody>${Object.entries(lent).sort((a, b) => sv(a[0], b[0])).map(([f, s]) => `<tr><td>${esc(names(s))}</td><td>${esc(f)}</td></tr>`).join('')}<tr><td>${esc(none)}</td><td>Pris saknas</td></tr></tbody></table></div></section>
  <section class="band"><div class="in"><h2>Guiderna och historierna</h2><p class="lede">${seenUrl.size} sidor ligger bakom stadsguiderna och spåren. Datumet visar när sidan senast uppdaterades eller när vi läste den. »Via sökresultat« betyder att vi bara har sett en sammanfattning, inte läst hela sidan.</p>
  ${Object.entries(G).map(([t, l]) => fold(t, l.length + ' sidor', about[t], l.sort((a, b) => sv(a[0], b[0])).map(s => `<li>${A(site[host(s[1])] ? s[0].replace(/^\w+: /, '').replace(/^./, x => x.toUpperCase()) : s[0], s[1])} (${esc(s[2])})</li>`))).join('')}
  ${fold('Ligorna', DATA.leagues.length + ' ligor', 'Sidorna vi har använt för tabeller och slutdatum, hämtade 23 december 2026.', [...DATA.leagues].sort((a, b) => sv(SV[a.assoc], SV[b.assoc])).map(l => `<li>${A(`${SV[l.assoc]}, ${l.name}`, l.src)}${TABLE[l.assoc] ? ` och ${A('tabellen', TABLE[l.assoc])}` : ''}${ENDSRC[l.assoc] ? ` och ${A('slutdatumet', ENDSRC[l.assoc])}` : ''}</li>`))}</div></section>`;
}
function klubbar() {
  app.innerHTML = `<section class="band"><div class="in"><h1>Klubbarna vi kan möta</h1><div class="picker" style="margin-top:24px"></div><h2 id="legh" aria-live="polite"></h2><p class="lede" id="legn"></p><div id="host"></div><div id="sok"><div class="tools"><input id="q" type="search" placeholder="Sök klubb, stad eller land" aria-label="Sök klubb, stad eller land"><select id="sort" aria-label="Sortera"><option value="p">Troligast först</option><option value="km">Närmast först</option><option value="far">Längst bort först</option><option value="beer">Billigast öl först</option><option value="fly">Billigast flyg först</option><option value="name">Namn</option></select></div><div class="chips" id="tagf" role="group" aria-label="Visa klubbar efter läge i ligan">${Object.entries(TAGF).map(([k, [t]]) => `<button type="button" data-f="${k}" aria-pressed="${k === tagF}">${t}</button>`).join('')}</div><p class="src" style="margin:8px 0 14px">Titelfavorit: minst 50 % titelchans. Titelkandidat: 10–50 %. Outsider: under 10 %. ${SRC}</p><p id="cnt" class="cnt"></p><ul class="clubs" id="list"></ul><button type="button" class="btn ghost" id="rare" style="margin-top:18px" hidden></button><p class="src" style="margin-top:14px">Ölpriser: <a href="${SOURCES.nb[1]}">Numbeo</a>, december 2026. Flygpriser är grova uppskattningar.</p></div></div></section>`;
  const q = document.getElementById('q'), sort = document.getElementById('sort'); q.value = ui.q; sort.value = ui.sort;
  setLeg(leg);
  document.getElementById('rare').onclick = () => { rare = true; list(); };
  document.getElementById('tagf').onclick = e => { const b = e.target.closest('button'); if (!b) return; tagF = b.dataset.f; [...b.parentNode.children].forEach(x => x.setAttribute('aria-pressed', x === b)); list(); };
  q.oninput = () => { ui.q = q.value; list(); }; sort.onchange = () => { ui.sort = sort.value; list(); };
}
// An undecided league never shows a flat 100 %.
const titleProc = c => c.titleP >= .995 ? 'över 99 %' : proc(100 * c.titleP);
// Clubs that may get the Champions League winners' spare place and skip qualifying.
const skips = c => c.up ? `<section class="band tint" style="padding-block:24px"><div class="in"><h3>Kan slippa kvalet</h3><p class="lede">${esc(c.name)} går direkt till ligafasen i Champions League i ungefär ${c.up} av 100 simulerade somrar. Då kan vi inte möta dem i kvalet. ${c.entry === 'Q2' ? 'De kan också flyttas upp till playoff, och då kan vi inte mötas tidigare än så. ' : ''}<a href="${url('vagar')}">Så fungerar regeln</a></p></div></section>` : '';
function drawn() {
  if (!seed) return;
  let d = HundSim.drawQ2(cfg, field, seed);
  while (!d.oppEntry.teams.every(t => byId[t.id])) d = HundSim.drawQ2(cfg, field, ++seed);   // draw again if a club without a page would show
  const c = byId[d.opp.id], el = document.getElementById('drawn'), o = d.oppEntry.teams.find(t => t.id !== c.id), other = o && byId[o.id];
  const p = c.chance, n0 = 100 / p, n = n0 < 30 ? Math.round(n0) : Math.round(n0 / 10) * 10, k = .8, pq = other ? Math.round(100 * c.coef ** k / (c.coef ** k + other.coef ** k)) : 0, land = SV[c.assoc];
  const rare = p >= 5 ? 'Ett av de troligaste utfallen.' : p >= 1 ? 'Fullt möjligt, men ingen favorit.' : 'Ett ovanligt utfall.';
  const how = [
    c.champion === false ? `<b>${esc(c.name)}</b> kom tvåa i ${land} och får troligen kvalplatsen, eftersom mästarna är avstängda.` : c.status === 'qualified' ? `<b>${esc(c.name)}</b> är redan klar mästare i ${land}.` : `<b>Ligan i ${land} är inte avgjord.</b> I den här lottningen blev ${esc(c.name)} mästare. ${c.titleSrc === 'market' ? 'Enligt spelbolagens odds' : 'Enligt vår beräkning'} har de ${titleProc(c)} chans att vinna ligan.`,
    other ? `<b>Kvalomgång 1 är inte lottad än.</b> Här fick ${esc(c.name)} möta ${esc(other.name)} och gick vidare. Vi ger dem ca ${pq} % chans i ett sådant möte.` : `${esc(c.name)} går direkt in i kvalomgång 2, precis som Sirius.`,
    other ? `Sirius lottades mot vinnaren av det mötet.` : `Sirius lottades mot ${esc(c.name)}.`
  ];
  if (!other && c.entry === 'Q1') how[1] = `${esc(c.name)} fick hoppa över kvalomgång 1, eftersom ${esc(d.ch.up.name)} gick direkt till ligafasen i den här lottningen.`;
  const open = el.querySelector('details')?.open; // folded at first, stays as the visitor left it between draws
  el.hidden = false;
  el.innerHTML = `<div class="in"><div class="who"><small>Simulerad lottning, kval 2</small><b>${esc(c.name)}, ${esc(town(c))}</b><p>${bare(c) ? 'Troligen neutral arena' : nf.format(c.km) + ' km från Uppsala'}</p></div>
  <div class="pc"><b>${proc(p)}</b><p>${p >= .1 ? `Ungefär 1 av ${nf.format(n)} lottningar ger ${esc(c.name)}. ` : 'Färre än 1 av 1 000 lottningar. '}${rare}</p></div>
  <div class="acts"><a class="btn" href="${href(c)}">${bare(c) ? 'Läs om ' + esc(c.name) : 'Res till ' + esc(town(c))}</a><button type="button" class="btn ghost" id="again">Lotta igen</button></div>
  <details${open ? ' open' : ''}><summary>Så kom vi fram till det</summary><ol>${how.map(h => `<li>${h}</li>`).join('')}</ol><p>De riktiga lottningarna görs i juni 2027. Dagen är inte fastställd än.</p></details><p class="src" style="margin-top:12px">Simulerad lottning, baserad på uppskattningar gjorda av AI. Ta den med en nypa salt.</p></div>`;
  document.getElementById('again').onclick = () => { document.getElementById('spin').click(); document.getElementById('again').focus({ preventScroll: true }); };
}
const TAGF = { alla: ['Alla', () => true], qualified: ['Redan klara', c => c.odds === 'qualified'], leads: ['Leder ligan', c => c.leads === true], favourite: ['Titelfavoriter', c => c.odds === 'favourite'], contender: ['Titelkandidater', c => c.odds === 'contender'], outsider: ['Outsiders', c => c.odds === 'outsider'] };
const row = (c, s) => `<li><a href="${href(c)}"><i style="background:linear-gradient(90deg,${esc(c.col[0])} 50%,${esc(c.col[1])} 50%)"></i><b>${esc(c.name)}</b><em>${canMeet(c, leg) ? odds(c, leg) : 'Först i playoff'}</em><span>${esc(town(c))}, ${esc(SV[c.assoc])}</span><s>${bare(c) ? '' : s === 'beer' ? (c.city.beerSek ? 'Öl ' + c.city.beerSek.kr + ' kr' : 'Ölpris saknas') : s === 'fly' ? 'från ' + kr(sek(c)[0]) : nf.format(c.km) + ' km'}</s><small class="tags">${tags(c)}${guideOf(c) ? '<span class="tag t-guide">Djupguide</span>' : neutral(c) ? '<span class="tag t-guide">Troligen neutral arena</span>' : ''}</small></a></li>`;
// Search without accents, so that gyor finds Győr and kobenhavn finds København.
const fold = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[łøđıə]/g, x => ({ 'ł': 'l', 'ø': 'o', 'đ': 'd', 'ı': 'i', 'ə': 'a' })[x]);
function list() {
  const q = fold(document.getElementById('q').value.trim()), s = document.getElementById('sort').value, b = c => bare(c) ? 1e6 : c.city.beerSek?.kr ?? 999, f = c => bare(c) ? 1e6 : sek(c)[0] + sek(c)[1];
  const cmp = { p: (a, c) => val(c, leg) - val(a, leg), km: (a, c) => bare(a) - bare(c) || a.km - c.km, far: (a, c) => bare(a) - bare(c) || c.km - a.km, beer: (a, c) => b(a) - b(c), fly: (a, c) => f(a) - f(c), name: (a, c) => a.name.localeCompare(c.name, 'sv') }[s];
  const all = clubs.filter(c => fold([c.name, c.city.name, town(c), SV[c.assoc], c.id.replace(/-/g, ' ')].join(' ')).includes(q) && TAGF[tagF][1](c)).sort(cmp), low = all.filter(c => canMeet(c, leg) && !seen(c, leg)), out = q ? all.filter(c => !canMeet(c, leg)) : [];
  const l = [...all.filter(c => seen(c, leg)), ...(rare || q ? low : []), ...out], more = document.getElementById('rare');
  more.hidden = rare || !!q || !low.length; more.textContent = `Visa även ${low.length} klubbar med mycket liten chans`;
  document.getElementById('cnt').textContent = `Visar ${l.length} av ${clubs.length} klubbar`;
  document.getElementById('list').innerHTML = l.map(c => row(c, s)).join('') || '<li style="padding:16px 0">Ingen klubb matchar. Prova en stad, ett land eller filtret Alla.</li>';
}

// ---------- city guide ----------
function budget(k, c, extra) {
  const mid = Math.round((sek(c)[0] + sek(c)[1]) / 200) * 100, d = { fly: mid, natter: 2, hotell: 900, ol: 6, mat: 400 }, v = { ...d, ...store.get('b-' + k, {}) }, beer = c.city.beerSek?.kr ?? 60;
  const F = { fly: 'Flyg tur och retur, kr', natter: 'Nätter', hotell: 'Boende per natt, kr', mat: 'Mat och lokalt per dag, kr', ol: 'Antal stora öl' };
  setTimeout(() => {
    const calc = () => { const g = x => Math.max(0, +document.getElementById('b-' + x).value || 0); Object.keys(F).forEach(x => v[x] = g(x)); store.set('b-' + k, v); document.getElementById('total').textContent = kr(v.fly + v.natter * v.hotell + (v.natter + 1) * v.mat + v.ol * beer); };
    Object.keys(F).forEach(x => document.getElementById('b-' + x).oninput = calc); calc();
  });
  return `<section class="band" id="planboken"><div class="in two"><div><h2>Vad kostar resan?</h2><p class="lede">Ändra siffrorna så räknar vi om. Matchbiljetten är inte med.</p><div class="total" id="total" style="margin-top:24px" aria-live="polite"></div>${extra}</div><div class="sum">${Object.entries(F).map(([x, t]) => `<label for="b-${x}"><span>${t}</span><input id="b-${x}" type="number" min="0" inputmode="numeric" value="${v[x]}"></label>`).join('')}<p class="src">En stor öl räknas till ${beer} kr (${c.city.beerSek ? `<a href="${esc(SOURCES[c.city.beerSek.src || 'nb'][1])}">${c.city.beerSek.src ? esc(SOURCES[c.city.beerSek.src][0]) : 'Numbeo'}</a>, ${esc(c.city.beerSek.from.replace(' – ', ' eftersom '))}` : 'antagande, uppgift saknas'}). Flygpriset är en grov uppskattning, ${kr(sek(c)[0])} till ${kr(sek(c)[1])}. Boende och mat är exempelvärden.</p></div></div></section>`;
}
const kirOf = c => KIR[c.id] || KIR[guideOf(c) || cityGuide(c)];
const kirIcon = '<svg viewBox="0 0 20 68" aria-hidden="true"><path d="M7 14v11c0 5-5 7-5 14v25a2.5 2.5 0 0 0 2.5 2.5h11A2.5 2.5 0 0 0 18 64V39c0-7-5-9-5-14V14z" fill="#a3245c" stroke="#fff" stroke-width="2" stroke-linejoin="round"/><path d="M7.5 1.5h5A1.5 1.5 0 0 1 14 3v12H6V3a1.5 1.5 0 0 1 1.5-1.5zM2 44h16v12H2z" fill="#fff"/></svg>';
const kir = c => { const [n, d] = kirOf(c), w = KIRWIKI[KIR[c.id] ? c.id : guideOf(c) || cityGuide(c)]; return `<div class="kir">${kirIcon}<dt>Kir-substitut</dt><dd>${esc(n)}<small>${esc(d)}</small>${w ? `<small><a href="${esc(w[1])}">${esc(w[0])}</a></small>` : ''}</dd></div>`; };   // instead of Caprice Kir
const facts = c => `<section class="facts"><dl>${[['Titelchans', c.status === 'qualified' ? (c.champion === false ? 'Ligatvåa' : 'Klar mästare') : titleProc(c)], ['Från Uppsala', nf.format(c.km) + ' km'], ['Stor öl på krog', c.city.beerSek ? 'ca ' + c.city.beerSek.kr + ' kr' : 'Uppgift saknas'], ['Juli, dag och natt', `${(c.venue?.jul || c.city.jul).join('° och ')}°`], ['Arena', esc(c.venue ? c.venue.name : c.stadium)], ['Valuta', esc(c.venue?.cur || c.city.cur)]].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}${kir(c)}</dl></section>${boxes(c)}`;
const items = (l, fn) => `<ul class="items">${l.map(fn).join('')}</ul>`;
function city(k) {
  const g = GUIDES[k], c = byId[g.club], first = c.entry === 'Q1';
  const pub = f => items(g.pubs.filter(p => f === 'alla' || p[3].split(' ').includes(f)), ([n, a, t, , pr, s]) => `<li><h3>${esc(n)}</h3><div class="ad">${esc(a)}</div><p>${esc(t)}</p>${pr ? `<div class="pr">Öl: ${esc(pr)}</div>` : ''}<a href="${gmap(n, inTown(a, g))}">Visa på karta</a>${src(s)}</li>`);
  const T = { alla: 'Alla', arena: 'Nära arenan', stan: 'I stan', tv: 'Match på tv', craft: 'Stort ölutbud', billigt: 'Billigt', mat: 'Med mat' }, has = Object.keys(T).filter(f => f === 'alla' || g.pubs.some(p => p[3].split(' ').includes(f)));
  const used = [...new Set([...JSON.stringify([g.route, g.pick, g.pubs, g.match, g.food, g.see, g.warn]).matchAll(/"([a-z0-9 ]+)"\]/g)].flatMap(m => m[1].split(' ')).concat(g.pricesS.split(' '), 'nb'))].filter(x => SOURCES[x]);
  app.innerHTML = `<div><section class="chead">${poster(k)}<div class="t"><h1>${g.city}</h1><p>${esc(c.name)}. ${esc(g.lead)}</p><div class="tags" style="margin-top:12px">${tags(c)}</div></div></section>${facts(c)}${skips(c)}
  <nav class="tabs" aria-label="Avsnitt">${[['vagen', 'Vägen dit'], ['olen', 'Ölen'], ['matchdagen', 'Matchdagen'], ['maten', 'Maten'], ['staden', 'Staden'], ['planboken', 'Plånboken'], ['spar', 'Spåren'], ['fore', 'Före resan']].map(([a, b]) => `<button type="button" data-go="${a}">${b}</button>`).join('')}</nav>
  <section class="band" id="vagen"><div class="in two"><div><h2>Från Uppsala till läktaren</h2><p class="lede">${esc(g.first)}</p><p class="lede">${c.chance ? 'Bortamatchen spelas i juli, om vi lottas hit i kvalomgång 2.' : c.entry === 'PO' ? 'Playoff spelas i augusti.' : 'Kvalomgång 3 spelas i augusti.'} Speldagarna är inte fastställda än. ${first ? 'Boka ombokningsbart.' : ''}</p></div><ol class="line">${g.route.map(([a, t, s]) => `<li><h3>${esc(a)}</h3><p>${esc(t)}</p>${src(s)}</li>`).join('')}</ol></div></section>
  <section class="band tint" id="olen"><div class="in"><h2>Var köper man bäst öl?</h2><div class="pick"><span>Vårt tips</span><h3>${esc(g.pick[0])}</h3><p>${esc(g.pick[1])}</p><a href="${gmap(g.pick[0], inTown(g.pubs.find(p => p[0] === g.pick[0])?.[1] || '', g))}">Visa på karta</a>${src(g.pick[2])}</div><div class="chips" id="chips">${has.map(f => `<button type="button" data-f="${f}" aria-pressed="${f === 'alla'}">${T[f]}</button>`).join('')}</div><div id="pubs">${pub('alla')}</div></div></section>
  <section class="band" id="matchdagen"><div class="in"><h2>Matchdagen</h2>${items(g.match, ([a, t, s]) => `<li><h3>${esc(a)}</h3><p>${esc(t)}</p>${src(s)}</li>`)}</div></section>
  <section class="band warn"><div class="in"><h2>Se upp</h2>${items(g.warn, ([a, t, s]) => `<li><h3>${esc(a)}</h3><p>${esc(t)}</p>${src(s)}</li>`)}</div></section>
  <section class="band" id="maten"><div class="in"><h2>Ät det här</h2>${items(g.food, ([n, a, t, s]) => `<li><h3>${esc(n)}</h3><div class="ad">${esc(a)}</div><p>${esc(t)}</p>${src(s)}</li>`)}</div></section>
  <section class="band tint" id="staden"><div class="in"><h2>När du har en dag över</h2>${items(g.see, ([a, t, s]) => `<li><h3>${esc(a)}</h3><p>${esc(t)}</p>${src(s)}</li>`)}</div></section>
  ${budget(k, c, `<table class="mini"><tbody>${g.prices.map(([a, b]) => `<tr><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join('')}</tbody></table>${src(g.pricesS)}`)}
  <section class="band tint" id="spar"><div class="in"><h2>Följ ett spår</h2><p class="lede">Korta historier som leder vidare till nästa, ofta i en annan stad.</p><div class="stor">${g.stories.map(s => `<a href="${url('spar-' + s)}"><small>${esc(STORIES[s][1])}</small><b>${esc(STORIES[s][0])}</b></a>`).join('')}</div></div></section>
  <section class="band" id="fore"><div class="in two"><div><h2>Före resan</h2><table class="mini"><tbody>${g.phrases.map(([a, b]) => `<tr><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join('')}</tbody></table></div><div class="checks">${g.pack.map((p, i) => `<label for="p-${i}"><input type="checkbox" id="p-${i}" ${store.get('p-' + k, []).includes(i) ? 'checked' : ''}><span>${esc(p)}</span></label>`).join('')}<h3 style="margin:36px 0 12px">Källor</h3><ul class="sl">${used.map(x => `<li><a href="${esc(SOURCES[x][1])}">${esc(SOURCES[x][0])}</a> (${esc(SOURCES[x][2])})</li>`).join('')}</ul><p class="src">Punkter utan källa är allmän kunskap som vi inte har kontrollerat.</p></div></div></section></div>`;
  document.getElementById('chips').onclick = e => { const b = e.target.closest('button'); if (!b) return; [...b.parentNode.children].forEach(x => x.setAttribute('aria-pressed', x === b)); document.getElementById('pubs').innerHTML = pub(b.dataset.f); };
  g.pack.forEach((_, i) => document.getElementById('p-' + i).onchange = () => store.set('p-' + k, g.pack.map((_, j) => j).filter(j => document.getElementById('p-' + j).checked)));
}

// ---------- short guide ----------
function club(id) {
  const c = byId[id], v = c.venue, t = v || c.travel, other = cityGuide(c), l = a => a && a.length ? a.map(esc).join(', ') : 'Uppgift saknas';
  if (bare(c)) {
    app.innerHTML = `<div><section class="band pathw"><div class="in"><h1>${esc(c.name)}</h1><p class="lede">${esc(SV[c.assoc])}. ${c.status === 'qualified' ? 'Klar mästare.' : `Titelchans ${titleProc(c)}.`}</p><div class="tags" style="margin-top:14px">${tags(c)}</div></div></section>
  <section class="band warn" style="padding-block:24px"><div class="in"><h3>Matchen spelas troligen på neutral arena</h3><p class="lede">${esc(c.city.advisory)}</p>${c.city.advSrc ? `<p class="src">Källa: <a href="${esc(c.city.advSrc[1])}">${esc(c.city.advSrc[0])}</a></p>` : ''}</div></section>${skips(c)}${boxes(c)}</div>`;
    return;
  }
  const near = clubs.filter(x => x.id !== id && !bare(x)).map(x => [x, Math.hypot(x.xy[0] - c.xy[0], x.xy[1] - c.xy[1])]).sort((a, b) => a[1] - b[1]).slice(0, 3);
  app.innerHTML = `<div><section class="band pathw"><div class="in"><h1>${esc(town(c))}</h1><p class="lede">${esc(c.name)}, ${esc(SV[c.assoc])}. ${esc(c.oneLiner)}${c.entryNote ? ' ' + esc(c.entryNote) : ''}</p><div class="tags" style="margin-top:14px">${tags(c)}</div></div></section>${facts(c)}${skips(c)}
  ${c.city.advisory && !c.venue ? `<section class="band warn" style="padding-block:24px"><div class="in"><h3>${esc(c.city.advisory)}</h3></div></section>` : ''}
  <section class="band"><div class="in"><h2>Kortguide</h2>${other ? `<p class="lede">Staden har en djupguide. <a href="${url(other)}">Läs guiden till ${esc(GUIDES[other].city)}</a></p>` : `<p class="lede">${neutral(c) ? `${c.id === 'sheriff' ? 'Det är inte klart var Sheriff får spela hemmamatchen.' : esc(c.name) + ' spelar förmodligen hemmamatchen på neutral arena.'} Därför finns ingen djupguide här.` : 'Här saknas en djupguide.'} Uppgifterna är inte kontrollerade mot källa än.</p>`}${items([['Ta sig dit', `${t.direct === 'likely' ? 'Direktflyg finns troligen' : 'Räkna med byte eller kontrollera direktflyg'} till ${esc(t.iata)}. ${esc(v ? v.note : c.travel.via)}`], ['Inresa', esc(v?.entry || c.city.entry)], ...(v ? [] : [['Öl', esc(c.city.beer || 'Uppgift saknas')], ['Äta', l(c.city.eat)], ['Se', l(c.city.see)]]), ['Klubbens meriter', esc(c.honours)], ['Kända namn', l(c.notable)]], ([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`)}</div></section>
  ${budget(id, c, '')}<section class="band tint"><div class="in"><h2>I närheten</h2><div class="stor">${near.map(([x]) => `<a href="${href(x)}"><small>${esc(town(x))}</small><b>${esc(x.name)}</b></a>`).join('')}</div></div></section></div>`;
}

// ---------- stories ----------
function story(id) {
  const [t, y, cities, body, s, next] = STORIES[id];
  const i = trail.indexOf('spar-' + id); trail = i >= 0 ? trail.slice(0, i + 1) : [...trail, 'spar-' + id].slice(-6);
  const name = h => h.startsWith('spar-') ? STORIES[h.slice(5)][0] : GUIDES[h].city;
  app.innerHTML = `<section class="band story"><div class="in"><nav class="trail" aria-label="Ditt spår">${trail.map((h, j) => j === trail.length - 1 ? `<span aria-current="page">${esc(name(h))}</span>` : `<a href="${url(h)}">${esc(name(h))}</a><span aria-hidden="true">→</span>`).join('')}</nav><div class="yr">${esc(y)}</div><h1>${esc(t)}</h1><div class="bd">${body.split('|').map(p => `<p>${esc(p)}</p>`).join('')}</div>${s ? src(s).replace('class="src"', 'class="src"') : '<div class="src">Källa saknas.</div>'}<div class="next">${next.map(n => `<a href="${url('spar-' + n)}"><span>Nästa spår, ${esc(STORIES[n][1])}</span><b>${esc(STORIES[n][0])}</b></a>`).join('')}${cities.map(k => `<a href="${url(k)}"><span>Res dit</span><b>${GUIDES[k].city}</b></a>`).join('')}</div></div></section>`;
}

// ---------- every route through the summer ----------
// a = time step in %, b = lane in % (wins up/left, losses down/right).
const NODE = {
  Q2: { a: 10, b: 50, comp: 'Champions League', t: 'Kvalomgång 2', m: 1, leg: '1', win: 'Q3', lose: 'ELQ3', how: 'Här börjar vi, som svenska mästare.',
    who: 'Mästare från 38 ligor. Vi blir nästan säkert oseedade och lottas då mot ett lag med högre Uefa-ranking. Det behöver inte vara ett bättre lag.', list: () => clubs.filter(c => c.chance).sort((x, y) => y.chance - x.chance).slice(0, 5).map(c => [c, proc(c.chance)]), cap: 'Troligast just nu' },
  Q3: { a: 36, b: 28, comp: 'Champions League', t: 'Kvalomgång 3', m: 2, leg: 'W', win: 'PO', lose: 'ELPO', how: 'Vi vann kvalomgång 2.', who: 'En annan mästare som också vann sitt första möte. Slår vi ett högt rankat lag tar vi över dess ranking i lottningen.' },
  ELQ3: { a: 36, b: 72, comp: 'Europa League', t: 'Kvalomgång 3', m: 2, leg: 'L', win: 'ELPO', lose: 'ECLPO', how: 'Vi förlorade kvalomgång 2.', who: 'En annan mästare som också förlorade. Det brukar bli ett lättare motstånd än i kvalomgång 2.' },
  PO: { a: 62, b: 17, comp: 'Champions League', t: 'Playoff', m: 3, leg: 'WW', win: 'CL', lose: 'EL', how: 'Vi vann två gånger.', who: 'En annan vinnare från kvalomgång 3, eller någon av de fyra mästare som går in först här.',
    list: () => DATA.leagues.filter(l => l.entry === 'PO').map(l => [byId[l.club], (l.done ? 'mästare i ' : 'leder i ') + SV[l.assoc]]), cap: 'Går in här' },
  ELPO: { a: 62, b: 50, comp: 'Europa League', t: 'Playoff', m: 3, leg: 'X', win: 'EL', lose: 'ECL', how: 'En vinst och en förlust, i valfri ordning.', who: `Den mest blandade omgången. Här finns även cupvinnare och topplag från större ligor, som inte är med bland våra ${DATA.clubs.length} klubbar.` },
  ECLPO: { a: 62, b: 83, comp: 'Conference League', t: 'Playoff', m: 3, leg: 'LL', win: 'ECL', lose: 'OUT', how: 'Vi förlorade två gånger.', who: 'En annan mästare som också har åkt ur på vägen, i Champions League eller Europa League.' },
  CL: { a: 88.5, b: 12, end: 3, leg: 'A3', comp: 'Champions League', t: 'Ligafas', who: 'Kräver tre vinster av tre.' },
  EL: { a: 88.5, b: 37.5, end: 2, leg: 'A2', comp: 'Europa League', t: 'Ligafas', who: 'Två vinster och en förlust, oavsett ordning.' },
  ECL: { a: 88.5, b: 62.5, end: 1, leg: 'A1', comp: 'Conference League', t: 'Ligafas', who: 'En vinst räcker, oavsett när den kommer.' },
  OUT: { a: 88.5, b: 88, end: 0, comp: 'Utslagna', t: 'Efter tre möten', who: 'Bara tre raka förluster stoppar oss. Då har vi ändå fått tre bortaresor.' }
};
const RUNS = ['111', '110', '101', '011', '100', '010', '001', '000'].map(k => { let n = 'Q2'; const e = []; for (const x of k) { e.push(n + x); n = NODE[n][x === '1' ? 'win' : 'lose']; } return { k, e, end: n }; });
const words = k => [...k].map(x => x === '1' ? 'vinst' : 'förlust').join(', ');
function seedning() {
  const D = DATA.draw, r = Math.round, rows = [['35 poäng eller mer', 'de tyngsta namnen'], ['20–35 poäng', 'till exempel Rapid Wien'], ['10–20 poäng', 'till exempel Shamrock Rovers'], ['Under 10 poäng', 'oftast efter en skräll i kvalomgång 1']], easy = r((D.mix[2] + D.mix[3]) / 10);
  return `<section class="band tint" id="seedning"><div class="in two"><div><h2>Oseedade, men lottningen kan bli snäll</h2>
  <p class="lede">Seedningen följer Uefas ranking, som bygger på fem års resultat i Europa. Den säger inte vem som är bäst just nu.</p>
  <p style="margin-top:16px">Mjällby var också oseedade 2026. De lottades mot Lincoln Red Imps från Gibraltar, som var seedade eftersom de kvalar till Europa nästan varje sommar. Mjällby vann med 3–0 sammanlagt. Larne från Nordirland var lika oseedade, fick Crvena zvezda och förlorade med 0–9.</p>
  <p style="margin-top:12px">Lottningen görs dessutom innan kvalomgång 1 är spelad. Vi kan alltså dra »vinnaren av A mot B« och få möta den mindre klubben om den skräller.</p>
  <p class="src" style="margin-top:12px">Källa: <a href="https://en.wikipedia.org/wiki/2026–27_UEFA_Champions_League_qualifying">Wikipedia, Champions League-kvalet 2026/27</a></p></div>
  <div><h3>Så högt rankad blir motståndaren</h3><ul class="mix">${rows.map(([a, b], i) => `<li><div><b>${a}</b><span>${b}</span><em>${r(D.mix[i])} %</em></div><i style="width:${D.mix[i] / Math.max(...D.mix) * 100}%"></i></li>`).join('')}</ul>
  <p style="margin-top:16px"><b>Ungefär ${easy} av 10 lottningar</b> ger en motståndare med under 20 poäng.</p>
  <p class="src" style="margin-top:8px">Poängen är Uefas klubbkoefficient. Sirius har ${String(cfg.sirius.coef).replace('.', ',')} och gränsen för att bli seedad brukar hamna runt ${D.cut}. Andelarna är avrundade och vår egen beräkning från 20 000 simulerade lottningar i december 2026.</p></div></div></section>`;
}
function genvag() {
  const l = clubs.filter(c => c.up).sort((a, b) => b.up - a.up);
  return `<section class="band" id="genvag"><div class="in two"><div><h2>En mästare slipper kvalet</h2><p class="lede">Vinnaren av Champions League har nästan alltid redan en plats via sin egen liga. Då går den lediga platsen till den högst rankade mästaren i vår del av kvalet.</p>
  <p style="margin-top:16px">Den klubben går direkt till ligafasen, och två klubbar flyttas upp från kvalomgång 1 till 2. Så har det blivit tre säsonger i rad. Senast var det Sjachtar Donetsk som slapp kvalet.</p>
  <p class="src" style="margin-top:12px">Källa: <a href="https://en.wikipedia.org/wiki/2026–27_UEFA_Champions_League">Wikipedia, Champions League 2026/27</a></p></div>
  <div><h3>Så ofta får de platsen i vår simulering</h3><ul class="mix">${l.map(c => `<li><div><b>${esc(c.name)}</b><span>${esc(SV[c.assoc])}</span><em>${c.up} %</em></div><i style="width:${c.up / l[0].up * 100}%"></i></li>`).join('')}</ul>
  <p class="src" style="margin-top:12px">Vi antar att regeln används nio somrar av tio. Ferencváros och Bodø/Glimts slutpoäng är Football Meets Datas prognos från 2 december 2026, för övriga använder vi dagens ranking.</p></div></div></section>`;
}
function vagar() {
  const E = Object.entries(NODE).filter(([, n]) => n.win).flatMap(([k, n]) => [[k + '1', n, NODE[n.win]], [k + '0', n, NODE[n.lose]]]);
  const curve = (p, q, v) => { const m = (p.a + q.a) / 2; return v ? `M${p.b} ${p.a}C${p.b} ${m} ${q.b} ${m} ${q.b} ${q.a}` : `M${p.a} ${p.b}C${m} ${p.b} ${m} ${q.b} ${q.a} ${q.b}`; };
  const svg = v => `<svg class="${v ? 'v' : 'h'}" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${E.map(([k, p, q]) => `<path data-e="${k}" class="${k.endsWith('1') ? 'w' : 'l'}" d="${curve(p, q, v)}"/>`).join('')}</svg>`;
  app.innerHTML = `<section class="band pathw" id="vagkarta"><div class="in"><h1>Åtta vägar genom sommaren</h1><p class="lede">Vi spelar tre dubbelmöten vad som än händer. Vinner vi minst ett av dem spelar vi i Europa hela hösten.</p>
  <p class="key"><span><i class="w"></i>Vinst</span><span><i class="l"></i>Förlust</span><span>Tryck på ett möte för att se vägen dit.</span></p>
  <div class="tree" id="tree">${svg(0)}${svg(1)}
  ${E.map(([k, p, q]) => `<span class="el ${k.endsWith('1') ? 'w' : 'l'}" data-e="${k}" aria-hidden="true" style="--a:${(p.a + q.a) / 2}%;--b:${(p.b + q.b) / 2}%"><b>${k.endsWith('1') ? 'Vinst' : 'Förlust'}</b><b>${k.endsWith('1') ? 'V' : 'F'}</b></span>`).join('')}
  ${Object.entries(NODE).map(([k, n]) => `<button type="button" class="nd${n.win ? '' : ' end e' + n.end}" data-n="${k}" aria-pressed="false" style="--a:${n.a}%;--b:${n.b}%"><small>${n.comp}</small><b>${n.m ? TNAME[n.m] : n.t}</b></button>`).join('')}</div>
  <div class="vinfo" id="vinfo" aria-live="polite"></div></div></section>
  ${seedning()}
  ${genvag()}
  <section class="band"><div class="in"><h2>Alla åtta utfall</h2><p class="lede">Antalet vinster avgör var vi hamnar. Ordningen spelar ingen roll. Tryck på ett utfall för att se vägen på kartan.</p>
  <ul class="runs">${RUNS.map(r => `<li><button type="button" data-r="${r.k}" aria-pressed="false" aria-label="${words(r.k)}: ${NODE[r.end].comp}"><span>${[...r.k].map(x => `<i class="${x === '1' ? 'w' : 'l'}">${x === '1' ? 'V' : 'F'}</i>`).join('')}</span><b>${NODE[r.end].comp}</b></button></li>`).join('')}</ul>
  <p class="src" style="margin-top:22px">Vinst betyder att vi vinner dubbelmötet, hemma och borta sammanlagt. Vägarna för <a href="https://en.wikipedia.org/wiki/2027–28_UEFA_Champions_League">Champions League</a> och <a href="https://en.wikipedia.org/wiki/2027–28_UEFA_Conference_League">Conference League</a> är hämtade från Wikipedia i december 2026. Europa League bygger på 2026/27 års regler. Speldatumen är inte fastställda än.</p></div></section>`;
  const tree = document.getElementById('tree'), info = document.getElementById('vinfo');
  const show = (n, run) => {
    const N = NODE[n], runs = run ? [run] : RUNS.filter(r => r.end === n || r.e.some(e => e.slice(0, -1) === n));
    const on = new Set(runs.flatMap(r => { const i = run ? -1 : r.e.findIndex(e => e.slice(0, -1) === n); return i < 0 ? r.e : r.e.slice(0, i); }));
    const near = new Set([n, ...(N.win && !run ? [N.win, N.lose] : []), ...[...on].map(e => e.slice(0, -1))]);
    const next = N.win && !run ? [n + '1', n + '0'] : [];
    tree.querySelectorAll('[data-e]').forEach(x => { x.classList.toggle('on', on.has(x.dataset.e)); x.classList.toggle('off', n !== 'Q2' && !on.has(x.dataset.e) && !next.includes(x.dataset.e)); });
    tree.querySelectorAll('.nd').forEach(x => { x.setAttribute('aria-pressed', x.dataset.n === n); x.classList.toggle('off', n !== 'Q2' && !near.has(x.dataset.n)); });
    app.querySelectorAll('[data-r]').forEach(x => x.setAttribute('aria-pressed', !!run && x.dataset.r === run.k));
    const full = k => NODE[k].win ? `${NODE[k].comp}, ${NODE[k].t.toLowerCase()}` : k === 'OUT' ? 'utslagna' : `${NODE[k].comp}, ligafasen`;
    info.innerHTML = N.win
      ? `<h2>${N.comp}, ${N.t.toLowerCase()}</h2><dl><div><dt>Så hamnar vi här</dt><dd>${N.how}</dd></div><div><dt>Vi kan möta</dt><dd>${N.who}${N.list ? `<span class="cap">${N.cap}:</span><ul>${N.list().map(([c, t]) => `<li><a href="${href(c)}">${esc(c.name)}</a> ${esc(t)}</li>`).join('')}</ul>` : ''}</dd></div><div><dt>Sedan</dt><dd>Vinst: ${full(N.win)}.<br>Förlust: ${full(N.lose)}.</dd></div></dl><button type="button" class="btn" data-leg="${N.leg}" data-show="1" style="margin-top:20px">Visa motståndarna i listan</button>`
      : `<h2>${n === 'OUT' ? 'Utslagna' : N.comp + ', ligafasen'}</h2><dl><div><dt>${run ? 'Den här vägen' : 'Så hamnar vi här'}</dt><dd>${run ? words(run.k).replace(/^./, x => x.toUpperCase()) + '.' : N.who}</dd></div><div><dt>${run ? 'Omgångarna' : 'Vägar hit'}</dt><dd>${run ? run.e.map(e => full(e.slice(0, -1))).join('<br>') : RUNS.filter(r => r.end === n).map(r => words(r.k).replace(/^./, x => x.toUpperCase())).join('<br>')}</dd></div>${N.leg && AUTUMN ? `<div><dt>Hösten</dt><dd>${AUT[n].n} matcher, ${AUT[n].split}. ${AUT[n].note.split('. ').slice(1).join('. ')}</dd></div>` : ''}</dl>${N.leg && AUTUMN ? `<button type="button" class="btn" data-leg="${N.leg}" data-show="1" style="margin-top:20px">Se vilka som väntar i höst</button>` : ''}`;
  };
  tree.onclick = e => { const b = e.target.closest('[data-n]'); if (b) show(b.dataset.n); };
  app.querySelector('.runs').onclick = e => { const b = e.target.closest('[data-r]'); if (!b) return; const r = RUNS.find(x => x.k === b.dataset.r); show(r.end, r); tree.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); };
  show('Q2');
}

// Light or dark: follows the device until the visitor chooses.
const themeBtn = document.getElementById('theme'), isDark = () => { const t = document.documentElement.dataset.theme; return t ? t === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches; };
const themeIcon = () => { const d = isDark(), t = d ? 'Byt till ljus version' : 'Byt till mörk version'; themeBtn.setAttribute('aria-label', t); themeBtn.title = t; themeBtn.innerHTML = d ? '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>' : '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.5 14.6A8.8 8.8 0 0 1 9.4 3.5a8.8 8.8 0 1 0 11.1 11.1z"/></svg>'; };
themeBtn.onclick = () => { const t = isDark() ? 'light' : 'dark'; document.documentElement.dataset.theme = t; store.set('theme', t); themeIcon(); };
matchMedia('(prefers-color-scheme:dark)').addEventListener('change', themeIcon);
new MutationObserver(themeIcon).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
themeIcon();
const PAGES = { vagar: [vagar, 'Våra vägar'], klubbar: [klubbar, 'Klubbar'], resmal: [resmal, 'Resmål'], ligor: [ligor, 'Ligor'], kallor: [kallor, 'Källor'] };
const known = k => k === 'hem' || !!PAGES[k] || !!GUIDES[k] || (k.startsWith('spar-') && !!STORIES[k.slice(5)]) || (k.startsWith('klubb-') && !!byId[k.slice(6)]);
const at = () => (PATHS ? keyOf(location.pathname) : location.hash.slice(1)) || 'hem';
function route() {
  const h = at(); let on = 'hem', name = '';
  if (!h.startsWith('spar-')) trail = [];
  if (PAGES[h]) { PAGES[h][0](); on = h; name = PAGES[h][1]; }
  else if (GUIDES[h]) { trail = [h]; city(h); on = 'resmal'; name = GUIDES[h].city; }
  else if (h.startsWith('spar-') && known(h)) { story(h.slice(5)); on = 'resmal'; name = STORIES[h.slice(5)][0]; }
  else if (h.startsWith('klubb-') && known(h)) { club(h.slice(6)); on = 'klubbar'; name = byId[h.slice(6)].name; }
  else home();
  document.title = (name ? name + ' | ' : '') + 'Europaspel 2027';
  document.querySelectorAll('header nav a').forEach(a => { const me = a.getAttribute('href') === url(on); if (me) { a.setAttribute('aria-current', 'page'); const n = a.parentNode; n.scrollLeft = a.offsetLeft - (n.clientWidth - a.offsetWidth) / 2; } else a.removeAttribute('aria-current'); });
}
// New page: start at the top. Back and forward: return to where you were.
const spot = {}; let here = at(), forward = false;
const turn = () => { route(); here = at(); scrollTo({ top: forward ? 0 : spot[here] || 0, behavior: 'instant' }); forward = false; app.focus({ preventScroll: true }); };
// Key of a link within the site, or false. Reads the attribute, since links inside the map's SVG lack the usual address fields.
const inner = h => PATHS ? new URL(h, location.href).origin === location.origin && keyOf(new URL(h, location.href).pathname) : h[0] === '#' && h.slice(1);
const go = k => { forward = true; if (PATHS) { history.pushState(null, '', url(k)); turn(); } else location.hash = k; };
// Old links such as /#edinburgh still lead to the right page.
const oldLink = () => { const k = PATHS && location.hash.slice(1); if (k && known(k)) history.replaceState(null, '', k.startsWith('klubb-') ? href(byId[k.slice(6)]) : url(k)); };
history.scrollRestoration = 'manual';
addEventListener('scroll', () => { if (at() === here) spot[here] = scrollY; }, { passive: true });
addEventListener(PATHS ? 'popstate' : 'hashchange', () => { oldLink(); if (!PATHS || at() !== here) turn(); });
document.addEventListener('click', e => {
  const a = e.target.closest('a[href]'), b = e.target.closest('[data-go]'), l = e.target.closest('[data-leg]');
  const k = a && !e.metaKey && !e.ctrlKey && !e.shiftKey && inner(a.getAttribute('href'));
  // Links out of the site open a new tab. On phones that gets in the way of the Instagram and Maps apps, so those stay in the same one.
  const out = a && new URL(a.getAttribute('href'), location.href);
  if (out && out.origin !== location.origin) {
    if (/instagram\.com$|google\.com$/.test(out.hostname) && matchMedia('(pointer:coarse)').matches) a.removeAttribute('target');
    else { a.setAttribute('target', '_blank'); a.setAttribute('rel', 'noopener'); }
  }
  if (l) setLeg(l.dataset.leg);
  if (l?.dataset.show) go('klubbar');
  if (k && known(k)) { e.preventDefault(); if (k === at()) scrollTo({ top: 0, behavior: 'smooth' }); else go(k); }
  if (b) document.getElementById(b.dataset.go).scrollIntoView({ behavior: 'smooth' });
});
oldLink(); here = at();
route();
}
