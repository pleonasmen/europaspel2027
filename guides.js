// Deep guides and stories. Every item carries source keys (s) that point to SOURCES.
const SOURCES = {
  lf: ['LiberoGuide: Ferencváros', 'https://liberoguide.com/ferencvaros/', 'odaterad'],
  lbp: ['LiberoGuide: Budapest', 'https://liberoguide.com/budapest/', 'odaterad'],
  jbm: ['Just Budapest: Mazel Tov', 'https://justbudapest.com/mazel-tov/', 'läst 24 dec 2026'],
  hu: ['Hungary Unlocked: ruinbarer', 'https://hungaryunlocked.com/budapests-best-top-10-ruin-bars/', 'priser kollade 21 dec 2026'],
  bkk: ['BKK: biljettpriser', 'https://bkk.hu/en/tickets-and-passes/prices/', 'läst 23 dec 2026'],
  sp: ['Tottenham: reseinfo Ferencváros', 'https://www.tottenhamhotspur.com/news/2024/september/travel-information-ferencv%C3%A1rosi-tc-hungary-vs-spurs-uefa-europa-league', 'sep 2024'],
  lbg: ['LiberoGuide: Belgrad', 'https://liberoguide.com/belgrade/', 'odaterad'],
  lrs: ['LiberoGuide: Röda stjärnan', 'https://liberoguide.com/red-star-belgrade/', 'odaterad'],
  ag: ['Away Grounds: Rajko Mitić', 'https://www.awaygrounds.com/?p=18359', 'odaterad'],
  fgb: ['Football Ground Guide: Belgrad', 'https://footballgroundguide.com/news/away-fans-guide-to-belgrade', 'sep 2025'],
  ac: ['AirConnect: Belgrads flygplats', 'https://airconnect.live/en/airports/belgrade-airport-transport-guide', 'aug 2026'],
  lsl: ['LiberoGuide: Slovan Bratislava', 'https://liberoguide.com/slovan-bratislava/', 'odaterad, troligen från 2019'],
  lbr: ['LiberoGuide: Bratislava', 'https://liberoguide.com/bratislava/', 'odaterad'],
  sl: ['Slovak Lines: Wien–Bratislava', 'https://www.slovaklines.sk/?p=11663', 'tidtabell från 25 nov 2026'],
  nu: ['Newcastle United: reseinfo Qarabağ', 'https://www.newcastleunited.com/en/news/important-travel-information-qarabag-a', 'feb 2026'],
  b04: ['Bayer Leverkusen: faninfo Qarabağ', 'https://www.bayer04.de/en-us/news/fans/fan-information-for-qarabag-away-game', 'mar 2024'],
  ltb: ['LiberoGuide: Tofiq Bəhramov', 'https://liberoguide.com/tofik-bakhramov-stadium/', 'odaterad'],
  lba: ['LiberoGuide: Baku', 'https://liberoguide.com/baku/', 'odaterad'],
  fga: ['Football Ground Guide: Baku', 'https://footballgroundguide.com/away-fans-guide-to-baku', 'apr 2026'],
  lou: ['Loudavým krokem: Baku', 'https://loudavymkrokem.cz/en/baku-azerbaijan-travel-guide/', 'okt 2026'],
  ud: ['Sveriges ambassad i Baku', 'https://www.swedenabroad.se/sv/om-utlandet-f%C3%B6r-svenska-medborgare/azerbajdzjan/reseinformation/ambassadens-reseinformation/', '1 dec 2026'],
  lce: ['LiberoGuide: Celtic', 'https://liberoguide.com/celtic/', 'odaterad'],
  lgl: ['LiberoGuide: Glasgow', 'https://liberoguide.com/glasgow/', 'odaterad'],
  agc: ['Away Grounds: Celtic Park', 'https://www.awaygrounds.com/?p=18355', 'odaterad'],
  fgc: ['Football Ground Guide: Celtic', 'https://footballgroundguide.com/clubs/celtic-football-club-parkhead-glasgow', '10 dec 2026'],
  eta: ['GOV.UK: ETA', 'https://www.gov.uk/eta', 'läst 23 dec 2026'],
  fb: ['First Bus: flygbussen 500', 'https://www.firstbus.co.uk/greater-glasgow/glasgow-airport-express', 'via sökresultat dec 2026'],
  sfm: ['Scottish Football Museum', 'https://www.scottishfootballmuseum.org.uk/', 'läst 23 dec 2026'],
  ldz: ['LiberoGuide: Dinamo Zagreb', 'https://liberoguide.com/dinamo-zagreb/', 'odaterad'],
  lmx: ['LiberoGuide: Maksimir', 'https://liberoguide.com/maksimir-stadium/', 'odaterad'],
  lzg: ['LiberoGuide: Zagreb', 'https://liberoguide.com/zagreb/', 'odaterad'],
  toc: ['Time Out: hantverksöl i Zagreb', 'https://www.timeout.com/croatia/bars-and-pubs/craft-beer-bars-in-zagreb', 'odaterad'],
  wdz: ['Wikipedia: Dinamo Zagreb 2026/27', 'https://en.wikipedia.org/wiki/2026%E2%80%9327_GNK_Dinamo_Zagreb_season', 'nov 2026'],
  sdb: ['StadiumDB: nya Maksimir', 'https://stadiumdb.com/news/2026/11/croatia_new_dinamo_zagreb_stadium_at_a_standstill_dispute_over_competition', 'nov 2026, via sökresultat'],
  lsz: ['LiberoGuide: Salzburg', 'https://liberoguide.com/salzburg/', 'odaterad'],
  fgs: ['Football Ground Guide: Salzburg', 'https://footballgroundguide.com/clubs/red-bull-arena-salzburg', '10 dec 2026'],
  rbs: ['FC Red Bull Salzburg: hitta hit', 'https://redbullsalzburg.at/en/directions', 'odaterad'],
  aug: ['Salzburg.info: Augustiner Bräu', 'https://salzburg.info/en/salzburg/beer-culture/augustiner-braeu', 'läst 23 dec 2026'],
  gmt: ['Salzburg.info: Guest Mobility Ticket', 'https://salzburg.info/en/travel-info/arrival-traffic/guest_mobility_ticket', 'via sökresultat dec 2026'],
  sgr: ['The Stadium Guide: Huvepharma Arena', 'https://www.stadiumguide.com/huvepharma-arena/', 'odaterad'],
  tgr: ['Travelgo: Ludogorets–PAOK', 'https://www.travelgo.gr/en/sports-tourism/501897/ludogorets-paok-how-much-does-trip-razgrad-bulgaria-cost', '2 dec 2025'],
  whu: ['Wikipedia: Huvepharma Arena', 'https://en.wikipedia.org/wiki/Huvepharma_Arena', 'nov 2026'],
  wrz: ['Wikipedia: Razgrad', 'https://en.wikipedia.org/wiki/Razgrad', 'läst 23 dec 2026'],
  rgu: ['Restaurant Guru: Razgrad', 'https://restaurantguru.com/Razgrad', 'dec 2025, via sökresultat'],
  luo: ['Ludogorets: matchinformation', 'https://www.ludogorets.com/en/news/?i=7416', 'via sökresultat dec 2026'],
  srt: ['Shamrock Rovers: Tallaght Stadium', 'https://www.shamrockrovers.ie/tallaght-stadium/', 'läst 23 dec 2026'],
  lsr: ['LiberoGuide: Shamrock Rovers', 'https://liberoguide.com/shamrock-rovers/', 'odaterad'],
  ldu: ['LiberoGuide: Dublin', 'https://liberoguide.com/dublin/', 'odaterad'],
  tfi: ['TFI: 90-minutersbiljett', 'https://www.transportforireland.ie/fares/leap-card/tfi-90-minute-fare/', 'läst 23 dec 2026'],
  wsr: ['Wikipedia: Shamrock Rovers', 'https://en.wikipedia.org/wiki/Shamrock_Rovers_F.C.', 'dec 2026'],
  nb: ['Numbeo: ölpriser', 'https://www.numbeo.com/cost-of-living/prices_by_city.jsp?displayCurrency=SEK&itemId=4', '23 dec 2026']
};

