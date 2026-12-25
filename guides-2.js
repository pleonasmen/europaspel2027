// Deep guides, part 2: Reykjavík, Lugano, Craiova, Bern, Wien, Riga, Mostar, Banja Luka, Celje. Same shape as guides.js.
const ARN = ['Uppsala C → Arlanda', 'Tåg, ungefär 18 minuter.', 't001'];
const KVAL1 = 'Börjar troligen i första kvalomgången. Går de vidare blir motståndet klart först strax före första matchen.';
const KVAL2 = stad => `Går direkt in i kvalomgång 2, precis som vi. Blir det ${stad} vet vi det redan på lottningsdagen.`;
const LAST = 'läst 23 dec 2026';

Object.assign(SOURCES, {
  lrk: ['LiberoGuide: Reykjavík', 'https://liberoguide.com/reykjavik/', 'odaterad'],
  lkr: ['LiberoGuide: KR Reykjavík', 'https://liberoguide.com/kr-reykjavik/', 'odaterad'],
  gvn: ['Reykjavík Grapevine: happy hour', 'https://grapevine.is', 'kollad 10 sep 2026'],
  vrk: ['Visit Reykjavík: happy hour', 'https://www.visitreykjavik.is/best-happy-hour-reykjavik', 'odaterad'],
  fly: ['Flybus', 'https://flybus.is/', LAST],
  str: ['Strætó: biljettpriser', 'https://www.straeto.is/en/fares/pricing', LAST],
  vik: ['Víkingur: Víkin', 'https://vikingur.is/vikin/', LAST],
  tor: ['Time Out: Reykjavík', 'https://www.timeout.com/reykjavik', '12 nov 2025'],
  wvr: ['Wikivoyage: Reykjavík', 'https://en.wikivoyage.org/wiki/Reykjav%C3%ADk', LAST],
  wbi: ['Wikipedia: öl på Island', 'https://en.wikipedia.org/wiki/Beer_in_Iceland', LAST],
  wcl22: ['Wikipedia: Champions League-kvalet 2022/23', 'https://en.wikipedia.org/wiki/2022%E2%80%9323_UEFA_Champions_League_qualifying', LAST],
  llu: ['LiberoGuide: Lugano', 'https://liberoguide.com/lugano/', 'odaterad, före nya arenan'],
  lfl: ['LiberoGuide: FC Lugano', 'https://liberoguide.com/fc-lugano/', 'odaterad, före nya arenan'],
  fcl: ['FC Lugano: frågor och svar om arenan', 'https://fclugano.com/en/faq-ail-arena', LAST],
  gta: ['FC Lugano: hitta till arenan', 'https://fclugano.com/en/get-to-ail-arena', LAST],
  lrg: ['Lugano Region', 'https://www.luganoregion.com/en/things-to-do/food-and-wine/restaurant-and-grotto', LAST],
  lrt: ['Lugano Region: rabatter', 'https://www.luganoregion.com/en/travel/discounts-and-promotions', LAST],
  arc: ['Arcobaleno: biljettpriser', 'https://www.arcobaleno.ch/tariffe27', 'gäller från 13 dec 2026'],
  wvl: ['Wikivoyage: Lugano', 'https://en.wikivoyage.org/wiki/Lugano', LAST],
  wfl: ['Wikipedia: FC Lugano', 'https://en.wikipedia.org/wiki/FC_Lugano', LAST],
  wci: ["Wikipedia: Campione d'Italia", 'https://en.wikipedia.org/wiki/Campione_d%27Italia', LAST],
  rgc: ['Restaurant Guru: Craiova', 'https://restaurantguru.com/Craiova', 'dec 2026'],
  zsn: ['Zile și Nopți: barer i Craiova', 'https://zilesinopti.ro/baruri-cluburi-puburi-craiova/', LAST],
  zsb: ['Zile și Nopți: Biergarten Craiova', 'https://zilesinopti.ro/locuri/biergarten-craiova/', LAST],
  wcr: ['Wikipedia: Craiovas flygplats', 'https://en.wikipedia.org/wiki/Craiova_International_Airport', '2 dec 2026'],
  wvc: ['Wikivoyage: Craiova', 'https://en.wikivoyage.org/wiki/Craiova', 'odaterad'],
  wio: ['Wikipedia: Ion Oblemenco', 'https://en.wikipedia.org/wiki/Ion_Oblemenco_Stadium', LAST],
  whc: ['Wikipedia: Universitatea Craiovas historia', 'https://en.wikipedia.org/wiki/History_of_Universitatea_Craiova_(football)', LAST],
  wec74: ['Wikipedia: Europacupen 1974/75', 'https://en.wikipedia.org/wiki/1974%E2%80%9375_European_Cup', LAST],
  lbe: ['LiberoGuide: Bern', 'https://liberoguide.com/bern/', 'odaterad'],
  lyb: ['LiberoGuide: Young Boys', 'https://liberoguide.com/young-boys/', 'odaterad'],
  goa: ['GOAL Fussballbar', 'https://www.goalfussballbar.ch/', LAST],
  lei: ['Leichtsinn', 'https://leichtsinn.ch/', LAST],
  atd: ['Altes Tramdepot', 'https://www.altestramdepot.ch/', LAST],
  wvb: ['Wikivoyage: Bern', 'https://en.wikivoyage.org/wiki/Bern', LAST],
  mlb: ['Libero: dagskort Bern', 'https://www.mylibero.ch/de/tickets/tageskarte-bern', LAST],
  wwk: ['Wikipedia: gamla Wankdorf', 'https://en.wikipedia.org/wiki/Wankdorf_Stadium', LAST],
  wcat: ['CAT: avstängningen 2026–2027', 'https://www.cityairporttrain.com/en/info-service/main-line-closure', 'läst 24 dec 2026'],
  wct: ['CAT: biljetter', 'https://www.cityairporttrain.com/en/tickets-offers/information-about-cat-tickets', 'läst 24 dec 2026'],
  lwi: ['LiberoGuide: Wien', 'https://liberoguide.com/vienna/', 'odaterad'],
  lrw: ['LiberoGuide: Rapid Wien', 'https://liberoguide.com/rapid-vienna/', 'odaterad'],
  via: ['Wiens flygplats', 'https://www.viennaairport.com/', 'notis 28 nov 2026'],
  wvw: ['Wikivoyage: Wien', 'https://en.wikivoyage.org/wiki/Vienna', 'priser från 1 jan 2026'],
  win: ['Wien.info: vinkrogar', 'https://www.wien.info/en/dine-drink/wine', LAST],
  wli: ['Wiener Linien', 'https://www.wienerlinien.at', LAST],
  wrw: ['Wikipedia: Rapid Wien', 'https://en.wikipedia.org/wiki/SK_Rapid_Wien', LAST],
  wpa: ['Wikipedia: Panenka', 'https://en.wikipedia.org/wiki/Anton%C3%ADn_Panenka', LAST],
  lri: ['LiberoGuide: Riga', 'https://liberoguide.com/riga/', 'odaterad'],
  enr: ['Europe Nightlife: hantverksöl i Riga', 'https://europenightlife.com/latvia/riga/best-craft-beer-in-riga', '28 jun 2026, sponsrad'],
  ehr: ['Everybody Hates a Tourist: öl i Riga', 'https://everybodyhatesatourist.net/craft-beer-in-riga-latvia/', '4 mar 2024'],
  miit: ['In Your Pocket: MiiT', 'https://www.inyourpocket.com/riga/miit_111651v', 'läst 24 dec 2026'],
  rgv: ['Restaurant Guru: Veronika', 'https://de.restaurantguru.com/Veronika-Riga', 'läst 24 dec 2026'],
  wvg: ['Wikivoyage: Riga', 'https://en.wikivoyage.org/wiki/Riga', LAST],
  wrm: ['Wikipedia: Centralmarknaden i Riga', 'https://en.wikipedia.org/wiki/Riga_Central_Market', LAST],
  wrf: ['Wikipedia: RFS', 'https://en.wikipedia.org/wiki/FK_RFS', LAST],
  wls: ['Wikipedia: LNK Sporta Parks', 'https://en.wikipedia.org/wiki/LNK_Sporta_Parks', '30 aug 2026'],
  wdg: ['Wikipedia: Daugava-stadion', 'https://en.wikipedia.org/wiki/Daugava_Stadium_(Riga)', '17 dec 2026'],
  wsl: ['Wikipedia: Svenska Livland', 'https://en.wikipedia.org/wiki/Swedish_Livonia', LAST],
  wta: ['Wikipedia: Tallink', 'https://en.wikipedia.org/wiki/Tallink', '9 dec 2026'],
  lmo: ['LiberoGuide: Mostar', 'https://liberoguide.com/mostar/', 'odaterad'],
  lzr: ['LiberoGuide: Zrinjski', 'https://liberoguide.com/zrinjski-mostar/', 'odaterad'],
  wvm: ['Wikivoyage: Mostar', 'https://en.wikivoyage.org/wiki/Mostar', LAST],
  s61: ['Seat61: Sarajevo–Mostar', 'https://www.seat61.com/trains-and-routes/sarajevo-to-mostar-by-train.htm', LAST],
  wsm: ['Wikipedia: Stari Most', 'https://en.wikipedia.org/wiki/Stari_Most', LAST],
  wzr: ['Wikipedia: Zrinjski', 'https://en.wikipedia.org/wiki/H%C5%A0K_Zrinjski_Mostar', LAST],
  wro: ['Wikipedia: Rođeni', 'https://en.wikipedia.org/wiki/Stadion_Ro%C4%91eni', '24 okt 2026'],
  wit: ['Wikipedia: Intertotocupen 2000', 'https://en.wikipedia.org/wiki/2000_UEFA_Intertoto_Cup', LAST],
  wvj: ['Wikivoyage: Banja Luka', 'https://en.wikivoyage.org/wiki/Banja_Luka', LAST],
  wbn: ['Wikipedia: Banja Lukas flygplats', 'https://en.wikipedia.org/wiki/Banja_Luka_International_Airport', '16 dec 2026'],
  iyk: ['In Your Pocket: Poslednja šansa', 'https://www.inyourpocket.com/bosnia-herzegovina/banja-luka/venues/kafana-poslednja-sansa', 'odaterad'],
  iym: ['In Your Pocket: Kod Muje', 'https://www.inyourpocket.com/bosnia-herzegovina/banja-luka/venues/kod-muje', 'odaterad'],
  rgb: ['Restaurant Guru: Banja Luka', 'https://restaurantguru.com/Banja-Luka', LAST],
  wfb: ['Wikipedia: Borac', 'https://en.wikipedia.org/wiki/FK_Borac_Banja_Luka', LAST],
  wbs: ['Wikipedia: Gradski stadion', 'https://en.wikipedia.org/wiki/Banja_Luka_City_Stadium', '25 okt 2026'],
  lcj: ['LiberoGuide: Celje', 'https://liberoguide.com/celje/', 'odaterad'],
  bfo: ['Ölfontänen i Žalec', 'https://www.beerfountain.eu/', LAST],
  vce: ['Visit Celje', 'https://www.visitcelje.eu/', LAST],
  wce: ['Wikipedia: NK Celje', 'https://en.wikipedia.org/wiki/NK_Celje', LAST],
  wzd: ["Wikipedia: Stadion Z'dežele", 'https://en.wikipedia.org/wiki/Stadion_Z%27de%C5%BEele', '8 sep 2026'],
  wco: ['Wikipedia: grevarna av Celje', 'https://en.wikipedia.org/wiki/Counts_of_Celje', '14 maj 2026'],
  wla: ['Wikipedia: Laško', 'https://en.wikipedia.org/wiki/La%C5%A1ko_Brewery', '22 jun 2026']
});

