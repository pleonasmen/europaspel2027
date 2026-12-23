// Deep guides, part 6: Kosovo, North Macedonia, Montenegro, Albania and Slovenia.
const MKD = [['En öl, tack', 'Edno pivo, ve molam'], ['Skål', 'Na zdravje'], ['Tack', 'Blagodaram'], ['Heja Sirius!', 'Ajde, Sirius!']];
const MNE = [['En öl, tack', 'Jedno pivo, molim'], ['Skål', 'Živjeli'], ['Tack', 'Hvala'], ['Heja Sirius!', 'Ajmo, Sirius!']];
const IDK = 'Pass eller nationellt id-kort';

Object.assign(SOURCES, {
  prcl: ['Wikipedia: FC Prishtina', 'https://en.wikipedia.org/wiki/FC_Prishtina', LAST],
  macl: ['Wikipedia: Malisheva', 'https://en.wikipedia.org/wiki/KF_Malisheva', '6 dec 2026'],
  mawf: ['Wikipedia: Mirusha', 'https://en.wikipedia.org/wiki/Mirusha_Waterfalls', '2 jul 2026'],
  mapr: ['Wikivoyage: Prizren', 'https://en.wikivoyage.org/wiki/Prizren', LAST],
  stwv: ['Wikivoyage: Struga', 'https://en.wikivoyage.org/wiki/Struga', '2019–2020'],
  stoh: ['Wikivoyage: Ohrid', 'https://en.wikivoyage.org/wiki/Ohrid', LAST],
  stcl: ['Wikipedia: FC Struga', 'https://en.wikipedia.org/wiki/FC_Struga', '22 dec 2026'],
  stip: ['In Your Pocket: Versus', 'https://www.inyourpocket.com/ohrid/versus-beach-bar_162404v', 'via sökresultat dec 2026'],
  stta: ['TripAligner: Caffe Blloku', 'https://tripaligner.com/countries/north-macedonia-4/destinations/ohrid-4352/places/caffe-blloku-12825480', 'via sökresultat dec 2026'],
  sklg: ['LiberoGuide: Skopje', 'https://liberoguide.com/skopje/', 'odaterad'],
  skwv: ['Wikivoyage: Skopje', 'https://en.wikivoyage.org/wiki/Skopje', LAST],
  skva: ['Wikipedia: Vardar', 'https://en.wikipedia.org/wiki/FK_Vardar', LAST],
  skst: ['Wikipedia: Toše Proeski Arena', 'https://en.wikipedia.org/wiki/To%C5%A1e_Proeski_Arena', '12 dec 2026'],
  skob: ['In Your Pocket: Pivnica Star Grad', 'https://www.inyourpocket.com/skopje/pivnica-star-grad-temov_151452v', 'via sökresultat dec 2026'],
  kv17: ['Wikipedia: kvalet till Champions League 2017/18', 'https://en.wikipedia.org/wiki/2017%E2%80%9318_UEFA_Champions_League_qualifying_phase_and_play-off_round', LAST],
  tewv: ['Wikivoyage: Tetovo', 'https://en.wikivoyage.org/wiki/Tetovo', '2019–2020'],
  tecl: ['Wikipedia: Shkëndija', 'https://en.wikipedia.org/wiki/KF_Shk%C3%ABndija', LAST],
  test: ['Wikipedia: Ecolog Arena', 'https://en.wikipedia.org/wiki/Ecolog_Arena', '24 okt 2026'],
  pgwv: ['Wikivoyage: Podgorica', 'https://en.wikivoyage.org/wiki/Podgorica', LAST],
  pgcl: ['Wikipedia: Budućnost', 'https://en.wikipedia.org/wiki/FK_Budu%C4%87nost_Podgorica', LAST],
  pgst: ['Wikipedia: Podgorica City Stadium', 'https://en.wikipedia.org/wiki/Podgorica_City_Stadium', LAST],
  pgap: ['European Bar Guide: Akademija Piva', 'https://theeuropeanbarguide.com/pg-akademija-piva-podgorica/', 'via sökresultat dec 2026'],
  pgmc: ['Wanderlog: McCloud', 'https://wanderlog.com/place/details/2857456/scottish-pub-mccloud', 'via sökresultat dec 2026'],
  pgmo: ['Wanderlog: Morrison', 'https://wanderlog.com/it/place/details/9889171/morrison-pub', 'via sökresultat dec 2026'],
  tzwv: ['Wikivoyage: Tuzi', 'https://en.wikivoyage.org/wiki/Tuzi', 'odaterad'],
  tzcl: ['Wikipedia: Dečić', 'https://en.wikipedia.org/wiki/FK_De%C4%8Di%C4%87', '26 nov 2026'],
  ulwv: ['Wikivoyage: Ulcinj', 'https://en.wikivoyage.org/wiki/Ulcinj', '2015–2024'],
  ulcl: ['Wikipedia: Otrant', 'https://en.wikipedia.org/wiki/FK_Otrant', '26 nov 2026'],
  ulln: ['Lonely Planet: uteliv i Ulcinj', 'https://www.lonelyplanet.com/montenegro/coastal-montenegro/ulcinj/nightlife', 'via sökresultat dec 2026'],
  ulhw: ['Hostelworld: Montenegro', 'https://www.hostelworld.com/blog/?p=1303329', 'via sökresultat dec 2026'],
  bact: ['Culture Trip: barer i Bar', 'https://theculturetrip.com/europe/montenegro/articles/the-7-best-bars-in-bar-montenegro', 'odaterad, via sökresultat'],
  bato: ['Wikipedia: staden Bar', 'https://en.wikipedia.org/wiki/Bar,_Montenegro', LAST],
  bacl: ['Wikipedia: Mornar', 'https://en.wikipedia.org/wiki/FK_Mornar', '22 dec 2026'],
  bast: ['Wikipedia: Stadion Topolica', 'https://en.wikipedia.org/wiki/Stadion_Topolica', '24 okt 2026'],
  barw: ['Wikipedia: järnvägen Belgrad–Bar', 'https://en.wikipedia.org/wiki/Belgrade%E2%80%93Bar_railway', '26 aug 2026'],
  duwv: ['Wikivoyage: Durrës', 'https://en.wikivoyage.org/wiki/Durr%C3%ABs', LAST],
  ducl: ['Wikipedia: Teuta', 'https://en.wikipedia.org/wiki/KF_Teuta', '30 nov 2026'],
  dust: ['Wikipedia: Niko Dovana', 'https://en.wikipedia.org/wiki/Niko_Dovana_Stadium', '13 nov 2026'],
  dudo: ['Restaurant Guru: Dodona', 'https://restaurantguru.com/Dodona-Durres', 'via sökresultat dec 2026'],
  dubh: ['Restaurant Guru: Beer House', 'https://de.restaurantguru.com/Beer-House-Durres', 'via sökresultat dec 2026'],
  dusa: ['Wanderlog: The Saloon', 'https://wanderlog.com/place/details/3135680/the-saloon', 'via sökresultat dec 2026'],
  rrcl: ['Wikipedia: Egnatia', 'https://en.wikipedia.org/wiki/KF_Egnatia', '15 dec 2026'],
  rrst: ['Wikipedia: Arena Egnatia', 'https://en.wikipedia.org/wiki/Arena_Egnatia', '13 dec 2026'],
  rrgj: ['Gjirafa: buss Tirana–Rrogozhinë', 'https://travel.gjirafa.com/en/bus/tirane-ne-rrogozhine', 'läst 23 dec 2026'],
  rrwv: ['Wikivoyage: Tirana', 'https://en.wikivoyage.org/wiki/Tirana', LAST],
  rrho: ['In Your Pocket: Hops Bar', 'https://inyourpocket.com/albania/tirana/venues/hops-bar', 'via sökresultat dec 2026'],
  rrpa: ['In Your Pocket: Pans Microbrewery', 'https://www.inyourpocket.com/albania/tirana/venues/the-taproom-by-pans-microbrewery', 'via sökresultat dec 2026'],
  rrdu: ['Spotted by Locals: Duff', 'https://www.spottedbylocals.com/tirana/duff', 'apr 2025, via sökresultat'],
  kolg: ['LiberoGuide: Koper', 'https://liberoguide.com/koper/', 'odaterad'],
  kowv: ['Wikivoyage: Koper', 'https://en.wikivoyage.org/wiki/Koper', '2015–2023'],
  kocl: ['Wikipedia: FC Koper', 'https://en.wikipedia.org/wiki/FC_Koper', '29 nov 2026'],
  kost: ['Wikipedia: Bonifika', 'https://en.wikipedia.org/wiki/Bonifika_Stadium', '24 okt 2026'],
  mblg: ['LiberoGuide: Maribor', 'https://liberoguide.com/maribor/', 'odaterad'],
  mbnk: ['LiberoGuide: NK Maribor', 'https://liberoguide.com/nk-maribor/', 'odaterad'],
  mbwv: ['Wikivoyage: Maribor', 'https://en.wikivoyage.org/wiki/Maribor', LAST],
  mbcl: ['Wikipedia: NK Maribor', 'https://en.wikipedia.org/wiki/NK_Maribor', LAST],
  mbeu: ['Wikipedia: Maribor i Europa', 'https://en.wikipedia.org/wiki/NK_Maribor_in_European_football', LAST]
});

