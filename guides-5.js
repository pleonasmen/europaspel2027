// Deep guides, part 5: the rest of the clubs we can meet in tie 1.
// base = the city where the pubs are, when it is not the club's own town.
const KVAL1B = 'Börjar troligen i första kvalomgången. Som det ser ut nu kan vi inte mötas i kvalomgång 2, utan tidigast i kvalomgång 3.';
const NOAWAY = ['Bortasektionen', 'Vi har inte hittat vilken sektion som gäller. Enligt Uefas regler för 2026/27 ska bortafansen få minst 5 procent av platserna, om klubbarna inte kommer överens om färre.', 't002'];
const NOTICK = ['Biljetter', 'Vi har inte hittat något besked från hemmaklubben. Enligt Uefas regler för 2026/27 säljer bortaklubben sina biljetter, och de får kosta högst 50 euro. I Conference League är taket 20 euro.', 't002 t150'];
const SERB = ['Res inte vidare till Serbien', 'Du riskerar att nekas inresa om du kommer från Kosovo utan serbisk inresestämpel. Åk hem samma väg.', 't003'];
const ALB = [['En öl, tack', 'Një birrë, ju lutem'], ['Skål', 'Gëzuar'], ['Tack', 'Faleminderit'], ['Heja Sirius!', 'Forca, Sirius!']];
const SLO = [['En öl, tack', 'Eno pivo, prosim'], ['Skål', 'Na zdravje'], ['Tack', 'Hvala'], ['Heja Sirius!', 'Gremo, Sirius!']];
const LUX = [['En öl, tack', 'E Béier, wann ech gelift'], ['Skål', 'Prost'], ['Tack', 'Merci'], ['Heja Sirius!', 'Allez, Sirius!']];

Object.assign(SOURCES, {
  bulg: ['LiberoGuide: Bukarest', 'https://liberoguide.com/bucharest/', 'odaterad'],
  buwv: ['Wikivoyage: Bukarest', 'https://en.wikivoyage.org/wiki/Bucharest', LAST],
  burp: ['Wikipedia: Rapid București', 'https://en.wikipedia.org/wiki/FC_Rapid_Bucure%C8%99ti', LAST],
  bufc: ['Wikipedia: FCSB', 'https://en.wikipedia.org/wiki/FCSB', LAST],
  gjdr: ['Wikipedia: Drita', 'https://en.wikipedia.org/wiki/FC_Drita', LAST],
  gjst: ['Wikipedia: Gjilan City Stadium', 'https://en.wikipedia.org/wiki/Gjilan_City_Stadium', '10 nov 2026'],
  gjto: ['Wikipedia: Gjilan', 'https://en.wikipedia.org/wiki/Gjilan', LAST],
  gjue: ['Uefa: Dritas hemmamatcher', 'https://www.uefa.com/uefaconferenceleague/match/2046379--drita-vs-az-alkmaar/matchinfo/', 'via sökresultat dec 2026'],
  gjda: ["David's Been Here: Gjilan", 'https://davidsbeenhere.com/2021/01/05/video-grilled-kosovo-food-at-restaurant-cuco-veal-chicken-cheese-gjilan-attractions-kosovo', 'jan 2021, via sökresultat'],
  prwv: ['Wikivoyage: Pristina', 'https://en.wikivoyage.org/wiki/Pristina', LAST],
  prst: ['Wikipedia: Fadil Vokrri-stadion', 'https://en.wikipedia.org/wiki/Fadil_Vokrri_Stadium', LAST],
  ljlg: ['LiberoGuide: Ljubljana', 'https://liberoguide.com/ljubljana/', 'odaterad'],
  ljwv: ['Wikivoyage: Ljubljana', 'https://en.wikivoyage.org/wiki/Ljubljana', 'feb 2026'],
  ljol: ['Wikipedia: Olimpija Ljubljana', 'https://en.wikipedia.org/wiki/NK_Olimpija_Ljubljana_(2005)', LAST],
  ljst: ['Wikipedia: Stožice', 'https://en.wikipedia.org/wiki/Sto%C5%BEice_Stadium', '30 sep 2026'],
  ljgo: ['Wikipedia: gamla Olimpija', 'https://en.wikipedia.org/wiki/NK_Olimpija_Ljubljana_(1945%E2%80%932005)', LAST],
  tuwv: ['Wikivoyage: Åbo', 'https://en.wikivoyage.org/wiki/Turku', LAST],
  tuin: ['Wikipedia: Inter Åbo', 'https://en.wikipedia.org/wiki/FC_Inter_Turku', '4 dec 2026'],
  tust: ['Wikipedia: Veritas Stadion', 'https://en.wikipedia.org/wiki/Veritas_Stadion', '24 okt 2026'],
  tuko: ['Visit Turku: Koulu', 'https://en.visitturku.fi/kohdekortit/brewery-restaurant-koulu', 'läst 23 dec 2026'],
  tuvf: ['Visit Finland: mat och dryck i Åbo', 'https://www.visitfinland.com/en/articles/best-food-and-drinks-turku-vaasa-oulu/', 'via sökresultat dec 2026'],
  tukb: ['Visit Finland: KBC Taproom', 'https://visitfinland.com/en/product/b257762a-8ba3-474a-b1ca-5fc24a7805a2/kbc-taproom', 'via sökresultat dec 2026'],
  tucc: ['Tripadvisor: Cosmic Comic Cafe', 'https://www.tripadvisor.com/--d815036.html', 'via sökresultat dec 2026'],
  tufs: ['Fonecta: Uusi Apteekki', 'https://www.fonecta.fi/profiili/seurusteluravintola-uusi-apteekki/361095', 'läst 24 dec 2026'],
  anlg: ['LiberoGuide: Andorra', 'https://liberoguide.com/andorra/', 'odaterad'],
  anwv: ['Wikivoyage: Andorra la Vella', 'https://en.wikivoyage.org/wiki/Andorra_la_Vella', LAST],
  anwa: ['Wikivoyage: Andorra', 'https://en.wikivoyage.org/wiki/Andorra', LAST],
  ansc: ['Wikipedia: Santa Coloma', 'https://en.wikipedia.org/wiki/FC_Santa_Coloma', '26 nov 2026'],
  anie: ["Wikipedia: Inter d'Escaldes", 'https://en.wikipedia.org/wiki/Inter_Club_d%27Escaldes', '20 dec 2026'],
  q26: ['Wikipedia: kvalet till Champions League 2026/27', 'https://en.wikipedia.org/wiki/2026%E2%80%9327_UEFA_Champions_League_qualifying', LAST],
  q25: ['Wikipedia: kvalet till Champions League 2025/26', 'https://en.wikipedia.org/wiki/2025%E2%80%9326_UEFA_Champions_League_qualifying', LAST],
  fotl: ['LiberoGuide: Tórshavn', 'https://liberoguide.com/torshavn/', 'odaterad'],
  fowt: ['Wikivoyage: Tórshavn', 'https://en.wikivoyage.org/wiki/T%C3%B3rshavn', LAST],
  foey: ['Wikivoyage: Eysturoy', 'https://en.wikivoyage.org/wiki/Runav%C3%ADk', LAST],
  fowv: ['Wikivoyage: Färöarna', 'https://en.wikivoyage.org/wiki/Faroe_Islands', LAST],
  kv25: ['Wikipedia: kvalet till Conference League 2025/26', 'https://en.wikipedia.org/wiki/2025%E2%80%9326_UEFA_Conference_League_qualifying', LAST],
  fons: ['Wikipedia: NSÍ Runavík', 'https://en.wikipedia.org/wiki/NS%C3%8D_Runav%C3%ADk', '22 dec 2026'],
  fomi: ['Visit Faroe Islands: Mikkeller', 'https://visitfaroeislands.com/en/whatson/places/place/mikkeller-torshavn0?lang=en', 'via sökresultat dec 2026'],
  fooy: ['Visit Faroe Islands: OY', 'https://visitfaroeislands.com/en/whatson/places/place/oy-brewery0', 'via sökresultat dec 2026'],
  smwv: ['Wikivoyage: San Marino', 'https://en.wikivoyage.org/wiki/San_Marino', LAST],
  smst: ['Wikipedia: San Marino Stadium', 'https://en.wikipedia.org/wiki/San_Marino_Stadium', '24 okt 2026'],
  smvi: ['Wikipedia: Virtus', 'https://en.wikipedia.org/wiki/AC_Virtus', '26 nov 2026'],
  smfo: ['Wikipedia: Folgore', 'https://en.wikipedia.org/wiki/S.S._Folgore_Falciano_Calcio', '26 nov 2026'],
  smti: ['Beverfood: Titanbräu', 'https://www.beverfood.com/birra-artigianale/titanbrau-bionda', 'via sökresultat dec 2026'],
  dslg: ['LiberoGuide: Dunajská Streda', 'https://liberoguide.com/dunajska-streda/', 'odaterad'],
  dswv: ['Wikivoyage: Dunajská Streda', 'https://en.wikivoyage.org/wiki/Dunajsk%C3%A1_Streda', LAST],
  dsda: ['Wikipedia: DAC', 'https://en.wikipedia.org/wiki/FC_DAC_1904_Dunajsk%C3%A1_Streda', LAST],
  dsst: ['Wikipedia: MOL Aréna', 'https://en.wikipedia.org/wiki/MOL_Ar%C3%A9na', '30 aug 2026'],
  dsto: ['Wikipedia: Dunajská Streda', 'https://en.wikipedia.org/wiki/Dunajsk%C3%A1_Streda', '20 dec 2026'],
  luwv: ['Wikivoyage: Luxemburg', 'https://en.wikivoyage.org/wiki/Luxembourg_City', LAST],
  lust: ['Wikipedia: UNA Strassen', 'https://en.wikipedia.org/wiki/FC_UNA_Strassen', '27 nov 2026'],
  lubb: ['Visit Luxembourg: Big Beer Company', 'https://www.visitluxembourg.com/gastronomy/big-beer-company', 'via sökresultat dec 2026'],
  luch: ['Chronicle.lu: pubar', 'https://chronicle.lu/directory/pubs', 'via sökresultat dec 2026']
});