const GUIDES = {
  budapest: {
    city: 'Budapest', club: 'ferencvaros', land: 'Ungern', sky: ['#ffb38a', '#f2603f'], ink: '#4a1024', mid: '#a32638',
    lead: 'Badhus på förmiddagen, ruinbar på kvällen och tunnelbana till läktaren däremellan.',
    first: 'Som mästare går Ferencváros in i kvalomgång 2 eller senare, eller slipper kvalet helt. Blir det Budapest i kvalomgång 2 vet vi det redan på lottningsdagen.',
    route: [
      ['Uppsala C → Arlanda', 'Tåg, ungefär 18 minuter.', 't001'],
      ['Flyg till Budapest (BUD)', 'Direktflyg från Arlanda med Ryanair och Wizz Air, enligt linjelistan i december 2026.', 't004'],
      ['Buss 100E in till stan', 'Från Terminal 2, var 8–10:e minut dagtid. Cirka 45 minuter till Kálvin tér eller Deák Ferenc tér. 2 500 forint.', 'lbp bkk'],
      ['Metro M3, blå linjen, till Népliget', 'Utgång H. Arenan ligger precis intill. Spårvagn 1 stannar också här.', 'lf'],
      ['Bortasektionen', 'Sektor E när Tottenham var här 2024. Då gick en obligatorisk buss från samlingsplatsen till läktaren.', 'sp']
    ],
    pick: ['Élesztőház', 'Runt 30 ungerska hantverksöl på kran, i samma stadsdel som Ferencváros. Rätt ställe om du vill höra vad kompisarna säger.', 'hu'],
    pubs: [
      ['Élesztőház', 'Tűzoltó utca 22, IX', 'Hantverksöl från hela Ungern, lugnare än ruinbarerna.', 'stan craft', '', 'hu'],
      ['Szimpla Kert', 'Kazinczy utca 14, VII', 'Den ursprungliga ruinbaren. Bäst tidigt en vardagskväll, innan trängseln.', 'stan', '2 200–2 500 Ft', 'hu'],
      ['Kobuci Kert', 'Fő tér 1, Óbuda', 'Uteservering i Óbuda. En stor Soproni kostar 1 320 Ft, mot 2 200 på Szimpla.', 'stan billigt', '1 320 Ft', 'hu'],
      ['Instant-Fogas', 'Akácfa utca 49–51, VII', 'Flera klubbar i ett hus, öppet till 06. Tar inte emot foto på leg, ta med kortet.', 'stan', '', 'hu'],
      ['6:3 Borozó', 'Lónyay utca, vid Boráros tér', 'Baren som är döpt efter ett matchresultat. Läs spåret om 6–3.', 'stan', '', 'lbp'],
      ['Ziccer!', 'Ó utca', 'Fotbollsbar i källarplan.', 'stan tv', '', 'lbp'],
      ['Gólvonal Bisztró', 'Vid Albert-statyn och klubbshoppen', 'Pilsner Urquell och Dreher på kran, ungersk lunch. Hemmafansens ställe.', 'arena mat', '', 'lf'],
      ['Szöglet Presszó', 'Könyves Kálmán körút, Népliget', 'Enkel kvartersbar ett stenkast från metron.', 'arena', '', 'lf']
    ],
    match: [
      ['Ta med passet eller nationellt id', 'Tottenhams fans behövde fotolegitimation i original 2024. Kopior godtogs inte.', 'sp'],
      ['Bara små väskor', 'Ungefär A4. Paraply, tändare, mat och dryck stoppades i kontrollen.', 'sp'],
      ['Köp aldrig biljett på hemmasidan', 'Risken är att du nekas inträde. Fradi kräver dessutom ett eget fankort.', 'sp lf'],
      ['En kiosk i bortasektionen', 'Den tog både forint och kort.', 'sp']
    ],
    food: [
      ['Kőleves', 'Kazinczy utca 37–41', 'Gulasch för 2 350 Ft (liten) eller 3 380 Ft (stor). Stängt måndagar.', 'hu'],
      ['Mazel Tov', 'Akácfa utca 47', 'Hummus och andra smårätter för 2 950–4 400 Ft, bra om du äter vegetariskt. Serviceavgift på 13–15 % läggs på notan.', 'jbm'],
      ['Zöld Villám', 'Gångtunneln vid Népliget', 'Billig varm mat på väg till matchen.', 'lf'],
      ['Fradi sportkocka', 'Klubbshoppen', 'Chokladkub med persikobrandy. Souvenir som inte överlever hemresan.', 'lf']
    ],
    see: [
      ['Fradi Múzeum', 'Inne i arenan. 2 800 Ft med rundtur. Tis–fre 10–18, lör–sön 10–16.', 'lf'],
      ['Széchenyi-badet', 'Varma utebad i stadsparken, mellan 27 och 38 grader. Klassikern dagen efter.', 't005'],
      ['Hidegkuti Nándor Stadion', 'MTK:s hemmaplan. BKV Előre, med arenabar i 60-talsstil, ligger tvärs över gatan.', 'lbp']
    ],
    warn: [
      ['Taxi vid Gózsdu udvar', 'Undvik bilarna som väntar utanför uteställena. Beställ i app.', 'lbp'],
      ['Ficktjuvar', 'Håll koll på fickorna på fulla dansgolv.', 'hu']
    ],
    prices: [['Enkelbiljett', '500 Ft'], ['Köpt ombord', '700 Ft'], ['24 timmar', '2 750 Ft'], ['72 timmar', '5 750 Ft']], pricesS: 'bkk',
    phrases: [['En öl, tack', 'Egy sört kérek'], ['Skål', 'Egészségedre'], ['Tack', 'Köszönöm'], ['Heja Sirius!', 'Hajrá, Sirius!']],
    pack: ['Pass eller nationellt id-kort', 'BudapestGO-appen', 'Taxiapp', 'Badkläder'],
    stories: ['sex-tre', 'palsmatch', 'liverpool']
  },
  belgrad: {
    city: 'Belgrad', club: 'red-star', land: 'Serbien', sky: ['#ffd0c2', '#e23a3f'], ink: '#33101f', mid: '#8f1830',
    lead: 'Europas mest omtalade spelartunnel, 50 000 på läktarna och kafana till sent.',
    first: 'Börjar troligen i första kvalomgången. Går de vidare blir motståndet klart först strax före första matchen.',
    route: [
      ['Uppsala C → Arlanda', 'Tåg, ungefär 18 minuter.', 't001'],
      ['Flyg till Belgrad (BEG)', 'Direktflyg från Arlanda med Air Serbia, enligt linjelistan i december 2026.', 't004'],
      ['Buss A1 till Slavija', '300 dinarer, en halvtimme, var 20:e minut mellan 04 och 24. Buss 72 går till Zeleni Venac: en källa säger gratis, en annan 89 dinarer.', 'ac lbg'],
      ['Spårvagn 9, 10 eller 14 till Oslobođenja', 'Gå sista biten uppför backen. Bussarna 42, 59 och 78 stannar vid arenan.', 'fgb lrs'],
      ['Bortasektionen', 'Södra läktaren, övre etage, bakom staket och plexiglas. Bortalag samlas ofta i centrum och åker poliseskorterad buss.', 'ag']
    ],
    pick: ['Three Carrots', 'Anrik pub i centrum med fotboll på tv, livemusik och matchfolk från hela Europa. På matchdagen är centrum rätt plats, inte kvarteren vid arenan.', 'lbg fgb'],
    pubs: [
      ['Three Carrots', 'Kneza Miloša 16', 'Irländsk pub sedan länge. Fotboll, livemusik och pubmat.', 'stan tv mat', '', 'lbg fgb'],
      ['Liga Pub Centar', 'Obilićev venac', 'Hantverksöl plus Laško och Paulaner på kran. Öppet till midnatt, 01 på helgen.', 'stan craft tv', '', 'lbg'],
      ['Marshall Pub', 'Ćirila i Metodija 2', 'Stort ölutbud, hyfsad mat och sport på skärmarna.', 'stan tv mat', '', 'lbg'],
      ['Old London Pub', 'Gavrila Principa', '70 ölsorter, fotboll och livemusik.', 'stan tv craft', '', 'lbg'],
      ['Bridge Pub', 'Jug Bogdanova 5', 'Taket är täckt av europeiska klubbmärken. Uteservering.', 'stan', '', 'lbg'],
      ['Avala', 'Bulevar oslobođenja, mitt emot huvudentrén', 'Jugoslavisk bar från förr, samlingsplats för hemmafans. Gå hit dagen före, inte i Siriuströja på matchdagen.', 'arena', '', 'lrs']
    ],
    match: [
      ['Inga klubbfärger på stan', 'Rådet är tydligt: ha dem i väskan och håll ihop i grupp.', 'ag fgb'],
      ['Räkna inte med puben vid arenan', 'En guide listar barer där, en annan säger rakt ut att bortafans ska låta bli. Vi lyssnar på den andra.', 'lrs ag'],
      ['Kom mycket tidigt', 'Visiteringen går långsamt, och biljett och pass kan kollas flera gånger.', 'ag'],
      ['Du får vänta efteråt', 'Bortafans kan hållas kvar i över en timme.', 'ag']
    ],
    food: [
      ['Ćevapi och pljeskavica', 'Överallt', 'Grillat kött i bröd. Fråga efter kajmak till.', 't006 t007'],
      ['Vegetariskt', 'Kafanorna i Skadarlija', 'Leta efter ajvar, šopska-sallad, gibanica (ostpaj) och prebranac (ugnsbönor).', 't008 t009']
    ],
    see: [
      ['Röda stjärnans museum', 'I arenan, vardagar från ungefär 9. 200 dinarer enligt en äldre uppgift. Fråga i grinden.', 'lrs'],
      ['Partizans arena', 'Rivalens hemmaplan ligger bara några hundra meter bort längs samma gata.', 'lbg'],
      ['Kalemegdan', 'Fästningen på klippan där Sava möter Donau. Gratis och öppen dygnet runt.', 't010 t011']
    ],
    warn: [
      ['Falska taxibilar', 'Svarttaxi uppges ta 40–80 euro. Hämta en kupong i ankomsthallen: 1 800–2 200 dinarer till stan.', 'ac'],
      ['Pyroteknik', 'Räkna med bengaler och rök på läktarna.', 'fgb']
    ],
    prices: [['Buss A1', '300 RSD'], ['Taxi med kupong', '1 800–2 200 RSD'], ['App-taxi', '1 200–1 800 RSD']], pricesS: 'ac',
    phrases: [['En öl, tack', 'Jedno pivo, molim'], ['Skål', 'Živeli'], ['Tack', 'Hvala'], ['Heja Sirius!', 'Ajmo, Sirius!']],
    pack: ['Pass', 'Dinarer i kontanter', 'Neutral tröja', 'Tålamod efter slutsignalen'],
    stories: ['tunneln', 'sista-matchen', 'bari']
  },
  bratislava: {
    city: 'Bratislava', club: 'slovan', land: 'Slovakien', sky: ['#cdeeff', '#4aa3e0'], ink: '#0c2f4f', mid: '#1f6ba5',
    lead: 'Den enklaste bortaresan av alla: landa i Wien, ta bussen och gå till matchen.',
    first: 'Börjar troligen i första kvalomgången. Går de vidare blir motståndet klart först strax före första matchen.',
    route: [
      ['Uppsala C → Arlanda', 'Tåg, ungefär 18 minuter.', 't001'],
      ['Flyg till Wien (VIE)', 'Direktflyg från Arlanda med Austrian och Ryanair, enligt linjelistan i december 2026.', 't004'],
      ['Buss till Bratislava', 'Slovak Lines kör från Wiens Hauptbahnhof på 70 minuter, från 7,90 euro och tolv gånger om dagen. Det går även bussar direkt från flygplatsen.', 'sl'],
      ['Spårvagn 2 eller 4 till Nová doba', 'Därifrån är det nära till norra sidan. Trådbuss 61 stannar vid Bajkalská, åtta minuter från centralstationen.', 'lsl'],
      ['Bortasektionen', 'Ingång D1–D3 via Viktora Tegelhoffa. Sektor D101–103 och D201–205.', 'lsl']
    ],
    pick: ['Beer Palace', 'Opastöriserad Staropramen mitt i stan. Kombinera med 1. Slovak Pub några kvarter bort.', 'lbr'],
    pubs: [
      ['Beer Palace', 'Gorkého', 'Opastöriserad Staropramen i centrum.', 'stan', '', 'lbr'],
      ['1. Slovak Pub', 'Obchodná', 'Stor krog med fatrum i källaren och slovakisk husmanskost.', 'stan mat', '', 'lbr'],
      ["17's Bar", 'Hviezdoslavovo námestie', 'Tio kranar på paradtorget.', 'stan craft', '', 'lbr'],
      ['The Dubliner', 'Sedlárska', 'Sport på tv och livemusik tre kvällar i veckan.', 'stan tv', '', 'lbr'],
      ['KGB', 'Obchodná', 'Källarbar med Staropramen och prisvärd Hoegaarden.', 'stan billigt', '', 'lbr'],
      ['Sport Pub U Belasých', 'Junácka, vid arenan', 'Slovans egen pub: väggmålning med klubbhistoria, ofiltrerad Staropramen och lång uteservering. Hemmafans, så gå in som gäst.', 'arena', '', 'lsl'],
      ['Brick', 'Bakom DoubleTree, vid arenan', 'Sportpub med Staropramen och bra burgare.', 'arena tv mat', '', 'lsl'],
      ['Piváreň Budík', 'Trnavská cesta, vid ishallen', 'Tjeckisk Budweiser, billig mat och sena öppettider.', 'arena billigt mat', '', 'lsl']
    ],
    match: [
      ['Bara kort på arenan', 'Kioskerna tar inte kontanter.', 'lsl'],
      ['Ha leg på dig', 'Det efterfrågas inte alltid, men guiden råder dig att ha det med.', 'lsl'],
      ['Biljetterna är billiga', 'Bakom mål kostade det 10–12 euro. Uppgiften är flera år gammal.', 'lsl']
    ],
    food: [
      ['Bryndzové halušky', '1. Slovak Pub, Obchodná', 'Potatisklimpar med fårost. Be om dem utan bacon så är rätten vegetarisk.', 't012'],
      ['Ceco', 'Trnavská, runt hörnet från arenan', 'Burgare före match.', 'lsl']
    ],
    see: [
      ['UFO-bron', 'Utsiktsplats och restaurang i ett flygande tefat, på toppen av en 85 meter hög bropelare.', 't013'],
      ['Slottet och gamla stan', 'Medeltida innerstad med smala gränder, och slottet på kullen intill Donau.', 't014'],
      ['Wien på köpet', 'En dryg timme bort. Lägg en natt där på hemvägen.', 'sl']
    ],
    warn: [['Gamla priser', 'Den bästa fanguiden för Slovan verkar skriven runt 2019. Linjer och priser kan ha ändrats.', 'lsl']],
    prices: [['Buss Wien–Bratislava', 'från 7,90 €'], ['15 minuter', '0,70 € (gammal)'], ['Dygn', '4,50 € (gammal)']], pricesS: 'sl lbr',
    phrases: [['En öl, tack', 'Jedno pivo, prosím'], ['Skål', 'Na zdravie'], ['Tack', 'Ďakujem'], ['Heja Sirius!', 'Do toho, Sirius!']],
    pack: ['Pass eller nationellt id-kort', 'Bankkort, inga kontanter behövs på arenan', 'Bussbiljett från Wien'],
    stories: ['fem-noll', 'basel', 'sex-tre']
  },
  baku: {
    city: 'Baku', club: 'qarabag', land: 'Azerbajdzjan', sky: ['#ffe1a3', '#f08a3c'], ink: '#062f35', mid: '#0f6a70',
    lead: 'Den långa resan. Kaspiska havet, visum och en arena uppkallad efter en linjedomare.',
    first: 'Börjar troligen i första kvalomgången. Går de vidare blir det klart först strax före första matchen, och visumet tar tre arbetsdagar.',
    route: [
      ['Sök e-visum', 'evisa.gov.az, omkring 25 dollar, tre arbetsdagar. Passet ska gälla minst tre månader till.', 'lou b04'],
      ['Flyg till Baku (GYD)', 'Ingen direktlinje från Arlanda i linjelistan från december 2026. Byt till exempel i Istanbul, som har direktflyg till båda.', 't004 t015'],
      ['Buss H1 till 28 May', 'Går dygnet runt. 1,30 eller 1,50 manat, källorna är oense.', 'lou lba'],
      ['Metro, röda linjen, till Gənclik', 'Från Sahil i centrum utan byte. Du behöver ett BakıKart även för en enda resa. Två minuters promenad till arenan.', 'nu fga'],
      ['Bortasektionen', 'Sydöstra hörnet, block 26–28. Newcastles fans gick in genom Gate B i februari 2026.', 'nu fga']
    ],
    pick: ['Hops Pub', 'Beskrivs som livligast av pubarna runt Fontäntorget, där nästan hela stadens barliv ligger. Härifrån går metron raka vägen till arenan.', 'lba fga'],
    pubs: [
      ['Hops Pub', '24 Tarlan Aliyarbəyov', 'Livligast vid Fontäntorget.', 'stan', '', 'lba fga'],
      ['Finnegans', '8 Əbdülkərim Əlizadə', 'Irländsk pub med fotboll på tv.', 'stan tv', '', 'lba fga'],
      ['Shakespeare', 'Vid Fontäntorget', 'Klassisk utlandspub, fotboll på tv.', 'stan tv', '', 'lba'],
      ['3 Boçki', 'Dilarə Əliyeva 251, nära 28 May', 'Billig träinredd kvarterskrog där lokalborna dricker och äter.', 'stan billigt mat', '', 'lba'],
      ['Beer Station', '153 Lev Tolstoj', 'Tipsas om till resande fans.', 'stan', '', 'fga'],
      ['Red Lion', 'Bülbül-avenyn', 'Stökigare än grannarna.', 'stan', '', 'lba']
    ],
    match: [
      ['Drick i stan, inte vid arenan', 'Det finns inga barer runt arenan. Källorna är oense om öl säljs i kiosken.', 'ltb nu'],
      ['Alkoholtest kan förekomma', 'Den som är tydligt berusad släpps inte in.', 'b04'],
      ['Banderoller anmäls i förväg', 'Högst 1,5 × 2 meter och inget politiskt. Newcastle fick skicka foto först.', 'nu'],
      ['Kvar i 30 minuter', 'Bortafansen hölls kvar efter slutsignalen.', 'nu']
    ],
    food: [
      ['Yaşıl Bazar', 'Marknaden', 'Grönsakskebab för 3–6,50 manat.', 'lou'],
      ['Manipura', 'Həzi Aslanov 113', 'Helt veganskt.', 'lou'],
      ['Eden Cuisine', 'Zərifə Əliyeva 61B', 'Växtbaserat kök i centrum.', 'lou'],
      ['Tea Garden 145', 'Kiçik Qala 3, gamla stan', 'Te enligt konstens regler, innanför murarna.', 'lou']
    ],
    see: [
      ['Gamla stan, İçərişəhər', 'Ringmur, Jungfrutornet från 1100-talet och shahernas palats. Världsarv sedan 2000.', 't016'],
      ['Flame Towers', 'Tre eldformade skyskrapor, täckta av led-skärmar som visar lågor när det är mörkt. Syns från stora delar av stan.', 't017'],
      ['Monumentet över linjedomaren', 'Vid arenan. Engelska fans hyllade honom här 2004.', 'ltb']
    ],
    warn: [
      ['UD avråder från delar av landet', 'Inte Baku, men alla resor inom 5 km från gränsen mot Armenien och icke nödvändiga resor till bland annat Ağdam.', 'ud'],
      ['Landgränserna är stängda', 'De har varit stängda för resenärer sedan mars 2020. Tåget från Tbilisi började gå igen i maj 2026.', 'ud'],
      ['Fotografera inte militär', 'Var också försiktig vid Martyrernas allé.', 'nu lou']
    ],
    prices: [['E-visum', 'ca 25 $'], ['Buss H1', '1,30–1,50 AZN'], ['App-taxi från flyget', 'ca 15 AZN']], pricesS: 'lou lba',
    phrases: [['En öl, tack', 'Bir pivə, zəhmət olmasa'], ['Skål', 'Sağlığınıza'], ['Tack', 'Təşəkkür edirəm'], ['Heja Sirius!', 'İrəli, Sirius!']],
    pack: ['Pass och utskrivet e-visum', 'Kopia på passet', 'BakıKart', 'Anmälan på svensklistan'],
    stories: ['linjemannen', 'exil', 'sex-tre']
  },
  glasgow: {
    city: 'Glasgow', club: 'celtic', land: 'Skottland', sky: ['#d9f0d2', '#2f9e68'], ink: '#0b2e22', mid: '#0f6242',
    lead: 'Larssons stad. 60 000 på Celtic Park och en pub i varje gathörn på vägen dit.',
    first: 'Går direkt in i kvalomgång 2, precis som vi. Blir det Glasgow vet vi det redan på lottningsdagen.',
    route: [
      ['Skaffa ETA', 'Elektroniskt inresetillstånd, 20 pund, gäller även barn. Du behöver också pass.', 'eta'],
      ['Flyg till Glasgow (GLA) eller Edinburgh', 'Direktflyg från Arlanda till Edinburgh med Norwegian och SAS. Därifrån tar tåget ungefär en timme. Glasgow saknas i linjelistan.', 't004 t018 t019'],
      ['Buss 500 till centrum', 'En kvart till stan. 10 pund enkel, 16 tur och retur.', 'fb'],
      ['Tåg från Glasgow Central till Dalmarnock', 'Sju minuter på tåget. Promenaden till arenan tar mellan 5 och 15 minuter, beroende på vem du frågar.', 'lce agc fgc'],
      ['Bortasektionen', 'Sydöstra hörnet, sektion 119–120, ingång 66–67.', 'lce']
    ],
    pick: ['Dows', 'Precis utanför Glasgow Central, van vid bortafans och med tåget till arenan runt hörnet.', 'lgl'],
    pubs: [
      ['Dows', 'Vid Glasgow Central', 'Vanlig samlingspunkt för tillresta fans.', 'stan tv', '', 'lgl'],
      ['Horseshoe Bar', 'Nära Glasgow Central', 'Klassisk pub med karaoke en trappa upp.', 'stan', '', 'lgl'],
      ['The Pot Still', '154 Hope Street', 'Whiskypub på Hope Street.', 'stan', '', 'fgc'],
      ['BrewDog Merchant City', 'Merchant City', '25 kranar.', 'stan craft', '', 'lgl'],
      ['The Raven', 'Renfield Street', 'Elva skärmar.', 'stan tv', '', 'lgl'],
      ['The Ark', 'Nära George Square', 'Två våningar med skärmar och en ölträdgård.', 'stan tv', '', 'lgl'],
      ['Counting House', 'George Square', 'Wetherspoons i pampig lokal, brukar vara billigt.', 'stan billigt mat', '', 'lgl'],
      ['Hielan Jessie', '374 Gallowgate', 'Celticpub på vägen till arenan. Neutrala är oftast välkomna, men bortafans rekommenderas att dricka i centrum.', 'arena', '', 'lce']
    ],
    match: [
      ['Drick i centrum först', 'Alla tre guiderna säger samma sak: inte i pubarna närmast arenan.', 'lce agc fgc'],
      ['Ingen alkohol på läktaren', 'Det säljs ingen öl inne på arenan under match.', 'agc fgc'],
      ['Köp genom Sirius', 'Bortabiljetter säljs av den egna klubben. Räkna med omkring 30 pund.', 'lce agc'],
      ['Fråga om skymd sikt', 'Pelare skymmer på vissa platser. De ska vara billigare.', 'lce fgc']
    ],
    food: [
      ['Real McCoy', 'Vid Lisbon Lions-läktaren', 'Mat och öl intill arenan. Hemmafans.', 'lce'],
      ['Vegetarisk haggis', 'Många pubar', 'Fråga efter den. Den står för mellan 25 och 40 procent av all haggis som säljs.', 't020']
    ],
    see: [
      ['Scottish Football Museum', 'Hampden Park. Rundtur på arenan, boka i förväg.', 'sfm'],
      ['Partick, Peel Street', 'Kricketplanen där världens första landskamp spelades 1872.', 'lgl'],
      ['Kelvingrove', 'Konst, rustningar och ett upphängt Spitfire. Gratis.', 't021']
    ],
    warn: [
      ['Undvik sekteristisk sång', 'Motsättningen mellan Celtic och Rangers är större än fotboll. Sjung om Sirius i stället.', 'lgl'],
      ['Köer vid Dalmarnock', 'Vänta ut den värsta trängseln efter matchen eller gå mot stan.', 'agc']
    ],
    prices: [['ETA', '20 £'], ['Flygbuss enkel', '10 £'], ['Flygbuss tur och retur', '16 £']], pricesS: 'eta fb',
    phrases: [['En öl, tack', "A pint of Tennent's, please"], ['Skål', 'Slàinte (uttalas slandje)'], ['Tack', 'Cheers, pal'], ['Heja Sirius!', 'Come on, Sirius!']],
    pack: ['Pass (id-kort räcker inte)', 'Godkänd ETA', 'Regnjacka i juli'],
    stories: ['larsson', 'lissabon', 'fem-noll']
  },
  zagreb: {
    city: 'Zagreb', club: 'dinamo-zagreb', land: 'Kroatien', sky: ['#cfe0ff', '#5b7fe0'], ink: '#101a4d', mid: '#27409c',
    lead: 'Spårvagn till matchen, öl i parken och en arena som lever på övertid.',
    first: 'Går direkt in i kvalomgång 2, precis som vi. Blir det Zagreb vet vi det redan på lottningsdagen.',
    route: [
      ['Uppsala C → Arlanda', 'Tåg, ungefär 18 minuter.', 't001'],
      ['Flyg till Zagreb (ZAG)', 'Direktflyg från Arlanda med Croatia Airlines, enligt linjelistan i december 2026.', 't004'],
      ['Flygbuss till busstationen', 'Pleso prijevoz, varje halvtimme. Runt 8 euro och 30–40 minuter.', 'lzg'],
      ['Spårvagn till Park Maksimir', 'Linje 11 och 12 från huvudtorget, 4 från tågstationen, 5 och 7 från busstationen. Hållplatsen ligger intill arenan.', 'lmx'],
      ['Bortasektionen', 'En del av södra läktaren, vid resultattavlan.', 'ldz']
    ],
    pick: ['Pivnica Mali Medo', 'Husbryggd öl och stor uteservering mitt på Tkalčićeva, stans pubgata. Härifrån är det några minuter till spårvagnen mot Maksimir.', 'lzg'],
    pubs: [
      ['Pivnica Mali Medo', 'Tkalčićeva 36', 'Bryggpub med egen öl och uteservering på pubgatan.', 'stan craft mat', '', 'lzg'],
      ['Oliver Twist', 'Tkalčićeva 60', 'Pub med brett ölutbud och plats ute.', 'stan craft', '', 'lzg toc'],
      ["Harat's", 'Vid marknaden Dolac', 'Sportpub i centrum.', 'stan tv', '', 'lzg'],
      ['The Garden Brewery', 'Öster om centrum', 'Bryggeri med taproom och burgare.', 'stan craft mat', '', 'toc'],
      ['Hop In', 'Bakom busstationen', 'Hantverksöl. Praktiskt om du kommer med flygbussen.', 'stan craft', '', 'toc'],
      ['Mirna Koliba', 'Vid sjön i Maksimirparken', 'Ölkiosk vid vattnet, öppnad 2024. Karlovačko och Heineken.', 'arena', '', 'lmx'],
      ['Restoran Maksimir', 'Innanför parkens grindar', 'Uteservering och kroatisk mat före match.', 'arena mat', '', 'lmx'],
      ['Kocka', 'Maksimirska cesta 104', 'En av flera enkla barer längs vägen till arenan.', 'arena', '', 'lmx']
    ],
    match: [
      ['Kolla vilken arena det gäller', 'Dinamo spelade i Europa på Maksimir hösten 2026. Arenan ska rivas, men bygget är försenat av överklaganden.', 'wdz sdb'],
      ['Östra läktaren är stängd', 'Den skadades i jordbävningen 2020.', 'ldz lmx'],
      ['Köp genom Sirius', 'Vi hittade inga säkra uppgifter om bortabiljetter, och de priser som finns är i den gamla valutan.', 'ldz'],
      ['Stämningen varierar', 'Bad Blue Boys bojkottar ibland matcherna i protest mot ledningen.', 'ldz']
    ],
    food: [
      ['Štrukli', 'Restoran Maksimir', 'Degknyten fyllda med färskost, kokta eller gratinerade. Vegetariskt i grundformen och Zagrebs egen rätt.', 'lmx'],
      ["O'Hara", 'Västra förorterna', 'Pizza och över 100 sorters flasköl. Bara om du är på väg åt det hållet.', 'toc']
    ],
    see: [
      ['Maksimirparken', 'Stor park med sjöar, precis över gatan från arenan.', 'lmx'],
      ['Budi ponosan', 'Landslagets fotbollsmuseum vid huvudtorget. Gratis, tis–lör 10–18.', 'lzg'],
      ['Museum of Broken Relationships', 'Föremål från förhållanden som tog slut. Passar efter en förlust.', 't022']
    ],
    warn: [
      ['Gamla barlistor', 'Flera tips om hantverksöl är några år gamla. Kontrollera att stället finns kvar.', 'toc'],
      ['Långt att gå', 'Maksimir ligger för långt från centrum för en promenad. Ta spårvagnen.', 'lzg']
    ],
    prices: [['Flygbuss', 'ca 8 €'], ['30 minuter', '0,53 €'], ['90 minuter', '1,33 €'], ['24 timmar', '3,98 €']], pricesS: 'lzg',
    phrases: [['En öl, tack', 'Jedno pivo, molim'], ['Skål', 'Živjeli'], ['Tack', 'Hvala'], ['Heja Sirius!', 'Ajmo, Sirius!']],
    pack: ['Pass eller nationellt id-kort', 'Lite kontanter till flygbussen', 'Badkläder till sjön Jarun'],
    stories: ['maksimir', 'massorna', 'tunneln']
  },
  salzburg: {
    city: 'Salzburg', club: 'salzburg', land: 'Österrike', sky: ['#ffe6c4', '#e08a5a'], ink: '#23222f', mid: '#7a3330',
    lead: 'Stenkrus under kastanjerna, matchbiljett som gäller på bussen och Alperna bakom målet.',
    first: 'Går direkt in i kvalomgång 2, precis som vi. Blir det Salzburg vet vi det redan på lottningsdagen.',
    route: [
      ['Uppsala C → Arlanda', 'Tåg, ungefär 18 minuter.', 't001'],
      ['Flyg till München eller Salzburg', 'Lufthansa flyger direkt till München. Därifrån tar tåget en och en halv till två timmar.', 't004 t023'],
      ['Buss 2 från Salzburgs flygplats', 'Var 10–20:e minut, 20 minuter till centralstationen, 2,70 euro.', 'lsz'],
      ['S-tåg S2 eller S3 till Taxham Europark', '5–8 minuter, sedan 10–15 minuters promenad. Buss 1 går ända fram till arenan.', 'rbs fgs'],
      ['Bortasektionen', 'Nedre delen av Südkurve, i sydvästra hörnet.', 'fgs']
    ],
    pick: ['Augustiner Bräu Mülln', 'Klosterbryggeri sedan 1621. Ta ett stenkrus, betala i kassan, få det fyllt ur fatet och sätt dig bland 1 300 platser i trädgården.', 'aug'],
    pubs: [
      ['Augustiner Bräu Mülln', 'Lindhofstraße 7, Mülln', 'Vardagar 15–23, helger från 14.30. Halvliter eller liter. Köket stänger 22.', 'stan mat', '', 'aug fgs'],
      ['Stieglkeller', 'Festungsgasse', 'Ölträdgård nedanför fästningen med utsikt över hela gamla stan.', 'stan mat', '', 'lsz'],
      ["Murphy's Law", 'Gstättengasse 33', 'Irländsk pub där fotbollen på tv går först.', 'stan tv', '', 'lsz fgs'],
      ["O'Malley's", 'Rudolfskai 16', 'Pub vid floden. Bortalagens fans brukar samlas på Rudolfskai.', 'stan tv', '', 'lsz fgs'],
      ["Raschhofer's Rossbräu", 'Alpenstraße 48a', 'Bryggerikrog med egen öl.', 'stan craft mat', '', 'fgs'],
      ['Alchimiste Belge', 'Bergstraße', 'Belgisk ölbar.', 'stan craft', '', 'lsz'],
      ['Glorious Bastards', 'Europastraße 1, Europark', 'Köpcentret vid S-tåget. Det närmaste du kommer en krog på vägen till arenan.', 'arena mat', '', 'fgs']
    ],
    match: [
      ['Matchbiljetten gäller i kollektivtrafiken', 'Från sex timmar före avspark till sista turen.', 'rbs'],
      ['Bara kort på arenan', 'Muggarna har 2 euro i pant.', 'fgs'],
      ['Högst A4 på väskan', 'Större ryggsäckar får inte följa med in.', 'rbs'],
      ['Arenan byter namn', 'I Europacuperna heter den Stadion Salzburg.', 't024']
    ],
    food: [
      ['Kasnocken', 'Matstånden på Augustiner Bräu', 'Ostspätzle från Pinzgau. Fråga efter en utan fläsk så är den vegetarisk.', 'aug'],
      ['Ostknödel med surkål', 'Matstånden på Augustiner Bräu', 'Går utmärkt ihop med en Märzen.', 'aug'],
      ['Arge Beisl', 'Ulrike-Gschwandtner-Straße 5', 'Krogen i stans kulturhus. Stängt söndagar.', 'lsz'],
      ['Salzburger Nockerl', 'De flesta restauranger i gamla stan', 'Sufflé i tre toppar, ska likna snöklädda berg. Dela den.', 't025']
    ],
    see: [
      ['Hohensalzburg', 'Fästningen ovanför stan, mitt emot utsikten från Kapuzinerberg.', 'fgs'],
      ['Hangar-7', 'Flygplan och Formel 1-bilar vid flygplatsen. Gratis.', 'fgs'],
      ['Austria Salzburgs arena', 'Klubben som fansen startade om efter 2005. Titta efter violett.', 'lsz']
    ],
    warn: [
      ['Festspelen', 'Salzburgfestivalen pågår i fem veckor från slutet av juli. Boka hotell på lottningsdagen.', 't026'],
      ['Kör inte in i gamla stan', 'Trafiken är begränsad och boten är 80 euro.', 'fgs']
    ],
    prices: [['Buss från flygplatsen', '2,70 €'], ['Taxi från flygplatsen', 'ca 14 €'], ['Kollektivtrafik för hotellgäster', 'ingår']], pricesS: 'lsz gmt',
    phrases: [['En öl, tack', 'Ein Bier, bitte'], ['Skål', 'Prost'], ['Tack', 'Danke'], ['Heja Sirius!', "Auf geht's, Sirius!"]],
    pack: ['Pass eller nationellt id-kort', 'Bankkort', 'Gästbiljetten från hotellet', 'Kontanter till ölhallen'],
    stories: ['violett', 'malmo', 'inter94']
  },
  razgrad: {
    city: 'Razgrad', club: 'ludogorets', land: 'Bulgarien', sky: ['#f3f0b8', '#7fb04f'], ink: '#1d2b14', mid: '#3c6424',
    lead: 'Småstaden som blev mästare fjorton år i rad. Få har varit här, och det är hela poängen.',
    first: 'Börjar troligen i första kvalomgången. Går de vidare blir motståndet klart först strax före första matchen.',
    route: [
      ['Uppsala C → Arlanda', 'Tåg, ungefär 18 minuter.', 't001'],
      ['Flyg till Varna (VAR)', 'Närmaste större flygplats, 12 mil bort. Charterflyg går på sommaren. Bukarest är också ett alternativ.', 'sgr'],
      ['Buss, bil eller tåg till Razgrad', 'Ett direkttåg om dagen från Varna, runt 3 timmar. Stationen ligger 5 km utanför stan. Från Sofia är det 33 mil, 4,5 timmar med bil.', 'sgr tgr'],
      ['Gå till arenan', 'Tio minuter från klocktornet i centrum, enligt en källa. En annan säger 1,5 km.', 'sgr tgr'],
      ['Bortasektionen', 'Klubben skriver att arenan har särskilda delar för bortafans, men inte vilka platser vi får. Det kommer med biljetten.', 't027']
    ],
    pick: ['Almost Famous', 'Den mest omtalade krogen i stan: pubmat och både bulgarisk och utländsk öl, nära centrum. Boka bord, utbudet är litet när flera hundra kommer samtidigt.', 'rgu'],
    pubs: [
      ['Almost Famous', 'ul. Maritsa 15', 'Bar och restaurang nära centrum med bra ölutbud.', 'stan craft mat', '', 'rgu'],
      ['31 Coffee Shop', 'Razgrad', 'Litet och hemtrevligt, får höga betyg och har öl.', 'stan', '', 'rgu'],
      ['SOHO Bar & Dinner', 'Centrum', 'Bar och restaurang med blandade omdömen.', 'stan mat', '', 'rgu']
    ],
    match: [
      ['Kom tidigt', 'Klubben brukar öppna grindarna två timmar före avspark.', 'luo'],
      ['Lämna flaskor och tändare', 'Även parfym och deodorant stoppas. Berusade släpps inte in.', 'luo'],
      ['Leta upp Moți-läktaren', 'Den är döpt efter en back som blev målvakt. Läs spåret.', 'whu']
    ],
    food: [
      ['Sjopska', 'Alla krogar', 'Tomat, gurka och riven vit ost. Bulgariens nationalsallad är vegetarisk.', 't009'],
      ['Banitsa', 'Bagerier på morgonen', 'Filodegspaj med ost, äts ofta till frukost. Ta en före bussen.', 't028'],
      ['Billigt att äta ute', 'Hela stan', 'Gatumat 4–8 euro, restaurang 10–20 euro per person.', 'tgr']
    ],
    see: [
      ['Abritus', 'Ruinerna av romarstaden där kejsar Decius stupade mot goterna år 251.', 'wrz'],
      ['Ibrahim pascha-moskén', 'Från 1530, en av de största på Balkan.', 'wrz'],
      ['Klocktornet', 'Från 1864, mitt i stan. Bra samlingsplats.', 'wrz']
    ],
    warn: [
      ['Tunt med källor', 'Det här är vår minst säkra guide. Pubtipsen bygger på recensionssajter, inte på fans som varit där.', ''],
      ['Boka hemresan', 'Efter en kvällsmatch går det knappt någon kollektivtrafik. Sov kvar eller hyr minibuss ihop.', 'sgr']
    ],
    prices: [['Dubbelrum', '35–50 €'], ['Gatumat', '4–8 €'], ['Restaurang', '10–20 €']], pricesS: 'tgr',
    phrases: [['En öl, tack', 'Edna bira, molja'], ['Skål', 'Nazdrave'], ['Tack', 'Blagodarja'], ['Heja Sirius!', 'Haide, Sirius!']],
    pack: ['Pass eller nationellt id-kort', 'Bokad hemresa från Razgrad', 'Euro (Bulgarien bytte valuta 2026)', 'Solkräm'],
    stories: ['moti', 'decius', 'malmo']
  },
  dublin: {
    city: 'Dublin', club: 'shamrock', land: 'Irland', sky: ['#dfeee9', '#5fae9c'], ink: '#0d2f2b', mid: '#17685c',
    lead: 'Åk spårvagn till ändstationen, se klubben som var hemlös i 22 år och ta sista pinten i stan.',
    first: 'Börjar troligen i första kvalomgången. Går de vidare blir motståndet klart först strax före första matchen.',
    route: [
      ['Uppsala C → Arlanda', 'Tåg, ungefär 18 minuter.', 't001'],
      ['Flyg till Dublin (DUB)', 'Direktflyg från Arlanda med Ryanair och SAS, enligt linjelistan i december 2026.', 't004'],
      ['Buss till centrum', 'Aircoach, var 15:e minut och ungefär en halvtimme. 7 euro enkel enligt en odaterad uppgift.', 'ldu'],
      ['Luas, röda linjen, till Tallaght', 'Ändstationen, ungefär 45 minuter från Busáras. Kolla att det står Tallaght och inte Saggart på tåget. Åtta minuters promenad till arenan.', 'lsr srt'],
      ['Bortasektionen', 'East Stand, block 301 och 302. Ingång via Turnstile Block 1 vid N81.', 'srt']
    ],
    pick: ["Mulligan's", "Traditionell pub nära Liffey, utan Temple Bars priser och trängsel. Drick i stan: Tallaght har ingen riktig gammal pub.", 'ldu lsr'],
    pubs: [
      ["Mulligan's", 'Poolbeg Street', 'Klassisk pub ett par minuter från floden.', 'stan', '', 'ldu'],
      ["O'Neill's", 'Suffolk Street', 'Stor traditionell pub i många rum.', 'stan mat', '', 'ldu'],
      ['Oval Bar', "Nära O'Connell Street", 'Från 1820, bra läge för Luas röda linje.', 'stan', '', 'ldu'],
      ['Sinnotts', 'Södra centrum', '14 skärmar.', 'stan tv', '', 'ldu'],
      ['The Back Page', 'Phibsborough', 'Sportbar i Bohemians kvarter, med billig mat.', 'stan tv mat billigt', '', 'ldu'],
      ['Auld Dubliner', 'Temple Bar', 'Mitt i vimlet. Fullt på stora matchhelger.', 'stan', '', 'ldu'],
      ['Stir', 'Maldron Hotel, Tallaght', 'Hotellbaren där hemmafansen möts före match. Har en egen Rovershörna.', 'arena', '', 'lsr'],
      ['Aussie Outback', 'Vid Luas-stationen i Tallaght', 'Burgare, grillat och fatöl.', 'arena mat', '', 'lsr']
    ],
    match: [
      ['Grindarna öppnar 75 minuter före', 'Väskor större än A4 och ryggsäckar är förbjudna.', 'srt'],
      ['Sista spårvagnen', 'Luas går till ungefär midnatt, 23 på söndagar. Gå direkt efter slutsignalen om det blir förlängning.', 'lsr'],
      ['Källorna är oense om sektionen', 'En fanguide anger H–J. Klubbens egen sida säger 301–302, och den litar vi på.', 'srt lsr'],
      ['Mat på arenan', 'Hoops Food Court har burgare, pommes och kaffe.', 'srt']
    ],
    food: [
      ['Boxty', 'Traditionella krogar i centrum', 'Irländsk pannkaka på riven potatis. Fråga efter en vegetarisk fyllning.', 't029'],
      ['Perios Grill', 'Vid arenan i Tallaght', 'Mexikanskt med uteservering på sommaren.', 'lsr'],
      ['Sodabröd med smör', 'Överallt', 'Bröd bakat med bikarbonat och kärnmjölk, vanligt över hela Irland.', 't030']
    ],
    see: [
      ['Dalymount Park', 'Bohemians gamla arena i Phibsborough, spelplats sedan 1901.', 'ldu'],
      ['Croke Park', 'Irlands största arena, för hurling och gaelisk fotboll. Eget museum.', 't031'],
      ['Howth', 'Fiskeläge och klippvandring, en halvtimme med pendeltåg.', 't032 t033']
    ],
    warn: [
      ['Dyrt i Temple Bar', 'En stor öl kostar runt 80 kronor i Dublin i snitt, och mer där turisterna är.', 'nb'],
      ['Fel tåg', 'Röda linjen delar sig. Hamnar du i Saggart missar du avspark.', 'lsr']
    ],
    prices: [['90 minuter med Leap Card', '2,00 €'], ['Dagstak', '6,00 €'], ['Leap Card', '5 € + påfyllning'], ['Aircoach enkel', '7 € (odaterad)']], pricesS: 'tfi ldu',
    phrases: [['En öl, tack', 'A pint of Guinness, please'], ['Skål', 'Sláinte (uttalas slåntje)'], ['Tack', 'Thanks a million'], ['Heja Sirius!', 'Come on, Sirius!']],
    pack: ['Pass eller nationellt id-kort', 'Leap Card', 'Regnjacka', 'Adapter till vägguttaget'],
    stories: ['babes', 'hemlosa', 'partizan']
  }
};