Object.assign(GUIDES, {
  pristina: {
    city: 'Pristina', club: 'prishtina', land: 'Kosovo', sky: ['#ffe0c6', '#d9a7a0'], ink: '#262b40', mid: '#5b6fa0',
    lead: 'Europas yngsta huvudstad, full av kaféer, med arenan mitt i stan och öl för en tjugofemma.',
    first: KVAL1,
    route: [
      ARN,
      ['Flyg till Pristina (PRN)', 'Norwegian flyger direkt från Arlanda en del av året.', 't083'],
      ['Buss 1A till centrum', 'Varannan timme, 25–50 minuter, 6 euro. Taxi har fast pris, 25 euro.', 'prwv'],
      ['Till Fadil Vokrri-stadion', 'Bredvid Ungdomspalatset, mitt i stan. Buss 1, 3, 4 och 6A stannar där.', 'prst'],
      NOAWAY
    ],
    pick: ['Soma Book Station', 'Bokhandel och bar bakom regeringsbyggnaden. Öppet till midnatt.', 'prwv'],
    pubs: [
      ['Soma Book Station', 'Fazli Grajçevci', 'Bokhandel och bar. Öppet 8–24, stängt söndag.', 'stan', '', 'prwv'],
      ['Miqt Pub', 'Fehmi Agani', 'Öppet 8–24 alla dagar.', 'stan', '', 'prwv'],
      ['Zanzi Jazz Bar', 'Fehmi Agani', 'Livemusik. Öppet 22–04, stängt söndag.', 'stan', '', 'prwv'],
      ['Hackerspace', 'Ganimete Tërbeshi 61', 'Bar i ett öppet hus för programmerare och pysslare.', 'stan', '', 'prwv'],
      ['Sabaja', 'Pristina', 'Kosovos hantverksbryggeri. Fråga efter ölen på barerna.', 'craft', '', 'prwv']
    ],
    match: [
      ['Fadil Vokrri-stadion', 'Tar 13 980. Den enda arenan i Kosovo som Uefa har godkänt.', 'prst'],
      ['Uppkallad efter en spelare', 'Fadil Vokrri spelade för Jugoslavien och var ordförande för Kosovos fotbollsförbund från 2008 till sin död 2018.', 't097 prst'],
      ['Klacken', 'Plisat. Plis är också namnet på den vita filthatt som albaner traditionellt bär.', 'prcl t098'],
      NOTICK
    ],
    food: [
      ['Baba Ganoush', 'Johan V. Hahn', 'Vegetarisk restaurang. Öppet 11–23, stängt söndag.', 'prwv'],
      ['Piccadilly Burektore', 'Agim Ramadani', 'Burek för 1,20 euro. Välj ost eller spenat. Stänger 15.', 'prwv'],
      ['Qebaptore Tara', 'Ibrahim Lutfiu', 'Grillade köttfärsrullar för 3 euro.', 'prwv']
    ],
    see: [
      ['Moder Teresas katedral', 'Utsikt från tornet för 1,50 euro.', 'prwv'],
      ['Självständighetsmuseet', 'Gratis. Öppet 10–17, stängt söndag.', 'prwv'],
      ['Nationalbiblioteket', '99 kupoler, helt täckt av ett metallnät. Se det och bestäm dig själv.', 't099'],
      ['Björnreservatet', 'Räddade björnar utanför stan. 2 euro.', 'prwv']
    ],
    warn: [
      SERB,
      ['Trafiken', 'Bilar kör upp på trottoaren och struntar i korsningar.', 'prwv'],
      ['Germiaparken', 'Håll dig på stigarna. De är minröjda.', 'prwv']
    ],
    prices: [['Flygbuss', '6 €'], ['Stadsbuss', '0,50 €'], ['Dagskort', '0,80 €'], ['Taxi i centrum', 'högst 4 €']], pricesS: 'prwv',
    phrases: ALB, pack: ['Pass (id-kort räcker inte från Sverige)', 'Kontanter i euro', 'Solskydd'],
    stories: ['norrkoping-pristina', 'mitropa']
  },
  malisheva: {
    city: 'Malisheva', base: 'Pristina', club: 'malisheva', land: 'Kosovo', sky: ['#f7e7c0', '#a8c6a2'], ink: '#24352f', mid: '#4a8a7a',
    lead: 'En småstad intill vattenfall och kanjoner. Bo i Pristina eller Prizren.',
    first: KVAL1,
    route: [
      ARN,
      ['Flyg till Pristina (PRN)', 'Norwegian flyger direkt från Arlanda en del av året.', 't083'],
      ['Hyrbil eller taxi till Malisheva', 'Vi har inte hittat någon busstidtabell.', ''],
      ['Eller stanna i Pristina', 'Bara arenan där är godkänd av Uefa, så matchen spelas troligen i huvudstaden.', 'prst'],
      NOAWAY
    ],
    pick: ['Destill', 'Bar i Prizren, den vackraste staden i närheten. Öppet 10–24.', 'mapr'],
    pubs: [
      ['Destill', 'Prizren', 'Öppet 10–24.', 'stan', '', 'mapr'],
      ['BarAca', 'Prizren', 'Ale och cider.', 'stan craft', '', 'mapr'],
      ['Te Kinezi', 'Bredvid ortodoxa kyrkan, Prizren', 'Bar i gamla stan.', 'stan', '', 'mapr'],
      ['Soma Book Station', 'Fazli Grajçevci, Pristina', 'Bokhandel och bar. Öppet 8–24, stängt söndag.', 'stan', '', 'prwv'],
      ['Miqt Pub', 'Fehmi Agani, Pristina', 'Öppet 8–24 alla dagar.', 'stan', '', 'prwv']
    ],
    match: [
      ['Troligen inte hemma', 'Liman Gegaj tar 1 800. Uefa har bara godkänt arenan i Pristina, så vänta på besked.', 'macl prst'],
      ['Ett lag på väg upp', 'Fjärde plats 2024, tredje 2025 och andra 2026.', 'macl'],
      NOTICK
    ],
    food: [
      ['Noja Kuzhinë', 'Prizren', 'Vegetariska rätter för 2–5 euro. Öppet 10–22.', 'mapr'],
      ['Çigköfte Evi', 'Prizren', 'Veganskt bulgurbröd. En euro för 100 gram.', 'mapr'],
      ['Baba Ganoush', 'Johan V. Hahn, Pristina', 'Vegetarisk restaurang.', 'prwv']
    ],
    see: [
      ['Mirushas vattenfall', 'Tolv fall och tretton sjöar i en kanjon. Det högsta är 22 meter.', 'mawf'],
      ['Prizrens fästning', 'Gratis, med utsikt över gamla stan.', 'mapr'],
      ['Arkeologiska museet i Prizren', '1 euro.', 'mapr']
    ],
    warn: [
      SERB,
      ['Uttagsautomater', 'Flera i Prizren tar 5 euro per uttag. Ta med euro hemifrån.', 'mapr'],
      ['Klipporna vid Mirusha', 'Folk hoppar från höga höjder. Gör inte det.', 'mawf']
    ],
    prices: [['Buss Pristina–Prizren', '5 €'], ['Taxi i Prizren', 'högst 3,50 €'], ['Flygbuss till Pristina', '6 €']], pricesS: 'mapr prwv',
    phrases: ALB, pack: ['Pass (id-kort räcker inte från Sverige)', 'Badkläder och bra skor', 'Kontanter i euro'],
    stories: ['malisheva-hibs']
  },
  struga: {
    city: 'Struga', club: 'struga', land: 'Nordmakedonien', sky: ['#ffe6cf', '#8fc3d6'], ink: '#1f3550', mid: '#2f86a6',
    lead: 'Fotboll på en strand vid en av Europas äldsta sjöar.',
    first: KVAL1,
    route: [
      ARN,
      ['Flyg till Ohrid (OHD) eller Skopje (SKP)', 'Räkna med byte. Från Skopje tar bussen till Ohrid ungefär fyra och en halv timme.', 'stoh'],
      ['Minibuss Ohrid–Struga', 'Var tjugonde till fyrtionde minut, 100 denarer. Delad taxi kostar lika mycket.', 'stwv'],
      ['Till Gradska Plaža', 'Arenan ligger på stranden, 500 meter öster om där floden lämnar sjön.', 'stwv'],
      NOAWAY
    ],
    pick: ['Versus Beach Bar', 'Terrass byggd ut över sjön.', 'stip'],
    pubs: [
      ['Versus Beach Bar', 'Vlado Maleski', 'Strandbar med terrass över vattnet. Öppet 9–01.', 'stan', '', 'stip stwv'],
      ['Caffe Blloku', 'Kej Boris Kidrič', 'Pub och bar vid floden.', 'stan', '', 'stta'],
      ['Aquarius', 'Vlado Maleski', 'Restaurang. Öppet 10–24.', 'stan mat', '', 'stwv']
    ],
    match: [
      ['Mellan 800 och 2 000 platser', 'Källorna är oense. Arenan är liten, så Europamatchen kan flyttas. Vänta på besked.', 'stwv stcl'],
      ['Nära gruppspelet', 'Sommaren 2023 var Struga två mål från Conference Leagues gruppspel.', 'stcl'],
      NOTICK
    ],
    food: [
      ['Gjomleze', 'Restaurangerna i stan', 'Lager på lager av pannkaka, gräddad under lock. Mjöl, vatten, salt och olja.', 'stwv'],
      ['Sveti Nikola', 'Goce Delčev 88', 'Lokal mat.', 'stwv'],
      ['Tavče gravče', 'Överallt', 'Bönor, ugnsbakade i lerkärl. Finns på många restauranger. Fråga om den är utan kött.', 't100']
    ],
    see: [
      ['Kaneokyrkan i Ohrid', 'Kyrkan på klippan över sjön. 100 denarer.', 'stoh'],
      ['Samuels fästning', 'Utsikt över hela Ohrid. 30 denarer.', 'stoh'],
      ['Poeternas bro', 'Här läser poeter från hela världen i augusti varje år.', 't101']
    ],
    warn: [
      ['Ohridöringen', 'Fridlyst på den här sidan sjön. Beställ något annat.', 'stoh'],
      ['Ohridpärlorna', 'De som säljs till turister är imitationer.', 'stoh'],
      ['Taxi vid stationen', '100–150 denarer är rimligt i Ohrid, men förare har begärt upp till 400. Kom överens om priset först.', 'stoh']
    ],
    prices: [['Minibuss Ohrid–Struga', '100 MKD'], ['Buss Skopje–Ohrid', 'från 830 MKD'], ['Båt till Sveti Naum', '900 MKD']], pricesS: 'stwv stoh',
    phrases: MKD, pack: ['Pass (id-kort räcker inte från Sverige)', 'Badkläder', 'Kontanter i denarer'],
    stories: ['struga-sommar']
  },
  skopje: {
    city: 'Skopje', club: 'vardar', land: 'Nordmakedonien', sky: ['#ffe3b5', '#e79a72'], ink: '#33263a', mid: '#a5483f',
    lead: 'Statyer överallt, en ottomansk basar och bryggeripub mitt emot en kyrka.',
    first: KVAL1,
    route: [
      ARN,
      ['Flyg till Skopje (SKP)', 'Direktflyg från Arlanda med Wizz Air, enligt linjelistan i december 2026.', 't004'],
      ['Flygbuss till centrum', '25 minuter, 199 denarer. Taxi 1 220 denarer.', 'skwv sklg'],
      ['Till Toše Proeski Arena', 'Arenan ligger i stadsparken. Det går att gå från det mesta i centrum.', 'sklg'],
      NOAWAY
    ],
    pick: ['Pivnica Star Grad', 'Familjen Temovs bryggeripub i gamla basaren, mitt emot kyrkan Sveti Spas.', 'skob'],
    pubs: [
      ['Pivnica Star Grad', 'Samoilova, gamla basaren', 'Landets första mikrobryggeri. Egen öl.', 'stan craft', '', 'skob'],
      ['Pub Porta', 'Bulevar Partizanski Odredi 21', 'Många öl och fotboll på tv.', 'stan tv craft', '', 'sklg'],
      ["St Patrick's", '13 Noemvri', 'Guinness, mat och match på tv.', 'stan tv mat', '', 'sklg'],
      ['Piazza Liberta', 'Dimitrie Čupovski 24', 'Den bästa i sitt kvarter, enligt en fotbollsguide.', 'stan', '', 'sklg'],
      ['Kolektiv', 'Makedonientorget', 'Samma ägare som Star Grad.', 'stan craft', '', 'skob']
    ],
    match: [
      ['Toše Proeski Arena', 'Tar 33 011 och är landets nationalarena. Uppkallad efter en folkkär sångare.', 'skst'],
      ['Gles publik', 'I kvalet 2026 kom 3 512 mot KuPS.', 'q26'],
      ['Klacken', 'Komiti, grundad 1987. Laget spelar i rött och svart.', 'skva'],
      NOTICK
    ],
    food: [
      ['Burek', 'Bagerierna i basaren', 'Fylld med ost, spenat eller kött.', 'skwv'],
      ['Sjopskasallad', 'Alla restauranger', 'Tomat, gurka, paprika och riven vit ost.', 'skwv'],
      ['Pelister', 'Makedonientorget 7', 'Stor restaurang vid torget.', 'skwv']
    ],
    see: [
      ['Stenbron och basaren', 'Gå över floden från det nya till det gamla.', 't102'],
      ['Matkakanjonen', 'Kajak, kloster och grottor strax utanför stan.', 'skwv'],
      ['Alla statyerna', 'Projektet Skopje 2014 planerade över 40 monument och runt 20 byggnader. Räkna dem, om du orkar.', 't103']
    ],
    warn: [
      ['Taxi', 'Kräv taxametern. En resa i stan ska inte kosta mer än 300 denarer.', 'skwv'],
      ['Busstationen', 'Tacka nej till dem som erbjuder skjuts.', 'skwv'],
      ['Ficktjuvar', 'Vanligast vid sevärdheterna.', 'skwv']
    ],
    prices: [['Flygbuss', '199 MKD'], ['Stadsbuss', '35–50 MKD'], ['Dagskort', '120 MKD'], ['Taxi från flygplatsen', '1 220 MKD']], pricesS: 'skwv sklg',
    phrases: MKD, pack: ['Pass (id-kort räcker inte från Sverige)', 'Solskydd, det är 32 grader', 'Vattenflaska'],
    stories: ['vardar-malmo', 'fenerbahce']
  },
  tetovo: {
    city: 'Tetovo', base: 'Skopje', club: 'shkendija', land: 'Nordmakedonien', sky: ['#fbe9cc', '#b7c7a4'], ink: '#2c2d3e', mid: '#8c5a4a',
    lead: 'Staden med den målade moskén. Matchen spelas troligen i Skopje, för arenan byggs om.',
    first: KVAL1B,
    route: [
      ARN,
      ['Flyg till Skopje (SKP)', 'Direktflyg från Arlanda med Wizz Air, enligt linjelistan i december 2026.', 't004'],
      ['Flygbuss till Skopje', '25 minuter, 199 denarer.', 'skwv'],
      ['Buss till Tetovo', 'Varje halvtimme, 50–60 minuter, 110 denarer.', 'tewv'],
      NOAWAY
    ],
    pick: ['Pivnica Star Grad', 'I Skopje, där du troligen ser matchen. Egen öl i gamla basaren.', 'skob'],
    pubs: [
      ['Pivnica Star Grad', 'Samoilova, Skopje', 'Landets första mikrobryggeri.', 'stan craft', '', 'skob'],
      ['Pub Porta', 'Bulevar Partizanski Odredi 21, Skopje', 'Många öl och fotboll på tv.', 'stan tv craft', '', 'sklg'],
      ["St Patrick's", '13 Noemvri, Skopje', 'Guinness, mat och match på tv.', 'stan tv mat', '', 'sklg'],
      ['Kaféerna i Tetovo', 'Centrum', 'Många kaféer och några barer. Alla serverar inte alkohol, så fråga.', 'stan', '', 'tewv']
    ],
    match: [
      ['Troligen i Skopje', 'Arenan i Tetovo började rivas i april 2024. Kvalet 2025 spelades på Toše Proeski Arena.', 'test q25'],
      ['Stora kvällar', 'Mot Qarabağ i augusti 2025 kom nästan 16 000.', 'q25'],
      NOTICK
    ],
    food: [
      ['Burek', 'Bagerierna', 'Med ost eller kött.', 'tewv'],
      ['Tavče gravče', 'Restaurangerna', 'Bönor, ugnsbakade i lerkärl. Fråga om den är utan kött.', 't100'],
      ['3 Fenera', 'Dervish Cara 8', 'Restaurang i centrum.', 'tewv']
    ],
    see: [
      ['Målade moskén', 'Täckt av blommor och mönster, inne som ute.', 'tewv'],
      ['Arabati Baba Tekke', 'Gammalt dervischkloster med trädgård.', 'tewv'],
      ['Fästningen', 'Ruiner och utsikt över dalen.', 'tewv']
    ],
    warn: [
      ['Språket', 'Här bor både albaner och makedonier. Undvik att kalla staden för det ena eller det andra.', 'tewv'],
      ['Rakijan', 'Starkare än du tror.', 'tewv'],
      ['Fel stad', 'Boka inget i Tetovo innan arenan är bekräftad.', '']
    ],
    prices: [['Flygbuss', '199 MKD'], ['Buss Skopje–Tetovo', '110 MKD']], pricesS: 'skwv tewv',
    phrases: [['En öl, tack (albanska)', 'Një birrë, ju lutem'], ['En öl, tack (makedonska)', 'Edno pivo, ve molam'], ['Skål', 'Gëzuar / Na zdravje'], ['Heja Sirius! (albanska)', 'Forca, Sirius!']],
    pack: ['Pass', 'Solskydd', 'Kontanter i denarer'],
    stories: ['aik-shkendija']
  },
  podgorica: {
    city: 'Podgorica', club: 'buducnost', land: 'Montenegro', sky: ['#ffe5c0', '#b6c9b0'], ink: '#243043', mid: '#3e6e9c',
    lead: 'Europas kanske minst turistiga huvudstad, med arenan mitt i stan och havet en tågresa bort.',
    first: KVAL1,
    route: [
      ARN,
      ['Flyg till Podgorica (TGD)', 'Ingen direktlinje från Arlanda i linjelistan från december 2026. Tivat, knappt två timmar bort, har flyg från Arlanda en del av året.', 't004 t104 pgwv'],
      ['Tåg från flygplatsen', 'Gå en kilometer till stationen Aerodrom. Åtta minuter, 1,20 euro, ungefär varje timme.', 'pgwv'],
      ['Eller taxi', 'Fast pris 12–15 euro. Fråga om det gäller bilen eller per person.', 'pgwv'],
      ['Till arenan', 'Några kvarter från huvudtorget. Du kan gå.', 'pgst pgwv'],
      NOAWAY
    ],
    pick: ['Akademija Piva', 'Bryggeri och bar. Stadens första ställe med hantverksöl.', 'pgap'],
    pubs: [
      ['Akademija Piva', 'Moskovska', 'Egen hantverksöl.', 'stan craft', '', 'pgap'],
      ['Scottish Pub McCloud', 'Hercegovačka 3', 'Stort urval av öl och whisky. Bra för match.', 'stan tv craft', '', 'pgmc'],
      ['Morrison Pub', 'Njegoševa', 'Pub med frågesport om fotboll.', 'stan', '', 'pgmo'],
      ['Alpe Bar', 'Bulevar Svetog Petra Cetinjskog 88', 'Pizzeria och kafé.', 'stan mat', '', 'pgwv']
    ],
    match: [
      ['Podgorica City Stadium', 'Tar runt 11 000 och ligger under kullen Gorica.', 'pgst'],
      ['Klacken', 'Varvari, på norra läktaren.', 'pgst'],
      ['Publik', '6 150 såg Budućnost spela 2–2 mot Noah i kvalet 2025.', 'q25'],
      NOTICK
    ],
    food: [
      ['Pizzeria Calabria', 'Miljana Vukova 57', 'Vedugnsbakad pizza från Neapel.', 'pgwv'],
      ['Duhovni centar', 'Njegoševa 27', 'Montenegrinsk mat.', 'pgwv'],
      ['Kačamak', 'Traditionella restauranger', 'Majsgröt med krossad potatis och ost. Mättar en hel bortasektion.', 't105']
    ],
    see: [
      ['Doclea', 'Romerska ruiner strax utanför stan. Gratis.', 'pgwv'],
      ['Skadarsjön', 'Balkans största sjö. Tåget mot Bar går över den.', 'pgwv'],
      ['Kusten', 'Tåg till Bar på en timme för 2,40 euro.', 'pgwv']
    ],
    warn: [
      ['Taxi', 'Bestäm priset innan du sätter dig, eller använd TeslaGo eller MonteGo. I stan räcker 3–4 euro.', 'pgwv'],
      ['Flygbussen', 'Chauffören har tagit 5 euro, mer än annonserat.', 'pgwv'],
      ['Värmen', 'Normalt 33–34 grader på dagen i juli.', 't106']
    ],
    prices: [['Tåg från flygplatsen', '1,20 €'], ['Stadsbuss', '0,90 €'], ['Taxi i stan', '3–4 €'], ['Tåg till Bar', '2,40 €']], pricesS: 'pgwv',
    phrases: MNE, pack: ['Pass', 'Badkläder till kusten', 'Solskydd'],
    stories: ['buducnost-oster', 'deportivo']
  },
  tuzi: {
    city: 'Tuzi', base: 'Podgorica', club: 'decic', land: 'Montenegro', sky: ['#ffe9c4', '#d9b38a'], ink: '#2b2a3c', mid: '#a4453f',
    lead: 'En albansk småstad en mil från Podgorica. Bo i huvudstaden och ta bussen för en euro.',
    first: KVAL1,
    route: [
      ARN,
      ['Flyg till Podgorica (TGD)', 'Ingen direktlinje från Arlanda i linjelistan från december 2026. Tivat, knappt två timmar bort, har flyg från Arlanda en del av året.', 't004 t104 pgwv'],
      ['Tåg från flygplatsen', 'Gå en kilometer till stationen Aerodrom. Åtta minuter, 1,20 euro.', 'pgwv'],
      ['Buss 41 eller 42 till Tuzi', 'Från hållplatsen framför busstationen i Podgorica. 1 euro.', 'tzwv'],
      ['Till Tuško Polje', 'Arenan ligger centralt.', 'tzwv'],
      NOAWAY
    ],
    pick: ['Akademija Piva', 'Hantverksöl i Podgorica före bussen till Tuzi.', 'pgap'],
    pubs: [
      ['Akademija Piva', 'Moskovska, Podgorica', 'Egen hantverksöl.', 'stan craft', '', 'pgap'],
      ['Scottish Pub McCloud', 'Hercegovačka 3, Podgorica', 'Stort urval av öl och whisky. Bra för match.', 'stan tv craft', '', 'pgmc'],
      ['Morrison Pub', 'Njegoševa, Podgorica', 'Pub med frågesport om fotboll.', 'stan', '', 'pgmo'],
      ['Hotel Liria', 'Centrum, Tuzi', 'Mat inne eller i ett lusthus.', 'arena mat', '', 'tzwv']
    ],
    match: [
      ['Tuško Polje', 'Tar 2 000. Rekordet är 3 000, mot Budućnost 2006.', 'tzcl'],
      ['Kontrollera arenan', 'Vi har inte hittat var de senaste Europamatcherna spelades.', ''],
      NOTICK
    ],
    food: [
      ['Hotel Liria', 'Centrum, Tuzi', 'Stadens restaurang i vår källa. Fråga efter något utan kött.', 'tzwv'],
      ['Marknaden', 'Tuzi', 'Frukt, ost och bröd. Öppet till 14.', 'tzwv'],
      ['Pizzeria Calabria', 'Miljana Vukova 57, Podgorica', 'Vedugnsbakad pizza.', 'pgwv']
    ],
    see: [
      ['Skadarsjön', 'Sju kilometer bort.', 'tzwv'],
      ['Cijevnas kanjon', 'Badplats på väg mot Podgorica.', 'tzwv'],
      ['Shkodër i Albanien', 'Delad taxi över gränsen för 5 euro per person.', 'tzwv']
    ],
    warn: [
      ['Taxi', 'Ta inte dem som ropar vid busstationen. De vill ha 10 euro.', 'tzwv'],
      ['Sista bussen', 'Vi har inte hittat någon tidtabell. Ordna hemresan före matchen.', '']
    ],
    prices: [['Buss Podgorica–Tuzi', '1 €'], ['Minibuss', 'ca 2 €'], ['Taxi', '10 €']], pricesS: 'tzwv',
    phrases: ALB, pack: ['Pass', 'Badkläder', 'Småpengar till bussen'],
    stories: ['decic-guld']
  },
  ulcinj: {
    city: 'Ulcinj', club: 'otrant', land: 'Montenegro', sky: ['#ffe0b8', '#7fc0cc'], ink: '#24324a', mid: '#2a8f9c',
    lead: 'Tolv kilometer sandstrand, en gammal piratstad och arenan intill havet.',
    first: KVAL1,
    route: [
      ARN,
      ['Flyg till Podgorica (TGD) eller Tivat (TIV)', 'Båda ligger ungefär sju mil bort.', 'ulwv'],
      ['Buss till Ulcinj', 'Från Podgorica åtta gånger om dagen, två timmar, 6 euro.', 'ulwv'],
      ['Busstationen till gamla stan', 'En halvtimme till fots eller taxi för 3–5 euro.', 'ulwv'],
      ['Till Olympic Stadium', 'Arenan ligger vid Velika Plaža, utanför stan.', 'ulcl'],
      NOAWAY
    ],
    pick: ['Sunset Beach', 'Liten strandbar på klipporna under gamla stan.', 'ulln'],
    pubs: [
      ['Sunset Beach', 'Västra sidan av gamla stan', 'Solsängar och bord på klipporna.', 'stan', '', 'ulln'],
      ['Provocateur', 'Mala Plaža', 'Klubb på en gård i strandens västra ände. Lugnare än den ser ut.', 'stan', '', 'ulln'],
      ['Barerna på Mala Plaža', 'Under gamla stan', 'Här finns de flesta barerna. En öl kostar 2–3 euro.', 'stan billigt', '2–3 €', 'ulwv ulhw']
    ],
    match: [
      ['Olympic Stadium', '1 500 sittplatser vid Velika Plaža.', 'ulcl'],
      ['Kan bli flyttad', 'Klubben har aldrig spelat i Europa, enligt våra källor. Uefa måste godkänna arenan först.', 'ulcl'],
      ['Nykomling', 'Vann andraligan 2026 och är nya i högsta ligan.', 'ulcl'],
      NOTICK
    ],
    food: [
      ['Kaféet på Hafiz Ali Ulqinaku', 'En trappa upp', 'Falafel, pommes och kebab för 1–3 euro.', 'ulwv'],
      ['Restaurant Old Town', 'Vid stranden', 'Pizza och pasta för 3–7 euro.', 'ulwv'],
      ['Antigona', 'Gamla stan', 'Bara fisk och skaldjur, men utsikten är fin.', 'ulwv']
    ],
    see: [
      ['Gamla stan', 'Murar och gränder på en klippa över havet.', 'ulwv'],
      ['Velika Plaža', 'Mil av sand och grunt vatten.', 'ulwv'],
      ['Flamingorna i saltdammarna', 'Fågelreservat med fri entré.', 'ulwv'],
      ['Ada Bojana', 'Ö i en flodmynning vid gränsen till Albanien. 6 euro.', 'ulwv']
    ],
    warn: [
      ['Fiskpriset', 'Räknas per kilo före tillagning. Fråga vad din fisk kostar.', 'ulwv'],
      ['Taxi', 'Uber och Bolt finns inte. Ta bilar med TX på skylten.', 'ulwv'],
      ['Branta gator', 'Hala, utan trottoar och med snabba bilar.', 'ulwv']
    ],
    prices: [['Buss från Podgorica', '6 €'], ['Taxi till gamla stan', '3–5 €'], ['Pizza', '3–7 €']], pricesS: 'ulwv',
    phrases: ALB, pack: ['Pass', 'Badkläder', 'Myggmedel'],
    stories: ['otrant-tolv']
  },
  barmne: {
    city: 'Bar', club: 'mornar', land: 'Montenegro', sky: ['#ffe2bf', '#8fb9cf'], ink: '#22314a', mid: '#4d7f4a',
    lead: 'Hamnstaden heter faktiskt Bar. Tåget från Belgrad slutar här, vid havet.',
    first: KVAL1,
    route: [
      ARN,
      ['Flyg till Podgorica (TGD)', 'Ingen direktlinje från Arlanda i linjelistan från december 2026. Tivat, knappt två timmar bort, har flyg från Arlanda en del av året.', 't004 t104 pgwv'],
      ['Tåg till Bar', 'Ungefär en timme, 2,40 euro. Stationen Aerodrom ligger en kilometer från terminalen.', 'pgwv'],
      ['Till Topolica', 'Arenan ligger ungefär en kilometer från centrum.', 'bast bato'],
      NOAWAY
    ],
    pick: ['Green Mill', 'Här festar staden, på öl eller rakija.', 'bact'],
    pubs: [
      ['Green Mill', 'Bar', 'Stadens festställe, enligt en reseguide.', 'stan', '', 'bact'],
      ['Irish Pub Dublin', 'Bar', 'Irländsk pub.', 'stan', '', 'bact'],
      ['Pub Galerija', 'Bar', 'Nämns i samma guide.', 'stan', '', 'bact'],
      ["Jack's Bar", 'Bar', 'Nämns i samma guide.', 'stan', '', 'bact']
    ],
    match: [
      ['Topolica', 'Tar 2 200 eller 2 500, beroende på källa. Renoverad 2019.', 'bast'],
      ['Tre lag delar', 'Mornar, Sloga och Hajduk Bar spelar alla här.', 'bast'],
      ['Kontrollera arenan', 'Vi har inte hittat om den är godkänd för Europa.', ''],
      NOTICK
    ],
    food: [
      ['Olivolja från Bar', 'Butiker och marknader', 'Trakten är känd för sina olivlundar. Köp med en flaska hem.', 'bato'],
      ['Kačamak', 'Traditionella restauranger', 'Majsgröt med krossad potatis och ost.', 't105'],
      ['Burek', 'Bagerierna', 'Finns med ost, spenat, potatis eller kött. Ost heter sir.', 't107']
    ],
    see: [
      ['Stari Bar', 'Ruinstad på en höjd ovanför hamnen.', 'bato'],
      ['Det gamla olivträdet', 'Sägs vara över 2 000 år.', 't108'],
      ['Kung Nikolas palats', 'Museum vid stranden.', 'bato']
    ],
    warn: [
      ['Söka på nätet', 'Skriv Bar Montenegro. Annars får du alla barer i världen.', ''],
      ['Nattåget', 'Till Belgrad tar det ungefär elva timmar. Räkna med förseningar.', 'bato'],
      ['Tunna tips', 'Vi har bara hittat en äldre barguide. Fråga på plats.', '']
    ],
    prices: [['Tåg från Podgorica', '2,40 €']], pricesS: 'pgwv',
    phrases: MNE, pack: ['Pass', 'Badkläder', 'Solskydd'],
    stories: ['mornar-europa', 'belgrad-bar']
  },
  durres: {
    city: 'Durrës', club: 'teuta', land: 'Albanien', sky: ['#ffdfbd', '#86bccb'], ink: '#2b2b42', mid: '#3d7fa6',
    lead: 'Strandstad med en romersk amfiteater mitt bland husen.',
    first: KVAL1,
    route: [
      ARN,
      ['Flyg till Tirana (TIA)', 'Direktflyg från Arlanda med Ryanair och Wizz Air, enligt linjelistan i december 2026.', 't004'],
      ['Buss direkt till Durrës', 'Varje eller varannan timme från flygplatsen, 600 lek.', 'duwv'],
      ['Eller via Tirana', 'Varje halvtimme, 45 minuter, 180 lek.', 'duwv'],
      ['Till Niko Dovana', 'Arenan ligger en kilometer norr om hamnen.', 'duwv'],
      NOAWAY
    ],
    pick: ['Bar Madrid', 'Sportbar en trappa upp, med stor tv och biljard.', 'duwv'],
    pubs: [
      ['Bar Madrid', 'Durrës', 'Stor tv och biljard. En Korça kostar 150 lek.', 'stan tv billigt', '150 ALL', 'duwv'],
      ['Dodona Sports Bar', 'Rruga Taulantia', 'Sportbar med uteservering. Öppet 8–03.', 'stan', '', 'dudo'],
      ['Beer House', 'Rruga Pavarësia 193', 'Ölbar.', 'stan', '', 'dubh'],
      ['The Saloon', 'Durrës', 'Populär bar med mat.', 'stan mat', '', 'dusa'],
      ['Portiku Wine Bar', 'Durrës', 'Vinbar. Öppet 9–23.30 i början av veckan.', 'stan', '', 'duwv']
    ],
    match: [
      ['Niko Dovana', 'Tar 12 040, varav 4 340 sittplatser. Landslaget har spelat här.', 'dust'],
      ['Kontrollera arenan', 'Vi har inte hittat var Teuta spelade sina senaste Europamatcher hemma.', ''],
      NOTICK
    ],
    food: [
      ['Saf', 'Durrës', 'Traditionell lunch för 200–500 lek. Öppet 9–15.', 'duwv'],
      ['Mema House', 'Durrës', 'Öppet 8–22.', 'duwv'],
      ['Byrek', 'Bagerierna', 'Paj med ost eller spenat. Finns också med kött.', 't107']
    ],
    see: [
      ['Amfiteatern', 'Romersk, med hus byggda runt om. Du ser den gratis från utsidan.', 'duwv'],
      ['Fatihmoskén', 'Från 1503. Gratis.', 'duwv'],
      ['Stranden', 'Långa sandstränder söder om stan.', 'duwv']
    ],
    warn: [
      ['Kliv av i tid', 'Bussar söderut stannar vid Plepa, inte i centrum.', 'duwv'],
      ['Taxi', 'Bestäm priset först eller kräv taxameter.', 'duwv']
    ],
    prices: [['Buss från flygplatsen', '600 ALL'], ['Buss till Tirana', '180 ALL'], ['Lokalbuss', '40 ALL'], ['Korça på Bar Madrid', '150 ALL']], pricesS: 'duwv',
    phrases: ALB, pack: ['Pass (id-kort räcker inte från Sverige)', 'Badkläder', 'Kontanter i lek'],
    stories: ['teuta-bortamal']
  },
  rrogozhine: {
    city: 'Rrogozhinë', base: 'Tirana', club: 'egnatia', land: 'Albanien', sky: ['#ffe8c2', '#c9c08a'], ink: '#30302f', mid: '#4f8a5a',
    lead: 'Mästarna från en småstad längs den gamla romerska vägen. Bo i Tirana eller Durrës.',
    first: KVAL1,
    route: [
      ARN,
      ['Flyg till Tirana (TIA)', 'Direktflyg från Arlanda med Ryanair och Wizz Air, enligt linjelistan i december 2026.', 't004'],
      ['Till Tirana centrum', '17 kilometer. Ta flygbuss eller taxi med taxameter.', 'rrwv'],
      ['Buss Tirana–Rrogozhinë', 'Ungefär en och en halv timme, runt 350 lek. Går från östra bussterminalen, sista turen klockan 15.', 'rrgj'],
      ['Till Egnatia Arena', 'Mitt i en stad med 7 000 invånare. Du hittar.', 'rrst'],
      NOAWAY
    ],
    pick: ['Hops Bar', 'Över hundra sorters öl i Tirana. I Rrogozhinë har vi inte hittat någon pub alls.', 'rrho'],
    pubs: [
      ['Hops Bar', 'Tirana', 'Över hundra sorters öl.', 'stan craft', '', 'rrho'],
      ['The Taproom by Pans', 'Väster om centrum, Tirana', 'Lugn bar hos ett litet bryggeri.', 'stan craft', '', 'rrpa'],
      ['Duff Sports Bar', 'Tirana', 'Amerikansk sportbar med grill.', 'stan tv mat', '', 'rrdu'],
      ['Tulla', 'Tirana', 'Skivbutik och bar.', 'stan', '', 'rrwv']
    ],
    match: [
      ['Egnatia Arena', 'Hemmamatcherna i kvalet 2026 spelades här. Mot Celje kom 4 000.', 'q26'],
      ['Stark hemmaplan', 'Sommaren 2026 slog de Petrocub med 6–1 här.', 'q26'],
      NOTICK
    ],
    food: [
      ['Byrek', 'Bagerierna', 'Paj med ost eller spenat. Finns också med kött.', 't107'],
      ['Fërgesë', 'Restauranger i Tirana', 'Paprika, tomat, lök och albansk färskost i gryta.', 't109'],
      ['Lunch i Tirana', 'Före bussen', 'I Rrogozhinë har vi inte hittat några säkra tips.', '']
    ],
    see: [
      ["Bunk'Art", 'Kalla krigets bunkrar som museum i Tirana. 700 lek.', 'rrwv'],
      ['Dajtis linbana', 'Upp på berget för 700 lek enkel resa.', 'rrwv'],
      ['Bashtova', 'Medeltida fästning nära kusten.', 'rrcl']
    ],
    warn: [
      ['Demonstrationer', 'Protester i Tirana sedan maj 2026, mest lugna. Håll dig undan stora folksamlingar.', 'rrwv'],
      ['Sista bussen', 'Sista bussen från Tirana går klockan 15. Räkna inte med buss hem efter matchen. Ordna bil eller bo i Durrës.', 'rrgj'],
      ['Taxi', 'Kräv taxameter.', 'rrwv']
    ],
    prices: [['Stadsbuss i Tirana', '40 ALL'], ['Taxi i Tirana', '400–800 ALL'], ['Buss till Rrogozhinë', 'ca 350 ALL']], pricesS: 'rrwv rrgj',
    phrases: ALB, pack: ['Pass (id-kort räcker inte från Sverige)', 'Kontanter i lek', 'Solskydd, det är 31 grader'],
    stories: ['egnatia-straffar']
  },
  koper: {
    city: 'Koper', club: 'koper', land: 'Slovenien', sky: ['#ffe4c6', '#8cc0d0'], ink: '#26344c', mid: '#c0793f',
    lead: 'Venetiansk hamnstad vid Adriatiska havet, med belgisk öl på ett torg.',
    first: KVAL1,
    route: [
      ARN,
      ['Flyg till Ljubljana (LJU) eller Trieste (TRS)', 'Ryanair lägger ner direktlinjen till Trieste sommaren 2027. Räkna med ett byte på vägen.', 't139'],
      ['Buss via Trieste', 'Bussen från flygplatsen till Trieste tar ungefär en timme och går varje halvtimme. Därifrån går bussen till Koper på 45 minuter för 3–5 euro, men inte på söndagar.', 'kolg kowv'],
      ['Eller från Ljubljana', 'Buss på en och en halv till två timmar, 10 euro.', 'kolg'],
      ['Till Bonifika', '500 meter söder om centrum. Fem minuter från stationen.', 'kowv kolg'],
      NOAWAY
    ],
    pick: ['Bander Bar', 'Slovensk och belgisk öl, sportkanaler och storbild på terrassen.', 'kolg'],
    pubs: [
      ['Bander Bar', 'Muzejski trg', 'Ovanlig öl från Slovenien och Belgien. Storbild ute.', 'stan craft tv', '', 'kolg'],
      ['Lord Byron Pub', 'Repičeva 2', 'Fotboll på tv och Guinness på fat.', 'stan tv', '', 'kolg kowv'],
      ['Bar Cameral', 'Čevljarska 14', 'Sex hantverksöl på fat.', 'stan craft', '', 'kowv'],
      ['Forum Bar', 'Vid marknaden', 'Sport på tv, inne och ute.', 'stan tv', '', 'kolg'],
      ['Kavarna Kapitanija', 'Strandpromenaden', 'Tv, öl och havsutsikt.', 'stan tv', '', 'kolg'],
      ['Pri Tinetu', 'Gortanov trg 13', 'Laško och mycket billig lunch.', 'stan billigt mat', '', 'kolg']
    ],
    match: [
      ['Bonifika', 'Tar 4 047. En gång kom 10 500, mot Olimpija 1987.', 'kocl kost'],
      ['Allt på gångavstånd', 'Station, arena, torg och hav ligger inom en kilometer.', 'kowv kolg'],
      NOTICK
    ],
    food: [
      ['Avokado', 'Gortanov trg 4', 'Vegetariskt och veganskt. Vardagar 8–17.', 'kowv'],
      ['Fritolin', 'Pristaniška 2', 'Friterad fisk och bläckfisk för 4–7 euro.', 'kowv'],
      ['Fuži', 'Restaurangerna', 'Traditionell pasta från Istrien. Fråga efter en sås utan kött.', 't111']
    ],
    see: [
      ['Stadstornet', 'Utsikt från Titotorget. 5 euro.', 'kowv'],
      ['Piran', 'Tillhörde Venedig från 1283 till 1797. Bussen från Koper tar 20 minuter.', 't112 t113'],
      ['Hrastovlje', 'Kyrka med en medeltida dödsdans, sju meter lång.', 't114']
    ],
    warn: [
      ['Taxi vid stationen', 'Kan ta mer än dubbelt. 3 euro är normalt i stan.', 'kowv'],
      ['Vinjett', 'Krävs på slovenska motorvägar om du hyr bil.', 'kowv'],
      ['Stängda ställen', 'Flera tips i guiderna är gamla. Kolla innan du går långt.', 'kowv']
    ],
    prices: [['Buss Trieste–Koper', '3–5 €'], ['Buss från Ljubljana', '10 €'], ['Stadsbuss', '0,80 €'], ['Taxi i stan', 'ca 3 €']], pricesS: 'kolg kowv',
    phrases: SLO, pack: [IDK, 'Badkläder', 'Solskydd'],
    stories: ['helsingborg-koper', 'koper-dinamo']
  },
  maribor: {
    city: 'Maribor', club: 'maribor', land: 'Slovenien', sky: ['#f3e3ef', '#d9a9c0'], ink: '#33264a', mid: '#6b3f8c',
    lead: 'Lila tröjor, världens äldsta vinstock och en klubb som brukar möta svenskar.',
    first: KVAL1,
    route: [
      ARN,
      ['Flyg till Graz (GRZ) eller Wien (VIE)', 'Från Graz går ett direkttåg om dagen, en timme och 16 euro.', 'mblg'],
      ['Eller via Ljubljana', 'Tåg varje eller varannan timme, 16 euro.', 'mblg'],
      ['Till Ljudski vrt', '500 meter norr om centrum. Från stationen är det en dryg kilometer.', 'mbwv mblg'],
      NOAWAY
    ],
    pick: ['Gambrinus', 'Stadens bästa bar, enligt en fotbollsguide. Tjeckisk öl från Poutník.', 'mblg'],
    pubs: [
      ['Gambrinus', 'Gledališka 11', 'Tjeckisk öl från Poutník.', 'stan craft', '', 'mblg'],
      ['Branik Tennis Club', 'Bakom arenan', 'Stor tv och Union på fat.', 'arena tv', '', 'mbnk mblg'],
      ['Tribuna', 'Inne på arenan', 'Laško och Union på matchdagen.', 'arena', '', 'mbnk'],
      ['The Living Room', 'Glavni trg', 'Fotboll på tv, gästöl och whisky.', 'stan tv craft', '', 'mblg'],
      ["Patrick's", 'Poštna', 'Fotbollspub sedan 1998.', 'stan tv', '', 'mblg'],
      ['Štajerc', 'Vetrinjska 30', 'Eget öl. Varmrätter för 7–10 euro.', 'stan craft mat', '', 'mbwv']
    ],
    match: [
      ['Ljudski vrt', 'Tar 11 709. Namnet betyder folkets trädgård.', 'mbcl'],
      ['Biljetter', '10 euro på tre av läktarna i ligan. Kassan öppnar 90 minuter före.', 'mbnk'],
      ['Klacken', 'Viole, i lila, på södra läktaren.', 'mbnk']
    ],
    food: [
      ['Mr. Falafel', 'Gosposka 30', 'Många vegetariska rätter.', 'mbwv'],
      ['City Grill', 'Slovenska 18', 'Ćevapčići för ungefär 4 euro.', 'mbwv'],
      ['Mak', 'Osojnikova 20', 'Långsam lyxmiddag. Varmrätter från 18 euro.', 'mbwv']
    ],
    see: [
      ['Stara trta', 'Världens äldsta vinstock växer på en husvägg vid floden.', 'mbwv'],
      ['Lent', 'Äldsta delen av stan, vid Drava. Här växer världens äldsta vinranka.', 'mbwv'],
      ['Pohorje', 'Berget intill stan, med linbana och vandring.', 'mbwv']
    ],
    warn: [
      ['Derbyt', 'Är Olimpija i stan samma vecka kan det bli bråk.', 'ljol'],
      ['Flygplatsen', 'Maribor har en, men inga reguljära flyg.', 'mbwv'],
      ['Bussbiljett', '2 euro ombord men 80 cent i kiosken.', 'mblg']
    ],
    prices: [['Tåg från Ljubljana eller Graz', '16 €'], ['Buss, i kiosk', '0,80 €'], ['Taxi station–arena', 'högst 6 €']], pricesS: 'mblg',
    phrases: SLO, pack: [IDK, 'Regnjacka', 'Något svart och blått mot allt det lila'],
    stories: ['maribor-svenskar', 'maribor-liverpool', 'evigt-derby']
  }
});