Object.assign(GUIDES, {
  bukarest: {
    city: 'Bukarest', club: 'fcsb', land: 'Rumänien', sky: ['#ffe2b8', '#f0a878'], ink: '#2b2540', mid: '#7a5a8a',
    lead: 'Billig öl, stora boulevarder och klubben som tog Europacupen 1986. Rapid spelar också här.',
    first: KVAL1,
    route: [
      ARN,
      ['Flyg till Bukarest', 'Direktflyg från Arlanda med Animawings till Otopeni och Wizz Air till Băneasa, enligt linjelistan i december 2026.', 't004'],
      ['Buss eller tåg till centrum', 'Flygplatsen ligger knappt två mil norrut. Buss till Piața Unirii tar 50–90 minuter och kostar 3 lei. Källorna är oense om linjenumret, så kolla på plats. Tåget till Gara de Nord går var fyrtionde minut.', 'buwv bulg'],
      ['Till Arena Națională', 'Ungefär fem kilometer österut. Spårvagn längs Bulevardul Basarabia.', 'buwv'],
      ['Till Giulești', 'Möter vi Rapid ligger arenan fem kilometer nordväst om centrum.', 'buwv'],
      NOAWAY
    ],
    pick: ['Halftime', 'Fotbollspub i gamla stan, med matchtröjor på väggarna och match på skärmarna.', 'bulg'],
    pubs: [
      ['Halftime', 'Gamla stan, vid Șelari och Covaci', 'Pub som handlar om fotboll.', 'stan tv', '', 'bulg'],
      ["Beer O'Clock", 'Strada Gabroveni', 'Hantverksöl på fat och ett stort kylskåp med flaskor.', 'stan craft', '', 'bulg'],
      ['Boulevard Pub', 'Strada Covaci', 'Direktsänd sport.', 'stan tv', '', 'bulg'],
      ['The Dubliner', 'Bulevardul Nicolae Titulescu 18', 'Guinness och engelsk fotboll sedan 1995.', 'stan tv', '', 'bulg'],
      ['Légère', 'Piața Rosetti', 'Bra öl, hygglig mat och en innergård.', 'stan mat', '', 'bulg'],
      ["Ryan's", 'Piața Amzei', 'Pub med bra kök.', 'stan mat', '', 'bulg']
    ],
    match: [
      ['Två klubbar, två arenor', 'FCSB spelar på Arena Națională, som tar 55 634. Rapid spelar på Giulești, som tar 14 048.', 'bufc burp'],
      ['Öl före matchen', 'Vi har inte hittat någon säker pub intill arenorna. Drick i gamla stan och åk sedan.', ''],
      NOTICK
    ],
    food: [
      ['Légère', 'Piața Rosetti', 'Mat till ölen. Fråga efter det vegetariska.', 'bulg'],
      ["Ryan's", 'Piața Amzei', 'Pubmat i ett bra kök.', 'bulg'],
      ['Papanași', 'Restaurangerna i gamla stan', 'Ostmunkar med gräddfil och sylt. Vegetariskt.', 't082']
    ],
    see: [
      ['Parlamentspalatset', 'Ett av världens största hus. 60 lei för vuxna.', 'buwv'],
      ['Bymuseet', 'Gamla trähus från hela landet i en park. 15 lei.', 'buwv'],
      ['Konstmuseet', '24 lei per samling.', 'buwv']
    ],
    warn: [
      ['Taxi', 'Se till att taxametern är på. Tacka nej till dem som erbjuder skjuts inne i terminalen och använd automaterna i stället.', 'bulg buwv'],
      ['Stämpla biljetten', 'Böter på 80 lei om du åker flygbussen utan stämplad biljett.', 'buwv'],
      ['Lösa hundar', 'Finns fortfarande. Håll avstånd.', 'bulg']
    ],
    prices: [['Buss och spårvagn, 90 min', '3 lei'], ['Buss och tunnelbana, 120 min', '7 lei'], ['Dygnskort', '18 lei'], ['Taxi från flygplatsen', '61–65 lei']], pricesS: 'buwv',
    phrases: [['En öl, tack', 'O bere, vă rog'], ['Skål', 'Noroc'], ['Tack', 'Mulțumesc'], ['Heja Sirius!', 'Hai, Sirius!']],
    pack: ['Pass eller nationellt id-kort', 'Solskydd, det är 30 grader', 'Bekväma skor'],
    stories: ['duckadam', 'landskrona72', 'giulesti-steaua']
  },
  gjilan: {
    city: 'Gjilan', base: 'Pristina', club: 'drita', land: 'Kosovo', sky: ['#ffe6c4', '#eab08a'], ink: '#26303f', mid: '#4f7d6b',
    lead: 'Klubben kommer från Gjilan, men i Europa har de spelat hemma i Pristina. Där bor du bäst.',
    first: KVAL1,
    route: [
      ARN,
      ['Flyg till Pristina (PRN)', 'Norwegian flyger direkt från Arlanda en del av året.', 't083'],
      ['Buss 1A till centrum', 'Varannan timme, 25–50 minuter, 6 euro. Taxi har fast pris, 25 euro.', 'prwv'],
      ['Till Fadil Vokrri-stadion', 'Arenan ligger mitt i Pristina, bredvid Ungdomspalatset. Du kan gå.', 'prst'],
      ['Till Gjilan, om du vill se staden', '46 kilometer från Pristina. Buss finns, men vi har inte hittat någon tidtabell.', 'gjto prwv'],
      NOAWAY
    ],
    pick: ['Soma Book Station', 'Bokhandel och bar bakom regeringsbyggnaden i Pristina. Öppet till midnatt.', 'prwv'],
    pubs: [
      ['Soma Book Station', 'Fazli Grajçevci, Pristina', 'Bokhandel och bar. Öppet 8–24, stängt söndag.', 'stan', '', 'prwv'],
      ['Miqt Pub', 'Fehmi Agani, Pristina', 'Öppet 8–24 alla dagar.', 'stan', '', 'prwv'],
      ['Zanzi Jazz Bar', 'Fehmi Agani, Pristina', 'Livemusik. Öppet 22–04, stängt söndag.', 'stan', '', 'prwv'],
      ['Papaku', 'Gjilan', 'Ser ut som en irländsk pub inuti. Tips från 2021.', 'stan', '', 'gjda']
    ],
    match: [
      ['Matchen spelas troligen i Pristina', 'Där har Drita tagit emot sina europeiska motståndare de senaste åren. Arenan tar 13 980.', 'gjue prst'],
      ['Arenan i Gjilan byggs om', 'Renoveringen började 2017 och är inte klar.', 'gjst'],
      ['Klackarna', 'Dritas ultras heter Intelektualët. Derbyt mot SC Gjilani har slutat i bråk flera gånger.', 'gjdr'],
      NOTICK
    ],
    food: [
      ['Baba Ganoush', 'Johan V. Hahn, Pristina', 'Vegetarisk restaurang. Öppet 11–23, stängt söndag.', 'prwv'],
      ['Piccadilly Burektore', 'Agim Ramadani, Pristina', 'Burek för 1,20 euro. Välj ost eller spenat om du är vegetarian.', 'prwv'],
      ['Restaurant Cuco', 'Abdullah Tahiri 26, Gjilan', 'Familjerestaurang i ett hundraårigt hus.', 'gjda']
    ],
    see: [
      ['Moder Teresas katedral', 'Åk upp i tornet i Pristina för 1,50 euro.', 'prwv'],
      ['Björnreservatet', 'Räddade björnar utanför Pristina. 2 euro.', 'prwv'],
      ['Gjilans centrum', 'Klocktornet, museet och teatern från 1944.', 'gjto']
    ],
    warn: [
      SERB,
      ['Trafiken', 'Bilar kör upp på trottoaren och struntar i korsningar. Se dig om.', 'prwv'],
      ['Rökförbud', 'Det är förbjudet att röka inne på barerna.', 'prwv']
    ],
    prices: [['Flygbuss', '6 €'], ['Stadsbuss', '0,50 €'], ['Dagskort', '0,80 €'], ['Taxi i centrum', 'högst 4 €']], pricesS: 'prwv',
    phrases: ALB, pack: ['Pass (id-kort räcker inte från Sverige)', 'Kontanter i euro', 'Solskydd'],
    stories: ['malmo-gjilan', 'norrkoping-pristina']
  },
  ljubljana: {
    city: 'Ljubljana', club: 'olimpija', land: 'Slovenien', sky: ['#ffe9c9', '#a9cfc4'], ink: '#213642', mid: '#3f8a78',
    lead: 'Liten huvudstad med uteserveringar längs floden, en borg och hantverksöl i gränderna.',
    first: KVAL1,
    route: [
      ARN,
      ['Flyg till Ljubljana (LJU)', 'Ingen direktlinje från Arlanda i linjelistan från december 2026. Från Köpenhamn flyger SAS och Norwegian direkt.', 't004 t084'],
      ['Buss till centrum', 'Linje 64 eller Arriva till busstationen. 4,10 euro och ungefär 50 minuter.', 'ljwv'],
      ['Till Stožice', 'Arenan ligger två kilometer norr om centrum. Bussen går från Bavarski dvor.', 'ljwv ljlg'],
      NOAWAY
    ],
    pick: ['Lepa Žoga', 'Sportbar med tio skärmar och en till på gården. Nära stationen.', 'ljlg'],
    pubs: [
      ['Lepa Žoga', 'Celovška 43', 'Tio skärmar inne och en ute.', 'stan tv', '', 'ljlg ljwv'],
      ['Pelikan Pub', 'Slovenska cesta', 'Stor skärm och bra urval av hantverksöl.', 'stan tv craft', '', 'ljlg'],
      ["Patrick's Irish Pub", 'Vid Drakbron', 'Direktsänd sport.', 'stan tv', '', 'ljlg'],
      ['Premier Pub', 'Vid floden, Trubarjeva', 'Halsdukar på väggarna och en terrass.', 'stan', '', 'ljlg'],
      ['Union Pub', 'Celovška 22', 'Mat och öl intill Unions bryggeri.', 'stan mat', '', 'ljlg ljwv'],
      ['Tektonik', 'Likozarjeva 1', 'Litet bryggeri med rundturer.', 'stan craft', '', 'ljwv']
    ],
    match: [
      ['Stožice', 'Tar 16 038. Publikrekordet är 16 432, när Slovenien slog Kazakstan och tog sig till EM i november 2023.', 'ljst'],
      ['Klacken', 'Green Dragons, efter draken i stadens vapen.', 'ljol'],
      NOTICK
    ],
    food: [
      ["Govinda's", 'Žibertova 23', 'Indisk vegetarisk buffé. Vardagar 11–17.', 'ljwv'],
      ['Mandala', 'Podhod Ajdovščina', 'Vegansk självservering. Stängt på helgen.', 'ljwv'],
      ['Štruklji', 'Saluhallen och värdshusen', 'Kokta, ångade eller bakade rullar med söt eller salt fyllning. Fråga efter ost, valnöt eller dragon.', 't048']
    ],
    see: [
      ['Borgen', 'Utsikt över hela stan. Tornet kostar 6,50 euro.', 'ljwv'],
      ['Flodstranden', 'Gå från Drakbron till Trebron och stanna på vägen.', 'ljwv'],
      ['Designmuseet', '7 euro.', 'ljwv']
    ],
    warn: [
      ['Taxi på gatan', 'Kan ta 25 euro för en kort resa. Ring efter en i stället.', 'ljwv'],
      ['Drakbron', 'Tungt trafikerad. Se dig för när du fotograferar.', 'ljlg'],
      ['Söndagar', 'De flesta butiker håller stängt. Handla på lördagen.', 't085']
    ],
    prices: [['Flygbuss', '4,10 €'], ['Stadsbuss, 90 min', '1,50 €'], ['Urbana-kort', '2 €'], ['Lånecykel, första timmen', 'gratis']], pricesS: 'ljwv',
    phrases: SLO, pack: ['Pass eller nationellt id-kort', 'Regnjacka, åskskurar är vanliga', 'Bekväma skor'],
    stories: ['tva-olimpija', 'evigt-derby']
  },
  turku: {
    city: 'Åbo (Turku)', base: 'Turku', club: 'inter-turku', land: 'Finland', sky: ['#dcecf5', '#f2c9a0'], ink: '#1c2c44', mid: '#3a6ea5',
    lead: 'Bortaresan du kan göra med båt från Stockholm. Sedan öl i en gammal skola.',
    first: 'Inter är redan klara mästare och börjar i första kvalomgången. Går de vidare blir motståndet klart först strax före första matchen. Båten hinner du ändå boka.',
    route: [
      ['Uppsala C → Stockholm', 'Tåg, 30–40 minuter. Sedan till färjeterminalen.', 't052'],
      ['Färja Stockholm–Åbo', 'Går både på dagen och över natten. Med nattbåten är du framme på morgonen.', 't086 tuwv'],
      ['Hamnen till centrum', 'Buss 1 möter båtarna. Det går också att gå, tre kilometer längs ån.', 'tuwv'],
      ['Eller flyg till Åbo (TKU)', 'SAS flyger direkt från Arlanda, enligt linjelistan i december 2026. Från flygplatsen går buss 1 var tjugonde minut. Taxi tar 17 minuter och kostar runt 35 euro.', 't004 tuwv'],
      ['Till Veritas Stadion', 'Arenan ligger i stadsdelen Kuppis, nära centrum.', 'tust'],
      NOAWAY
    ],
    pick: ['Koulu', 'Bryggeripub i en gammal skola. Egen öl och cider.', 'tuko tuvf'],
    pubs: [
      ['Koulu', 'Eerikinkatu 18', 'Finlands största bryggerirestaurang, i en gammal skola.', 'stan craft mat', '', 'tuko tuvf'],
      ['Uusi Apteekki', 'Kaskenkatu 1', 'Bar i ett gammalt apotek. Kolla att den har öppet.', 'stan', '', 'tufs'],
      ['KBC Taproom', 'Graniittilinnankatu 2', 'Kakolas bryggeri, i det gamla fängelseområdet.', 'stan craft mat', '', 'tukb'],
      ['Cosmic Comic Cafe', 'Kauppiaskatu 4', 'Serier på väggarna och ett stort urval av öl.', 'stan craft', '', 'tucc'],
      ["Bock's Pub", 'Åbo', 'Pub intill ett litet bryggeri i en gammal iskällare.', 'craft', '', 'tuvf']
    ],
    match: [
      ['Veritas Stadion', 'Tar drygt 9 000. Rekordet är 9 125, mot KuPS 2019.', 'tust'],
      ['Svart och blått', 'Inter spelar i svart och blått, precis som vi. Kolla vilka färger som gäller på bortaläktaren.', 'tuin'],
      NOTICK
    ],
    food: [
      ['M Kitchen', 'Aboa Vetus, vid ån', 'Brunch på museet.', 'tuwv'],
      ['Daphne', 'Forum Marinum', 'Lunchbuffé på sjöfartsmuseet.', 'tuwv'],
      ['Saluhallen', 'Eerikinkatu', 'Från 1896, den näst äldsta i Finland.', 't087']
    ],
    see: [
      ['Åbo slott', 'Medeltida slott vid hamnen. 16 euro.', 'tuwv'],
      ['Aboa Vetus', 'Utgrävda medeltida kvarter under marken, och konst ovanpå. 10 euro.', 'tuwv'],
      ['Aura å', 'Restauranger och kaféer längs vattnet, och en promenad från domkyrkan till slottet.', 'tuwv']
    ],
    warn: [
      ['Domkyrkan är stängd', 'Den renoveras från februari 2026 till advent 2028.', 'tuwv'],
      ['Taxi', 'Svårt att få tag på när båtarna kommer och vid fyratiden på natten.', 'tuwv'],
      ['Ölen är inte billig', 'Räkna med runt 90 kronor för en stor stark.', 'nb']
    ],
    prices: [['Buss, i förväg', '3,15 €'], ['Buss, kontant', '4,50 €'], ['Dygnskort', '8,30 €'], ['Taxi från flygplatsen', 'ca 35 €']], pricesS: 'tuwv',
    phrases: [['En öl, tack', 'Yksi olut, kiitos'], ['Skål', 'Kippis'], ['Tack', 'Kiitos'], ['Heja Sirius!', 'Hyvä, Sirius!']],
    pack: ['Pass eller nationellt id-kort', 'Öronproppar till båten', 'En jacka till kvällen'],
    stories: ['blasvart', 'pansarskeppet']
  },
  andorra: {
    city: 'Andorra la Vella', club: 'santa-coloma', land: 'Andorra', sky: ['#d9ecf4', '#f6cfa0'], ink: '#233042', mid: '#5c7f6a',
    lead: 'En huvudstad i en dal i Pyrenéerna, utan flygplats och utan tåg.',
    first: KVAL1,
    route: [
      ARN,
      ['Flyg till Barcelona (BCN)', 'Direktflyg med Norwegian, Ryanair, SAS och Vueling. Toulouse ligger ungefär lika nära Andorra.', 't004 anwa'],
      ['Buss till Andorra', 'Från flygplatsen i Barcelona, 3–4 timmar. 30–34 euro enkel resa. Från Toulouse tre timmar.', 'anwv anlg anwa'],
      ['Till arenan', 'Estadi Nacional ligger nära centrum. Matcherna kan också hamna i Encamp, högre upp i dalen.', 'q26 q25'],
      NOAWAY
    ],
    pick: ["L'Orri", 'Bar och restaurang vid floden, med fatöl och troligen sport på tv.', 'anlg'],
    pubs: [
      ["L'Orri", 'Carrer Prat de la Creu 59', 'Vid floden. Löwenbräu på fat.', 'stan mat', '', 'anlg'],
      ['Temple Bar', 'Avinguda del Fener, Escaldes', 'Öppet på kvällen till tre, till fyra på helgen.', 'stan', '', 'anlg'],
      ['Taverna Andorra del Pa & Tomàquet', 'Andorra la Vella', 'Lokal kedja med tv och hygglig mat.', 'stan tv mat', '', 'anlg'],
      ['Cellar Door', 'Avinguda Meritxell', 'Vinbutik med provning från 4 euro.', 'stan', '', 'anwv']
    ],
    match: [
      ['Kontrollera arenan', 'Inter d’Escaldes tog emot FCSB i Encamp 2025 och Lincoln på Estadi Nacional 2026.', 'q25 q26'],
      ['Liten publik', 'Mot FCSB kom 509, mot Lincoln 350. Vi kan bli fler än hemmafansen.', 'q25 q26'],
      ['Konstgräs', 'Estadi Nacional har konstgräs och plats för drygt 3 000.', 'anlg'],
      NOTICK
    ],
    food: [
      ['Pizzeria Primavera', 'Andorra la Vella', 'Pizza för 11–15 euro.', 'anwv'],
      ["L'Arrosseria", 'Andorra la Vella', 'Risrätter för 14–26 euro. Fråga efter den med grönsaker.', 'anwv'],
      ['Trinxat', 'De lokala restaurangerna', 'Kål, potatis och fläsk. Fråga om den finns utan kött.', 't088']
    ],
    see: [
      ['Caldea', 'Stort bad med varma källor. 46–70 euro för tre timmar.', 'anwv'],
      ['Casa de la Vall', 'Det gamla parlamentet från 1580. Bara med guide, 5 euro.', 'anwv'],
      ['Thyssenmuseet', 'Konst för 9 euro.', 'anwv']
    ],
    warn: [
      ['Mobilen', 'Andorra är inte med i EU. Stäng av roaming innan räkningen sticker iväg.', 'anwa'],
      ['Sista bussen', 'Bussarna till Barcelona går bara några gånger om dagen. Boka plats i förväg.', 'anlg'],
      ['Kvällarna', 'Europas högst belägna huvudstad, 1 023 meter över havet. Ta med en tröja.', 't089']
    ],
    prices: [['Buss från Barcelona', '30–34 €'], ['Lokalbuss', '1,80 €'], ['Pizza', '11–15 €']], pricesS: 'anwv anlg',
    phrases: [['En öl, tack', 'Una cervesa, si us plau'], ['Skål', 'Salut'], ['Tack', 'Gràcies'], ['Heja Sirius!', 'Força, Sirius!']],
    pack: ['Pass eller nationellt id-kort', 'Vandringsskor', 'En tröja till kvällen'],
    stories: ['forsta-andorra', 'mjallby-andorra']
  },
  runavik: {
    city: 'Runavík', base: 'Tórshavn', club: 'nsi', land: 'Färöarna', sky: ['#d6e4ea', '#9fbcc6'], ink: '#1d2f3a', mid: '#4c7a5a',
    lead: 'Mästarna från en by vid fjorden. Bo och drick i Tórshavn, en tunnel bort.',
    first: 'NSÍ är redan klara mästare och börjar i första kvalomgången. Går de vidare blir motståndet klart först strax före första matchen. Flygen till Färöarna är få, så håll koll tidigt.',
    route: [
      ARN,
      ['Flyg till Vágar (FAE)', 'Ingen direktlinje från Arlanda i linjelistan från december 2026. Från Köpenhamn flyger Atlantic Airways och SAS.', 't004 t090'],
      ['Buss 300 till Tórshavn', '90 kronor och ungefär en timme. Går varannan till var tredje timme.', 'fotl fowt'],
      ['Till Runavík', 'Under havet genom Eysturoytunneln, som har en rondell på botten. Bilar betalar 125 kronor. Bussar går också.', 'fowv foey'],
      ['Till arenan', 'Troligen Tórsvøllur i Tórshavn, en kilometer norr om centrum, eller Svangaskarð i Toftir.', 'fons fowt'],
      NOAWAY
    ],
    pick: ['Mikkeller Tórshavn', 'Sexton kranar i ett flera hundra år gammalt trähus.', 'fomi'],
    pubs: [
      ['Mikkeller Tórshavn', 'Gongin 2, Tórshavn', 'Hantverksöl i ett flera hundra år gammalt trähus. Sexton kranar.', 'stan craft', '', 'fomi'],
      ['OY Brewing', 'Falkavegur 4, Tórshavn', 'Bryggeripub med mat och livemusik.', 'stan craft mat', '', 'fooy'],
      ['Irish Pub', 'Gríms Kambansgøta 13, Tórshavn', 'Färöiskt öl och Guinness på fat. Öppet till fyra på helgen. Köket stänger 21.', 'stan mat', '', 'fowt'],
      ['Sirkus', 'Vid hamnen, Tórshavn', 'Fotboll på tv.', 'stan tv', '', 'fotl'],
      ['Mimir', 'Varðagøta 2, Tórshavn', 'Pub utan skylt, med biljard.', 'stan', '', 'fowt'],
      ['Café Natúr', 'Áarvegur 7, Tórshavn', 'Kafé på dagen, pub på kvällen.', 'stan', '', 'fotl']
    ],
    match: [
      ['Matchen spelas troligen inte i Runavík', 'Við Løkin är inte godkänd av Uefa. NSÍ har spelat Europamatcher på Tórsvøllur och Svangaskarð.', 'fons'],
      ['Arenorna', 'Tórsvøllur tar 5 000 och Svangaskarð 6 000.', 'fowt foey'],
      NOTICK
    ],
    food: [
      ['Hamsa', 'Hoyvík', 'Mat från Medelhavet och Mellanöstern. Pizza 115–130 kronor.', 'fowt'],
      ['Brasserie Hvonn', 'Tórsgøta 4, Tórshavn', 'Varmrätter för 115–245 kronor.', 'fowt'],
      ['Katarina Christiansen', 'Bringsnagøta 6, Tórshavn', 'Färöisk söndagsmiddag för 185 kronor. Mest kött och fisk.', 'fowt']
    ],
    see: [
      ['Tinganes', 'Udden i Tórshavn där Färöarnas regering sitter.', 't091'],
      ['Nationalmuseet', '90 kronor.', 'fowt'],
      ['Lunnefåglarna på Mykines', 'Otaliga lunnefåglar. Färjan går från Sørvágur och blir ofta fullbokad, och ibland ställs den in för vädret.', 't092']
    ],
    warn: [
      ['Får på vägen', 'Även i tunnlarna. Kör du på ett, ring polisen.', 'fowv'],
      ['Stark öl', 'Säljs bara på krogen och i den statliga butiken. En finns i Saltangará, nära Runavík.', 'fowv'],
      ['Dimman', 'Flyg blir inställda. Lägg in en extra dag om du kan.', 'fowv']
    ],
    prices: [['Buss från flygplatsen', '90 DKK'], ['Stadsbuss i Tórshavn', 'gratis'], ['Resekort, 4 dagar', '500 DKK']], pricesS: 'fowt fowv',
    phrases: [['En öl, tack', 'Ein bjór, takk'], ['Skål', 'Skál'], ['Tack', 'Takk'], ['Heja Sirius!', 'Áfram, Sirius!']],
    pack: ['Pass eller nationellt id-kort', 'Regnkläder och tjock tröja', 'Vandringskängor'],
    stories: ['gefle-runavik', 'langt-kval']
  },
  sanmarino: {
    city: 'Serravalle', base: 'San Marino', club: 'virtus', land: 'San Marino', sky: ['#ffe4c2', '#b9d0de'], ink: '#2a3346', mid: '#6d8a6a',
    lead: 'Tre torn på ett berg och en arena nedanför. Bada i Rimini samma dag.',
    first: KVAL1,
    route: [
      ARN,
      ['Flyg till Bologna (BLQ) eller Rimini (RMI)', 'Ryanair flyger direkt till Rimini onsdagar och söndagar i juli 2027. SAS flyger till Bologna en del av året. Bussen till San Marino går från tågstationen i Rimini.', 't146 t093 smwv'],
      ['Buss Rimini–San Marino', 'Ungefär en gång i timmen, 7 euro. Går från hållplatsen mitt emot stationen och stannar i Serravalle.', 'smwv'],
      ['Till arenan', 'San Marino Stadium ligger på Via Roncaglia i Serravalle, långt nedanför gamla stan.', 'smst'],
      NOAWAY
    ],
    pick: ['La Bettola', 'Småplock och musik till sent i Borgo Maggiore. Fråga efter Titanbräu, som bryggs i San Marino.', 'smwv smti'],
    pubs: [
      ['La Bettola', 'Via Valdes De Carli 7, Borgo Maggiore', 'Småplock och musik till sent.', 'stan mat', '', 'smwv'],
      ['La Gara', 'Via Ezio Balducci 17', 'Bar och trattoria.', 'stan mat', '', 'smwv'],
      ['Testaclà', 'Via XXV Marzo 76', 'Bar och trattoria.', 'stan mat', '', 'smwv'],
      ['Good Fellas', 'Via Tre Settembre 17', 'Kaffe, frukost och lunch.', 'stan mat', '', 'smwv']
    ],
    match: [
      ['San Marino Stadium', 'Här spelar landslaget, och här brukar landets klubbar spela i Europa. Källorna säger mellan 4 800 och 7 000 platser.', 'smst smfo'],
      ['Gott om plats', 'När Virtus mötte Zrinjski 2025 kom 864.', 'q25'],
      ['Samma för alla fem', 'Blir det Folgore, Tre Penne, Tre Fiori eller La Fiorita gäller samma arena och samma buss.', 'smst'],
      NOTICK
    ],
    food: [
      ["L'Angela Veste Piada", "Via Ca' dei Lunghi 16", 'Piadina, tunt bröd med fyllning. Välj ost och grönt.', 'smwv'],
      ['La Spizzata', "Via Ca' dei Lunghi 10", 'Pizza i bit.', 'smwv'],
      ['La Fratta', 'Via Salita alla Rocca 14', 'Restaurang på väg upp till tornen. Stängt på onsdagar.', 'smwv']
    ],
    see: [
      ['Tornen', 'Guaita och Cesta för 4,50 euro. Utsikt till havet när det är klart.', 'smwv'],
      ['Linbanan', 'Från Borgo Maggiore till gamla stan. 5 euro tur och retur.', 'smwv'],
      ['Rimini', 'Milslång sandstrand och barer. En bussresa bort.', 'smwv']
    ],
    warn: [
      ['Branta gator', 'Kullersten i gamla stan och få trottoarer utanför.', 'smwv'],
      ['Ficktjuvar', 'Se upp där turisterna trängs.', 'smwv'],
      ['Sista bussen', 'Bussen från Rimini går ungefär en gång i timmen. Kolla sista turen före en kvällsmatch.', 'smwv']
    ],
    prices: [['Buss från Rimini', '7 €'], ['Linbana tur och retur', '5 €'], ['Två torn', '4,50 €'], ['Pasta på La Terrazza', '13 € (2020)']], pricesS: 'smwv',
    phrases: [['En öl, tack', 'Una birra, per favore'], ['Skål', 'Salute'], ['Tack', 'Grazie'], ['Heja Sirius!', 'Forza, Sirius!']],
    pack: ['Pass eller nationellt id-kort', 'Badkläder', 'Bekväma skor'],
    stories: ['virtus-playoff', 'folgore-basel']
  },
  dunajska: {
    city: 'Dunajská Streda', club: 'dac', land: 'Slovakien', sky: ['#fff0b8', '#f0c25a'], ink: '#1f3047', mid: '#3f6fa8',
    lead: 'En ungersk stad i Slovakien, med egen bryggeripub och en arena som är för stor för stan.',
    first: KVAL1,
    route: [
      ARN,
      ['Flyg till Wien (VIE) eller Bratislava (BTS)', 'Direktflyg till Wien med Austrian och Ryanair. Bratislava saknas i linjelistan.', 't004'],
      ['Tåg till Dunajská Streda', 'Från Bratislavas huvudstation varje timme, ungefär en timme. 2,70 euro.', 'dslg'],
      ['Till MOL Aréna', 'Tio minuter till fots från stationen. Från centrum går du uppför Hlavná.', 'dslg'],
      NOAWAY
    ],
    pick: ['Tilos Sörbár', 'Bryggeripub med egen öl på fat och sport på tv.', 'dslg'],
    pubs: [
      ['Tilos Sörbár', 'Hlavná 26', 'Egen öl, provbrickor och småplock. Sport på tv.', 'stan craft tv mat', '', 'dslg'],
      ["St Patrick's Pub", 'Hlavná, åt arenan till', 'Skärmar inne. Hit går folk efter matchen.', 'arena tv', '', 'dslg'],
      ['Country Pub', 'Mitt emot Nosztalgia', 'Här har man sett på match i tjugo år.', 'stan tv', '', 'dslg'],
      ['Nosztalgia Söröző', 'Ružová', 'Gammaldags ölstuga.', 'stan', '', 'dslg'],
      ['Platz', 'Centrum', 'Pilsner Urquell på fat och ungerskt vin.', 'stan mat', '', 'dslg']
    ],
    match: [
      ['MOL Aréna', '12 700 sittplatser i en stad med 23 000 invånare. I Europa heter den DAC Aréna.', 'dsst'],
      ['Ungerska sånger', 'De flesta i staden är ungrare, och det hörs på läktaren.', 'dsda'],
      ['Laddat mot Slovan', 'Matcherna mot Slovan Bratislava kan bli politiska. Mot oss borde det vara lugnt.', 'dsda'],
      NOTICK
    ],
    food: [
      ['Pelikán', 'Hörnet före arenan', 'Korv och snabbmat på vägen till matchen.', 'dswv'],
      ['Seven', 'Centrum', 'Italienskt. Säkrast om du äter vegetariskt.', 'dswv'],
      ['Lángos', 'Marknader och gatukök', 'Friterat bröd som gnids med vitlök. Ost och gräddfil är vanligt på.', 't094']
    ],
    see: [
      ['Gula slottet', 'Stadens museum.', 'dsto'],
      ['Makovecz stadshus', 'Ungersk trä- och tornarkitektur, byggd som i en saga.', 'dsto'],
      ['Termalbadet', 'Flera hotell ligger intill. Bra dagen efter.', 'dswv']
    ],
    warn: [
      ['Stationen', 'Sliten, och personalen talar lite engelska. Köp biljett på nätet.', 'dswv'],
      ['Tyst på kvällen', 'Bo i Bratislava om du vill ha uteliv.', 'dswv'],
      ['En enda busslinje', 'Tidtabellen är opålitlig. Du går dit du ska.', 'dswv']
    ],
    prices: [['Tåg från Bratislava', '2,70 €']], pricesS: 'dslg',
    phrases: [['En öl, tack', 'Egy sört kérek'], ['Skål', 'Egészségedre'], ['Tack', 'Köszönöm'], ['Tack på slovakiska', 'Ďakujem'], ['Heja Sirius!', 'Hajrá, Sirius!']],
    pack: ['Pass eller nationellt id-kort', 'Badkläder till termalbadet', 'Solskydd'],
    stories: ['oster-dac', 'malmo-norrkoping-dac']
  },
  strassen: {
    city: 'Strassen', base: 'Luxemburg', club: 'strassen', land: 'Luxemburg', sky: ['#e3ecf2', '#f0cfa8'], ink: '#26324a', mid: '#8a6a58',
    lead: 'En förort till Luxemburg stad. All kollektivtrafik är gratis, och det hjälper mot ölpriset.',
    first: KVAL1,
    route: [
      ARN,
      ['Flyg till Luxemburg (LUX)', 'Direktflyg från Arlanda med Luxair, enligt linjelistan i december 2026.', 't004'],
      ['Spårvagn T1 till centrum', 'Var åttonde minut, 27 minuter till Hamilius. Gratis.', 'luwv'],
      ['Buss till Strassen', 'Kommunen ligger strax väster om stan. Bussen är också gratis.', 'luwv'],
      NOAWAY
    ],
    pick: ['Big Beer Company', 'Bryggeri och restaurang i Clausen, stadens gamla bryggerikvarter.', 'lubb'],
    pubs: [
      ['Big Beer Company', 'Rives de Clausen 12, Luxemburg', 'Eget bryggeri och mat.', 'stan craft mat', '', 'lubb'],
      ['The Brit', 'Clausen, Luxemburg', 'Pub med direktsänd sport.', 'stan tv', '', 'luch'],
      ["Scott's", 'Bisserwee 4, Grund', 'Pub nere i dalen under gamla stan.', 'stan', '', 'luwv'],
      ['Urban', 'Rue de la Boucherie 2, Luxemburg', 'Bar mitt i gamla stan.', 'stan', '', 'luwv'],
      ['The Black Stuff', 'Val de Hamm 15, Luxemburg', 'Irländsk pub utanför centrum.', 'stan', '', 'luwv']
    ],
    match: [
      ['Ny arena', 'Strassen flyttade till Stade An de Millewisen i oktober 2025. Den tar 2 500.', 'lust'],
      ['Europamatcherna', 'Vi har inte hittat var de spelades 2026, så vänta på besked om arenan.', ''],
      NOTICK
    ],
    food: [
      ['Glow', 'Rue Xavier de Feller 2, Luxemburg', 'Veganskt.', 'luwv'],
      ['Kumpir', 'Place du Théâtre, Luxemburg', 'Bakad potatis med fyllning, även vegetarisk.', 'luwv'],
      ['Gromperekichelcher', 'Marknader', 'Luxemburgska potatisplättar.', 't095']
    ],
    see: [
      ['Kasematterna', 'Gångar och gallerier i klippan under den gamla borgen.', 't096'],
      ['Mudam', 'Modern konst i ett hus av Pei. 5 euro.', 'luwv'],
      ['Dräi Eechelen', 'Gammal fästning. 8 euro.', 'luwv']
    ],
    warn: [
      ['Runt stationen', 'Ha koll på väskan, särskilt sent på kvällen.', 'luwv'],
      ['Ölpriset', 'Runt 73 kronor för en stor. Bussen är gratis i alla fall.', 'nb']
    ],
    prices: [['Buss, tåg och spårvagn', 'gratis'], ['Lånecykel, en dag', '3 €'], ['Tåg till Metz', '16,50 €']], pricesS: 'luwv',
    phrases: LUX, pack: ['Pass eller nationellt id-kort', 'Bekväma skor, staden är brant', 'Regnjacka'],
    stories: ['strassen-partizan', 'gratis-buss']
  }
});

