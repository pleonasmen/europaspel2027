// Deep guides, part 7: Slovakia, Hungary, Luxembourg, Moldova, the UK and Malta.
const KVAL2B = 'Går in i kvalomgång 2 men blir troligen oseedade, precis som vi. Därför möts vi tidigast i kvalomgång 3.';
const HUN = [['En öl, tack', 'Egy sört kérek'], ['Skål', 'Egészségedre'], ['Tack', 'Köszönöm'], ['Heja Sirius!', 'Hajrá, Sirius!']];
const ENG = [['En öl, tack', 'A pint, please'], ['Skål', 'Cheers'], ['Tack', 'Thanks'], ['Heja Sirius!', 'Come on, Sirius!']];
const MLT = [['En öl, tack', 'Birra, jekk jogħġbok'], ['Skål', 'Saħħa'], ['Tack', 'Grazzi'], ['Heja Sirius!', 'Forza, Sirius!']];
const ETA = ['Pass och ETA', 'Du behöver pass, id-kort räcker inte. Sök brittiskt resetillstånd, ETA, för 20 pund innan du åker.', 'eta gve'];
const TRANS = ['Åk inte till Transnistrien', 'UD avråder från icke nödvändiga resor dit, och Storbritannien från alla resor. Ambassaden kan knappt hjälpa dig där, och försäkringen kan sluta gälla.', 'mdud mdgo'];

Object.assign(SOURCES, {
  zllg: ['LiberoGuide: Žilina', 'https://liberoguide.com/zilina/', 'odaterad'],
  zlwv: ['Wikivoyage: Žilina', 'https://en.wikivoyage.org/wiki/%C5%BDilina', LAST],
  zlcl: ['Wikipedia: MŠK Žilina', 'https://en.wikipedia.org/wiki/M%C5%A0K_%C5%BDilina', LAST],
  zlst: ['Wikipedia: Štadión pod Dubňom', 'https://en.wikipedia.org/wiki/%C5%A0tadi%C3%B3n_pod_Dub%C5%88om', '11 nov 2026'],
  gywv: ['Wikivoyage: Győr', 'https://en.wikivoyage.org/wiki/Gy%C5%91r', 'delvis gamla uppgifter'],
  gycl: ['Wikipedia: Győri ETO', 'https://en.wikipedia.org/wiki/Gy%C5%91ri_ETO_FC', LAST],
  gyst: ['Wikipedia: ETO Park', 'https://en.wikipedia.org/wiki/ETO_Park', '10 nov 2026'],
  gyeu: ['Wikipedia: Győr i Europa', 'https://en.wikipedia.org/wiki/Gy%C5%91ri_ETO_FC_in_European_football', LAST],
  gysi: ['Sieger Sport & Gastro Bar', 'https://sieger.hu/', 'via sökresultat dec 2026'],
  gyso: ['Wanderlog: Sörpatika', 'https://wanderlog.com/place/details/2709320', 'via sökresultat dec 2026'],
  gyko: ['Kupi: Kozi Drink Bar', 'https://kupi.com/en/explore/hungary/gyor/kozi-drink-bar', 'via sökresultat dec 2026'],
  gyal: ['Széchenyiuniversitetet: krogar', 'https://alumni.sze.hu/en/restaurants-and-cafes/', 'via sökresultat dec 2026'],
  delg: ['LiberoGuide: Debrecen', 'https://liberoguide.com/debrecen/', 'odaterad'],
  dewv: ['Wikivoyage: Debrecen', 'https://en.wikivoyage.org/wiki/Debrecen', '2014–2026'],
  dest: ['Wikipedia: Nagyerdei Stadion', 'https://en.wikipedia.org/wiki/Nagyerdei_Stadion', '13 dec 2026'],
  decl: ['Wikipedia: Debrecen VSC', 'https://en.wikipedia.org/wiki/Debreceni_VSC', LAST],
  kv09: ['Wikipedia: kvalet till Champions League 2009/10', 'https://en.wikipedia.org/wiki/2009%E2%80%9310_UEFA_Champions_League_qualifying_phase_and_play-off_round', LAST],
  dicl: ['Wikipedia: Differdange 03', 'https://en.wikipedia.org/wiki/FC_Differdange_03', '26 nov 2026'],
  dist: ['Wikipedia: Stade Municipal, Differdange', 'https://en.wikipedia.org/wiki/Stade_Municipal_de_la_Ville_de_Differdange', '2 dec 2026'],
  dito: ['Wikipedia: Differdange', 'https://en.wikipedia.org/wiki/Differdange', LAST],
  diwv: ['Wikivoyage: De röda klippornas land', 'https://en.wikivoyage.org/wiki/Differdange', '2016–2017'],
  mdwv: ['Wikivoyage: Chișinău', 'https://en.wikivoyage.org/wiki/Chi%C8%99in%C4%83u', LAST],
  mdzi: ['Wikipedia: Zimbru', 'https://en.wikipedia.org/wiki/FC_Zimbru_Chi%C8%99in%C4%83u', '20 dec 2026'],
  mdst: ['Wikipedia: Zimbru-stadion', 'https://en.wikipedia.org/wiki/Zimbru_Stadium', '31 aug 2026'],
  mdsh: ['Wikipedia: Sheriff', 'https://en.wikipedia.org/wiki/FC_Sheriff_Tiraspol', LAST],
  mdsa: ['Wikipedia: Sheriff-arenan', 'https://en.wikipedia.org/wiki/Sheriff_Stadium', '30 aug 2026'],
  mdud: ['Sveriges ambassad: Moldavien', 'https://www.swedenabroad.se/sv/om-utlandet-f%C3%B6r-svenska-medborgare/moldavien/reseinformation/ambassadens-reseinformation/', 'via sökresultat dec 2026'],
  mdgo: ['GOV.UK: Moldavien', 'https://www.gov.uk/foreign-travel-advice/moldova', LAST],
  mdue: ['Uefa: Sheriff–Anderlecht flyttad', 'https://www.uefa.com/uefaconferenceleague/news/029c-1e6de2192010-70724fc7d30c-1000--venue-change-fc-sheriff-tiraspol-vs-rsc-anderlecht', 'via sökresultat dec 2026'],
  mdut: ['Uefa: Sheriff–Utrecht flyttad', 'https://www.uefa.com/uefaeuropaleague/news/029b-1e437916d0ef-5c5db28cba5e-1000--venue-change-fc-sheriff-tiraspol-vs-fc-utrecht', 'via sökresultat dec 2026'],
  mdta: ['Spotted by Locals: Taproom 27', 'https://www.spottedbylocals.com/chisinau/taproom-27', 'jun 2025, via sökresultat'],
  mdun: ['Unusual Traveler: Chișinău', 'https://www.unusualtraveler.com/?p=23619', 'via sökresultat dec 2026'],
  mdli: ['Table Journey: Taproom by Litra', 'https://tablejourney.com/moldova/chisinau/bars/taproom-by-litra/', 'via sökresultat dec 2026'],
  mdsm: ['Travelmag: barer i Chișinău', 'https://www.travelmag.com/?p=27035', 'via sökresultat dec 2026'],
  mdpe: ['Wikipedia: Petrocub', 'https://en.wikipedia.org/wiki/FC_Petrocub_H%C3%AEnce%C8%99ti', '26 nov 2026'],
  mdhi: ['Wikipedia: Hîncești', 'https://en.wikipedia.org/wiki/H%C3%AEnce%C8%99ti', '12 sep 2026'],
  mdev: ['Evendo: Manuc Bei', 'https://evendo.com/locations/moldova/hotin-county/landmark/manuc-bey-castle', 'via sökresultat dec 2026'],
  edlg: ['LiberoGuide: Edinburgh', 'https://liberoguide.com/edinburgh/', 'odaterad'],
  edhe: ['LiberoGuide: Hearts', 'https://liberoguide.com/heart-of-midlothian/', 'odaterad'],
  edwv: ['Wikivoyage: Edinburgh', 'https://en.wikivoyage.org/wiki/Edinburgh', LAST],
  edww: ['Wikivoyage: västra Edinburgh', 'https://en.wikivoyage.org/wiki/Edinburgh/West', 'dec 2023'],
  edfg: ['Football Ground Guide: Hearts', 'https://footballgroundguide.com/clubs/heart-of-midlothian', '10 dec 2026'],
  edcl: ['Wikipedia: Hearts', 'https://en.wikipedia.org/wiki/Heart_of_Midlothian_F.C.', LAST],
  edst: ['Wikipedia: Tynecastle', 'https://en.wikipedia.org/wiki/Tynecastle_Park', '14 dec 2026'],
  edeu: ['Wikipedia: Hearts i Europa', 'https://en.wikipedia.org/wiki/Heart_of_Midlothian_F.C._in_European_football', LAST],
  oswv: ['Wikivoyage: Oswestry', 'https://en.wikivoyage.org/wiki/Oswestry', 'odaterad'],
  osto: ['Wikipedia: Oswestry', 'https://en.wikipedia.org/wiki/Oswestry', LAST],
  oscl: ['Wikipedia: The New Saints', 'https://en.wikipedia.org/wiki/The_New_Saints_F.C.', LAST],
  cowv: ['Wikivoyage: Coleraine', 'https://en.wikivoyage.org/wiki/Coleraine', LAST],
  copo: ['Wikivoyage: Portrush', 'https://en.wikivoyage.org/wiki/Portrush', 'feb 2026'],
  cocl: ['Wikipedia: Coleraine FC', 'https://en.wikipedia.org/wiki/Coleraine_F.C.', '10 dec 2026'],
  cost: ['Wikipedia: The Showgrounds', 'https://en.wikipedia.org/wiki/The_Showgrounds_(Coleraine)', '16 okt 2026'],
  lawv: ['Wikivoyage: Larne', 'https://en.wikivoyage.org/wiki/Larne', 'jan 2026'],
  lacl: ['Wikipedia: Larne FC', 'https://en.wikipedia.org/wiki/Larne_F.C.', '26 nov 2026'],
  last: ['Wikipedia: Inver Park', 'https://en.wikipedia.org/wiki/Inver_Park', '30 aug 2026'],
  mtlg: ['LiberoGuide: Malta', 'https://liberoguide.com/malta/', 'odaterad'],
  mtva: ['Wikivoyage: Valletta', 'https://en.wikivoyage.org/wiki/Valletta', LAST],
  mtwv: ['Wikivoyage: Malta', 'https://en.wikivoyage.org/wiki/Malta', LAST],
  mtsl: ['Wikivoyage: Sliema', 'https://en.wikivoyage.org/wiki/Sliema', 'sep 2022'],
  mtpt: ['Malta Public Transport: priser', 'https://www.publictransport.com.mt/en/fares', LAST],
  mtst: ["Wikipedia: Ta' Qali", 'https://en.wikipedia.org/wiki/National_Stadium,_Ta%27_Qali', '12 nov 2026'],
  mtvf: ['Wikipedia: Valletta FC', 'https://en.wikipedia.org/wiki/Valletta_F.C.', '5 dec 2026'],
  mtha: ['Wikipedia: Ħamrun Spartans', 'https://en.wikipedia.org/wiki/%C4%A6amrun_Spartans_F.C.', '29 nov 2026'],
  mxwv: ['Wikivoyage: Marsaxlokk', 'https://en.wikivoyage.org/wiki/Marsaxlokk', LAST],
  mxcl: ['Wikipedia: Marsaxlokk FC', 'https://en.wikipedia.org/wiki/Marsaxlokk_F.C.', '30 nov 2026'],
  mxhu: ['Hubpy Malta: Marsaxlokk', 'https://hubpymalta.com/what-to-have/it/location/marsaxlokk-waterfront.html', 'via sökresultat dec 2026']
});