Object.assign(STORIES, {
  mitropa: ['Fyra länder, en cup', '1984', ['pristina'], 'Mitropacupen spelades av klubbar från Centraleuropa. Säsongen 1983/84 var Prishtina med.|De slog tjeckoslovakiska Teplice med 2–0 och ungerska Vasas med 4–2.|Mot österrikiska Eisenstadt räckte det inte, och Prishtina slutade tvåa. Kosovo var då en del av Jugoslavien.', 'prcl', ['norrkoping-pristina']],
  'malisheva-hibs': ['Ett mål från Edinburgh', '2026', ['malisheva', 'edinburgh'], 'Malisheva spelade i andraligan så sent som 2021. Fem år senare mötte de Hibernian i Conference League-kvalet.|De vann den ena matchen med 2–0. Den andra förlorade de med 1–4.|Sammanlagt 3–4. Ett enda mål fattades.', 'macl', ['mjallby-andorra', 'malmo-gjilan']],
  'struga-sommar': ['Två mål från gruppspelet', '2023', ['struga'], 'Den 7 maj 2023 slog Struga Sileks med 3–0 och vann ligan.|Samma sommar gick de förbi Budućnost med 5–3 och Swift Hesperange med 4–3.|I playoff mötte de Breiðablik. Det blev 0–1 två gånger, och islänningarna gick till gruppspelet.', 'stcl', ['virtus-playoff', 'egnatia-straffar']],
  'vardar-malmo': ['Malmös mardröm i Strumica', '2017', ['skopje'], 'Sommaren 2017 kom Vardar till Malmö i Champions League-kvalet. Det slutade 1–1 inför 20 058 åskådare.|Returen spelades i Strumica, en småstad vid den bulgariska gränsen. Bara 2 800 var där.|Rosenberg gav Malmö ledningen på straff. Efter paus gjorde Vardar tre mål. De var vidare med 4–2.', 'kv17', ['fenerbahce', 'malmo-gjilan']],
  fenerbahce: ['Först av alla', '2017', ['skopje'], 'Efter Malmö mötte Vardar FC Köpenhamn. De vann med 1–0 i Skopje men förlorade med 1–4 i Danmark.|Då väntade Fenerbahçe i playoff till Europa League. Vardar vann båda matcherna, 2–0 och 2–1.|Ingen makedonsk klubb hade spelat gruppspel i Europa förut.', 'skva', ['vardar-malmo', 'aik-shkendija']],
  'aik-shkendija': ['AIK vid straffpunkten', '2022', ['tetovo'], 'I augusti 2022 mötte AIK Shkëndija i kvalet till Conference League. Båda matcherna slutade 1–1, den sista efter förlängning.|Det blev straffar. AIK vann med 3–2.|Shkëndija har annars haft fina somrar. 2025 slog de ut FCSB med sammanlagt 3–1.', 'tecl', ['aik-sheriff', 'vardar-malmo']],
  'buducnost-oster': ['Öster i gruppen', '1981', ['podgorica'], 'Sommaren 1981 hamnade Budućnost i samma grupp som Öster i Intertotocupen. Odense och Wacker Innsbruck var också med.|Mot Öster blev det 3–1 och 0–0.|Budućnost vann gruppen. Staden hette Titograd på den tiden.', 'pgcl', ['oster-dac', 'deportivo']],
  deportivo: ['Kvällen mot La Coruña', '2005', ['podgorica'], 'Den 9 juli 2005 kom Deportivo La Coruña till Podgorica i Intertotocupen. Året före hade de spelat semifinal i Champions League.|10 000 såg Budućnost vinna med 2–1.|I Spanien förlorade de med 0–3. Men segern lever kvar.', 'pgst pgcl', ['buducnost-oster']],
  'decic-guld': ['Guldet i Tuzi', '2024', ['tuzi'], 'I augusti 2006 spelade Dečić sin första match i högsta ligan, 1–1 borta. Veckan därpå trängdes 3 000 i Tuzi och såg Budućnost vinna med 3–0.|Arton år senare var Dečić mästare. Sommaren 2024 slog de ut Dinamo Batumi och tog HJK till straffar.|Året efter vann de cupen.', 'tzcl', ['deportivo', 'mornar-europa']],
  'otrant-tolv': ['Tolv två', '2009', ['ulcinj'], 'Den 20 maj 2009 slog Otrant Ribnica med 12–2 i andraligan. Det är fortfarande klubbens rekord.|2017 var de nära högsta ligan, men förlorade kvalet mot Rudar trots seger i den ena matchen.|Våren 2026 vann de andraligan. Nu spelar de i högsta ligan.', 'ulcl', ['decic-guld']],
  'mornar-europa': ['Tre rundor på en sommar', '2024', ['barmne'], 'Sommaren 2024 slog Mornar ut Dinamo Tbilisi med 3–2 i Conference League-kvalet.|Sedan väntade Radnički från Kragujevac. Efter straffar var det Mornar som gick vidare.|Ungerska Paks blev slutet. Våren 2026 vann de cupfinalen mot Dečić med 1–0.', 'bacl', ['decic-guld', 'belgrad-bar']],
  'belgrad-bar': ['Tåget till havet', '1976', ['barmne'], 'Järnvägen från Belgrad till Bar tog decennier att bygga och öppnade 1976. Tito var med på första resan.|Tåget går genom berg och över Skadarsjön ner till Adriatiska havet.|När linjen var ny tog resan sju timmar. I dag tar den elva.', 'barw bato', ['mornar-europa', 'violett']],
  'teuta-bortamal': ['Ett mål för lite', '2013', ['durres'], 'Sommaren 2013 vann Teuta med 3–1 mot Dacia från Chișinău i Europa League-kvalet.|I den andra matchen förlorade de med 0–2. Sammanlagt 3–3, och bortamålet avgjorde till moldavernas fördel.|Regeln om bortamål togs bort 2021. I dag hade det blivit förlängning.', 'ducl', ['egnatia-straffar', 'zimbru-goteborg']],
  'egnatia-straffar': ['Straffar, igen och igen', '2023–2026', ['rrogozhine'], 'Sommaren 2023 åkte Egnatia ut mot Ararat-Armenia efter 5–5 och straffar.|2024 var de mästare för första gången och föll mot Borac Banja Luka. På straffar.|2026 slog de Petrocub med 6–1 hemma. I nästa omgång blev det 5–5 mot Celje, och sedan straffar. Celje vann.', 'rrcl q26', ['struga-sommar']],
  'helsingborg-koper': ['Helsingborg på Bonifika', '2002', ['koper'], 'Sommaren 2002 lottades Koper mot Helsingborgs IF i Intertotocupens första omgång.|Hemma höll Koper emot och fick 0–0. I Sverige avgjorde ett enda mål, 0–1.|Åtta år senare var Koper slovenska mästare.', 'kocl', ['koper-dinamo', 'maribor-svenskar']],
  'koper-dinamo': ['Nästan mot Dinamo', '2010', ['koper'], 'Som nyblivna mästare mötte Koper Dinamo Zagreb i Champions League-kvalet 2010.|I Zagreb förlorade de med 1–5. Hemma vann de med 3–0.|Ett mål till hade räckt till avancemang på den tidens regler.', 'kocl', ['helsingborg-koper', 'maksimir']],
  'maribor-svenskar': ['Vana vid svenskar', '1996–2024', ['maribor'], 'Maribor har mött Örebro, AIK, Hammarby och Djurgården.|Mot AIK 2019 blev det 2–1 hemma och 2–3 i Stockholm efter förlängning. Maribor gick vidare på bortamål.|Hammarby slog ut dem 2021. I augusti 2024 vann Djurgården båda matcherna med 1–0.', 'mbeu', ['maribor-liverpool', 'helsingborg-koper']],
  'maribor-liverpool': ['Noll sju', '2017', ['maribor'], 'Maribor nådde Champions League igen hösten 2017 och spelade 1–1 mot Spartak Moskva.|Sedan kom Liverpool till Ljudski vrt. Det blev 0–7.|Klubben har fler ligatitlar än någon annan i Slovenien, men den kvällen hjälpte det inte.', 'mbcl', ['maribor-svenskar', 'folgore-basel']]
});