Object.assign(STORIES, {
  duckadam: ['Fyra räddningar', '1986', ['bukarest'], 'Finalen i Europacupen 1986 slutade 0–0 efter förlängning. Steaua Bukarest mötte Barcelona, och det blev straffar.|Målvakten Helmuth Duckadam räddade fyra i rad. Steaua blev europeiska mästare.|I dag tvistar FCSB och arméns klubb om vem som äger den historien. FCSB räknar titeln som sin.', 'bufc', ['giulesti-steaua', 'inter94']],
  landskrona72: ['Landskronas sommar i öst', '1972', ['bukarest', 'zilina'], 'Sommaren 1972 spelade Landskrona BoIS mot Žilina i Intertotocupen. Žilina vann den ena matchen med 1–0, den andra slutade 2–2.|Till hösten väntade Rapid Bukarest i Cupvinnarcupen. Rumänerna gick vidare med sammanlagt 3–1.|Rapid slog sedan ut Rapid Wien, men föll med 8–1 mot Leeds.', 'burp zlcl', ['oster-dac', 'duckadam']],
  'giulesti-steaua': ['Derbyt i kvartsfinalen', '2006', ['bukarest'], 'Våren 2006 möttes Rapid och Steaua i kvartsfinalen i Uefacupen, två lag från samma stad.|Det slutade 1–1 efter två matcher. Steaua gick vidare på bortamål.|Rapid hade större ärr än så. I maj 1989 förlorade de med 2–8 hemma mot samma lag.', 'burp bulg', ['duckadam', 'evigt-derby']],
  'malmo-gjilan': ['Malmö på besök', '2018', ['gjilan'], 'I juli 2018 mötte Drita Malmö FF i Champions League-kvalet. Mindre än två veckor tidigare hade de slagit Lincoln Red Imps med 4–1.|Malmö vann med 3–0 i Kosovo och 2–0 hemma. 0–3 är fortfarande Dritas största förlust i Europa.|Sedan dess har Drita blivit bättre. Hösten 2025 spelade de i Conference Leagues ligafas.', 'gjdr gjue', ['norrkoping-pristina', 'vardar-malmo']],
  'norrkoping-pristina': ['Första sommaren', '2017', ['pristina', 'gjilan'], 'Kosovo blev medlem i Uefa 2016. Sommaren därpå lottades Prishtina mot IFK Norrköping i Europa Leagues första kvalomgång.|Norrköping vann med 1–0 borta och 5–0 hemma.|I september 2025 var det Sveriges tur att förlora. Kosovo vann VM-kvalmatchen med 2–0 på samma arena där Drita brukar spela.', 'prcl prst', ['malmo-gjilan']],
  'tva-olimpija': ['Klubben som började om', '2005', ['ljubljana'], 'Gamla Olimpija spelade 1–1 hemma mot Liverpool hösten 2003 och förlorade returen på Anfield med 0–3. Drygt ett år senare var klubben borta.|En ny bildades 2005 och fick kämpa sig upp. Den första segern i Europa kom den 7 juli 2011, 3–0 mot Široki Brijeg.|Våren 2023 vann de både ligan och cupen.', 'ljgo ljol', ['evigt-derby', 'tva-craiova']],
  'evigt-derby': ['Det eviga derbyt', '2023', ['ljubljana', 'maribor'], 'Ljubljana mot Maribor, huvudstaden mot tvåan. Slovenerna kallar det det eviga derbyt, och det har varit bråk kring matcherna flera gånger.|Våren 2023 slog Olimpija Maribor med 2–0 och säkrade ligaguldet. Cupfinalen samma vår vann de med 2–1.', 'ljol', ['tva-olimpija', 'maribor-svenskar']],
  blasvart: ['Den andra blåsvarta klubben', '2026', ['turku'], 'Inter Åbo bildades 1990 och valde svart och blått.|Första guldet kom 2008. Sedan fick de vänta i arton år.|Den 8 november 2026 slog de KuPS med 2–0 och var mästare igen. Möts vi är båda lagen vana vid samma färger.', 'tuin', ['pansarskeppet']],
  pansarskeppet: ['Fem mål i baken, två gånger', '2010–2012', ['turku'], 'Inter har haft det tungt hemma i Europa. Sommaren 2010 förlorade de med 1–5 mot Genk i Åbo, men gjorde två mål i Belgien.|Två år senare vann Twente med 5–0 i Åbo. I Nederländerna fick Inter 1–1.|Det gick alltså bättre borta båda gångerna.', 'tuin', ['blasvart', 'langt-kval']],
  'forsta-andorra': ['Ett mål som räckte länge', '2007', ['andorra'], 'Santa Coloma blev 2007 den första klubben från Andorra att vinna en match i Europa. Maccabi Tel Aviv föll med 1–0.|Returen slutade 0–4.|Sju år senare gick de vidare för första gången. Mot armeniska Banants blev det 1–0 och 2–3, och bortamålen räckte.', 'ansc', ['mjallby-andorra', 'virtus-playoff']],
  'mjallby-andorra': ['Fem guld och en svensk motståndare', '2026', ['andorra'], "Inter d'Escaldes har vunnit fem ligatitlar sedan 2020. Mot Hibernian 2023 vann de med 2–1 hemma, innan det blev 1–6 i Edinburgh.|I juli 2025 slog de FCSB med 2–1 inför 509 åskådare.|Hösten 2026 mötte de Mjällby i Conference League och förlorade med 0–2.", 'anie q25', ['mjallby-gib', 'forsta-andorra']],
  'gefle-runavik': ['Gefle på Färöarna', '2010', ['runavik'], 'Sommaren 2010 åkte Gefle IF till Färöarna för att spela i Europa League-kvalet. NSÍ väntade.|Gefle vann med 2–0 på Färöarna och 2–1 hemma.|NSÍ hade varit med förr. I Uefacupen 2003 förlorade de med sammanlagt 1–9 mot norska Lyn.', 'fons', ['langt-kval']],
  'langt-kval': ['Fyra noll mot Helsingfors', '2025', ['runavik'], 'I juli 2025 kom HJK till Färöarna som storfavoriter. NSÍ vann med 4–0.|I Helsingfors försvann allt. HJK vann med 5–0 efter förlängning och gick vidare med ett enda måls marginal.|Ledning med fyra mål räcker alltså inte alltid.', 'kv25', ['gefle-runavik', 'blasvart']],
  'virtus-playoff': ['Ett steg från ligafasen', '2025', ['sanmarino'], 'Ingen klubb från San Marino hade någonsin nått playoff i en Uefacup. Sommaren 2025 förlorade Virtus med 2–3 mot Milsami i Moldavien, men vann med 3–0 hemma.|Isländska Breiðablik blev för svåra i playoff, 1–3 och 1–2.', 'smvi', ['folgore-basel', 'forsta-andorra']],
  'folgore-basel': ['Tolv ett', '2000', ['sanmarino'], 'År 2000 lottades Folgore mot Basel i kvalet till Uefacupen.|Det blev 1–5 hemma och 0–7 i Schweiz.|Fem ligatitlar har de också, den senaste från 2021.', 'smfo', ['virtus-playoff', 'basel']],
  'oster-dac': ['Sex noll mot Öster', '1988', ['dunajska'], 'DAC vann den tjeckoslovakiska cupen 1987. Hösten 1988 kom Öster från Växjö till Dunajská Streda i Uefacupen.|DAC vann med 6–0. Öster tog hem returen med 2–0, men det räckte förstås inte.|I nästa omgång väntade Bayern München.', 'dsda', ['malmo-norrkoping-dac', 'oster']],
  'malmo-norrkoping-dac': ['Svenska somrar', '1988–1994', ['dunajska'], 'DAC är vana vid svenskar. I Intertotocupen mötte de IFK Norrköping 1988, Malmö FF 1993 och Trelleborg 1994.|Mot Norrköping blev det 5–1 i den ena matchen och 0–1 i den andra. Malmö spelade 0–0.|Vi skulle bli det femte svenska laget på listan.', 'dsda', ['oster-dac', 'landskrona72']],
  'strassen-partizan': ['Partizan på besök', '2026', ['strassen'], 'Sommaren 2026 slog Strassen ut La Fiorita från San Marino med 3–0 sammanlagt. Belöningen var Partizan Belgrad.|I Serbien blev det 0–4. Hemma höll Strassen emot och förlorade bara med 0–1.|Året före föll de mot Dundee United med samma siffror två gånger, 0–1 och 0–1.', 'lust', ['partizan', 'gratis-buss']],
  'gratis-buss': ['Landet utan biljetter', '2020', ['strassen', 'differdange'], 'Den 29 februari 2020 blev all kollektivtrafik i Luxemburg gratis. Bussar, tåg och spårvagnar, i hela landet.|För en bortasupporter betyder det att flygplatsen, puben och arenan hänger ihop utan en enda biljett.|Lägg pengarna på ölen. Den är inte gratis.', 'luwv', ['strassen-partizan']]
});