Object.assign(GUIDES, {
  zilina: {
    city: 'Žilina', club: 'zilina', land: 'Slovakien', sky: ['#fdf0b5', '#a9c8b8'], ink: '#223a38', mid: '#4d7d5a',
    lead: 'Bergsstad med slovakisk hantverksöl och en arena alldeles intill stationen.',
    first: KVAL1,
    route: [
      ARN,
      ['Flyg till Kraków, Wien eller Bratislava', 'Direktflyg till Kraków med Ryanair och till Wien med Austrian och Ryanair. Bratislava saknas i linjelistan.', 't004'],
      ['Tåg till Žilina', 'Från Bratislava var eller varannan timme, från 9 euro. Räkna med två och en kvart till två och trekvart.', 'zllg zlwv'],
      ['Till Pod Dubňom', 'Strax norr om stationen.', 'zllg zlwv'],
      ['Bortasektionen', 'Bortafans har suttit på ena sidan av norra läktaren sedan 2012.', 'zlst']
    ],
    pick: ['Beervana', 'Hantverksöl från små bryggerier i hela Slovakien.', 'zllg'],
    pubs: [
      ['Beervana', 'Kuzmányho 104/8', 'Hantverksöl från hela Slovakien.', 'stan craft', '', 'zllg zlwv'],
      ['Guinness Pub', 'Mariánske námestie', 'Fotboll på tv, uteservering och restaurang en trappa upp.', 'stan tv mat', '', 'zllg'],
      ['Bierhaus Gladiator', 'Sladkovičova 164/3', 'Fotboll på tv och öl från flera länder.', 'stan tv', '', 'zllg'],
      ['Piváreň BBC', 'Makovického', 'Fotbollsbar.', 'stan tv', '', 'zllg'],
      ['Žilinská Kozlovna', 'Centrum', 'Kozel, skärmar och uteservering.', 'stan tv', '', 'zllg'],
      ['Aquarium Bar', 'Holiday Inn, vid arenan', 'Hotellbar med lokal hantverksöl från ERB.', 'arena craft', '', 'zllg']
    ],
    match: [
      ['Pod Dubňom', 'Tar 10 280, alla sitter. Invigd 1941.', 'zlst'],
      ['Kort promenad', 'Torget, stationen och arenan ligger nära varandra.', 'zlwv'],
      NOTICK
    ],
    food: [
      ['Manzo', 'Antona Bernoláka 44', 'Burgare och några vegetariska rätter.', 'zlwv'],
      ['Bryndzové halušky', 'Slovakiska krogar', 'Små potatisknyten med fårost. Be om dem utan bacon.', 't012'],
      ['Mat till ölen', 'Guinness Pub', 'Restaurangen ligger en trappa upp.', 'zllg']
    ],
    see: [
      ['Strečno', 'Borgruin på en klippa över floden, elva kilometer bort.', 'zlwv'],
      ['Malá Fatra', 'Vandring och lift. Utgå från Vrátna.', 'zlwv'],
      ['Konstgalleriet', 'Hela huset för 9 euro.', 'zlwv']
    ],
    warn: [
      ['Stationen på natten', 'Inget trevligt ställe att vänta på.', 'zlwv'],
      ['Köer', 'Kommer du med bil är alla infarter trånga.', 'zlwv']
    ],
    prices: [['Tåg från Bratislava', 'från 9 €'], ['Stadsbuss, 60 min', '1 €']], pricesS: 'zlwv',
    phrases: [['En öl, tack', 'Jedno pivo, prosím'], ['Skål', 'Na zdravie'], ['Tack', 'Ďakujem'], ['Heja Sirius!', 'Do toho, Sirius!']],
    pack: [IDK, 'Vandringsskor', 'Regnjacka'],
    stories: ['villa-park', 'orebro-zilina', 'landskrona72']
  },
  gyor: {
    city: 'Győr', club: 'gyor', land: 'Ungern', sky: ['#e4f0dc', '#f0cf9a'], ink: '#1f3a33', mid: '#3a8a5e',
    lead: 'Barockstad mitt emellan Wien och Budapest, med regerande mästare.',
    first: KVAL2B,
    route: [
      ARN,
      ['Flyg till Wien (VIE) eller Budapest (BUD)', 'Direktflyg till Wien med Austrian och Ryanair, och till Budapest med Ryanair och Wizz Air.', 't004'],
      ['Tåg till Győr', 'Från Budapest en timme och en kvart, från Wien ungefär en och en halv. Åtta direkttåg om dagen från Wien.', 'gywv'],
      ['Till ETO Park', 'Arenan ligger i stadsdelen Gyárváros. Vi har inte hittat busslinjen, så räkna med taxi.', 'gywv'],
      NOAWAY
    ],
    pick: ['Sörpatika', 'Liten bar med hantverksöl, både lokal och utifrån.', 'gyso'],
    pubs: [
      ['Sörpatika', 'Centrum', 'Liten bar med hantverksöl. Namnet betyder ölapoteket.', 'stan craft', '', 'gyso'],
      ['Sieger Sport & Gastro Bar', 'Győr', 'Kallar sig stadens första och enda sportbar.', 'stan tv mat', '', 'gysi'],
      ['Kozi Drink Bar', 'Győr', 'Stort urval av hantverksöl i gammaldags pubmiljö.', 'stan craft', '', 'gyko'],
      ['Apátúr Sörház', 'Győr', 'Ölhus som universitetet driver med benediktinerna.', 'stan craft', '', 'gyal']
    ],
    match: [
      ['ETO Park', 'Tar 15 600. Rekordet är 13 700, mot Ferencváros 2013.', 'gyst'],
      ['Kvalet 2026', '6 138 såg Győr spela 2–2 mot Víkingur från Reykjavík.', 'q26'],
      NOTICK
    ],
    food: [
      ['Bástya Étterem', 'Apáca utca 46', 'Restaurang i centrum.', 'gywv'],
      ['Romantica', 'Stelczer Lajos utca', 'Italienskt. Säkrast om du äter vegetariskt.', 'gywv'],
      ['Lángos', 'Marknaden', 'Friterat bröd. Ost och gräddfil är vanligt på.', 't094']
    ],
    see: [
      ['Biskopsborgen', 'På kullen där floderna möts. 500 forint enligt en äldre uppgift.', 'gywv'],
      ['Barockkvarteren', 'Kallas barockstaden. Gamla stan är från 1700-talet och har mest gågator.', 'gywv'],
      ['Pannonhalma', 'Tusenårigt kloster på en höjd utanför stan. Buss.', 'gywv']
    ],
    warn: [
      ['Euro', 'Tas emot på en del ställen men till sämre kurs. Betala med kort eller forint.', 'gywv'],
      ['Adresserna', 'Vi har inte hittat gatuadresser till alla barer. Sök upp dem på kartan före resan.', '']
    ],
    prices: [['Biskopsborgen', '500 Ft (äldre)']], pricesS: 'gywv',
    phrases: HUN, pack: [IDK, 'Bekväma skor', 'Badkläder, stan har ett termalbad'],
    stories: ['gyor-benfica', 'gyor-guld']
  },
  debrecen: {
    city: 'Debrecen', club: 'debrecen', land: 'Ungern', sky: ['#ffe9c0', '#e7b08c'], ink: '#30263a', mid: '#b2453f',
    lead: 'Studentstad på slätten, belgisk öl på huvudgatan och en arena inne i skogen.',
    first: KVAL2B,
    route: [
      ARN,
      ['Flyg till Budapest (BUD)', 'Direktflyg med Ryanair och Wizz Air. Debrecens egen flygplats har bara ett fåtal linjer.', 't004 t115'],
      ['Tåg till Debrecen', 'Från Ferihegy vid flygplatsen, två i timmen. Drygt två timmar, 3 000–4 000 forint.', 'delg'],
      ['Till Nagyerdei Stadion', 'Spårvagn 1 från centrum till parken, två kilometer norrut.', 'dest dewv'],
      NOAWAY
    ],
    pick: ['Belga', 'Belgisk öl på flaska och fat, och rejäl mat.', 'delg'],
    pubs: [
      ['Belga', 'Piac utca', 'Kwak, Chimay och annan belgisk öl.', 'stan craft mat', '', 'delg'],
      ['Beer & Wurst', 'Bajcsy-Zsilinszky utca', 'Sex skärmar, öl från Bayern och Tjeckien, och uteservering.', 'stan tv mat', '', 'delg'],
      ['Roncsbár', 'Csapó utca 27', 'Ruinbar med terrass. Visar matcher.', 'stan tv', '', 'delg dewv'],
      ['STAY Beer Bar', 'Rózsa utca', 'Ovanliga öl och storbild.', 'stan craft tv', '', 'delg'],
      ["Sheldon's", 'Simonffy utca', 'Tjeckisk öl och fotboll på tv.', 'stan tv', '', 'delg'],
      ['Pince', 'Piac utca', 'Storbild ute vid stora matcher.', 'stan tv', '', 'delg']
    ],
    match: [
      ['Nagyerdei Stadion', 'Tar 20 340 och ligger i en park.', 'dest'],
      ['Ståplats', 'Sätena bakom målen kan fällas så att man får stå i ligan.', 'dest'],
      NOTICK
    ],
    food: [
      ['Govinda', 'Magyari utca 2', 'Vegetarisk lunch, vardagar 12–14.', 'dewv'],
      ['Kashmir', 'Thaly Kálmán utca 2', 'Indiskt med vegetariska rätter.', 'dewv'],
      ['Debreceni', 'Korvstånd', 'Fläskkorv med paprika, uppkallad efter stan.', 't116']
    ],
    see: [
      ['Stora kyrkan', 'Här utropades Ungern som självständigt 1849. Tornet kostar 400 forint.', 'dewv'],
      ['Nagyerdő', 'Park med bad, zoo och arena på samma ställe.', 'dewv'],
      ['Botaniska trädgården', '750 forint enligt en äldre uppgift.', 'dewv']
    ],
    warn: [
      ['Biljetter från Budapest', 'Gäller inte på bussar och spårvagnar här.', 'dewv'],
      ['Växla inte på flygplatsen', 'Automaterna ger ungefär tio procent sämre kurs, plus avgift.', 'dewv'],
      ['Busstationen', 'Tar bara kontanter.', 'dewv']
    ],
    prices: [['Spårvagn', '440–550 Ft'], ['Dagskort', '1 200 Ft'], ['Tåg från Budapest', '3 000–4 000 Ft']], pricesS: 'dewv delg',
    phrases: HUN, pack: [IDK, 'Badkläder', 'Solskydd'],
    stories: ['kalmar-debrecen', 'fem-fem']
  },
  differdange: {
    city: 'Differdange', base: 'Luxemburg', club: 'differdange', land: 'Luxemburg', sky: ['#f0dfd2', '#d99a80'], ink: '#33262c', mid: '#a5503c',
    lead: 'Gammal stålstad i de röda bergen. Bo i Luxemburg stad och åk gratis till matchen.',
    first: KVAL1,
    route: [
      ARN,
      ['Flyg till Luxemburg (LUX)', 'Direktflyg från Arlanda med Luxair, enligt linjelistan i december 2026.', 't004'],
      ['Spårvagn T1 till centrum', '27 minuter till Hamilius. Gratis.', 'luwv'],
      ['Tåg till Differdange', '27 kilometer. Gratis det också.', 'dito luwv'],
      ['Till Stade Municipal', 'Avenue Parc des Sports.', 'dist'],
      NOAWAY
    ],
    pick: ['Big Beer Company', 'Bryggeri och restaurang i Luxemburg stad, före tåget.', 'lubb'],
    pubs: [
      ['Big Beer Company', 'Rives de Clausen 12, Luxemburg', 'Eget bryggeri och mat.', 'stan craft mat', '', 'lubb'],
      ['The Brit', 'Clausen, Luxemburg', 'Pub med direktsänd sport.', 'stan tv', '', 'luch'],
      ["Scott's", 'Bisserwee 4, Grund', 'Pub nere i dalen under gamla stan.', 'stan', '', 'luwv'],
      ['Café Casablanca', "Rue de l'Alzette 110, Esch", 'I grannstaden Esch. Uppgiften är från 2017.', 'stan', '', 'diwv']
    ],
    match: [
      ['Stade Municipal', '2 400 platser, varav 1 922 sittplatser. Öppnade 2012.', 'dist'],
      ['Fullsatt i kvalet', 'Mot Drita 2025 kom 1 922, alltså varje stol.', 'q25 dist'],
      NOTICK
    ],
    food: [
      ['Glow', 'Rue Xavier de Feller 2, Luxemburg', 'Veganskt.', 'luwv'],
      ['Kumpir', 'Place du Théâtre, Luxemburg', 'Bakad potatis med fyllning, även vegetarisk.', 'luwv'],
      ['Happy House', 'Rue Emile Mark 68, Differdange', 'Restaurang i stan. Uppgiften är från 2016.', 'diwv']
    ],
    see: [
      ['Slottet i Differdange', 'Byggt 1577. Här pluggar amerikanska studenter.', 'dito'],
      ['Ångtåget i Fond-de-Gras', 'Går på sommaren mellan gamla gruvor.', 'diwv'],
      ['Kasematterna i Luxemburg', 'Gångar och gallerier i klippan under den gamla borgen.', 't096']
    ],
    warn: [
      ['Runt stationen i Luxemburg', 'Ha koll på väskan sent på kvällen.', 'luwv'],
      ['Tunna tips', 'Vi har inte hittat någon pub i Differdange som säkert är öppen.', '']
    ],
    prices: [['Buss, tåg och spårvagn', 'gratis'], ['Lånecykel, en dag', '3 €']], pricesS: 'luwv',
    phrases: LUX, pack: [IDK, 'Regnjacka', 'Bekväma skor'],
    stories: ['differdange-psg', 'gratis-buss']
  },
  tiraspol: {
    city: 'Tiraspol', base: 'Chișinău', club: 'sheriff', land: 'Moldavien', sky: ['#efe3d6', '#c7b3a6'], ink: '#2f2b38', mid: '#8a4a48',
    lead: 'UD avråder från icke nödvändiga resor till Transnistrien. Vi tipsar därför bara om Chișinău, där matchen kan spelas.',
    first: 'Börjar troligen i första kvalomgången. Går de vidare blir motståndet klart först strax före första matchen. Boka inget förrän Uefa har bekräftat arenan. Spelas matchen i Tiraspol är vårt råd att se den hemifrån.',
    route: [
      TRANS,
      ARN,
      ['Flyg till Chișinău (RMO)', 'Ingen direktlinje från Arlanda i linjelistan från december 2026. SkyUp flyger från Skavsta, och från Köpenhamn finns direktlinjer.', 't004 t117'],
      ['Trolleybuss 30 till centrum', 'Från dörren till ankomsthallen. 6 lei.', 'mdwv'],
      ['Om matchen spelas i Chișinău', 'Zimbru-stadion ligger på Dacia 45, ungefär två kilometer söder om centrum.', 'mdst mdwv'],
      NOAWAY
    ],
    pick: ['Taproom 27', 'Moldavisk hantverksöl i Chișinău. Ingen industriöl.', 'mdta'],
    pubs: [
      ['Taproom 27', 'Vasile Alecsandri 117/1, Chișinău', 'Bara moldavisk hantverksöl.', 'stan craft', '', 'mdta mdun'],
      ['Smokehouse', 'Bredvid Taproom 27, Chișinău', 'Över tjugo kranar och frågesport på tisdagar.', 'stan craft mat', '', 'mdsm'],
      ['Litra Taproom', 'Șoseaua Muncești 77, Chișinău', 'Bryggeriets egen bar.', 'stan craft', '', 'mdli mdun']
    ],
    match: [
      ['Uefa har flyttat matcherna', '2022 förbjöds Europamatcher i Transnistrien, och Sheriff spelade hemma i Chișinău. Senare har enstaka matcher flyttats dit eller till Nisporeni.', 'mdsa mdue mdut'],
      ['Vänta på beslutet', 'Var kvalet 2027 spelas är inte klart. Följ Uefa och UD.', 'mdud'],
      NOTICK
    ],
    food: [
      ['Star Kebab', 'Ismail 84, Chișinău', 'Kebab och falafel för 30–40 lei.', 'mdwv'],
      ['Foișor', 'Columna 102, Chișinău', 'Billiga blinier och soppa.', 'mdwv'],
      ['Centralmarknaden', 'Chișinău', 'Langos med kål, potatis eller ost.', 'mdwv']
    ],
    see: [
      ['Stefan den stores park', 'Chișinăus gröna mitt.', 'mdwv'],
      ['Botaniska trädgården', '10 lei.', 'mdwv'],
      ['Vinkällarna i Cricova', 'Runt 120 kilometer vägar under jord, hälften används till vin. Ligger 15 kilometer norr om Chișinău. Kolla om du behöver boka.', 't118']
    ],
    warn: [
      TRANS,
      ['Hyrbil', 'Hyrbilar får inte köras in i Transnistrien utan skriftligt tillstånd.', 'mdwv'],
      ['Folksamlingar', 'Ambassaden råder till försiktighet vid demonstrationer i Chișinău.', 'mdud']
    ],
    prices: [['Buss i Chișinău', '6 lei'], ['Taxi från flygplatsen', 'från 100 lei']], pricesS: 'mdwv',
    phrases: [['En öl, tack', 'O bere, vă rog'], ['Skål', 'Noroc'], ['Tack', 'Mulțumesc'], ['Heja Sirius!', 'Hai, Sirius!']],
    pack: ['Pass', 'Reseförsäkring som gäller i Moldavien', 'Kopia på passet'],
    stories: ['bernabeu', 'aik-sheriff']
  },
  chisinau: {
    city: 'Chișinău', club: 'zimbru', land: 'Moldavien', sky: ['#fbe6c8', '#c9a9b8'], ink: '#2d2740', mid: '#6f4a78',
    lead: 'Grön huvudstad med billig hantverksöl och vin i milslånga tunnlar.',
    first: KVAL1,
    route: [
      ARN,
      ['Flyg till Chișinău (RMO)', 'Ingen direktlinje från Arlanda i linjelistan från december 2026. SkyUp flyger från Skavsta, och från Köpenhamn finns direktlinjer.', 't004 t117'],
      ['Trolleybuss 30 till centrum', 'Från dörren till ankomsthallen. 6 lei. Taxi från 100 lei.', 'mdwv'],
      ['Till Zimbru-stadion', 'Dacia 45 i stadsdelen Botanica, ungefär två kilometer söder om centrum.', 'mdst mdwv'],
      NOAWAY
    ],
    pick: ['Taproom 27', 'Bara moldavisk hantverksöl. Ingen industriöl.', 'mdta'],
    pubs: [
      ['Taproom 27', 'Vasile Alecsandri 117/1', 'Moldavisk hantverksöl på fat.', 'stan craft', '', 'mdta mdun'],
      ['Smokehouse', 'Bredvid Taproom 27', 'Över tjugo kranar och frågesport på tisdagar.', 'stan craft mat', '', 'mdsm'],
      ['Litra Taproom', 'Șoseaua Muncești 77', 'Bryggeriets egen bar. Öppnar 16 på vardagar.', 'stan craft', '', 'mdli mdun']
    ],
    match: [
      ['Zimbru-stadion', 'Tar 10 104 och öppnade 2006. Flera moldaviska klubbar spelar sina Europamatcher här.', 'mdst'],
      ['Kan gästas av andra', 'Petrocub tog emot Egnatia här 2026 inför nästan 8 800.', 'q26'],
      NOTICK
    ],
    food: [
      ['Star Kebab', 'Ismail 84', 'Kebab och falafel för 30–40 lei.', 'mdwv'],
      ['Foișor', 'Columna 102', 'Billiga blinier och soppa.', 'mdwv'],
      ['Plăcinte', 'Bagerier', 'Paj med ost, potatis eller kål.', 't119']
    ],
    see: [
      ['Vinkällarna i Cricova', 'Runt 120 kilometer vägar under jord, hälften används till vin. Ligger 15 kilometer norr om Chișinău. Kolla om du behöver boka.', 't118'],
      ['Botaniska trädgården', '10 lei.', 'mdwv'],
      ['Historiska museet', '10 lei.', 'mdwv']
    ],
    warn: [
      TRANS,
      ['Mörka gränder', 'Ta med ficklampa. Lösa hundar finns.', 'mdwv'],
      ['Menyn', 'Nötkött kan stå under kalv. Äter du vegetariskt, fråga en gång till.', 'mdwv']
    ],
    prices: [['Buss och trolleybuss', '6 lei'], ['Taxi i stan', 'ca 50 lei'], ['Kebab eller falafel', '30–40 lei']], pricesS: 'mdwv',
    phrases: [['En öl, tack', 'O bere, vă rog'], ['Skål', 'Noroc'], ['Tack', 'Mulțumesc'], ['Heja Sirius!', 'Hai, Sirius!']],
    pack: ['Pass', 'Ficklampa', 'Kopia på passet'],
    stories: ['zimbru-goteborg', 'zimbru-fem']
  },
  hincesti: {
    city: 'Hîncești', base: 'Chișinău', club: 'petrocub', land: 'Moldavien', sky: ['#fdeacb', '#b9c29a'], ink: '#2f3330', mid: '#8a6a3c',
    lead: 'Mästarna från en småstad i vinlandet. I Europa spelar de i Chișinău.',
    first: KVAL1B,
    route: [
      ARN,
      ['Flyg till Chișinău (RMO)', 'Ingen direktlinje från Arlanda i linjelistan från december 2026. SkyUp flyger från Skavsta, och från Köpenhamn finns direktlinjer.', 't004 t117'],
      ['Trolleybuss 30 till centrum', '6 lei.', 'mdwv'],
      ['Till Zimbru-stadion', 'Dacia 45 i Chișinău. Här spelade Petrocub hemma i kvalet 2026.', 'mdst q26'],
      ['Till Hîncești, om du vill se staden', '33 kilometer sydväst. Buss på 45–60 minuter för 10–20 lei.', 'mdhi mdev'],
      NOAWAY
    ],
    pick: ['Taproom 27', 'Moldavisk hantverksöl i Chișinău, där matchen troligen spelas.', 'mdta'],
    pubs: [
      ['Taproom 27', 'Vasile Alecsandri 117/1, Chișinău', 'Moldavisk hantverksöl på fat.', 'stan craft', '', 'mdta mdun'],
      ['Smokehouse', 'Bredvid Taproom 27, Chișinău', 'Över tjugo kranar.', 'stan craft mat', '', 'mdsm'],
      ['Litra Taproom', 'Șoseaua Muncești 77, Chișinău', 'Bryggeriets egen bar.', 'stan craft', '', 'mdli mdun']
    ],
    match: [
      ['Troligen i Chișinău', 'Arenan i Hîncești tar bara 1 633. Mot Egnatia 2026 kom nästan 8 800 till Zimbru-stadion.', 'mdpe q26'],
      NOTICK
    ],
    food: [
      ['Star Kebab', 'Ismail 84, Chișinău', 'Kebab och falafel för 30–40 lei.', 'mdwv'],
      ['Foișor', 'Columna 102, Chișinău', 'Billiga blinier och soppa.', 'mdwv'],
      ['Plăcinte', 'Bagerier', 'Paj med ost, potatis eller kål.', 't119']
    ],
    see: [
      ['Manuc Beis palats', 'En armenisk köpmans herrgård i Hîncești.', 'mdhi mdev'],
      ['Mileștii Mici', 'Världens största vinsamling enligt Guinness, i 20 mil gångar. Kolla om du behöver boka.', 't120'],
      ['Botaniska trädgården i Chișinău', '10 lei.', 'mdwv']
    ],
    warn: [
      TRANS,
      ['Tunna tips', 'Vi har inte hittat någon pub i Hîncești.', ''],
      ['Mörka gränder', 'Ta med ficklampa i Chișinău.', 'mdwv']
    ],
    prices: [['Buss i Chișinău', '6 lei'], ['Buss till Hîncești', '10–20 lei']], pricesS: 'mdwv mdev',
    phrases: [['En öl, tack', 'O bere, vă rog'], ['Skål', 'Noroc'], ['Tack', 'Mulțumesc'], ['Heja Sirius!', 'Hai, Sirius!']],
    pack: ['Pass', 'Ficklampa', 'Plats för en flaska vin'],
    stories: ['petrocub-guld', 'zimbru-goteborg']
  },
  edinburgh: {
    city: 'Edinburgh', club: 'hearts', land: 'Skottland', sky: ['#e2e4ee', '#d7b1a6'], ink: '#2a2433', mid: '#7a2f45',
    lead: 'Borgen på klippan, pubar på rad längs Gorgie Road och läktare tätt inpå planen.',
    first: KVAL2('Edinburgh'),
    route: [
      ARN,
      ['Flyg till Edinburgh (EDI)', 'Direktflyg från Arlanda med Norwegian och SAS, enligt linjelistan i december 2026.', 't018'],
      ['Airlink 100 till centrum', '20–30 minuter, var tionde till tjugonde minut. 6 pund.', 'edwv'],
      ['Till Tynecastle', 'En kvart till fots från stationen Haymarket. Buss 3, 25 eller 33 går längs Dalry Road.', 'edhe edfg'],
      ['Bortasektionen', 'Roseburn Stand, vändkors 23–32 från McLeod Street. Upp till 3 676 platser.', 'edhe edfg']
    ],
    pick: ['Athletic Arms', 'Kallas Diggers efter dödgrävarna på kyrkogården bredvid. Öppen sedan 1897, och här dricker både hemma- och bortafans.', 'edhe edlg'],
    pubs: [
      ['Athletic Arms', 'Angle Park Terrace', 'Kallas Diggers. Lokal öl, fotboll på tv och fans från båda lagen.', 'arena tv', '', 'edhe edlg'],
      ['Caley Sample Room', 'Angle Park Terrace', 'Hantverksöl, ale från fat och full meny.', 'arena craft tv mat', '', 'edhe'],
      ['Tynecastle Arms', 'Vid arenan', 'Närmast planen. Sport på tv.', 'arena tv', '', 'edhe'],
      ['Station Tavern', 'Gorgie Road 316', 'Pub före matchen.', 'arena', '', 'edfg'],
      ["Stratford's Bar", 'Gorgie Road 227', 'Pub före matchen.', 'arena', '', 'edfg'],
      ['White Hart Inn', 'Grassmarket', 'Under borgen. Visar matcher.', 'stan tv', '', 'edlg'],
      ['BrewDog Cowgate', 'Cowgate', '28 kranar.', 'stan craft', '', 'edlg']
    ],
    match: [
      ['Tynecastle', 'Tar 19 852. Läktarna är branta och ligger nära linjen.', 'edst'],
      ['Biljetter', 'Bortabiljetter kostar 26–30 pund i ligan och säljs av bortalaget.', 'edfg'],
      ['Museet', 'Hearts museum är gratis. Rundtur på arenan kostar 12 pund.', 'edfg'],
      ['Vägen hem', 'Gatorna mot Haymarket korkar igen. Ta en öl till och vänta.', 'edfg']
    ],
    food: [
      ['Holy Cow', 'Dundee Street 1', 'Veganskt kafé. Stängt måndagar.', 'edww'],
      ['First Coast', 'Dalry Road 97', 'Skotsk bistro på vägen till matchen.', 'edww'],
      ['Vegetarisk haggis', 'De flesta pubar', 'Fråga efter den. Den står för mellan 25 och 40 procent av all haggis som säljs.', 't020']
    ],
    see: [
      ['Borgen och Royal Mile', 'Gå uppifrån och ner. Borgen säljer ofta slut på sommaren, så boka i god tid.', 't121'],
      ["Arthur's Seat", 'En slocknad vulkan mitt i stan.', 't122'],
      ['Lauriston Castle', 'Slott med trädgård. Rundtur 8 pund, trädgården gratis.', 'edww']
    ],
    warn: [
      ETA,
      ['Augusti är festivalmånad', 'Hotellen blir dyra och fulla. Boka direkt när datumen är klara.', 'edwv t123'],
      ['Ficktjuvar', 'Där det är trångt.', 'edwv']
    ],
    prices: [['Airlink 100', '6 £'], ['Stadsbuss', '2 £'], ['Högst per dag', '4,80 £'], ['Spårvagn från flygplatsen', '7,90 £']], pricesS: 'edwv edlg',
    phrases: ENG, pack: ['Pass och ETA', 'Regnjacka', 'Adapter för brittiska uttag'],
    stories: ['hearts-bayern', 'fem-ett', 'hearts-varldsmastare']
  },
  oswestry: {
    city: 'Oswestry', club: 'tns', land: 'Wales', sky: ['#e3eee0', '#c7cfa4'], ink: '#26352d', mid: '#4a7f4c',
    lead: 'Walesiska mästare som spelar i England. Och de har redan mött fyra svenska lag.',
    first: KVAL1,
    route: [
      ARN,
      ['Flyg till Manchester (MAN)', 'Direktflyg till Manchester med SAS.', 't004'],
      ['Tåg till Gobowen', 'Närmaste station, drygt tre kilometer från Oswestry. Direkttåg från Chester och Birmingham.', 'osto'],
      ['Buss eller taxi sista biten', 'Oswestrys egen station stängde 1966.', 'osto'],
      ['Till Park Hall', 'Drygt tre kilometer nordost om stan.', 'oswv'],
      NOAWAY
    ],
    pick: ['Barley Mow Inn', 'Lantpub i byn Trefonen med eget bryggeri.', 'oswv'],
    pubs: [
      ['Barley Mow Inn', 'Chapel Lane, Trefonen', 'Lantpub med mat och öl från eget bryggeri.', 'craft mat', '', 'oswv'],
      ['The Wilfred Owen', 'Willow Street 17', 'Wetherspoons, uppkallad efter poeten som föddes här.', 'stan billigt mat', '', 'oswv'],
      ['Stonehouse Brewery', 'Weston', 'Lokalt bryggeri i en gammal station. Säljer till pubarna i trakten.', 'craft', '', 'osto'],
      ['The Oak Inn', 'Church Street', 'Pub i centrum.', 'stan', '', 'osto']
    ],
    match: [
      ['Kontrollera Park Hall', 'Arenan ska byggas ut och en källa säger att den är stängd. Men mot Sabah i juli 2026 spelade TNS här.', 'osto q26'],
      ['Kan bli Shrewsbury', 'Under ligafasen 2024 spelade de hemmamatcherna där, för Park Hall höll inte Uefas mått.', 'oscl'],
      ['Liten arena', '1 179 såg matchen mot Sabah.', 'q26'],
      NOTICK
    ],
    food: [
      ['Barley Mow Inn', 'Trefonen', 'Pubmat. Fråga efter det vegetariska.', 'oswv'],
      ['Wetherspoons', 'Willow Street 17', 'The Wilfred Owen, i den stora pubkedjan. Kolla menyn för vegetariskt.', 'oswv'],
      ['Kaféet vid kyrkan', "St Oswald's", 'I den gamla skolans hus.', 'osto']
    ],
    see: [
      ['Old Oswestry', 'Stor fornborg från järnåldern. Du kan gå runt på vallarna.', 'oswv'],
      ['Whittington Castle', 'Borgruin med vallgrav.', 'oswv'],
      ['Chester', 'Gå på ringmuren som romarna började bygga, och i butiksgångarna Rows.', 't125 t126']
    ],
    warn: [
      ETA,
      ['Sista tåget', 'Från Gobowen går tåg ungefär en gång i timmen, på söndagar varannan. Kolla sista avgången.', 't127']
    ],
    prices: [['ETA', '20 £']], pricesS: 'eta',
    phrases: ENG, pack: ['Pass och ETA', 'Regnjacka', 'Adapter för brittiska uttag'],
    stories: ['tns-svenskar', 'tns-bohemians']
  },
  coleraine: {
    city: 'Coleraine', club: 'coleraine', land: 'Nordirland', sky: ['#dde9ee', '#b7c9a6'], ink: '#22323e', mid: '#3f7fa8',
    lead: 'Universitetsstad nära Giant’s Causeway. Arenan ligger bakom stationen.',
    first: KVAL1,
    route: [
      ARN,
      ['Flyg till Belfast (BFS) eller Dublin (DUB)', 'Direktflyg till Dublin med Ryanair och SAS. Därifrån går bussen till Belfast på drygt två timmar. Belfast saknas i linjelistan.', 't004 t061'],
      ['Tåg från Belfast', 'Varje timme, 80 minuter.', 'cowv'],
      ['Till The Showgrounds', 'Alldeles öster om stationen.', 'cowv'],
      ['Bortasektionen', 'Egen ingång, Gate H på Hillman’s Way.', 'cost cocl']
    ],
    pick: ['Old Court House', 'Pub i gamla tingshuset. Mat och öl till halv två på helgen.', 'cowv'],
    pubs: [
      ['Old Court House', 'Castlerock Road', 'Pub i gamla tingshuset. Mat och öl.', 'stan mat', '', 'cowv'],
      ['Railway Arms', 'Vid stationen', 'Närmast tåget och arenan.', 'arena', '', 'cowv'],
      ["Patsy's Bar", 'Vid stationen', 'Kvarterspub.', 'arena', '', 'cowv'],
      ["Queen's Arms", 'Bridge Street 7', 'Öster om floden.', 'stan', '', 'cowv'],
      ["Mary Craig's", 'New Market Street 30', 'I centrum.', 'stan', '', 'cowv']
    ],
    match: [
      ['The Showgrounds', 'Tar 4 843, varav 1 607 sittplatser.', 'cost'],
      ['Regerande cupmästare', 'Slog Dungannon Swifts med 3–2 i finalen i maj 2026.', 'cocl'],
      NOTICK
    ],
    food: [
      ['Pizza Pomodoro', 'Waterside 4', 'Billig pizza vid floden. Ta med egen öl.', 'cowv'],
      ['Whoosh', 'Bellhouse Lane 3', 'Thaimat. Stänger 17.30.', 'cowv'],
      ['Water Margin', 'Hanover Place 1', 'Kinesiskt, öppet varje dag.', 'cowv']
    ],
    see: [
      ["Giant's Causeway", 'Runt 40 000 basaltpelare vid havet. Buss 172 och 402 går från Coleraine.', 't128 t129'],
      ['Portrush', 'Badort med sandstränder, en kort resa bort.', 'copo'],
      ['Mount Sandel', 'Irlands äldsta kända boplats. Gratis.', 'cowv']
    ],
    warn: [
      ETA,
      ['Boka tidigt', 'Kusten är full på sommaren.', 'copo'],
      ['Flyger du till Dublin', 'Gränsen märks knappt, men du behöver ändå ETA för Nordirland.', 'eta']
    ],
    prices: [['ETA', '20 £']], pricesS: 'eta',
    phrases: ENG, pack: ['Pass och ETA', 'Vindjacka', 'Adapter för brittiska uttag'],
    stories: ['orgryte-coleraine', 'dickson']
  },
  larne: {
    city: 'Larne', club: 'larne', land: 'Nordirland', sky: ['#e0e8ef', '#d5b7a0'], ink: '#26303f', mid: '#a83a44',
    lead: 'Hamnstad norr om Belfast. Färjan till Skottland går knappt en kilometer från arenan.',
    first: KVAL1B,
    route: [
      ARN,
      ['Flyg till Belfast (BFS) eller Dublin (DUB)', 'Direktflyg till Dublin med Ryanair och SAS. Därifrån går bussen till Belfast på drygt två timmar. Belfast saknas i linjelistan.', 't004 t061'],
      ['Tåg från Belfast', 'Från Grand Central, varannan timme. Ungefär en timme längs vattnet.', 'lawv'],
      ['Eller buss 256', 'Varje timme från Laganside, en timme.', 'lawv'],
      ['Till Inver Park', 'Knappt en kilometer från hamnen, längs huvudvägen.', 'lawv'],
      NOAWAY
    ],
    pick: ['Olderfleet Bar', 'Pub nere vid hamnen.', 'lawv'],
    pubs: [
      ['Olderfleet Bar', 'Fleet Street 42', 'Vid hamnen.', 'stan', '', 'lawv'],
      ['Harbour Inn', 'Olderfleet Road 25', 'Bredvid hamnstationen.', 'stan', '', 'lawv'],
      ['Station Bar', 'Circular Road 52', 'Pub i stan.', 'stan', '', 'lawv'],
      ["Ruby's Bodega", 'Point Street 13', 'Pub i centrum.', 'stan', '', 'lawv'],
      ['Chekkers', 'Lower Cross Street 31', 'Vinbar.', 'stan', '', 'lawv']
    ],
    match: [
      ['Inver Park', 'Tar 2 732. I kvalet 2026 spelades hemmamatcherna här.', 'last q26'],
      ['Mot Röda stjärnan', '2 462 kom i juli 2026. Det blev 0–4.', 'q26'],
      NOTICK
    ],
    food: [
      ['Mayur', 'Redlands Road 1', 'Indiskt, öppet varje kväll. Bra om du äter vegetariskt.', 'lawv'],
      ['Brooklyn Bay Diner', 'Redlands Road', 'Frukost till middag vid hamnen.', 'lawv'],
      ['Upper Crust', 'Main Street 40', 'Kafé, öppet till 16.', 'lawv']
    ],
    see: [
      ['Kustvägen norrut', 'Antrim Coast Road börjar vid Larne. Fyra mil längs havet genom flera byar, till Cushendall.', 't130'],
      ['Järnvägsmuseet i Whitehead', '9 pund. Öppet torsdag till lördag.', 'lawv'],
      ['Larne museum', 'Gratis på vardagar.', 'lawv']
    ],
    warn: [
      ETA,
      ['The Gobbins är öppet igen', 'Klippstigen öppnade i mars 2026. Du måste boka en guidad tur. Den stängs ofta efter ras och oväder, så kolla samma vecka.', 't142'],
      ['Sista tåget', 'De går bara varannan timme. Kolla före matchen.', 'lawv']
    ],
    prices: [['ETA', '20 £'], ['Järnvägsmuseet', '9 £']], pricesS: 'eta lawv',
    phrases: ENG, pack: ['Pass och ETA', 'Vindjacka', 'Adapter för brittiska uttag'],
    stories: ['larne-uppat']
  },
  valletta: {
    city: 'Valletta', club: 'valletta', land: 'Malta', sky: ['#ffe3b4', '#8dc4d6'], ink: '#2b2f48', mid: '#c98a3c',
    lead: 'Gul sandsten, blått hav och en pub från 1922. Alla maltesiska klubbar spelar på samma arena.',
    first: KVAL1,
    route: [
      ARN,
      ['Flyg till Malta (MLA)', 'Direktflyg från Arlanda med Ryanair, enligt linjelistan i december 2026. Kontrollera att linjen går i sommar.', 't004'],
      ['Buss till Valletta', 'X4 eller 4, 15–20 minuter när trafiken flyter. 2,50 euro på sommaren. Taxi runt 20 euro.', 'mtlg mtva mtpt'],
      ["Till Ta' Qali", 'Mitt på ön. Bussarna är glesa på kvällen, så dela en taxi för 20–25 euro. En kvart.', 'mtlg'],
      NOAWAY
    ],
    pick: ["Tony's Bar", 'Liten bar vid färjan i Sliema, öppen sedan 1922. Cisk och fotboll på tv.', 'mtlg'],
    pubs: [
      ["Tony's Bar", 'Vid färjan, Sliema', 'Från 1922. Cisk, frukost och fotboll på tv.', 'stan tv mat', '', 'mtlg'],
      ['Salisbury Arms', 'Sliema', 'Pub där fotbollen går först.', 'stan tv mat', '', 'mtsl mtlg'],
      ['The Brew', 'Strandpromenaden, Sliema', 'Lokal öl och sport på tv.', 'stan craft tv', '', 'mtlg'],
      ['67 Kapitali', 'Vid St George’s Square, Valletta', 'Hantverksöl och småplock.', 'stan craft mat', '', 'mtlg'],
      ['The Ordnance', 'Vid stadsporten, Valletta', 'Fotbollshistoria på väggarna.', 'stan mat', '', 'mtlg'],
      ['The Long Hall', "Triq San Ġorġ, St Julian's", 'Stort fotbollsställe.', 'stan tv mat', '', 'mtlg'],
      ['Str.Eat', 'Strait Street, Valletta', 'Whiskybar på den gamla nöjesgatan.', 'stan billigt', '2,50 €', 'mtlg']
    ],
    match: [
      ["National Stadium, Ta' Qali", 'Tar knappt 17 000. Planer finns på att bygga om till 12 000.', 'mtst'],
      ['Kan bli en annan arena', 'Ħamrun spelade kvalmatcher på Centenary Stadium och i Paola 2025.', 'q25'],
      ['Även Ħamrun', 'Blir det Ħamrun gäller samma guide.', ''],
      NOTICK
    ],
    food: [
      ['Pastizzi', 'Pastizzeria i varje kvarter', 'Smördegsknyten med ricotta eller ärtor för mindre än en euro.', 'mtva'],
      ['The Submarine', 'Triq il-Merkanti 42, Valletta', 'Mackor och ftira, även vegetariskt och veganskt.', 'mtva'],
      ['Olive House', 'Triq San Vincenz, Sliema', 'Libanesisk mat att ta med. Bra för vegetarianer.', 'mtsl']
    ],
    see: [
      ['Sankt Johannes-katedralen', 'Caravaggio och guld från golv till tak. 15 euro.', 'mtva'],
      ['Upper Barrakka', 'Utsikt över hamnen. Hissen ner kostar 1 euro.', 'mtva'],
      ['Fort St Elmo', 'Krigsmuseum. 10 euro.', 'mtva']
    ],
    warn: [
      ['Sista bussen från arenan', 'Den direkta linjen slutar gå tidigt på kvällen. Ordna taxi före matchen.', 'mtlg'],
      ['Biljettkontroll', '50 euro i böter om du åker utan.', 'mtpt'],
      ['Paceville', 'Stökigt sent på natten.', 'mtwv']
    ],
    prices: [['Buss, sommar', '2,50 €'], ['Nattbuss', '3 €'], ['Sjudagarskort', '27 €'], ['Cisk på Strait Street', '2,50 €']], pricesS: 'mtpt mtlg',
    phrases: MLT, pack: [IDK, 'Badkläder', 'Solskydd, det är 31 grader'],
    stories: ['sex-pokaler', 'hamrun-hosten']
  },
  marsaxlokk: {
    city: 'Marsaxlokk', club: 'marsaxlokk', land: 'Malta', sky: ['#ffe9c6', '#73bccb'], ink: '#25364a', mid: '#e0a02f',
    lead: 'Fiskeby med målade båtar som har ögon i fören. Och en ligatitel.',
    first: KVAL1,
    route: [
      ARN,
      ['Flyg till Malta (MLA)', 'Direktflyg från Arlanda med Ryanair, enligt linjelistan i december 2026. Kontrollera att linjen går i sommar.', 't004'],
      ['Buss 81 eller 85 från Valletta', 'Ungefär var tjugonde minut, en halvtimme. 2,50 euro på sommaren.', 'mxwv mtpt'],
      ["Till Ta' Qali", 'Matchen spelas troligen på nationalarenan mitt på ön. Dela en taxi.', 'mtst'],
      NOAWAY
    ],
    pick: ['Rising Sun Bar', 'Bar vid vattnet bland fiskebåtarna.', 'mxhu'],
    pubs: [
      ['Rising Sun Bar', 'Strandpromenaden', 'Bar i hamnen.', 'stan', '', 'mxhu'],
      ['Vattenpoloklubben', 'Strandpromenaden', 'Bar, restaurang och badplats.', 'stan mat', '', 'mxhu'],
      ["Tony's Bar", 'Vid färjan, Sliema', 'Från 1922. Cisk och fotboll på tv.', 'tv mat', '', 'mtlg'],
      ['The Brew', 'Strandpromenaden, Sliema', 'Lokal öl och sport på tv.', 'craft tv', '', 'mtlg']
    ],
    match: [
      ['Inte i byn', 'Klubbens egen plan tar 1 000. Räkna med nationalarenan, men vänta på besked.', 'mxcl mtst'],
      NOTICK
    ],
    food: [
      ['Fiskrestaurangerna', 'Hamnen', 'Lunch ute vid båtarna. Lampuki när det är säsong.', 'mxwv'],
      ['Pastizzi', 'Pastizzeria', 'Med ricotta eller ärtor. Byns bästa val om du inte äter fisk.', 'mtva'],
      ['Ftira', 'Bagerier', 'Maltesiskt ringformat bröd med tomat, kapris och oliver. Be om det utan tonfisk och sardiner.', 't131']
    ],
    see: [
      ['Söndagsmarknaden', 'Fisk och allt möjligt annat längs hela hamnen.', 'mxwv'],
      ["St Peter's Pool", 'Naturlig badplats i klippan. Båt dit för 5 euro.', 'mxwv'],
      ['Luzzu-båtarna', 'Målade i rött, gult, grönt och blått, med ett par ögon i fören.', 't132']
    ],
    warn: [
      ['Söndagar', 'Trångt på bussen och omöjligt att parkera. Extrabussen X86 går då.', 'mxwv'],
      ['Fort Delimara', 'Stängt utom vid enstaka bokade visningar.', 'mxwv'],
      ['Solen', 'Normalt 31–32 grader på dagen i juli.', 't133']
    ],
    prices: [['Buss, sommar', '2,50 €'], ["Båt till St Peter's Pool", '5 €']], pricesS: 'mtpt mxwv',
    phrases: MLT, pack: [IDK, 'Badkläder och badskor', 'Solskydd'],
    stories: ['marsaxlokk-guld']
  }
});