Object.assign(GUIDES, {
  reykjavik: {
    city: 'Reykjavík', club: 'vikingur', land: 'Island', sky: ['#cfe3f2', '#6f9fc6'], ink: '#14263d', mid: '#2f5478',
    lead: 'Ljust nästan hela dygnet, varma bad utomhus och en arena där du hör vad spelarna säger.',
    first: KVAL1,
    route: [
      ARN,
      ['Flyg till Keflavík (KEF)', 'Direktflyg från Arlanda med Icelandair, enligt linjelistan i december 2026.', 't004'],
      ['Flybus till BSÍ', 'Ungefär 45 minuter. En enkel resa stod till 3 999 kronor (isländska) när vi kollade i december.', 'fly'],
      ['Vidare till Víkin', 'Arenan ligger på Traðarland 1 i dalen Fossvogsdalur, sydost om centrum. Vi har inte hittat någon säker busslinje, så sök i Strætós reseplanerare.', 'vik'],
      ['Bortasektionen', 'Vi har inte hittat vilken sektion som gäller. Enligt Uefas regler för 2026/27 ska bortafansen få minst 5 procent av platserna, om klubbarna inte kommer överens om färre.', 't002']
    ],
    pick: ['Skúli Craft Bar', 'Hantverksöl mitt i gamla stan, och happy hour hela eftermiddagen. Det behövs med de här priserna.', 'gvn'],
    pubs: [
      ['Skúli Craft Bar', 'Aðalstræti 9', 'Hantverksölbar. Happy hour 12–19.', 'stan craft', '1 100 ISK på happy hour', 'gvn'],
      ['Bjarni Fel', 'Austurstræti 20', 'Sportbar med gamla isländska idrottsbilder på väggarna och projektor på bakgården vid stora matcher.', 'stan tv', '', 'lrk'],
      ['The Dubliner', 'Naustin 1', 'Storbildsskärm vid stora matcher. Happy hour 12–21, längst i listan.', 'stan tv billigt', '1 000 ISK på happy hour', 'lrk gvn'],
      ['Litli Dubliner', 'Frakkastígur 9', 'Lillebror med samma happy hour, 12–21.', 'stan billigt', '1 000 ISK på happy hour', 'gvn'],
      ['Celtic Cross', 'Hverfisgata 26', 'Pub för inflyttade, med skärmarna vända mot bardisken.', 'stan tv', '', 'lrk'],
      ['The Irishman', 'Klapparstígur 27', 'Happy hour 12–19.', 'stan', '1 100 ISK på happy hour', 'gvn'],
      ['Glaumbar', 'Tryggvagata 18', 'Stora skärmar och relativt billig öl. Blir dansgolv sent.', 'stan tv billigt', '', 'lrk'],
      ['Ellý', 'Laugavegur 12', 'Happy hour 12–20 på stans huvudgata.', 'stan', '1 200 ISK på happy hour', 'gvn']
    ],
    match: [
      ['En liten arena', 'Víkin tar runt 2 000. Räkna med få bortabiljetter och var snabb när de släpps.', 't034'],
      ['Kan flyttas', 'Större landskamper spelas på Laugardalsvöllur, öster om centrum. Kolla spelplatsen innan du bokar hotell.', 'lrk'],
      ['Ladda upp i stan', 'Vi har inte hittat någon pub vid Víkin. Drick i centrum och åk sedan ut.', '']
    ],
    food: [
      ['Bæjarins Beztu Pylsur', 'Tryggvagata 1', 'Islands mest kända korv, på lamm, nöt och gris. 820 ISK.', 'tor'],
      ['Vegetarisk kjötsúpa', 'Vagnar vid Hallgrímskirkja och sjön Tjörnin', 'Den isländska köttsoppan finns i en variant utan kött.', 'wvr'],
      ['Skyr', 'Varje matbutik', 'Syrad mjölkprodukt med mycket protein, vardagsmat på Island. Bra frukost.', 't035']
    ],
    see: [
      ['Laugardalslaug', 'Stort utebad med varmt vatten, 1 380 ISK enligt en odaterad uppgift. Duscha naken före badet, det är regel på Island.', 'wvr'],
      ['Hallgrímskirkja', 'Fri entré till kyrkan. Tornet kostar 1 500 ISK.', 'tor'],
      ['KR-völlur', 'Rivalens arena från 1951. Buss 13 och 15 stannar vid KR.', 'lkr']
    ],
    warn: [
      ['20 år för alkohol', 'Ta med legitimation, särskilt om du ser ut att vara under 25.', 'vrk'],
      ['Jämna pengar på bussen', 'Kontanter tas emot men du får ingen växel. Blippa kortet i stället.', 'lrk'],
      ['Priserna', 'En stor öl kostar runt 140 kronor i snitt. Planera kvällen efter happy hour.', 'nb']
    ],
    prices: [['Enkelbiljett med kort', '690 ISK'], ['Ungdom 12–17 och 67+', '345 ISK'], ['Flybus enkel', '3 999 ISK'], ['Utebad', 'ca 1 380 ISK']], pricesS: 'str fly wvr',
    phrases: [['En öl, tack', 'Einn bjór, takk'], ['Skål', 'Skál'], ['Tack', 'Takk'], ['Heja Sirius!', 'Áfram, Sirius!']],
    pack: ['Pass eller nationellt id-kort', 'Badkläder', 'Vindtät jacka', 'Sovmask'],
    stories: ['bjordagen', 'malmo-vikingur']
  },
  lugano: {
    city: 'Lugano', club: 'lugano', land: 'Schweiz', sky: ['#bfe6ee', '#3fa7bf'], ink: '#0f3340', mid: '#1f6a78',
    lead: 'Palmer, bergbana och italiensk lunch före match på en arena som öppnade i år.',
    first: KVAL2('Lugano'),
    route: [
      ARN,
      ['Flyg till Milano (MXP) eller Zürich (ZRH)', 'Direktflyg finns troligen till båda. Från Zürich går tåget till Lugano på ungefär två timmar.', 'wvl'],
      ['Buss från Malpensa', 'Tio till tolv turer om dagen till Lugano. 1 timme och 20 minuter, 25 euro enkel och 40 tur och retur enligt en odaterad uppgift.', 'llu'],
      ['Buss 4 eller 6 till AIL Arena', 'Från järnvägsstationen. Linje 6 passerar arenan. Har du matchbiljett åker du gratis kollektivt i hela Ticino under matchdagen.', 'gta fcl'],
      ['Bortasektionen', 'Sektor E, med egen ingång.', 'fcl']
    ],
    pick: ['Trinity Irish Pub', 'Stor pub i en villa vid vattnet, med många skärmar. Det säkraste stället en matchkväll.', 'llu'],
    pubs: [
      ['Trinity Irish Pub', 'Villa vid kanalen nära sjön', 'Stor, livlig och full av tv-apparater.', 'stan tv', '', 'llu'],
      ['Olimpia', 'Piazza della Riforma', 'Kafé och restaurang sedan 1845, med minnen av mästarlaget 1938 och sjöutsikt.', 'stan mat', '', 'llu'],
      ['Bar Vela', 'Strandpromenaden', 'Lokalt ställe med sport på tv och rimliga priser. Stänger tidigt.', 'stan tv billigt', '', 'llu'],
      ['Seven', 'Strandpromenaden', 'Lounge med terrass mot sjön.', 'stan', '', 'llu'],
      ['Pub Number One', 'Bankkvarteren', 'Carlsberg och storbild, nära en hållplats för bussen till arenan.', 'stan tv', '', 'llu'],
      ['Bar Bananas', 'Vid bergbanans station', 'Fotbollssnack och Gazzetta på bordet.', 'stan', '', 'llu'],
      ['Oops', 'Via Maderno 24', 'Kvällsbar i centrum.', 'stan', '', 'wvl']
    ],
    match: [
      ['Helt ny arena', 'AIL Arena invigdes i maj 2026. Äldre guider beskriver den gamla.', 'fcl'],
      ['Bara kort', 'Inga kontanter inne på arenan. Kort, mobil eller Twint fungerar.', 'fcl'],
      ['Liten väska', 'Högst 25 × 25 × 25 centimeter. Ryggsäckar kan nekas.', 'fcl'],
      ['Grindarna öppnar 90 minuter före', 'Du släpps in till och med 45 minuter efter avspark.', 'fcl'],
      ['Gratis matchbuss', 'Går från centrum 60 minuter före avspark, enligt klubbens upplägg hösten 2026.', 'gta']
    ],
    food: [
      ['Grotto', 'I byarna runt sjön', 'Ticinos enkla stenkrogar med bord utomhus. Polenta och risotto passar vegetarianer. Turistbyrån listar bland annat Grotto Descanso i Gandria.', 'lrg'],
      ['Manora', 'Piazza Dante 2', 'Självservering i varuhuset. Mat från 12 franc 2017, räkna med mer nu.', 'wvl'],
      ['Pizzeria Resega', 'Via Sanvico 1', 'Familjekrog med vedugn.', 'lfl']
    ],
    see: [
      ['Monte Brè', 'Bergbana från Cassarate, 25 franc tur och retur.', 'wvl'],
      ['Monte San Salvatore', 'Bergbana från Paradiso, 30 franc tur och retur. Öppet till 23 mitt i sommaren.', 'wvl'],
      ["Campione d'Italia", 'En bit Italien som ligger helt inne i Schweiz, med eget kasino vid sjön.', 'wci']
    ],
    warn: [
      ['Ta inte bilen', 'Parkeringen räcker inte, och klubben ber alla åka kollektivt.', 'gta'],
      ['Schweiziska priser', 'En stor öl kostar runt hundralappen. Handla i matbutik före bergbanan.', 'nb']
    ],
    prices: [['Enkelbiljett, 1 zon', '2,80 CHF'], ['Enkelbiljett, 2 zoner', '5,60 CHF'], ['Dagskort, 1 zon', '5,60 CHF'], ['Med hotellnatt', 'Gratis kollektivt']], pricesS: 'arc lrt',
    phrases: [['En öl, tack', 'Una birra, per favore'], ['Skål', 'Salute'], ['Tack', 'Grazie'], ['Heja Sirius!', 'Forza, Sirius!']],
    pack: ['Pass eller nationellt id-kort', 'Bankkort', 'Badkläder', 'Adapter till vägguttaget'],
    stories: ['carrasco', 'enklav']
  },
  craiova: {
    city: 'Craiova', club: 'craiova', land: 'Rumänien', sky: ['#ffe0a3', '#f0a24a'], ink: '#1d2a4d', mid: '#33508c',
    lead: 'Billig öl på gågatan och en stor arena tio minuters promenad bort.',
    first: KVAL1,
    route: [
      ARN,
      ['Flyg till Bukarest (OTP)', 'Direktflyg finns troligen. Wizz Air flyger också till Craiova från flera städer i Europa, men ingen svensk linje står i listan.', 'wcr'],
      ['Tåg Bukarest–Craiova', 'Ungefär tre timmar och en kvart. Många avgångar om dagen, runt 12 euro.', 'wvc'],
      ['Gå till arenan', 'Ion Oblemenco ligger på Bulevardul Știrbei Vodă 36, ungefär en kilometer väster om centrum.', 'wio wvc'],
      ['Bortasektionen', 'Vi har inte hittat vilken sektion som gäller. Enligt Uefas regler för 2026/27 ska bortafansen få minst 5 procent av platserna, om klubbarna inte kommer överens om färre.', 't002']
    ],
    pick: ['Biergarten Craiova', 'Stans första ölträdgård, mitt i gamla stan och öppen till ett på natten. Härifrån går du till arenan.', 'zsb'],
    pubs: [
      ['Biergarten Craiova', 'Strada Frații Buzești 18', 'Ölträdgård i gamla stan. Öppet från 14 på vardagar och 12 på helgen.', 'stan', '', 'zsb'],
      ['Curtea Berarilor', 'Strada Traian Demetrescu 12', 'Tanköl direkt från tappen.', 'stan mat', '', 'zsn'],
      ['ACSA', 'Strada Traian Demetrescu 2', 'Bar och pub på samma gata.', 'stan', '', 'zsn'],
      ['Snobi English Pub', 'Strada Unirii 169', 'Engelsk pub på stans långa huvudgata. Kolla att den har öppet.', 'stan', '', 'rgc'],
      ['Play Sports Bar', 'Strada Henry Ford 12', 'Sportbar och restaurang. 50–130 lei per person för mat och dryck.', 'tv mat', '', 'rgc'],
      ['The Temple Bar', 'Strada Brazda lui Novac 77B', 'Irländsk pub en bit från centrum.', 'mat', '', 'rgc'],
      ['Star Pub', 'Strada Panait Moșoiu 5', 'Vid Prefekturtorget. 40–120 lei per person.', 'stan mat', '', 'rgc'],
      ['Comitet Music Bar', 'Strada Mihail Kogălniceanu 21', 'Musikbar för kvällen efter matchen.', 'stan', '', 'zsn']
    ],
    match: [
      ['Stor arena', 'Knappt 31 000 platser, alla sittande. Öppnade i november 2017.', 'wio'],
      ['Det finns två Craiova', 'Vi möter Universitatea. Köp inte halsduk med FC U om du vill ha vänner för kvällen.', 'whc'],
      ['Biljetter och väskor', 'Vi har inte hittat något besked från hemmaklubben. Enligt Uefas regler för 2026/27 säljer bortaklubben sina biljetter, och de får kosta högst 50 euro. I Conference League är taket 20 euro.', 't002 t150']
    ],
    food: [
      ['Craft', 'Strada Eugeniu Carada 12', 'Medelhavskök i centrum, med vegetariska rätter enligt listningen.', 'wvc rgc'],
      ['Mămăligă cu brânză', 'Rumänska krogar', 'Majsgröt med ost och gräddfil. Vegetariskt.', 't036'],
      ['Mici', 'Grillar och krogar', 'Små kryddiga köttfärskorvar med senap.', 't037']
    ],
    see: [
      ['Nicolae Romanescu-parken', 'En av stans stoltheter, ungefär 90 hektar och öppen sedan 1903.', 'wvc'],
      ['Konstmuseet', 'Calea Unirii 15. Har ett eget rum med Brâncuși.', 'wvc'],
      ['Olteniens museum', 'Strada Popa Șapcă 8.', 'wvc']
    ],
    warn: [
      ['Lösa hundar', 'Kan vara aggressiva. Håll avstånd.', 'wvc'],
      ['Sent på natten', 'Ta en taxi via app hem, även i centrum.', 'wvc']
    ],
    prices: [['Tåg från Bukarest', 'ca 12 €'], ['Taxi per kilometer', 'ca 2,30 lei (odaterad)']], pricesS: 'wvc',
    phrases: [['En öl, tack', 'O bere, vă rog'], ['Skål', 'Noroc'], ['Tack', 'Mulțumesc'], ['Heja Sirius!', 'Hai, Sirius!']],
    pack: ['Pass eller nationellt id-kort', 'Taxiapp', 'Solskydd', 'Vattenflaska'],
    stories: ['atvidaberg', 'tva-craiova']
  },
  bern: {
    city: 'Bern', club: 'young-boys', land: 'Schweiz', sky: ['#ffe9a6', '#f2b93a'], ink: '#2b2212', mid: '#6a5220',
    lead: 'Bada i floden, drick öl i en spårvagnshall och ta tåget fem minuter till arenan.',
    first: KVAL2('Bern'),
    route: [
      ARN,
      ['Flyg till Zürich (ZRH)', 'Direktflyg från Arlanda med SAS och Swiss, enligt linjelistan i december 2026.', 't004'],
      ['Direkttåg till Bern', 'Ungefär 1 timme och 25 minuter från flygplatsen.', 'lbe'],
      ['Pendeltåg till Bern Wankdorf', 'S1, S2, S3, S31 eller S44, fem minuter från centralen. Spårvagn 9 tar ungefär tio.', 'lyb'],
      ['Bortasektionen', 'I hörnet längst bort, sektor B12–B15.', 'lyb']
    ],
    pick: ['Altes Tramdepot', 'Eget bryggeri i en gammal spårvagnshall, med trädgård ovanför floden och björnarna.', 'lbe atd'],
    pubs: [
      ['Altes Tramdepot', 'Grosser Muristalden 6', 'Bryggeri och restaurang vid Nydeggbron. Öppet 11–00.30.', 'stan craft mat', '', 'atd lbe'],
      ['GOAL', 'Junkerngasse 1', 'Kallar sig Berns fotbollsbar. Visar ligorna i en källare. Stängt måndagar.', 'stan tv', '', 'goa'],
      ['Eleven', 'Quartierplatz, vid arenan', 'Italienskt vid arenans västra sida, med matcher på skärm.', 'arena tv mat', '', 'lyb'],
      ['Leichtsinn', 'Kornhausplatz 10', 'Två våningar och terrass i centrum. Stängt söndag och måndag.', 'stan mat', '', 'lei lbe'],
      ['Mr Pickwick', 'Wallgasse', 'Engelsk kedjepub nära stationen, van vid fotbollsfolk.', 'stan tv', '', 'lbe'],
      ['Nelson', 'Spitalgasse', 'Pub i arkaderna, van vid fotbollsfolk.', 'stan tv', '', 'lbe'],
      ['Café Kairo', 'Dammweg 43', 'Kvartersbar i Lorraine, nära badet.', 'stan', '', 'wvb']
    ],
    match: [
      ['Konstgräs', 'Arenan har konstgräs, så svenska lag känner igen sig.', 't038'],
      ['Biljettpriser', '25 franc för bortafans i liga, enligt en odaterad uppgift.', 'lyb'],
      ['Finalklockan', 'Klockan från den gamla arenan står kvar utanför och visar Ungern 2, Tyskland 3.', 'lbe'],
      ['Museet', 'YB-museet kostar 5 franc och brukar ha öppet på matchlördagar.', 'lyb']
    ],
    food: [
      ['Zunft zu Webern', 'Gerechtigkeitsgasse 68', 'Schweiziskt i gamla stan med flera vegetariska val. 14–24 franc 2021.', 'wvb'],
      ['Café Fédéral', 'Bärenplatz 31', 'Mitt emot parlamentet. Har vegetariska rätter.', 'wvb'],
      ['Rösti', 'De flesta traditionella krogar', 'Stekt riven potatis. Ost och ägg är vanliga tillbehör, men fråga efter bacon.', 't039']
    ],
    see: [
      ['Bada i Aare', 'Gå uppströms från Marzilibadet och flyt tillbaka. Badet är gratis. Bara för vana simmare, strömmen är stark och kall.', 'wvb'],
      ['Zytglogge', 'Klocktornet mitt i den medeltida stan.', 'mlb'],
      ['Neufeld', 'FC Berns arena, med en egen kalciobar. Buss 11.', 'lbe']
    ],
    warn: [
      ['Floden är farlig', 'Folk har drunknat. Undvik sträckan runt gamla stan.', 'wvb'],
      ['Priserna', 'En stor öl kostar runt hundralappen.', 'nb']
    ],
    prices: [['Enkelbiljett, 60 minuter', '5,40 CHF'], ['Dagskort Bern', '10,80 CHF'], ['Med hotellnatt i Bern', 'Gratis (Bern Ticket)']], pricesS: 'mlb wvb',
    phrases: [['En öl, tack', 'Ein Bier, bitte'], ['Skål', 'Prost'], ['Tack', 'Merci'], ['Heja Sirius!', 'Hopp, Sirius!']],
    pack: ['Pass eller nationellt id-kort', 'Badkläder och vattentät påse', 'Bankkort', 'Adapter till vägguttaget'],
    stories: ['wankdorf', 'benfica61']
  },
  wien: {
    city: 'Wien', club: 'rapid-wien', land: 'Österrike', sky: ['#e4f0d8', '#8fbf86'], ink: '#14301f', mid: '#2c6b3f',
    lead: 'Vinkrog i backarna, tunnelbana till arenan och en applåd som börjar i minut 75.',
    first: KVAL2('Wien'),
    route: [
      ARN,
      ['Flyg till Wien (VIE)', 'Direktflyg från Arlanda med Austrian och Ryanair, enligt linjelistan i december 2026.', 't004'],
      ['Tåg in till stan', 'Fjärrtågen till Hauptbahnhof går ungefär två gånger i timmen. Snabbtåget CAT är ersatt av buss till Wien Mitte till slutet av oktober 2027. Den går varje kvart och kostar 14,90 euro.', 'wcat wct'],
      ['Tunnelbana U4 till Hütteldorf', 'Gröna linjens ändstation. Ta utgången mot Keißlergasse, så ligger arenan strax till vänster.', 'lrw'],
      ['Bortasektionen', 'Sektor 6–7, i hörnet av norra läktaren.', 'lrw']
    ],
    pick: ['1516 Brewing Company', 'Brygger egen öl mitt i stan och visar fotboll. Två behov, ett bord.', 'lwi'],
    pubs: [
      ['1516 Brewing Company', 'Sydöstra innerstan', 'Egen öl och match på skärm.', 'stan craft tv', '', 'lwi'],
      ["Charlie P's", 'Vid universitetet', 'Tidig med hantverksöl i Wien, och bättre mat än de flesta pubar.', 'stan craft mat', '', 'lwi'],
      ['Pointers', 'Resselgasse, vid Karlsplatz', 'Mest österrikare, burgare och matcher.', 'stan tv mat', '', 'lwi'],
      ['Bockshorn', 'Gränd vid Naglergasse', 'Irländsk pub utan tv. Öppnar 16.', 'stan', '', 'lwi'],
      ['Gasthaus Peschta', 'Vid Hütteldorfs station', 'Gammalt stamställe med inramade Rapidlag på väggen.', 'arena mat', '', 'lrw'],
      ["Stag's Head", 'Keißlergasse, mitt emot arenan', 'Pub med egen husöl och full meny.', 'arena mat', '', 'lrw'],
      ['Stüberl zum Weststadion', 'Deutschordenstraße 16', 'Träpaneler och lagbilder säsong för säsong.', 'arena', '', 'lrw'],
      ['Admiral Sportsbar', 'Wien Hauptbahnhof, övervåningen', 'Stor skärm medan du väntar på tåget.', 'stan tv', '', 'lwi']
    ],
    match: [
      ['Titta på klockan i minut 75', 'Då klappar hela arenan in Rapidviertelstunde, den sista kvarten. Traditionen är över hundra år.', 'wrw'],
      ['Annat namn i Europa', 'Vid internationella matcher heter arenan Weststadion, utan sponsornamn.', 't040'],
      ['Öl med arenakort', 'Halvliter Ottakringer och korv köptes med laddkort enligt en odaterad uppgift. Kolla vad som gäller nu.', 'lrw'],
      ['Rapideum', 'Klubbens museum, 7 euro. Visningarna är på tyska.', 'lrw']
    ],
    food: [
      ['Käsekrainer', 'Korvkioskerna, Würstelstand, i hela stan', 'Korv med ost inuti. Klassikern efter midnatt.', 'wvw'],
      ['Kaiserschmarrn', 'Kaféer och krogar', 'Sönderriven tjock pannkaka med plommon- eller äppelsås. Vegetarisk.', 't041'],
      ['Heuriger', 'Grinzing, Neustift, Nussdorf', 'Vinkrogar med kall buffé. Ostar, röror och årets vin.', 'win']
    ],
    see: [
      ['Wiener Sport-Club', 'Hernalser Hauptstraße 214. Kultklubb på gammal arena, med ölstugan Schweiger intill.', 'lwi'],
      ['Ernst-Happel-Stadion', 'EM-finalen 2008 spelades här, i nöjesparken Pratern.', 'lwi'],
      ['Schönbrunn', 'Kejsarnas sommarslott med stor park. Slottet och parken är världsarv.', 't042']
    ],
    warn: [
      ['Pendeltåget genom stan är avstängt', 'En del av sträckan vid Praterstern är stängd till slutet av oktober 2027. S7 från flygplatsen går bara till St. Marx.', 'wcat'],
      ['Ät inte i tunnelbanan', 'Det kostar 50 euro.', 'wli']
    ],
    prices: [['Enkelbiljett, digital', '3,00 €'], ['Enkelbiljett', '3,20 €'], ['24 timmar, digital', '9,70 €'], ['Nya priser', 'från 1 jan 2027']], pricesS: 'wvw wli',
    phrases: [['En stor öl, tack', 'Ein Krügerl, bitte'], ['Skål', 'Prost'], ['Tack', 'Danke'], ['Heja Sirius!', "Auf geht's, Sirius!"]],
    pack: ['Pass eller nationellt id-kort', 'WienMobil-appen', 'Badkläder', 'Kontanter till vinkrogen'],
    stories: ['panenka', 'schalke', 'rapid-celtic']
  },
  riga: {
    city: 'Riga', club: 'rfs', land: 'Lettland', sky: ['#f7d9c4', '#d98f78'], ink: '#33222e', mid: '#7a4658',
    lead: 'Hantverksöl för en femtiolapp, marknad i zeppelinarnas hangarer och en timmes flyg.',
    first: KVAL1,
    route: [
      ARN,
      ['Flyg till Riga (RIX)', 'Direktflyg finns troligen. Ungefär en timme i luften. Färjan från Stockholm lades ner 2020.', 'wta'],
      ['Buss 22 till centrum', 'Var 15–20:e minut. Ungefär 40 minuter till stationen. 1,81 euro med kort ombord.', 'lri wvg'],
      ['Vilken arena?', 'RFS spelar på lilla LNK Sporta Parks, dit buss 12 går. Europamatcherna har spelats på Daugava-stadion, två kilometer öster om centrum.', 'wls wdg lri'],
      ['Bortasektionen', 'Vi har inte hittat vilken sektion som gäller. Enligt Uefas regler för 2026/27 ska bortafansen få minst 5 procent av platserna, om klubbarna inte kommer överens om färre.', 't002']
    ],
    pick: ['Labietis', 'Bryggeriet som gör öl på örter, bär och gamla lettiska recept. Beställ fyra små glas.', 'enr ehr'],
    pubs: [
      ['Labietis', 'Aristida Briāna iela 9a', 'Bryggeribar norr om gamla stan. Finns även vid Centralmarknaden.', 'stan craft', '5,50–8 €, prova fyra för 9–12 €', 'enr ehr'],
      ['Folkklubs Ala Pagrabs', 'Peldu iela 19', 'Källare i gamla stan med lettisk öl, mat och livemusik.', 'stan craft mat', '4–6 €', 'enr ehr'],
      ['Two More Beers', 'Kalēju iela 9/11', 'Litet och ölnördigt i gamla stan.', 'stan craft', '4–7 €', 'enr'],
      ['Miezis & Kompānija', '13. janvāra iela 21', 'Hantverksöl nära stationen.', 'stan craft', '', 'ehr'],
      ['Kiwi Sports Pub', 'Skārņu iela, vid Petrikyrkan', 'Flaggor, skärmar och terrass.', 'stan tv', '', 'lri'],
      ['The Thirsty Bulldog', 'Vecpilsētas iela', 'All sport på skärm och lettisk öl på kran.', 'stan tv', '', 'lri'],
      ["O'Paps", 'Hörnet av Laipu iela', 'Mycket sport på tv. Öppet till två, fyra på lördagar.', 'stan tv', '', 'lri'],
      ['Nurme', 'Vagonu iela 21', 'Bryggeribar öster om stationen. Öppet torsdag till lördag.', 'craft', '7–9 €', 'enr']
    ],
    match: [
      ['Kolla spelplatsen', 'LNK Sporta Parks uppfyllde inte Uefas krav för ligafasen 2024. Hemmamatcherna flyttades då till Daugava-stadion.', 'wdg'],
      ['Liten hemmaplan', 'Mellan 1 700 och 2 300 platser, beroende på källa.', 'wls wrf'],
      ['Biljetter', 'Vi har inte hittat något besked från hemmaklubben. Enligt Uefas regler för 2026/27 säljer bortaklubben sina biljetter, och de får kosta högst 50 euro. I Conference League är taket 20 euro.', 't002 t150']
    ],
    food: [
      ['Lido', 'Flera restauranger i stan', 'Lettisk husmanskost på bricka till bra pris. Potatisplättar och sallader finns alltid.', 'wvg'],
      ['MiiT Coffee', 'Lāčplēša iela 10', 'Vegetariskt och veganskt kafé norr om gamla stan. Lunch på vardagar.', 'miit'],
      ['Café Veronika', 'Ganību dambis 18c', 'Lunchbistro för 5–10 euro. Öppet vardagar 11–16, stängt på helgen.', 'rgv']
    ],
    see: [
      ['Centralmarknaden', 'Fem hallar byggda av tyska zeppelinhangarer från första världskriget. Över 3 000 stånd.', 'wrm'],
      ['Jugendkvarteren', 'Alberta iela och gatorna runt om. Titta uppåt.', 't043 t044'],
      ['Daugava-stadion', 'Öppnade 1927 och har kvar sina sovjetiska strålkastartorn.', 'lri']
    ],
    warn: [
      ['Barfällan', 'Följ aldrig med en främling till en bar i gamla stan. Notan kan bli 100 euro och en vakt står i dörren.', 'wvg'],
      ['Taxi från flygplatsen', 'Köp en fastprisbiljett i ankomsthallen. Den kostade 33,50 euro.', 'lri']
    ],
    prices: [['90 minuter', '1,50 €'], ['24 timmar', '5 €'], ['3 dagar', '8 €'], ['Kort ombord', '1,81 €']], pricesS: 'wvg',
    phrases: [['En öl, tack', 'Vienu alu, lūdzu'], ['Skål', 'Priekā'], ['Tack', 'Paldies'], ['Heja Sirius!', 'Sarauj, Sirius!']],
    pack: ['Pass eller nationellt id-kort', 'Bolt-appen', 'Tom väska till marknaden', 'Regnjacka'],
    stories: ['ajax-riga', 'svenska-riga']
  },
  mostar: {
    city: 'Mostar', club: 'zrinjski', land: 'Bosnien och Hercegovina', sky: ['#bfe8dc', '#4db39b'], ink: '#23332f', mid: '#4c6f63',
    lead: 'Hoppa inte från bron, men ta en öl och se andra göra det.',
    first: KVAL1,
    route: [
      ARN,
      ['Flyg till Sarajevo (SJJ) eller Split (SPU)', 'Ryanair lägger ner linjen till Sarajevo sommaren 2027. Norwegian står på flygplatsens lista för sommaren, men kontrollera. Till Split finns direktflyg en del av året.', 't139 t145 t045'],
      ['Tåg Sarajevo–Mostar', 'Två tåg om dagen, till exempel 07.15 och 16.46. Knappt två timmar genom bergen för 14 mark.', 's61'],
      ['Eller buss från Split', 'Runt fyra timmar. Cirka 17 euro.', 'lmo wvm'],
      ['Gå till arenan', 'En kvart till tjugo minuter från floden, på västra sidan. Taxi kostar ungefär 8 mark.', 'lzr'],
      ['Bortasektionen', 'Västra läktaren, inhuggen i berget. 300–400 platser vid större Europamatcher.', 'lzr']
    ],
    pick: ['Black Dog Pub', 'Terrass och fatöl i gamla stan, ibland med band. Öppnar 16.', 'wvm'],
    pubs: [
      ['Black Dog Pub', 'Jusovina 5, gamla stan', 'Öppet 16 till midnatt. Fatöl och ibland livemusik.', 'stan craft billigt', '3–5 mark', 'wvm'],
      ["Shankly's Pub", 'Ante Starčevića, västra sidan', 'Liverpoolpub som visar matcherna.', 'stan tv', '', 'lmo'],
      ['Pub Beer ti&ja', 'Kneza Višeslava, västra sidan', 'Litet, bra ölutbud och hygglig barmat.', 'stan tv mat', '', 'lmo'],
      ['Forza', 'Braće Fejića, östra sidan', 'Match på skärm under gamla Veležbilder.', 'stan tv', '', 'lmo'],
      ['Craft Beer Garden', 'Gojka Vukovića 4', 'Ölträdgård utan tv-brus.', 'stan craft', '', 'lmo'],
      ['Tećo', 'Stjepana Radića, norr om arenan', 'Terrass över norra kortsidan med lokal hantverksöl på flaska.', 'arena craft', '', 'lzr'],
      ['Mali Puž', 'Stjepana Radića', 'Kvartersbar med tv nära arenan.', 'arena tv', '', 'lzr'],
      ['Charlie Bar & Snack', 'Kralja Petra Krešimira IV 31', 'Närmast arenan. Mest kaffe, men öl före match går bra.', 'arena', '', 'lzr']
    ],
    match: [
      ['Biljett på plats', 'Fem mark och bara kontanter i ligan. Räkna med mer i Europa.', 'lzr'],
      ['Hemmaklacken', 'Ultras Mostar står på östra läktaren.', 'wzr'],
      ['Klubbshoppen', 'Hörnet av Kralja Tvrtka och Brune Bušića. Måndag till lördag 9–21.', 'lzr']
    ],
    food: [
      ['Tima-Irma', 'Onešćukova, gamla stan', 'Ćevapi i bröd för 6 mark 2023.', 'wvm'],
      ['Burek och pita', 'Bagerier i hela stan', 'Be om sirnica, med ost, eller krompiruša, med potatis. Båda är vegetariska.', 't046'],
      ['Café de Alma', 'Rade Bitange', 'Bosniskt kaffe för 2 mark, med genomgång av hur man dricker det.', 'wvm']
    ],
    see: [
      ['Stari Most', 'Bron från 1566, sprängd 1993 och återuppbyggd 2004. Den årliga hopptävlingen brukar vara i slutet av juli.', 'wsm'],
      ['Rođeni i Vrapčići', 'Velež hemmaplan i utkanten, sedan de blev av med den gamla arenan.', 'wro'],
      ['Karađoz-begs moské', 'Från 1557. Inträde 3 mark.', 'wvm']
    ],
    warn: [
      ['Delad stad', 'Zrinjski är den kroatiska sidans klubb och Velež den bosniakiska. Bär inte Zrinjskis eller Kroatiens tröja på östra sidan.', 'lzr'],
      ['Ficktjuvar', 'Håll koll i trängseln på bron.', 'wvm'],
      ['Värmen', 'Normalt 33 grader på dagen i juli, och över 40 händer. Landets värmerekord, 46,2 grader, är härifrån.', 't047']
    ],
    prices: [['Tåg från Sarajevo', '14,10 mark'], ['Lokalbuss', '1,50 mark'], ['Kurs', '1 € = 1,96 mark']], pricesS: 's61 lmo wvm',
    phrases: [['En öl, tack', 'Jedno pivo, molim'], ['Skål', 'Živjeli'], ['Tack', 'Hvala'], ['Heja Sirius!', 'Ajmo, Sirius!']],
    pack: ['Pass', 'Kontanter i konvertibla mark', 'Keps och solskydd', 'Badkläder'],
    stories: ['bron', 'noll-tre', 'forbjuden', 'frolunda']
  },
  banjaluka: {
    city: 'Banja Luka', club: 'borac', land: 'Bosnien och Hercegovina', sky: ['#d6e6c3', '#86b072'], ink: '#23301d', mid: '#4a6b3a',
    lead: 'Båttur på Vrbas, fyrkantiga ćevapi och ett lag som vann cupen från andradivisionen.',
    first: KVAL1,
    route: [
      ARN,
      ['Flyg till Banja Luka (BNX)', 'Ryanair står med linjer från både Arlanda och Landvetter. De kan ändras till sommaren, så kontrollera först.', 'wbn'],
      ['Minibuss in till stan', 'Smiljić kör till gamla busstationen på 30–40 minuter för 10 mark. Boka i förväg.', 'wvj'],
      ['Gå till arenan', 'Gradski stadion ligger ungefär en kilometer nordost om centrum.', 'wvj'],
      ['Bortasektionen', 'Arenan har en egen sektion för bortafans.', 'wbs']
    ],
    pick: ['MCB, The Master Craft Brewery', 'Hantverksöl och mexikansk mat. Bäst om du vill ha något annat än stans egen Nektar.', 'wvj rgb'],
    pubs: [
      ['MCB, The Master Craft Brewery', 'Bulevar vojvode Stepe Stepanovića 44', 'Hantverksöl och mexikansk mat.', 'stan craft mat', '', 'wvj rgb'],
      ['Mac Tire Pub', 'Centrum', 'Irländsk pub med höga betyg. Adressen saknas i vår källa.', 'stan', '', 'rgb'],
      ['Demofest klub', 'Patre 5, vid fästningen', 'Konserter och normala priser.', 'stan', '', 'wvj'],
      ['Kafana Poslednja šansa', 'Slatinska 4', 'Kafana med dans och livemusik. Öppet torsdag till lördag från 21.', 'stan', '', 'iyk'],
      ['Boom Boom Room', 'Veselina Masleše 15–17', 'Klubb med elektronisk musik, onsdag till lördag.', 'stan', '', 'wvj'],
      ['Gospodska', 'Gågatan i centrum', 'Kafé efter kafé längs stans huvudstråk.', 'stan', '', 'wvj']
    ],
    match: [
      ['Lešinari', 'Klacken bildades 1987 och är en av landets äldsta.', 'wfb'],
      ['Drygt 10 000 platser', 'Arenan öppnade 1937 och har strålkastare sedan 1973.', 'wbs'],
      ['Biljetter', 'Vi har inte hittat något besked från hemmaklubben. Enligt Uefas regler för 2026/27 säljer bortaklubben sina biljetter, och de får kosta högst 50 euro. I Conference League är taket 20 euro.', 't002 t150']
    ],
    food: [
      ['Kod Muje', 'Nikole Pašića 23', 'Banjalučki ćevap, som sitter ihop i fyrkanter. Flera adresser i stan.', 'iym wvj'],
      ['Kazamat', 'Adress saknas i vår källa', 'Restaurang med flera vegetariska rätter.', 'wvj'],
      ['Krompiruša och tikvenjača', 'Bagerierna', 'Paj med potatis eller pumpa, oftast helt utan djurprodukter.', 'wvj'],
      ['Trapistost', 'Klostret Mariastern, Slatinska 1', 'Munkarnas ost, känd i hela gamla Jugoslavien.', 'wvj']
    ],
    see: [
      ['Dajak på Vrbas', 'Stans egen långa träbåt som stakas fram. Tur för 20 mark, eller 30 för tre personer.', 'wvj'],
      ['Kastel', 'Fästningen vid floden, med rötter i romartiden.', 'wvj'],
      ['Forsränning', 'Vrbas har haft EM i forsränning två gånger. Rafting från Karanovac, 15 kilometer söderut.', 'wvj']
    ],
    warn: [
      ['Prata inte politik', 'Staden är huvudort i Republika Srpska och såren efter kriget är öppna.', 'wvj'],
      ['Svårt att ta sig hit utan flyg', 'Få tåg och krångliga bussar från Zagreb. Räkna med bil eller taxi om flyget försvinner.', 'wvj']
    ],
    prices: [['Stadsbuss', '2,30 mark'], ['Minibuss från flygplatsen', '10 mark'], ['Taxi station–centrum', 'ca 10 mark']], pricesS: 'wvj',
    phrases: [['En öl, tack', 'Jedno pivo, molim'], ['Skål', 'Živjeli'], ['Tack', 'Hvala'], ['Heja Sirius!', 'Ajmo, Sirius!']],
    pack: ['Pass (id-kort räcker inte från Sverige)', 'Kontanter i konvertibla mark', 'Badkläder', 'Myggmedel'],
    stories: ['cupen88', 'skalvet']
  },
  celje: {
    city: 'Celje', club: 'celje', land: 'Slovenien', sky: ['#fff0b8', '#f3c64d'], ink: '#1b2c4f', mid: '#34569a',
    lead: 'En medeltida borg, en ölfontän i grannstaden och bryggeriet Laško runt hörnet.',
    first: KVAL1,
    route: [
      ARN,
      ['Flyg till Ljubljana (LJU) eller Zagreb (ZAG)', 'Räkna med byte till Ljubljana. Flygplatsen ligger åtta mil från Celje.', 'lcj'],
      ['Buss och tåg', 'Buss till Ljubljana för 4,10 euro, sedan tåg till Celje på ungefär en och en halv timme för 8–11 euro.', 'lcj'],
      ['Celebus till arenan', 'En euro ombord. Annars tjugo minuters promenad uppför från stationen.', 'lcj'],
      ['Bortasektionen', 'Södra läktaren. Hemmaklacken Celjski grofje står i norr.', 'wzd wce']
    ],
    pick: ['TaMkoUčiri', 'Gömd innergård på andra sidan Slomškov trg, med slovensk hantverksöl.', 'lcj'],
    pubs: [
      ['TaMkoUčiri', 'Vid Slomškov trg', 'Lugn innergård med hantverksöl från Reservoir Dogs.', 'stan craft', '', 'lcj'],
      ['Špital za prjatle', 'Mellan domkyrkan och floden', 'Bra öl, livemusik och folk som gärna ser match ihop.', 'stan tv', '', 'lcj'],
      ['Kavarna IndeX', 'Mariborska ulica', 'Populär sommarterrass som visar matcher vid behov.', 'stan tv', '', 'lcj'],
      ['Branibor Pub', 'Centrum', 'Krog på platsen sedan 1851, med innergård och terrass.', 'stan', '', 'lcj'],
      ['Oaza 2.0', 'Glavni trg', 'Kaffe, böcker och Laško med utsikt över torget.', 'stan', '', 'lcj'],
      ['Ölfontänen i Žalec', 'Savinjska cesta 11, Žalec', 'En fontän på torget där du tappar slovensk öl själv. Säsongen börjar i april 2027. Stänger tidigt vid regn.', 'craft', '', 'bfo']
    ],
    match: [
      ['Drygt 13 000 platser', 'Arenan öppnade 2003. Publikrekordet är 12 512, mot Fiorentina 2025.', 'wzd'],
      ['Ladda upp i centrum', 'Vi har inte hittat någon pub vid arenan.', ''],
      ['Biljetter och väskor', 'Vi har inte hittat något besked från hemmaklubben. Enligt Uefas regler för 2026/27 säljer bortaklubben sina biljetter, och de får kosta högst 50 euro. I Conference League är taket 20 euro.', 't002 t150']
    ],
    food: [
      ['Hotel Evropa', 'Vid stationen', 'Kafé sedan 1873, känt för sina tårtor.', 'lcj'],
      ['Štruklji', 'Slovenska krogar', 'Kokta, ångade eller bakade degrullar med söt eller salt fyllning. Fråga efter ost, valnöt eller dragon.', 't048'],
      ['Kavarna IndeX', 'Mariborska ulica', 'Lunch på terrassen.', 'lcj']
    ],
    see: [
      ['Celjeborgen', 'Sloveniens största medeltida borg, på en kulle över stan.', 'vce'],
      ['Romarnas Celeia', 'Stadsmurar och fresker under dagens gator.', 'vce'],
      ['Laško', 'Bryggeristaden några minuter bort med tåg. Öl har bryggts där sedan 1825.', 'wla']
    ],
    warn: [
      ['Sista bussen från flygplatsen', 'Går en gång i timmen på söndagar. Taxi till Ljubljana kostar runt 45 euro.', 'lcj'],
      ['Fontänen stänger tidigt', 'Kolla öppettiderna för månaden innan du åker till Žalec.', 'bfo']
    ],
    prices: [['Tåg från Ljubljana', '8–11 €'], ['Buss från Ljubljana', '7,50 €'], ['Celebus', '1 €'], ['Flygbuss', '4,10 €']], pricesS: 'lcj',
    phrases: [['En öl, tack', 'Eno pivo, prosim'], ['Skål', 'Na zdravje'], ['Tack', 'Hvala'], ['Heja Sirius!', 'Gremo, Sirius!']],
    pack: ['Pass eller nationellt id-kort', 'Vandringsskor till borgen', 'Kontanter till bussen', 'Regnjacka'],
    stories: ['grevarna', 'fiorentina']
  }
});