// Stories. src '' = written from general football knowledge, source to be added before launch.
const STORIES = {
  maksimir: ['Matchen som aldrig spelades', '1990', ['zagreb', 'belgrad'], 'Den 13 maj 1990 skulle Dinamo Zagreb möta Röda stjärnan på Maksimir. Slagsmål mellan läktarna spred sig till planen, och matchen kom aldrig i gång.|Dinamos Zvonimir Boban sparkade en polis som slog en supporter. Bilden blev en symbol. Ett år senare var Jugoslavien i krig.|Samma arena och samma spårvagnslinje gäller fortfarande.', 'ldz', ['bari', 'massorna']],
  massorna: ['Först i Jugoslavien', '1967', ['zagreb'], 'Dinamo Zagreb vann Mässcupen 1967 genom att slå Leeds United: 2–0 hemma på Maksimir och 0–0 på Elland Road. Ingen jugoslavisk klubb hade tidigare vunnit en europeisk cup.|Samma vår vann Celtic Europacupen. Det var utmanarnas år.', 'lmx ldz', ['lissabon', 'liverpool']],
  violett: ['Klubben som tog färgen med sig', '2005', ['salzburg'], 'Red Bull köpte Austria Salzburg 2005 och bytte namn, märke och färg. Det violetta blev rött och vitt.|De trognaste fansen gick därifrån och startade om sin klubb längst ner i seriesystemet. Violetta Austria spelar än i dag på en liten arena i samma stad.|Fråga en Salzburgbo vilken som är den riktiga klubben, men ha gott om tid.', 'lsz', ['inter94', 'hemlosa']],
  malmo: ['Malmö har redan visat hur man gör', '2014–2021', ['salzburg', 'razgrad'], 'Augusti 2014, playoff till Champions League. Malmö FF förlorade med 2–1 i Salzburg och vann returen med 3–0. Året efter slog de ut Salzburg igen.|2021 väntade Ludogorets i playoff. Malmö vann med 2–0 hemma, förlorade med 2–1 i Razgrad och gick till gruppspel.|Ett svenskt lag kan alltså slå båda. Det har hänt.', 'm14 m15 m21', ['moti', 'larsson']],
  inter94: ['Två finaler, två uddamålsförluster', '1994', ['salzburg'], 'Casino Salzburg, som klubben hette då, gick till final i Uefacupen 1994. Inter vann med 1–0 i båda matcherna.|Samma vår blev Salzburg österrikiska mästare för första gången.', 'lsz', ['violett', 'lissabon']],
  moti: ['Backen som blev målvakt', '2014', ['razgrad'], 'Ludogorets mot Steaua Bukarest, playoff till Champions League. I förlängningens sista minut blir Ludogorets målvakt utvisad och bytena är slut. Mittbacken Cosmin Moți tar på sig handskarna.|Han slår den första straffen själv och gör mål. Sedan räddar han två. Ludogorets är i Champions League för första gången.|I dag bär en hel läktare hans namn.', 'whu', ['malmo', 'bari']],
  decius: ['Kejsaren som stupade i Razgrad', '251', ['razgrad'], 'Under Razgrad ligger romarstaden Abritus. År 251 mötte kejsar Decius goterna här och dog i striden, den förste romerske kejsare som stupade mot en utländsk fiende.|Goterna hade enligt sin egen legend kommit från Skandinavien. Så det finns ett slags tradition av nordbor som vinner borta i Razgrad.', 'wrz', ['moti', 'exil']],
  babes: ['Busby Babes i Dublin', '1957', ['dublin'], 'Shamrock Rovers blev första irländska lag i Europacupen 1957. Motståndet var Manchester United och Busby Babes. Det blev 0–6 i Dublin, men bara 2–3 på Old Trafford.|Fem månader senare spelade samma United i Belgrad. Det blev lagets sista match.', 'wsr lsr', ['sista-matchen', 'hemlosa']],
  hemlosa: ['22 år utan hemmaplan', '1987–2009', ['dublin'], 'Ägarna sålde Glenmalure Park i Milltown till byggherrar 1987. Shamrock Rovers, Irlands mest framgångsrika klubb, fick låna andras arenor i 22 år.|I mars 2009 spelade de äntligen sin första match i Tallaght. Några månader senare kom Real Madrid på besök.', 'wsr srt', ['partizan', 'exil']],
  partizan: ['Kvällen Rovers vann i Belgrad', '2011', ['dublin', 'belgrad'], 'Den 25 augusti 2011 slog Shamrock Rovers ut Partizan i Belgrad och blev första irländska klubb i ett europeiskt gruppspel på den nivån.|I gruppen väntade Tottenham, PAOK och Rubin Kazan. Två år tidigare hade klubben inte haft någon egen hemmaplan.', 'wsr lsr', ['tunneln', 'babes']],
  'fem-noll': ['Kvällen då Celtic fick fem', '2005', ['bratislava', 'glasgow'], 'Juli 2005, Champions Leagues andra kvalomgång. Samma omgång som Sirius går in i. Celtic kom till Tehelné pole för att möta Artmedia Petržalka, ett lag som få utanför Slovakien hade hört talas om.|Det slutade 5–0 till Artmedia. Celtic vann returen med 4–0 och åkte ändå ut. Artmedia gick hela vägen till gruppspelet.|Ingen omgång är för tidig för en skräll, och det gäller åt båda hållen.', 'lbr', ['lissabon', 'basel']],
  larsson: ['Kungen från Helsingborg', '1997–2004', ['glasgow'], 'Henrik Larsson kom till Celtic från Feyenoord 1997. När han lämnade sju år senare hade han gjort 242 mål på 313 matcher. Fansen kallade honom kungarnas kung.|Säg att du är från Sverige på en Celticpub så har du sannolikt en vän för kvällen.', 'hela', ['malmo', 'fem-noll']],
  lissabon: ['Elva killar från grannskapet', '1967', ['glasgow'], 'Celtic slog Inter med 2–1 i Lissabon och blev första brittiska lag att vinna Europacupen. Alla i laget var födda inom fem mil från Celtic Park.|De spelade dessutom utan nummer på ryggen. Celtic vägrade länge förstöra de gröna ränderna med siffror.', 'lce', ['bari', 'larsson']],
  bari: ['Straffarna i Bari', '1991', ['belgrad'], 'Röda stjärnan vann Europacupen 1991 efter 0–0 och straffar mot Marseille i Bari. Det var ett av de sista stora ögonblicken för jugoslavisk fotboll. Kort därefter föll landet isär och laget skingrades.|Pokalen är museets stolthet, en trappa upp på Marakana.', 'lrs', ['sista-matchen', 'maksimir']],
  'sista-matchen': ['Sista matchen före München', '1958', ['belgrad'], 'Den 5 februari 1958 spelade Manchester United 3–3 i Belgrad och gick vidare till semifinal i Europacupen. Dagen efter havererade planet hem vid mellanlandningen i München. 23 människor dog, åtta av dem spelare.|Röda stjärnans museum har föremål från matchen.', 'lrs', ['tunneln', 'babes']],
  tunneln: ['240 meter till planen', 'Marakana', ['belgrad'], 'Spelarna når planen genom en lång, smal och nedklottrad betonggång. Enligt en guide är den 240 meter, längst i Europa. Kravallpolis längs väggarna, och ljudet från läktarna blir starkare för varje steg.|Som supporter hör du det från andra hållet.', 'lrs ag', ['bari', 'linjemannen']],
  basel: ['Slovan slog Barcelona', '1969', ['bratislava'], 'Cupvinnarcupfinalen 1969 spelades i Basel. Slovan Bratislava slog Barcelona med 3–2 och blev det första laget från Östeuropa att vinna en europeisk cup.|Det var mindre än ett år efter att Warszawapaktens stridsvagnar rullat in i Tjeckoslovakien.', 'lsl', ['fem-noll', 'liverpool']],
  'sex-tre': ['En bar som heter 6–3', '1953', ['budapest'], 'I november 1953 kom Ungern till Wembley, där England aldrig hade förlorat mot ett lag från kontinenten. Puskás, Hidegkuti och de andra vann med 6–3.|I Budapest finns en vinbar som är döpt efter resultatet. Den ligger nära Boráros tér, på vägen mellan centrum och Ferencváros.', 'lbp', ['linjemannen', 'palsmatch']],
  palsmatch: ['Pälsmatch', 'Budapestslang', ['budapest'], 'På ungerska heter en uppgjord match bundameccs, alltså pälsrocksmatch.|Ett bra ord att kunna när domaren blåser för den tredje tveksamma straffen.', 'lbp', ['sex-tre', 'linjemannen']],
  liverpool: ['Fradis väg till finalen', '1965 och 1975', ['budapest'], 'Ferencváros vann Mässcupen 1965. Tio år senare tog de sig till final i Cupvinnarcupen och slog ut Liverpool på vägen.|I Europaspel byter arenan namn. Sponsorn försvinner från skylten och det står Ferencváros Stadion.', 'lf', ['basel', 'sex-tre']],
  linjemannen: ['Linjemannen som fick en arena', '1966', ['baku'], 'VM-finalen på Wembley 1966. Geoff Hursts skott går i ribban och ner. Var den inne? Tofiq Bəhramov vinkar för mål och England blir världsmästare.|Han var från Azerbajdzjan. När han dog 1993 fick nationalarenan i Baku hans namn, och 2004 kom engelska fans dit för att visa sin tacksamhet.', 'ltb', ['sex-tre', 'exil']],
  exil: ['Laget utan hemstad', '1993', ['baku'], 'Qarabağ kommer från Ağdam. Staden intogs under kriget 1993 och ödelades, och klubben flyttade till Baku. Därifrån har den tagit sig ända till Champions League.|De har fortfarande Ağdams namn kvar. UD avråder från icke nödvändiga resor dit.', 'ltb ud', ['linjemannen', 'bari']]
};