Object.assign(STORIES, {
  'villa-park': ['Kvällen på Villa Park', '2008', ['zilina'], 'Hösten 2008 spelade Žilina i Uefacupens gruppspel. I sista matchen väntade Aston Villa borta.|Žilina vann med 2–1.|Två år senare slog de ut Sparta Prag och nådde Champions League.', 'zlcl', ['orebro-zilina', 'maribor-liverpool']],
  'orebro-zilina': ['Örebro, två somrar i rad', '1969–1970', ['zilina'], 'Sommaren 1969 möttes Žilina och Örebro SK. Žilina vann den ena matchen med 4–1, Örebro den andra med 3–0.|Året därpå var det dags igen. Då blev det 4–0 till Žilina och 1–0 till Örebro.|Båda lagen vann hälften av matcherna.', 'zlcl', ['landskrona72', 'villa-park']],
  'gyor-benfica': ['Semifinal mot Eusébios Benfica', '1965', ['gyor'], 'Våren 1965 var Győr ett av Europas fyra bästa lag. De hade nått semifinal i Europacupen.|Där väntade Benfica. Den första matchen slutade 0–1 och den andra 0–4.|Längre än så har klubben aldrig kommit i den turneringen.', 'gyeu', ['gyor-guld', 'benfica61']],
  'gyor-guld': ['Femte guldet', '2026', ['gyor'], 'Den 17 maj 2026 firade Győr ligaguld. Det förra var från 2013.|Den gången drog Maccabi Tel Aviv i kvalet och vann med 2–0 på ETO Park. Några veckor senare kom Bayern München på besök och vann med 4–1.|2026 blev Víkingur för svåra i första rundan.', 'gycl gyst q26', ['gyor-benfica', 'fem-fem']],
  'kalmar-debrecen': ['Bortamålet på Fredriksskans', '2009', ['debrecen'], 'Den 15 juli 2009 vann Debrecen hemma mot Kalmar FF med 2–0, med två sena mål.|En vecka senare på Fredriksskans vann Kalmar med 3–1. Rasmus Elm gjorde två på straff.|3–3 totalt, men Debrecen hade gjort mål borta. De fortsatte hela vägen till Champions Leagues gruppspel.', 'kv09 decl', ['fem-fem', 'zimbru-goteborg']],
  'fem-fem': ['Tio mål på premiären', '2014', ['debrecen'], 'Den 1 maj 2014 öppnade Debrecens nya arena i parken. Motståndet var Ungerns landslag.|Det slutade 5–5.|Nio dagar senare spelades den första ligamatchen. Debrecen slog Újpest med 3–1.', 'dest', ['kalmar-debrecen']],
  'differdange-psg': ['Ut, in igen och PSG', '2011', ['differdange'], 'Sommaren 2011 åkte Differdange ut mot grekiska Volos efter 0–3 två gånger.|Sedan stängde Uefa av Volos, och Differdange fick platsen. I playoff väntade Paris Saint-Germain.|Det blev 0–4 hemma och 0–2 i Paris. I dag är klubben en av landets bästa, med ligaguld 2024 och 2025.', 'dicl', ['gratis-buss', 'strassen-partizan']],
  bernabeu: ['Kvällen på Bernabéu', '2021', ['tiraspol'], 'Hösten 2021 spelade Sheriff i Champions League för första gången. De började med att slå Sjachtar Donetsk med 2–0.|Den 28 september åkte de till Real Madrid. I 89:e minuten sköt Sébastien Thill in 2–1.|Ett halvår senare började Rysslands storskaliga krig i Ukraina, och Uefa stoppade matcher i Transnistrien.', 'mdsh mdsa', ['aik-sheriff', 'benfica61']],
  'aik-sheriff': ['AIK och Elfsborg på besök', '2019–2024', ['tiraspol'], 'I augusti 2019 mötte AIK Sheriff i kvalet till Europa League. AIK vann med 2–1 borta och spelade 1–1 hemma.|Fem år senare var det Elfsborgs tur. De vann båda matcherna, 1–0 och 2–0.|Svenska lag har alltså gått vidare båda gångerna.', 'mdsh', ['bernabeu', 'aik-shkendija']],
  'zimbru-goteborg': ['Blåvitt åkte ut', '2002', ['chisinau', 'hincesti'], 'I augusti 2002 lottades IFK Göteborg mot Zimbru i kvalet till Uefacupen.|Zimbru vann den ena matchen med 3–1. Den andra slutade 2–2.|Sammanlagt 5–3 till moldaverna.', 'mdzi', ['zimbru-fem', 'kalmar-debrecen']],
  'zimbru-fem': ['Fem raka från starten', '1992–1996', ['chisinau'], 'När Moldavien fick en egen liga 1992 vann Zimbru den. Och året efter. Och tre gånger till.|Sedan kom Sheriff och tog över.|2012 var Zimbru nära en ny skräll. Young Boys behövde straffar för att gå vidare.', 'mdzi', ['zimbru-goteborg', 'bernabeu']],
  'petrocub-guld': ['Fyra ett på guldmatchen', '2024', ['hincesti'], 'Den 18 maj 2024 slog Petrocub Zimbru med 4–1. Det räckte till klubbens första ligaguld.|Samma sommar slog de ut The New Saints och nådde Conference Leagues ligafas.|2026 var de mästare igen.', 'mdpe', ['tns-svenskar', 'zimbru-fem']],
  'hearts-bayern': ['Nittio minuter från semifinal', '1989', ['edinburgh'], 'Våren 1989 var Hearts i kvartsfinal i Uefacupen. På vägen dit hade de slagit ut Austria Wien och Velež Mostar.|På Tynecastle föll Bayern München med 1–0.|I München vann Bayern med 2–0, och drömmen var över.', 'edeu', ['fem-ett', 'exil']],
  'fem-ett': ['Finalen Hibs vill glömma', '2012', ['edinburgh'], 'I maj 2012 möttes Hearts och Hibernian i skotska cupfinalen. Två lag från samma stad.|Hearts vann med 5–1.', 'edcl', ['hearts-bayern', 'hearts-varldsmastare']],
  'hearts-varldsmastare': ['Världsmästare 1902', '1902', ['edinburgh'], 'Runt förra sekelskiftet möttes de bästa lagen från England och Skottland i matcher som kallades världsmästerskap.|1902 spelade Hearts 0–0 mot Tottenham i London. På Tynecastle vann de med 3–1.|Titeln delas inte ut längre.', 'edcl edst', ['fem-ett']],
  'tns-svenskar': ['Fyra svenska lag', '2004–2024', ['oswestry'], 'Öster vann med 2–0 och 2–1 år 2004. Klubben hette då Total Network Solutions efter sin sponsor.|Helsingborg fick 0–0 borta 2012 och vann hemma med 3–0. Häcken vann båda matcherna 2023.|Hösten 2024 kom Djurgården till Shrewsbury och vann med 1–0. Vi skulle bli det femte svenska laget.', 'oscl', ['tns-bohemians', 'malmo-norrkoping-dac']],
  'tns-bohemians': ['Fyra noll på Park Hall', '2010', ['oswestry'], 'Den 13 juli 2010 förlorade The New Saints med 0–1 i Dublin mot Bohemians i Champions League-kvalet.|Hemma på Park Hall vände de och vann med 4–0.|Fem år tidigare hade de mött Liverpool, som just vunnit Champions League. Då blev det 0–3 två gånger.', 'oscl', ['tns-svenskar', 'petrocub-guld']],
  'orgryte-coleraine': ['Örgryte på The Showgrounds', '2000', ['coleraine'], 'Sommaren 2000 mötte Coleraine Örgryte IS i kvalet till Uefacupen.|Örgryte vann med 2–1 i Nordirland och 1–0 hemma.|Coleraine förlorade alltså båda med ett enda mål.', 'cocl', ['dickson', 'tns-svenskar']],
  dickson: ['Dicksons tre mål', '1970', ['coleraine'], 'Hösten 1970 mötte Coleraine skotska Kilmarnock i Mässcupen. Hemma blev det 1–1.|I Skottland gjorde Des Dickson hattrick, och Coleraine vann med 3–2.|I debuten fem år tidigare hade de förlorat med sammanlagt 1–10 mot Dynamo Kiev.', 'cocl', ['orgryte-coleraine']],
  'larne-uppat': ['Från Inver Park till Gent', '2021–2024', ['larne'], 'Sommaren 2021 slog Larne ut danska AGF med sammanlagt 3–2.|Våren 2023 vann de ligan, efter 2–0 mot Crusaders.|Hösten 2024 spelade de i Conference Leagues ligafas. De förlorade mot bland andra Molde, men slog belgiska Gent med 1–0.', 'lacl', ['dickson', 'petrocub-guld']],
  'sex-pokaler': ['Sex pokaler på en säsong', '2001', ['valletta'], 'Valletta vann alla fem inhemska tävlingar 1997. Fyra år senare tog de sex pokaler på en säsong.|Sedan gick det utför. Våren 2024 åkte de ur högsta ligan för första gången, efter 0–4 mot Naxxar.|Året därpå vann de andraligan med en enda förlust. Nu är de favoriter till guldet enligt våra beräkningar.', 'mtvf', ['hamrun-hosten', 'marsaxlokk-guld']],
  'hamrun-hosten': ['Maltas första höst', '2025', ['valletta'], 'Sommaren 2025 slog Ħamrun ut Žalgiris efter 11–10 på straffar. Dynamo Kiev blev för svåra.|Men i playoff till Conference League slog de RFS med sammanlagt 3–2. Ingen maltesisk klubb hade nått en ligafas förut.|Den 27 november slog de Lincoln Red Imps med 3–1.', 'mtha', ['sex-pokaler', 'virtus-playoff']],
  'marsaxlokk-guld': ['Fiskebyn som vann ligan', '2007', ['marsaxlokk'], 'Våren 2007 slog Marsaxlokk tvåan Sliema Wanderers med 4–1 i näst sista omgången. Guldet var klart.|Daniel Bogdanović gjorde 31 mål den säsongen.|I Champions League-kvalet väntade Sarajevo. Det blev 0–6 och 1–3, men byn hade varit med.', 'mxcl', ['sex-pokaler', 'folgore-basel']]
});