Object.assign(STORIES, {
  bjordagen: ['Dagen då ölet blev lagligt', '1989', ['reykjavik'], 'Island förbjöd alkohol 1915. Vinet kom tillbaka, sedan spriten, men stark öl förblev olaglig i över sjuttio år.|Den 1 mars 1989 släpptes den äntligen fri. Dagen firas fortfarande som Bjórdagurinn, öldagen.|Tänk på det när du klagar på priset.', 'wbi', ['malmo-vikingur', 'svenska-riga']],
  'malmo-vikingur': ['Malmö höll på att åka ut', '2022', ['reykjavik'], 'Juli 2022, första kvalomgången till Champions League. Malmö FF vann hemma med 3–2 mot Víkingur Reykjavík och trodde kanske att saken var klar.|Returen slutade 3–3. Malmö gick vidare med 6–5 sammanlagt, med hjärtat i halsgropen.|Ingen underskattar en liten arena på Island två gånger.', 'wcl22', ['malmo', 'atvidaberg']],
  carrasco: ['Lugano slog ut Inter', '1995', ['lugano'], 'Hösten 1995 lottades lilla Lugano mot Inter i Uefacupen. Det blev 1–1 hemma.|På San Siro stod det länge 0–0. Sent i matchen gjorde Edo Carrasco mål, och Schweiz italienskspråkiga hörn hade slagit ut jätten på andra sidan gränsen.', 'wfl lfl', ['inter94', 'enklav']],
  enklav: ['Italien inne i Schweiz', "Campione d'Italia", ['lugano'], "Mitt emot Lugano, på andra sidan sjön, ligger Campione d'Italia. Byn är italiensk men helt omgiven av Schweiz.|Den levde länge på sitt kasino, som gick i konkurs 2018 och öppnade igen 2022. Folk betalar i schweizerfranc och röstar i Italien.", 'wci', ['carrasco', 'forbjuden']],
  atvidaberg: ['Bruksorten som vände', '1974', ['craiova'], 'Den 18 september 1974 vann Universitatea Craiova med 2–1 hemma mot Åtvidaberg i Europacupens första omgång.|I returen på Kopparvallen vann Åtvidaberg med 3–1 och gick vidare. En svensk bruksort hade slagit ut Rumäniens mästare.|Sedan väntade Barcelona.', 'wec74', ['tva-craiova', 'malmo']],
  'tva-craiova': ['Två klubbar, en historia', '1991–', ['craiova'], 'Universitatea Craiova nådde semifinal i Uefacupen 1983 och åkte ut mot Benfica på bortamål. I dag gör två klubbar anspråk på det laget.|Fotbollssektionen lades ner 1991 och en annan förening tog platsen. När klubben startades om 2013 fick stan två lag med nästan samma namn, som slogs i domstol om vem som fick äga minnena.|Fråga inte vilken som är den riktiga om du inte har hela kvällen på dig.', 'whc', ['violett', 'forbjuden']],
  wankdorf: ['Klockan som stannade på 3–2', '1954', ['bern', 'budapest'], 'VM-finalen 1954 i Bern. Ungern hade inte förlorat på fyra år och ledde med 2–0 efter åtta minuter.|Västtyskland vände till 3–2. I Tyskland heter matchen undret i Bern. I Ungern pratar man helst om matchen på Wembley året före.|Klockan från arenan står kvar utanför Wankdorf och visar slutresultatet.', 'wwk lbe', ['sex-tre', 'benfica61']],
  benfica61: ['Finalen som bröt Spaniens svit', '1961', ['bern'], 'Real Madrid hade vunnit de fem första Europacuperna. 1961 var det Barcelonas tur i final, i Bern.|Benfica vann med 3–2 på samma arena där Västtyskland vunnit VM med samma siffror sju år tidigare.', 'wwk', ['wankdorf', 'basel']],
  panenka: ['Mannen bakom straffen', '1981–1985', ['wien'], 'Antonín Panenka chippade in den avgörande straffen i EM-finalen 1976. Sedan dess heter den så, i hela världen.|Fem år senare flyttade han till Rapid Wien, gjorde 63 mål på 127 matcher och vann ligan två gånger. 1985 hoppade han in i Cupvinnarcupfinalen mot Everton.', 'wpa wrw', ['rapid-celtic', 'moti']],
  schalke: ['Tyska mästare från Wien', '1941', ['wien'], 'Efter Anschluss 1938 spelade de österrikiska klubbarna i den tyska ligan. 1941 gick Rapid till final mot Schalke 04, det bästa tyska laget.|Schalke ledde med 3–0. Rapid vann med 4–3.|Vändningar sent i matcher är en hederssak i klubben. Lyssna i minut 75.', 'wrw', ['panenka', 'noll-tre']],
  'rapid-celtic': ['Matchen som spelades tre gånger', '1984', ['wien', 'glasgow'], 'Rapid mötte Celtic i Cupvinnarcupen hösten 1984. Returen i Glasgow blev ett kaos av föremål från läktaren och en lång diskussion om vad som egentligen träffat vem.|Uefa beslutade om en ny match i Manchester. Rapid vann med 1–0 och gick hela vägen till final.|I Glasgow är saken fortfarande inte avslutad.', 'wrw', ['larsson', 'panenka']],
  'ajax-riga': ['En natt mot Ajax', '2025', ['riga'], 'Den 23 januari 2025 tog RFS emot Ajax i Europa League. De lettiska mästarna hade aldrig vunnit på den nivån.|RFS vann med 1–0. Det var första gången ett lettiskt lag vann en match i en av Uefas gruppspel eller ligafaser.', 'wrf', ['fiorentina', 'svenska-riga']],
  'svenska-riga': ['När Riga var svenskt', '1621–1710', ['riga'], 'Gustav II Adolf intog Riga 1621. I nästan nittio år var staden svensk, och den var den näst största i hela riket.|1710 tog Peter den stores ryska armé över. Svenska porten i gamla stans mur finns kvar.|Du åker alltså inte riktigt utomlands.', 'wsl wvg', ['decius', 'grevarna']],
  bron: ['Bron som kom tillbaka', '1566–2004', ['mostar'], 'Stari Most stod klar 1566 och höll i 427 år. Den 9 november 1993 sköts den sönder av kroatiskt artilleri under kriget.|Den byggdes upp igen och invigdes i juli 2004. Unga män hoppar fortfarande från krönet, över tjugo meter ner i den iskalla Neretva.|Det finns en skola för det. Och en årlig tävling.', 'wsm', ['forbjuden', 'maksimir']],
  'noll-tre': ['Från 0–3 till 4–3', '2023', ['mostar'], 'Zrinjski mot AZ Alkmaar, Conference League 2023. Nederländarna ledde med 3–0 i paus och kunde ha gått till bussen.|Zrinjski gjorde fyra mål efter pausen. Zvonimir Kožulj avgjorde.|Det var klubbens första gruppspel i Europa.', 'lzr', ['schalke', 'frolunda']],
  frolunda: ['Frölunda klarade sig på bortamål', '2000', ['mostar'], 'Sommaren 2000 mötte Västra Frölunda Zrinjski i Intertotocupen. Frölunda vann med 1–0 på Ruddalens IP.|I Mostar vann Zrinjski med 2–1, och Frölunda gick vidare på sitt enda bortamål.|Bortamålsregeln finns inte längre. Nu blir det förlängning.', 'wit', ['noll-tre', 'atvidaberg']],
  forbjuden: ['Klubben som var förbjuden i 47 år', '1945–1992', ['mostar'], 'Zrinjski förbjöds 1945 för att ha spelat i den fascistiska kroatiska statens liga under kriget. Under hela Jugoslavientiden hade Mostar bara ett stort lag, Velež.|När landet föll isär startade Zrinjski om 1992 och tog över arenan Bijeli Brijeg. Velež fick flytta till utkanten.|Derbyt mellan dem är ett av Europas mest laddade.', 'wzr lzr', ['bron', 'maksimir']],
  cupen88: ['Cupvinnare från andra divisionen', '1988', ['banjaluka', 'belgrad'], 'Den 11 maj 1988 spelade Borac Banja Luka cupfinal i Belgrad mot Röda stjärnan, inför 25 000 åskådare. Borac låg i andradivisionen.|Senad Lupić gjorde matchens enda mål efter en timme. Inget annat lag från andra divisionen vann någonsin den jugoslaviska cupen.|Tre år senare var Röda stjärnan Europamästare.', 'wfb', ['bari', 'skalvet']],
  skalvet: ['Året då staden föll', '1969', ['banjaluka'], 'Jordbävningen 1969 förstörde stora delar av Banja Luka. Katedralen rasade och byggdes upp i en helt ny form fem år senare.|Moskén Ferhadija, från 1579, klarade sig. Den sprängdes i stället under kriget 1993, och har sedan dess byggts upp sten för sten.', 'wvj', ['bron', 'cupen88']],
  grevarna: ['Grevarna av Celje', '1341–1456', ['celje', 'belgrad'], 'Ätten Celje styrde härifrån i drygt hundra år och var nära att bli kungar. Den siste manlige arvingen, Ulrik II, mördades i Belgrad 1456.|Laget kallas fortfarande Grofje, grevarna, och klacken likaså.', 'wco wce', ['decius', 'fiorentina']],
  fiorentina: ['Ett mål från semifinal', '2025', ['celje'], 'Våren 2025 gick Celje till kvartsfinal i Conference League, längre än någon slovensk klubb hade gått i Europa.|Fiorentina vann första mötet med 2–1 inför 12 512 åskådare, rekord på arenan. Returen blev oavgjord, och det skilde ett enda mål när allt var över.|Samma turnering kan bli vår, även om vi förlorar två gånger i sommar.', 'wce wzd', ['ajax-riga', 'fem-noll']]
});
