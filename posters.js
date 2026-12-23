// Flat illustrated city posters, one landmark each. viewBox 600x450, light from the left.
const POSTER = {
  budapest: g => `<circle cx="450" cy="120" r="52" fill="#ffe9c9"/><path d="M0 250Q130 170 270 235T600 215V450H0z" fill="#d94a3f"/>
    <g fill="${g.mid}"><path d="M190 300h230v-44H190z"/><path d="M272 256c0-52 14-78 33-92 19 14 33 40 33 92z"/><path d="M303 120h4v50h-4z"/><path d="M200 256l9-50 9 50zM228 256l9-62 9 62zM364 256l9-62 9 62zM392 256l9-50 9 50z"/></g>
    <path d="M305 164c19 14 33 40 33 92h-33z" fill="${g.ink}" opacity=".35"/><g fill="#ffc79a">${[...Array(14)].map((_, i) => `<path d="M${198 + i * 16} 296v-18a4 4 0 0 1 8 0v18z"/>`).join('')}</g>
    <path d="M0 300h600v150H0z" fill="${g.ink}"/><path d="M0 330q300-22 600 0v8Q300 316 0 338z" fill="#ff9b72" opacity=".6"/><path d="M180 352h250v5H180zM220 372h170v4H220z" fill="#ff9b72" opacity=".5"/>`,
  belgrad: g => `<circle cx="140" cy="130" r="60" fill="#fff0e6"/><path d="M0 280q160-60 320-16t280-22v208H0z" fill="#c02336"/>
    <g fill="#fff3ea"><path d="M230 330V226h180v104z"/><path d="M248 226c0-62 40-92 72-92s72 30 72 92z"/><path d="M190 330v-78h50v78zM400 330v-78h50v78z"/><path d="M190 252c0-22 12-32 25-32s25 10 25 32zM400 252c0-22 12-32 25-32s25 10 25 32z"/></g>
    <g fill="#d9b9b4"><path d="M320 134c32 0 72 30 72 92h-72zM320 226h90v104h-90z"/></g><g stroke="#ffc94d" stroke-width="6"><path d="M320 134V88M306 104h28M215 220v-24M207 204h16M425 220v-24M417 204h16"/></g>
    <g fill="${g.mid}">${[250, 290, 336, 376].map(x => `<path d="M${x} 330v-46a10 10 0 0 1 20 0v46z"/>`).join('')}</g><path d="M0 326h600v124H0z" fill="${g.ink}"/>
    <g stroke="#ff5a3c" stroke-width="5" stroke-linecap="round"><path d="M70 330l-10-34M520 330l12-40"/></g><circle cx="58" cy="288" r="13" fill="#ffd2b8"/><circle cx="534" cy="282" r="13" fill="#ffd2b8"/>`,
  bratislava: g => `<circle cx="110" cy="110" r="46" fill="#fff"/><path d="M0 270q120-70 250-30t350-10v220H0z" fill="#2f86c4"/>
    <g fill="#fff"><path d="M60 232h110v-52H60z"/><path d="M54 180h24v-26H54zM152 180h24v-26h-24z"/></g><path d="M54 154l12-16 12 16zM152 154l12-16 12 16zM60 180l14-14h82l14 14z" fill="#d8573f"/>
    <g stroke="${g.ink}" stroke-width="3" opacity=".75"><path d="M430 130L120 330M430 150L210 330M430 130L590 330"/></g>
    <path d="M396 340l28-196h12l-16 196zM452 340l-8-196h12l20 196z" fill="#eaf6ff"/><path d="M452 340l-8-196h12l20 196z" fill="#b9d9ee"/>
    <ellipse cx="440" cy="124" rx="78" ry="15" fill="${g.ink}"/><path d="M384 118c8-26 104-26 112 0z" fill="#eaf6ff"/><path d="M400 132h80l-18 16h-44z" fill="#b9d9ee"/>
    <path d="M0 326h600v16H0z" fill="#eaf6ff"/><path d="M0 342h600v108H0z" fill="${g.ink}"/><path d="M60 366h230v5H60zM330 384h190v5H330z" fill="#6fbdf0" opacity=".6"/>`,
  baku: g => `<circle cx="120" cy="150" r="54" fill="#fff3c9"/><path d="M0 290q180-70 360-24t240-16v200H0z" fill="#d9692e"/>
    <g fill="${g.mid}"><path d="M250 330c-34-70-8-160 38-214 4 60 34 130 14 214z"/><path d="M322 330c-22-84 6-184 66-250-2 80 36 170 8 250z"/><path d="M420 330c-20-60 0-134 54-178-4 58 34 118 10 178z"/></g>
    <g fill="${g.ink}" opacity=".45"><path d="M288 116c4 60 34 130 14 214h-22c14-80 8-150 8-214zM388 80c-2 80 36 170 8 250h-26c20-90 16-170 18-250zM474 152c-4 58 34 118 10 178h-22c14-60 12-120 12-178z"/></g>
    <path d="M96 330V232h58v98z" fill="#f6cf95"/><path d="M154 330V250h16v80zM90 232h70v-12H90z" fill="#d59a5c"/><path d="M0 326h600v124H0z" fill="${g.ink}"/><path d="M230 352h270v5H230zM60 372h170v5H60zM300 390h200v5H300z" fill="#ffb45e" opacity=".55"/>`,
  glasgow: g => `<circle cx="470" cy="110" r="44" fill="#fffbe0"/><path d="M0 286q150-50 300-20t300-24v208H0z" fill="#1f7f50"/>
    <g fill="${g.mid}">${[0, 1, 2, 3].map(i => `<path d="M${20 + i * 42} 330v-${84 + (i % 2) * 18}h38v${84 + (i % 2) * 18}z"/>`).join('')}</g><g fill="#ffe9a8">${[...Array(12)].map((_, i) => `<path d="M${28 + (i % 4) * 42} ${264 + Math.floor(i / 4) * 20}h8v11h-8zM${42 + (i % 4) * 42} ${264 + Math.floor(i / 4) * 20}h8v11h-8z"/>`).join('')}</g>
    <g stroke="${g.ink}" stroke-width="7" fill="none"><path d="M316 330l18-170M396 330l-18-170M322 280h68M328 226h56M322 280l62-54M390 280l-62-54M328 226l50-50M384 226l-50-50"/></g>
    <path d="M200 146h330v16H200z" fill="${g.ink}"/><path d="M200 146l156-42 174 42" fill="none" stroke="${g.ink}" stroke-width="6"/><path d="M470 162h54v30h-54z" fill="#d8573f"/><path d="M340 162h32v24h-32z" fill="#fffbe0"/><path d="M226 162v76" stroke="${g.ink}" stroke-width="3"/><path d="M216 238h20v14h-20z" fill="#d8573f"/>
    <path d="M0 326h600v124H0z" fill="${g.ink}"/><path d="M90 352h260v5H90zM300 376h220v5H300z" fill="#7fd6a4" opacity=".5"/>`,
  zagreb: g => `<circle cx="470" cy="116" r="48" fill="#fff"/><path d="M0 280q140-56 300-30t300-24v224H0z" fill="#3c5bc0"/>
    <g fill="#fff"><path d="M214 330V206l24-96 24 96v124zM338 330V206l24-96 24 96v124z"/><path d="M262 330V226l38-34 38 34v104z"/></g><g fill="#c5d1f5"><path d="M238 110l24 96v124h-24zM362 110l24 96v124h-24zM300 192l38 34v104h-38z"/></g>
    <g fill="${g.mid}"><circle cx="300" cy="250" r="15"/><path d="M282 330v-34a18 18 0 0 1 36 0v34zM230 252h16v-22h-16zM354 252h16v-22h-16zM230 296h16v-22h-16zM354 296h16v-22h-16z"/></g>
    <path d="M0 326h600v124H0z" fill="${g.ink}"/><path d="M430 326v-46a8 8 0 0 1 8-8h134a8 8 0 0 1 8 8v46z" fill="#1c7be0"/><g fill="#dff0ff"><path d="M442 284h28v20h-28zM478 284h28v20h-28zM514 284h28v20h-28zM550 284h22v20h-22z"/></g><path d="M500 272l12-20h-24" fill="none" stroke="${g.ink}" stroke-width="3"/><path d="M0 252h600" stroke="${g.ink}" stroke-width="2"/>`,
  salzburg: g => `<circle cx="120" cy="104" r="44" fill="#fff8e6"/><path d="M0 250l90-90 70 60 110-120 90 100 80-60 160 120v200H0z" fill="#b9694a"/><path d="M270 100l34 38-30-6-22 18zM90 160l20 18-24-2z" fill="#fff"/>
    <path d="M150 330q30-108 160-116 170-8 230 116z" fill="${g.mid}"/><g fill="#fff3e2"><path d="M232 226v-46h58v46zM290 222v-70h54v70zM344 224v-52h84v52z"/></g><g fill="#dcbfa6"><path d="M324 152h20v70h-20zM400 172h28v52h-28z"/></g>
    <g fill="#5a2422"><path d="M284 152l33-26 33 26zM226 180l35-18 35 18zM340 172l46-20 46 20z"/></g><g fill="#7a3330"><path d="M244 194h7v11h-7zM264 194h7v11h-7zM308 170h7v12h-7zM362 188h7v11h-7zM382 188h7v11h-7z"/></g>
    <g fill="#fff3e2"><path d="M70 330v-70h34v70zM140 330v-70h34v70zM104 330v-40h36v40z"/></g><path d="M70 260q17-34 34 0zM140 260q17-34 34 0zM98 290q24-46 48 0z" fill="#4f9184"/><path d="M0 326h600v124H0z" fill="${g.ink}"/><path d="M70 356h240v5H70zM300 378h210v5H300z" fill="#ffc592" opacity=".5"/>`,
  razgrad: g => `<circle cx="450" cy="120" r="54" fill="#fffde0"/><path d="M0 286q150-80 310-34t290-16v214H0z" fill="#5b8f39"/>
    <path d="M272 330V166h56v164z" fill="#fff8df"/><path d="M304 166h24v164h-24z" fill="#ddd2ab"/><path d="M262 166h76v-10h-76zM278 156v-34h44v34z" fill="${g.mid}"/><path d="M270 122l30-34 30 34z" fill="#a5492f"/><circle cx="300" cy="194" r="17" fill="${g.ink}"/><circle cx="300" cy="194" r="13" fill="#fff"/><path d="M300 194v-9M300 194l7 4" stroke="${g.ink}" stroke-width="3"/>
    <g fill="#fff8df"><path d="M90 330v-92h20v92zM140 330v-116h20v116zM190 330v-60h20v60zM420 330v-104h20v104zM470 330v-74h20v74z"/><path d="M84 238h32v-9H84zM134 214h32v-9h-32zM414 226h32v-9h-32z"/></g><g fill="#ddd2ab"><path d="M103 238h7v92h-7zM153 214h7v116h-7zM203 270h7v60h-7zM433 226h7v104h-7zM483 256h7v74h-7z"/></g>
    <path d="M0 326h600v124H0z" fill="${g.ink}"/><path d="M80 354h180v5H80zM330 376h200v5H330z" fill="#d7e88f" opacity=".45"/>`,
  dublin: g => `<circle cx="130" cy="120" r="46" fill="#fff"/><path d="M0 284q160-44 320-16t280-20v202H0z" fill="#3d8f7e"/>
    <g fill="#c9584a"><path d="M20 326v-66h40v66zM100 326v-76h40v76z"/></g><g fill="#e6b45a"><path d="M60 326v-80h40v80zM500 326v-72h44v72z"/></g><g fill="#f3efe2"><path d="M140 326v-60h36v60zM544 326v-62h44v62z"/></g><g fill="${g.ink}"><path d="M30 274h8v12h-8zM44 274h8v12h-8zM70 262h8v12h-8zM84 262h8v12h-8zM110 266h8v12h-8zM124 266h8v12h-8zM512 270h8v12h-8zM526 270h8v12h-8z"/></g>
    <path d="M438 330Q444 150 262 104q132 64 152 226z" fill="#fff"/><path d="M438 330Q444 150 262 104q168 70 164 226z" fill="#cfe5df"/><g stroke="#fff" stroke-width="2.5">${[...Array(12)].map((_, i) => `<path d="M${200 + i * 17} 326L${282 + i * 11.4} ${116 + i * i * 1.25}"/>`).join('')}</g><path d="M452 326L420 220M480 326L428 250" stroke="#fff" stroke-width="3"/>
    <path d="M170 322h340v10H170z" fill="#fff"/><path d="M0 332h600v118H0z" fill="${g.ink}"/><path d="M190 356h270v5H190zM240 376h160v5H240z" fill="#a9e0d3" opacity=".5"/>`
};
// Each city keeps its own colours, a little softer and leaning slightly towards the site's navy so they all belong together.
const SOFT = .95, NAVY = [17, 28, 64], LEAN = .04;
const soften = svg => svg.replace(/#([0-9a-f]{6}|[0-9a-f]{3})\b(?=")/gi, (_, h) => {
  const v = (h.length === 3 ? [...h].map(x => x + x) : h.match(/../g)).map(x => parseInt(x, 16)), g = .3 * v[0] + .59 * v[1] + .11 * v[2];
  return '#' + v.map((x, i) => Math.round((g + (x - g) * SOFT) * (1 - LEAN) + NAVY[i] * LEAN).toString(16).padStart(2, '0')).join('');
});
function poster(id) { const g = GUIDES[id]; return soften(`<svg viewBox="0 0 600 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="sky-${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${g.sky[0]}"/><stop offset=".75" stop-color="${g.sky[1]}"/></linearGradient></defs><path d="M0 0h600v450H0z" fill="url(#sky-${id})"/>${POSTER[id](g)}</svg>`); }
