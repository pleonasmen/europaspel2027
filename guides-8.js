// Deep guides, part 8: the playoff clubs that can host at home.
const PLAYOFF = 'Mästarna här går troligen direkt in i playoff. Vi kan mötas där efter två vinster, och lottningen är den 2 augusti.';
const DAN = [['En öl, tack', 'En øl, tak'], ['Skål', 'Skål'], ['Tack', 'Tak'], ['Heja Sirius!', 'Kom så, Sirius!']];
const POL = [['En öl, tack', 'Jedno piwo, proszę'], ['Skål', 'Na zdrowie'], ['Tack', 'Dziękuję'], ['Heja Sirius!', 'Do boju, Sirius!']];

Object.assign(SOURCES, {
  helg: ['LiberoGuide: Herning', 'https://liberoguide.com/herning/', 'odaterad, delvis gammal'],
  hefc: ['LiberoGuide: FC Midtjylland', 'https://liberoguide.com/fc-midtjylland/', 'odaterad, delvis gammal'],
  hewv: ['Wikivoyage: Herning', 'https://en.wikivoyage.org/wiki/Herning', 'delvis gamla uppgifter'],
  hecl: ['Wikipedia: FC Midtjylland', 'https://en.wikipedia.org/wiki/FC_Midtjylland', LAST],
  hest: ['Wikipedia: MCH Arena', 'https://en.wikipedia.org/wiki/MCH_Arena', LAST],
  hevi: ['Visit Herning: Fox and Hounds', 'https://www.visitherning.com/herning/things-do/fox-and-hounds-herning-gdk607650', 'via sökresultat dec 2026'],
  hemu: ['Visit Herning: Murphys Pub', 'https://www.visitherning.com/herning/things-to-do/murphys-pub-gdk1136726', 'via sökresultat dec 2026'],
  bovg: ['Bodø/Glimts guide för bortafans', 'https://www.inter.it/media/downloads/2026/2026_02_16_15_22_40Visitors%20Guide%20(2).pdf', 'feb 2026'],
  bowv: ['Wikivoyage: Bodø', 'https://en.wikivoyage.org/wiki/Bod%C3%B8', 'delvis gamla uppgifter'],
  bocl: ['Wikipedia: Bodø/Glimt', 'https://en.wikipedia.org/wiki/FK_Bod%C3%B8/Glimt', LAST],
  bost: ['Wikipedia: Aspmyra', 'https://en.wikipedia.org/wiki/Aspmyra_Stadion', LAST],
  bohu: ['Visit Norway: Hundholmen Brygghus', 'https://www.visitnorway.com/listings/hundholmen-brygghus/207309/', 'via sökresultat dec 2026'],
  bono: ['Kupi: Norlænningen', 'https://kupi.com/en/explore/norway/bodo/norlaenningen', 'via sökresultat dec 2026'],
  boav: ['Avinor: till och från Bodø lufthavn', 'https://avinor.no/en/airport/bodo/info/public-transportation/', 'via sökresultat dec 2026'],
  bosa: ['Wikipedia: Saltstraumen', 'https://en.wikipedia.org/wiki/Saltstraumen', LAST],
  cplg: ['LiberoGuide: Köpenhamn', 'https://liberoguide.com/copenhagen/', 'odaterad, runt 2023'],
  cpfc: ['LiberoGuide: FC København', 'https://liberoguide.com/fc-copenhagen/', 'odaterad, runt 2023'],
  cppa: ['LiberoGuide: Parken', 'https://liberoguide.com/parken/', 'odaterad'],
  cpwv: ['Wikivoyage: Köpenhamn', 'https://en.wikivoyage.org/wiki/Copenhagen', LAST],
  cpno: ['Wikivoyage: Nørrebro', 'https://en.wikivoyage.org/wiki/Copenhagen/N%C3%B8rrebro', 'delvis gamla uppgifter'],
  cpve: ['Wikivoyage: Vesterbro', 'https://en.wikivoyage.org/wiki/Copenhagen/Vesterbro', 'delvis gamla uppgifter'],
  cpos: ['Wikivoyage: Østerbro', 'https://en.wikivoyage.org/wiki/Copenhagen/%C3%98sterbro', 'delvis gamla uppgifter'],
  cpeu: ['Wikipedia: FCK i Europa', 'https://en.wikipedia.org/wiki/F.C._Copenhagen_in_European_football', '22 dec 2026'],
  cp19: ['Wikipedia: Europa League 2019/20', 'https://en.wikipedia.org/wiki/2019%E2%80%9320_UEFA_Europa_League_group_stage', '10 nov 2026'],
  atlg: ['LiberoGuide: Aten', 'https://liberoguide.com/athens/', 'odaterad'],
  atol: ['LiberoGuide: Olympiacos', 'https://liberoguide.com/olympiacos/', 'odaterad'],
  atae: ['LiberoGuide: AEK', 'https://liberoguide.com/aek-athens/', 'odaterad'],
  atwv: ['Wikivoyage: Aten', 'https://en.wikivoyage.org/wiki/Athens', LAST],
  atpi: ['Wikivoyage: Pireus', 'https://en.wikivoyage.org/wiki/Piraeus', LAST],
  atfq: ['Panathinaikos: biljettfrågor 2026/27', 'https://www.pao.gr/en/tickets/frequently-asked-questions-2026-27/', LAST],
  atvo: ['Wikipedia: Panathinaikos nya arena', 'https://en.wikipedia.org/wiki/Votanikos_Arena', LAST],
  atos: ['Wikipedia: Olympiastadion i Aten', 'https://en.wikipedia.org/wiki/Olympic_Stadium_(Athens)', LAST],
  atka: ['Wikipedia: Karaiskakis', 'https://en.wikipedia.org/wiki/Karaiskakis_Stadium', '8 nov 2026'],
  atag: ['Wikipedia: Agia Sofia', 'https://en.wikipedia.org/wiki/Agia_Sophia_Stadium', '21 dec 2026'],
  at71: ['Wikipedia: Europacupfinalen 1971', 'https://en.wikipedia.org/wiki/1971_European_Cup_final', '16 nov 2026'],
  at24: ['Wikipedia: Conference League-finalen 2024', 'https://en.wikipedia.org/wiki/2024_UEFA_Conference_League_final', LAST],
  atpe: ['Wikipedia: Panathinaikos i Europa', 'https://en.wikipedia.org/wiki/Panathinaikos_F.C._in_European_football', '17 dec 2026'],
  atak: ['Wikipedia: AEK i Europa', 'https://en.wikipedia.org/wiki/AEK_Athens_F.C._in_European_football', LAST],
  polg: ['LiberoGuide: Poznań', 'https://liberoguide.com/poznan/', 'odaterad, efter 2024'],
  powv: ['Wikivoyage: Poznań', 'https://en.wikivoyage.org/wiki/Pozna%C5%84', LAST],
  pocl: ['Wikipedia: Lech Poznań', 'https://en.wikipedia.org/wiki/Lech_Pozna%C5%84', '14 dec 2026'],
  post: ['Wikipedia: arenan i Poznań', 'https://en.wikipedia.org/wiki/Pozna%C5%84_Stadium', '30 aug 2026'],
  popi: ['In Your Pocket: Piwna Stopa', 'https://www.inyourpocket.com/poland/poznan/venues/piwna-stopa', LAST],
  pomi: ['In Your Pocket: Ministerstwo Browaru', 'https://www.inyourpocket.com/poland/poznan/venues/ministerstwo-browaru', LAST],
  polo: ['Finding the Universe: öl i Poznań', 'https://www.findingtheuniverse.com/becoming-beer-nerd-in-poznan/', 'maj 2026, via sökresultat'],
  walg: ['LiberoGuide: Warszawa', 'https://liberoguide.com/warsaw/', 'odaterad, delvis gammal'],
  wale: ['LiberoGuide: Legia', 'https://liberoguide.com/legia-warsaw/', 'odaterad, delvis gammal'],
  wawv: ['Wikivoyage: Warszawa', 'https://en.wikivoyage.org/wiki/Warsaw', LAST],
  wasr: ['Wikivoyage: centrala Warszawa', 'https://en.wikivoyage.org/wiki/Warsaw/%C5%9Ar%C3%B3dmie%C5%9Bcie', '8 dec 2026'],
  wapr: ['Wikivoyage: Praga', 'https://en.wikivoyage.org/wiki/Warsaw/Praga', '17 nov 2026'],
  waku: ['In Your Pocket: Kufle i Kapsle', 'https://www.inyourpocket.com/warsaw/bars-pubs-clubs/barspubs/Kufle-i-Kapsle_118855v', LAST],
  wacl: ['Wikipedia: Legia Warszawa', 'https://en.wikipedia.org/wiki/Legia_Warsaw', '13 dec 2026'],
  waeu: ['Wikipedia: Legia i Europa', 'https://en.wikipedia.org/wiki/Legia_Warsaw_in_European_football', '19 dec 2025'],
  wast: ['Wikipedia: Legias arena', 'https://en.wikipedia.org/wiki/Polish_Army_Stadium', '9 dec 2026'],
  zalg: ['LiberoGuide: Zabrze', 'https://liberoguide.com/zabrze/', '2026'],
  zago: ['LiberoGuide: Górnik Zabrze', 'https://liberoguide.com/gornik-zabrze/', '2026'],
  zawv: ['Wikivoyage: Zabrze', 'https://en.wikivoyage.org/wiki/Zabrze', 'nov 2026'],
  zacl: ['Wikipedia: Górnik Zabrze', 'https://en.wikipedia.org/wiki/G%C3%B3rnik_Zabrze', '9 dec 2026'],
  zast: ['Wikipedia: Arena Zabrze', 'https://en.wikipedia.org/wiki/Arena_Zabrze', '31 okt 2026'],
  za67: ['Wikipedia: Europacupen 1967/68', 'https://en.wikipedia.org/wiki/1967%E2%80%9368_European_Cup', '28 nov 2026'],
  za70: ['Wikipedia: Cupvinnarcupfinalen 1970', 'https://en.wikipedia.org/wiki/1970_European_Cup_Winners%27_Cup_final', '13 dec 2026']
});

Object.assign(GUIDES, {
  herning: {
    city: 'Herning', club: 'midtjylland', land: 'Danmark', sky: ['#dfeaf0', '#f3d6bd'], ink: '#26303a', mid: '#6b6f7d',
    lead: 'Liten stad på Jylland med en enda pubgata och en arena bland mässhallarna.',
    first: PLAYOFF,
    route: [
      ARN,
      ['Flyg eller tåg till Köpenhamn', 'Från Köpenhamn tar tåget tre och en halv timme. SAS flyger också direkt från Arlanda till Billund.', 'hewv t004'],
      ['Tåg till Herning', 'Ungefär tre och en halv timme från Köpenhamn, omkring 300 danska kronor.', 'hewv'],
      ['Till MCH Arena', 'Arenan ligger två kilometer söder om centrum. På matchdagar går extratåg till Herning Messecenter, sedan är det tio minuters promenad. Buss 6A tar också tio minuter.', 'hefc hest'],
      ['Bortasektionen', 'Östra delen av norra läktaren.', 'hest']
    ],
    pick: ['Fox and Hounds', 'Mitt på pubgatan, med mörkt trä, öppen spis och skärmar för de stora matcherna.', 'hevi'],
    pubs: [
      ['Fox and Hounds', 'Østergade 17', 'Fler än ett dussin öl på fat, livesänd fotboll och uteservering.', 'stan tv craft', '', 'hevi helg'],
      ['Murphys Pub', 'Østergade 20', 'Många specialöl på fat och flaska. Fotboll, dart och livemusik.', 'stan tv craft', '', 'hemu helg'],
      ['The Old Irish Pub', 'Østergade', 'Kedjepub med flera sportkanaler och uteservering.', 'stan tv', '', 'helg'],
      ['Gadespejlet', 'Østergade', 'Klassisk dansk bodega där stamgästerna sitter.', 'stan', '', 'helg'],
      ['Café Pitstop', 'Nørregade', 'Spelbar med sport på tv.', 'stan tv', '', 'helg'],
      ['Fanzonen', 'Framför klubbshoppen vid arenan', 'Öl från Royal och dansk korv före match.', 'arena mat', '', 'hefc']
    ],
    match: [
      ['MCH Arena', 'Tar 12 055 i ligan och 10 150 i Europamatcher. Invigd 2004 med 6–0 mot AB.', 'hest'],
      ['Ät och drick i stan först', 'Runt arenan finns mässhallar och åkrar, men nästan inga krogar.', 'hefc'],
      ['Biljetter', 'Europamatcherna blir ofta utsålda. Bortabiljetter brukar gå via den egna klubben.', 'hefc']
    ],
    food: [
      ["Papa's Pizza", 'Østergade 22B', 'Pizza och pasta mitt emot Fox and Hounds.', 'hewv'],
      ['Café Poulsen', 'Bredgade 38', 'Café på gågatan.', 'hewv'],
      ['Smørrebrød', 'Danska caféer', 'Rågbröd med pålägg. Be om ägg, ost eller potatis för en vegetarisk variant.', 't134']
    ],
    see: [
      ['HEART', 'Konstmuseum ritat av Steven Holl. Öppet tisdag till söndag.', 'hewv'],
      ['Elia', 'En jättelik svart kupol med fyra pelare, strax öster om stan.', 'hewv'],
      ['Bredgade', 'Gågatan genom centrum.', 'hewv']
    ],
    warn: [
      ['Få hotell', 'Skandinaviens största mässcenter ligger här, med runt 900 000 besökare om året. Boka tidigt.', 'hewv'],
      ['Flygplatsen Midtjylland', 'Härifrån går ingen buss till stan, bara taxi.', 'helg']
    ],
    prices: [['Tåg från Köpenhamn', 'ca 300 DKK'], ['HEART', '40 DKK, gammal uppgift']], pricesS: 'hewv',
    phrases: DAN, pack: [IDK, 'Regnjacka', 'Danska kronor eller kort'],
    stories: ['mitt-united', 'papa-malmo', 'larne-uppat']
  },
  bodo: {
    city: 'Bodø', club: 'bodo-glimt', land: 'Norge', sky: ['#ffe3b0', '#8fb7cf'], ink: '#1d3045', mid: '#4a6b86',
    lead: 'Norr om polcirkeln, med arenan mitt emellan flygplatsen och hamnen.',
    first: 'Redan norska mästare för 2026. De går troligen direkt in i playoff, där vi kan mötas efter två vinster. Lottningen är den 2 augusti.',
    route: [
      ARN,
      ['Flyg till Bodø', 'SAS flyger direkt från Arlanda en del av året, enligt linjelistan i december 2026. Annars via Oslo eller Trondheim.', 't004 bowv'],
      ['Gå från flygplatsen', 'Tio till tjugo minuter till centrum. Buss 1 och 4 tar omkring fem minuter.', 'bowv boav'],
      ['Till Aspmyra', 'Arenan ligger mellan flygplatsen och centrum.', 'bost'],
      ['Bortasektionen', 'Sektion C på läktaren HAVET, med plats för 404.', 'bovg'],
      ['Med tåg', 'Nattåg till Narvik och sedan omkring sex timmar med buss.', 'bowv']
    ],
    pick: ['Hundholmen Brygghus', 'Hembryggt öl och plats för 450. Klubben tipsar själv bortafansen om stället.', 'bovg bohu'],
    pubs: [
      ['Hundholmen Brygghus', 'Tollbugata 13', 'Bryggeripub på två våningar med eget öl och mat.', 'stan craft mat', '', 'bovg bohu'],
      ['Norlænningen', 'Storgata 16', 'Pub för 120 personer, med livemusik nästan varje kväll.', 'stan', '', 'bovg bono'],
      ['Pangea', 'Centrum', 'Restaurang och bar för 200 personer.', 'stan mat', '', 'bovg'],
      ['Piccadilly', 'Centrum', 'Pub i centrum. Kolla att den har öppet.', 'stan', '', 'bowv'],
      ['Top 13', 'Radisson Blu', 'Bar högt upp med utsikt över hamnen. Kolla att den har öppet.', 'stan', '', 'bowv']
    ],
    match: [
      ['Aspmyra', 'Tar 8 270. Konstgräs.', 'bost bovg'],
      ['Kom i tid', 'Portarna öppnar 90 minuter före avspark. Alla kroppsvisiteras, och du kan inte gå ut och komma in igen.', 'bovg'],
      ['Flaggor och banderoller', 'Måste godkännas av klubben i förväg. Flaggstänger och flaskor är förbjudna.', 'bovg'],
      ['På arenan', 'Tomatsoppa, svartvinbärstoddy och kaffe för 3,40 euro var. Ingen alkohol finns i klubbens lista.', 'bovg']
    ],
    food: [
      ['Tomatsoppa', 'Aspmyra', '3,40 euro på läktaren.', 'bovg'],
      ['Orion', 'Nära tågstationen', 'Pizza, pasta och sallader. Gammal uppgift.', 'bowv'],
      ['Chonticha Thai', 'Storgata 11B', 'Thaimat i centrum. Fråga efter vegetariskt.', 'bowv']
    ],
    see: [
      ['Saltstraumen', 'En av världens starkaste tidvattenströmmar, en halvtimme med bil.', 'bosa bovg'],
      ['Keiservarden', 'Fjälltopp med utsikt. Två timmar till fots från centrum.', 'bovg'],
      ['Norsk Luftfartsmuseum', 'Sju minuter med buss eller en halvtimmes promenad.', 'bovg'],
      ['Lofoten', 'Färjan till Moskenes tar drygt tre timmar.', 'bowv']
    ],
    warn: [
      ['Dyrt öl', 'Räkna med omkring 126 kronor för en stor. Det är snittet i Norge, priset i Bodø saknas.', 'nb'],
      ['För full för matchen', 'Verkar du för berusad kommer du inte in, och biljetten betalas inte tillbaka.', 'bovg'],
      ['Väder', 'Normalt 16 grader på dagen i augusti, och stan är känd för att vara blåsig.', 't135 bowv']
    ],
    prices: [['Korv på arenan', '4,25 €'], ['Kaffe på arenan', '3,40 €']], pricesS: 'bovg',
    phrases: [['En öl, tack', 'En øl, takk'], ['Skål', 'Skål'], ['Tack', 'Takk'], ['Heja Sirius!', 'Heia Sirius!']],
    pack: [IDK, 'Vindjacka', 'Varm tröja', 'Vandringsskor'],
    stories: ['sex-ett-roma', 'glimt-varen']
  },
  kopenhamn: {
    city: 'Köpenhamn', club: 'copenhagen', land: 'Danmark', sky: ['#bfe0ea', '#ffe2c4'], ink: '#1f2f4a', mid: '#b5523f',
    lead: 'Fem timmar med tåg från Stockholm, och krogar hela vägen till läktaren.',
    first: PLAYOFF,
    route: [
      ['Tåg från Stockholm', 'Ungefär fem och en halv timme med SJ.', 'cpwv'],
      ['Eller flyg från Arlanda', 'Metron och tåget från flygplatsen tar en kvart till centrum.', 'cplg'],
      ['Till Parken', 'Metrolinje M3 till Trianglen eller Vibenshus Runddel, sedan fem minuter till fots.', 'cppa'],
      ['Hem efter matchen', 'Vibenshus Runddel har kortare köer än Trianglen.', 'cppa'],
      ['Bortasektionen', 'Övre vänstra delen av A-läktaren. Är vi många blir det D-läktaren.', 'cpfc']
    ],
    pick: ['Park Pub', 'Mitt emot Østerbro Stadion. Fotboll på tv och fullt före matcherna.', 'cppa'],
    pubs: [
      ['Park Pub', 'Østerbrogade 112', 'Den vanliga samlingspunkten före match, med erbjudanden på Carlsberg på flaska.', 'arena tv billigt', '', 'cppa'],
      ['PS Bar & Grill', 'Sankt Jakobs Plads', 'Tuborg och IPA på fat. Mitt emellan pub och restaurang.', 'arena mat', '', 'cppa'],
      ['Østerbros Perle', 'Nordre Frihavnsgade 28', 'Vänlig kvarterskrog bakom kyrkan.', 'arena', '', 'cppa'],
      ['Jernbanecafeen', 'Reventlowsgade 16', 'Järnvägskrog intill centralen. Stamgäster som druckit tillräckligt av husets öl får sitt porträtt i taket.', 'stan craft', '', 'cplg cpve'],
      ['Nørrebro Bryghus', 'Ryesgade 3', 'Bryggeripub där du sitter bland tankarna.', 'stan craft mat', '', 'cpno'],
      ['Ølbaren', 'Elmegade 2', 'Liten bar med ett av stans största ölutbud.', 'stan craft', '', 'cpno'],
      ['Café Osbourne', 'Elmegade 23', 'Enkel bar för dem som vill se fotboll.', 'stan tv', '', 'cpno']
    ],
    match: [
      ['Parken', 'Tar 38 000. Även Danmarks landslag spelar här.', 'cppa'],
      ['Titta in gratis', 'Längst bak i klubbshoppen finns ett litet museum och en dörr ut mot läktaren.', 'cpfc'],
      ['Biljetter', 'Bara de stora Europamatcherna brukar bli utsålda. Bortabiljetter brukar gå via den egna klubben.', 'cpfc']
    ],
    food: [
      ['Riz Raz', 'Store Kannikestræde', 'Stor vegetarisk buffé som klarar stora sällskap. Lunch 145 och middag 185 danska kronor 2023.', 'cpwv'],
      ['Halifax', 'Trianglen', 'Burgare nära arenan. Fråga efter vegetariskt.', 'cppa'],
      ['Smørrebrød', 'Bagerier i hela stan', 'Finns ofta med ägg eller potatis.', 'cpwv']
    ],
    see: [
      ['Havnebadet på Islands Brygge', 'Bada mitt i stan, från början av juni till slutet av augusti.', 'cpwv'],
      ['Rundetårn', 'Gå uppför spiralrampen till utsikten över gamla stan.', 'cpwv'],
      ['Fælledparken', 'Stans största park, precis bakom Parken.', 'cpos'],
      ['Carlsberg', 'Det gamla bryggeriet går att besöka.', 'cpve']
    ],
    warn: [
      ['Nyhavn', 'Vackert men dyrt. Köp öl i en kiosk och sätt dig vid vattnet, det är tillåtet.', 'cpwv'],
      ['Ficktjuvar', 'Se upp på stationerna och vid sevärdheterna.', 'cpwv'],
      ['Checka ut', 'Med Rejsekort måste du checka både in och ut på resan.', 'cpwv']
    ],
    prices: [['Stor öl i centrum', '50–75 DKK, i Nyhavn 75–110'], ['Vegetarisk buffé, lunch', '145 DKK']], pricesS: 'cpwv t144',
    phrases: DAN, pack: [IDK, 'Badkläder', 'Appen Rejsekort'],
    stories: ['papa-malmo', 'mitt-united', 'fem-noll-malmo']
  },
  aten: {
    city: 'Aten', club: 'panathinaikos', land: 'Grekland', sky: ['#ffd9a0', '#f3a97e'], ink: '#3a2b45', mid: '#8d5a5c',
    lead: 'Tre storklubbar, tre arenor och tunnelbana till alla. Guiden gäller även Olympiacos och AEK.',
    first: PLAYOFF + ' Bara en av de tre kan bli mästare.',
    route: [
      ARN,
      ['Direktflyg till Aten', 'Direktflyg från Arlanda med Aegean Airlines, enligt linjelistan i december 2026.', 't004'],
      ['Metro till Syntagma', 'Linje 3 från flygplatsen, 40 minuter och 9 euro. Buss X95 kostar 6 euro och tar minst 70 minuter.', 'atlg'],
      ['Till Panathinaikos', 'De spelar 2026/27 på Olympiastadion. Ta linje 1 till Irini, sedan tio minuter till fots. En ny arena i Votanikos ska vara klar till säsongen 2027/28.', 'atfq atos atvo'],
      ['Till Olympiacos', 'Linje 1 till Neo Faliro i Pireus. Arenan ligger precis intill.', 'atol'],
      ['Till AEK', 'Linje 1 till Perissos, sedan ungefär tio minuter till fots.', 'atae'],
      ['Bortasektionen', 'Olympiacos: sektion 123–126, ingång 27. AEK: hörnsektionerna 46 och 48 högst upp. Panathinaikos: ingen uppgift hittad.', 'atol atae']
    ],
    pick: ['Athens Sports Bar', 'Skärmar längs väggarna och två terrasser, fem minuter från metrostationen Akropoli.', 'atlg'],
    pubs: [
      ['Athens Sports Bar', 'Veikou 3A', 'Stans renodlade sportbar, ihopbyggd med ett vandrarhem.', 'stan tv', '', 'atlg'],
      ['James Joyce', 'Monastiraki', 'Irländsk pub med fotboll, terrass och pubmat.', 'stan tv mat', '', 'atlg'],
      ['Beertime', 'Plateia Iroon, Psyrri', 'Många sorters öl och uteservering vid torget. Inte billigt.', 'stan craft', '', 'atlg'],
      ['Lucky Sparrow', 'Triptolemou', 'Utbudet av öl byts hela tiden. Stängt på måndagar.', 'stan craft', '', 'atlg'],
      ['The Wee Dram', 'Vid metrostationen Panormou', 'Skotsk pub med öl från Skottland och Thessaloniki.', 'stan craft tv', '', 'atlg'],
      ['Sentra Kalamaki', 'Vid stationen Neo Faliro, Pireus', 'Liten bar med iskalla glas. Granne med Olympiacos arena och full av hemmafans.', 'arena mat', '', 'atol'],
      ['Skantzoxoiros', 'Leoforos Dekeleias, Nea Filadelfeia', 'Rockbar vid AEK:s arena där folk dricker snabbt före avspark.', 'arena', '', 'atae']
    ],
    match: [
      ['Karaiskakis', 'Olympiacos hemma i Pireus. Tar drygt 33 000 och byggdes om helt till OS 2004.', 'atka'],
      ['Agia Sofia', 'AEK:s arena från 2022 tar 32 500. Den heter AEK Arena i Europamatcher.', 'atag'],
      ['Olympiastadion eller Votanikos', 'Panathinaikos planerar att flytta till en arena för nästan 40 000. Kolla vilken som gäller när lottningen är klar.', 'atvo atfq'],
      NOTICK
    ],
    food: [
      ['Vegan Beat', 'Perikleous 56', 'Vegansk souvlaki och annan gatumat.', 'atwv'],
      ['Ostpaj och spenatpaj', 'Grigoris och Everest', 'Billigt i snabbmatskedjor över hela stan.', 'atwv'],
      ['Grekisk sallad', 'Tavernor i Plaka', 'Välj ett ställe där även atenarna äter.', 'atwv']
    ],
    see: [
      ['Akropolis', 'Nästan ingen skugga på sommaren, och biljetten gäller en bestämd tid. Boka en tidig.', 'atwv'],
      ['Nationalträdgården', 'Skugga mitt i stan, bakom parlamentet.', 'atwv'],
      ['Ägina', 'Dagstur med båt från Pireus.', 'atpi'],
      ['Olympiacos museum', 'Vid port 10 och 11 på Karaiskakis. Inträdet är 2 euro.', 'atol']
    ],
    warn: [
      ['Klubbfärger', 'Rivaliteten mellan Panathinaikos och Olympiacos har lett till våld. Bär inte någon av klubbarnas tröjor på stan.', 'atwv'],
      ['Ficktjuvar i metron', 'Särskilt vid bytena från flygplatslinjen.', 'atwv'],
      ['Falska poliser', 'Någon frågar om vägen, sedan kommer "polisen" och vill se din plånbok. Ge dem den inte.', 'atwv'],
      ['Hettan', 'Normalt 34 grader på dagen i augusti. Drick vatten mellan ölen.', 't136']
    ],
    prices: [['Metro från flygplatsen', '9 €'], ['Taxi från flygplatsen, dagtid', '38 €'], ['Olympiacos museum', '2 €']], pricesS: 'atlg atol',
    phrases: [['En öl, tack', 'Mia býra, parakaló'], ['Skål', 'Yiá mas'], ['Tack', 'Efcharistó'], ['Heja Sirius!', 'Páme, Sirius!']],
    pack: [IDK, 'Solkräm', 'Keps', 'Vattenflaska'],
    stories: ['wembley71', 'blavitt-aten', 'grannens-arena', 'aik-aek']
  },
  poznan: {
    city: 'Poznań', club: 'lech', land: 'Polen', sky: ['#ffe0a6', '#f1b98f'], ink: '#2a3550', mid: '#5b6f9c',
    lead: 'Stort torg, billigt öl och två bockar som stångas klockan tolv.',
    first: PLAYOFF,
    route: [
      ARN,
      ['Flyg till Poznań', 'Direktflyg från Arlanda med Ryanair, enligt linjelistan i december 2026. Kontrollera att linjen går i sommar.', 't004'],
      ['Buss 159 till centrum', 'Går var tjugonde minut från flygplatsen och tar 20–25 minuter till centralstationen.', 'polg'],
      ['Till arenan', 'Den ligger på Bułgarska i västra Poznań. För långt att gå, så ta spårvagn eller taxi.', 'polg post'],
      NOAWAY
    ],
    pick: ['Cooliozum', 'LiberoGuide kallar det stans bästa sportbar. Studentpriser, strax vid Święty Marcin.', 'polg'],
    pubs: [
      ['Cooliozum', 'Vid Święty Marcin', 'Sportbar med många studenter.', 'stan tv', '', 'polg'],
      ['Ministerstwo Browaru', 'Wroniecka 16', 'Hantverksöl på fat, norr om torget. Öppnar 16 på vardagar.', 'stan craft', '', 'pomi polg'],
      ['Piwna Stopa', 'Szewska 7', 'Sexton kranar med mest polskt hantverksöl.', 'stan craft', '', 'popi polg'],
      ['Lot Chmiela', 'Żydowska 4', 'Lugnt ställe med brädspel och uteservering på sommaren.', 'stan craft', '', 'polo'],
      ['Dřevný Kocůr', 'Vid Święty Marcin', 'Tjeckisk ölhall med trädgård och fotboll på tv.', 'stan tv', '', 'polg'],
      ['Deja Vu', 'Woźna', 'Jätteskärm i en källare av tegel, och en terrass.', 'stan tv', '', 'polg'],
      ['Brovaria', 'Stary Rynek 73/74', 'Brygger eget öl vid torget.', 'stan craft mat', '', 'polg powv']
    ],
    match: [
      ['Stadion Poznań', 'Tar 42 837 och byggdes om helt till EM 2012.', 'post polg'],
      ['Lokomotivet', 'Utanför står ett gammalt ånglok med klubbmärket. Lech bildades av järnvägare och kallas Kolejorz.', 'polg pocl'],
      ['Klacken', 'Hela läktaren vänder ryggen mot planen, håller om varandra och hoppar. I England kallas det "the Poznań".', 't137'],
      NOTICK
    ],
    food: [
      ['Pierogarnia Stary Młyn', 'Zamkowa 7', 'Pierogi av många slag, även veganska.', 'powv'],
      ['Kura Warzyw', 'Wrocławska 20', 'Kebab efter tysk förebild, med veganska val. Öppet till långt in på natten.', 'powv'],
      ['Bar Pod Arkadami', 'Plac Cyryla Ratajskiego 10', 'En av stans sista mjölkbarer. Billig husmanskost.', 'powv'],
      ['Rogal świętomarciński', 'Paderewskiego 11', 'Stans egen giffel, med vallmo och nötter.', 'powv']
    ],
    see: [
      ['Bockarna på rådhuset', 'Varje dag klockan tolv stångas två mekaniska bockar högst upp på fasaden.', 'powv'],
      ['Stary Rynek', 'Ett av Europas finaste torg, återuppbyggt efter kriget.', 'powv'],
      ['KontenerART', 'Öl och musik vid floden. Öppet maj till september.', 'powv']
    ],
    warn: [
      ['Följ inte med främlingar', 'Folk på torget och Wrocławska lockar med klubbar som blåser dig på pengar.', 'powv'],
      ['Västra flodstranden på natten', 'Många fulla på fredagar och lördagar. Östra sidan är lugnare.', 'powv'],
      ['Stämpla biljetten', 'Gör det direkt när du kliver på. Böterna är 120–240 złoty.', 'powv']
    ],
    prices: [['Spårvagn, 45 min', '6 zł'], ['Dygnskort', '15 zł'], ['Taxi från flygplatsen', 'ca 35 zł']], pricesS: 'powv polg',
    phrases: POL, pack: [IDK, 'Regnjacka', 'Appen Jakdojade'],
    stories: ['djurgarden-lech', 'lech-svenskar']
  },
  warszawa: {
    city: 'Warszawa', club: 'legia', land: 'Polen', sky: ['#f6d2b8', '#c7b6d6'], ink: '#2b2d45', mid: '#7b6791',
    lead: 'Stor huvudstad med gott om hantverksöl. Arenan ligger nära centrum.',
    first: PLAYOFF,
    route: [
      ARN,
      ['Direktflyg till Chopin', 'Direktflyg från Arlanda med LOT, enligt linjelistan i december 2026. Ryanair flyger till Modlin.', 't004'],
      ['Tåg till centrum', 'S2 och S3 tar omkring 25 minuter. En vanlig stadsbiljett räcker.', 'walg'],
      ['Till arenan', 'Buss 107 från Jasna nära metrostationen Świętokrzyska till Legia-Stadion. Den tar en dryg kvart.', 'wale'],
      ['Bortasektionen', 'Sektion 121–122 och 221–222 på södra läktaren, mot kanalen.', 'wale']
    ],
    pick: ['Kufle i Kapsle', 'Tjugo kranar mitt i stan. Kom före 17, sedan är det packat.', 'waku'],
    pubs: [
      ['Kufle i Kapsle', 'Nowogrodzka 25', 'En av stans äldsta hantverksölbarer. Öppnar 15 på vardagar.', 'stan craft', '', 'waku'],
      ['Łazienkowska 3', 'Łazienkowska 3, vid klubbshoppen', 'Legias egen sportbar, med svartvita bilder ur klubbens historia och Żywiec på fat.', 'arena tv mat', '', 'wale'],
      ['Legends', 'Bakom Marriott, vid centralen', 'Sportbar som startades av en Liverpoolbo.', 'stan tv', '', 'walg'],
      ['British Bulldog', 'Aleje Jerozolimskie', 'Brittisk pub med fotboll på tv.', 'stan tv mat', '', 'walg'],
      ['Warszawa Powiśle', 'Kruczkowskiego 3B', 'Uteservering i ett gammalt biljettkontor under järnvägen. Fullt på sommarkvällarna.', 'stan', '', 'wasr'],
      ['Piwna Kompania', 'Podwale 25', 'Billigt öl och stora portioner i gamla stan. Stökigt på ett bra sätt.', 'stan billigt mat', '', 'wasr']
    ],
    match: [
      ['Stadion Wojska Polskiego', 'Tar 31 103. Legia har spelat här sedan 1930.', 'wast'],
      ['Biljetter', 'Ta med pass eller id-kort. Utlänningar har kunnat köpa i biljettkontoret men inte på nätet. Bortabiljetter brukar gå via den egna klubben.', 'wale'],
      ['Arméns klubb', 'Bildades 1916 av soldater vid fronten. Störst i Polen med 15 ligatitlar.', 'wacl']
    ],
    food: [
      ['Prasowy', 'Marszałkowska 10/16', 'Mjölkbar som räddades från nedläggning. Billig husmanskost.', 'wasr'],
      ['Green Bar', 'Szpitalna 6', 'Vegetarisk restaurang.', 'wasr'],
      ['Zapiecek', 'Nowy Świat 64', 'Pierogi. Be om dem med ost och potatis.', 'wasr']
    ],
    see: [
      ['Kulturpalatset', 'Stalins gåva till Warszawa. Syns från nästan hela stan.', 'wasr'],
      ['Neonmuseet', 'Gamla neonskyltar från kommunisttiden.', 'wapr'],
      ['Vodkamuseet', 'Plac Konesera 1, i stadsdelen Praga.', 'wapr'],
      ['Wedels choklad', 'Drick varm choklad på Szpitalna 8.', 'wasr']
    ],
    warn: [
      ['Organiserade pubrundor', 'Wikivoyage avråder helt. Både män och kvinnor har råkat illa ut.', 'wawv'],
      ['Taxi vid centralen', 'Många tar för mycket betalt. Använd Bolt eller Uber.', 'wawv'],
      ['Buss 175', 'Bussen från flygplatsen är känd för ficktjuvar.', 'wawv']
    ],
    prices: [['Stadsbiljett', '4,40 zł, gammal uppgift'], ['Dygnskort', '15 zł, gammal uppgift']], pricesS: 'walg',
    phrases: POL, pack: [IDK, 'Appen Jakdojade', 'Regnjacka'],
    stories: ['elfsborg-legia', 'blavitt-legia', 'legia-sjymkent']
  },
  zabrze: {
    city: 'Zabrze', club: 'gornik', land: 'Polen', sky: ['#e9cfae', '#b9a7a3'], ink: '#33292d', mid: '#8a4b3c',
    lead: 'Gruvstad i Schlesien där du kan följa med ner under jorden före matchen.',
    first: PLAYOFF,
    route: [
      ARN,
      ['Flyg till Katowice eller Kraków', 'Ryanair flyger direkt till Kraków. Katowice ligger närmast men saknas i linjelistan.', 't004'],
      ['Buss M16 eller M116', 'Direkt från flygplatsen i Katowice till Zabrze, 50–75 minuter. Går varje timme på vardagar, glesare på helger.', 'zalg zawv'],
      ['Eller tåg från Katowice', 'Var tjugonde minut, tjugo minuters resa.', 'zawv'],
      ['Till Arena Zabrze', 'Buss 32 från stationen till Stadion, tio minuter. Till fots en halvtimme.', 'zago'],
      NOAWAY
    ],
    pick: ['Brama', 'Bra öl, bra musik och fotboll på tv bakom baren. LiberoGuides favorit i stan.', 'zalg'],
    pubs: [
      ['Brama', 'Cieszyńska', 'Många öl, fotboll på tv och gungor runt baren.', 'stan tv craft', '', 'zalg'],
      ['Biały Słoń', 'Cieszyńska', 'Eget öl i gamla lokaler.', 'stan craft', '', 'zalg'],
      ['Oficyna', 'Wolności', 'Bryggeripub med pizza och livemusik.', 'stan craft mat', '', 'zalg'],
      ['Smocze Oko', 'Wolności', 'Bra utbud av öl. Ibland konserter och karaoke.', 'stan craft', '', 'zalg'],
      ['Pub Bas', 'Roosevelta och Juliana Tuwima', 'Hemmafansens uteservering, ett kvarter från arenan.', 'arena', '', 'zago'],
      ['Biesiadowo', 'Damrota 66A', 'Liten pizzeria mitt emot arenan. Fansen dricker öl utanför.', 'arena mat', '', 'zago']
    ],
    match: [
      ['Arena Zabrze', 'Tar 28 499. Den fjärde läktaren blev klar 2025.', 'zast'],
      ['Podolskis klubb', 'Världsmästaren Lukas Podolski spelade här och blev majoritetsägare i maj 2026.', 'zacl'],
      ['Biljetter', 'Köp tidigt. Klubbens egen nätförsäljning är bara på polska. Bortabiljetter brukar gå via den egna klubben.', 'zago']
    ],
    food: [
      ['Oficyna', 'Wolności', 'Pizza till husets öl.', 'zalg'],
      ['Mąka & Oliwa', 'Wolności', 'En av många restauranger på stans matgata.', 'zawv'],
      ['Kluski śląskie', 'Schlesiska krogar', 'Potatisknyten med en grop för såsen. Fråga efter en sås utan kött.', 't138']
    ],
    see: [
      ['Guido-gruvan', 'Åk ner till 320 meters djup. Måste bokas i förväg.', 'zawv'],
      ['Drottning Luisas gruva', 'Åk båt i gångarna under jorden.', 'zawv'],
      ['Vattentornet', 'Hundraårigt tegeltorn med utsikt och restaurang högst upp.', 'zawv'],
      ['Małe Zabrze', 'Röda tegelhus där gruvarbetarna bodde.', 'zalg']
    ],
    warn: [
      ['Boka gruvan', 'Turer på engelska finns inte alltid. Du måste kunna gå bra.', 'zawv'],
      ['Sista bussen', 'M16 går glesare på helger. Kolla tiderna före match.', 'zawv']
    ],
    prices: [['Lokalbuss', '3,20–3,70 zł'], ['Tåg från Katowice', '10 zł'], ['Buss från flygplatsen', '5 zł']], pricesS: 'zalg',
    phrases: POL, pack: [IDK, 'Tröja, det är svalt i gruvan', 'Rejäla skor'],
    stories: ['olympiastadion67', 'slantsingling']
  }
});

Object.assign(STORIES, {
  'mitt-united': ['Kvällen mot Manchester United', '2016', ['herning'], 'FC Midtjylland bildades 1999, när två grannklubbar gick ihop. 2015 vann de sitt första guld.|I februari 2016 kom Manchester United till Herning. Danskarna låg under men vände och vann med 2–1.|På Old Trafford blev det 1–5. Sammanlagt 3–6.', 'hefc hest hecl', ['papa-malmo', 'larne-uppat']],
  'papa-malmo': ['Svensken som gjorde självmål', '2019', ['kopenhamn', 'herning'], 'Hösten 2019 lottades FCK och Malmö FF i samma grupp i Europa League. Det blev 1–1 i Malmö.|Returen på Parken avgjorde gruppsegern. I 77:e minuten gjorde FCK:s svenske back Sotirios Papagiannopoulos självmål.|Malmö vann med 1–0 och tog förstaplatsen.', 'cp19 cpfc', ['fem-noll-malmo', 'mitt-united']],
  'fem-noll-malmo': ['Hämnden på Parken', '2002–2025', ['kopenhamn'], 'Flera svenska lag har haft bra kvällar mot FCK. Djurgården slog ut dem 2002, efter 0–0 borta och 3–1 hemma.|2020 var det FCK:s tur. De slog IFK Göteborg med 2–1.|2025 kom Malmö tillbaka i Champions League-kvalet. Efter 0–0 i Malmö vann FCK med 5–0 på Parken.', 'cpeu', ['papa-malmo', 'djurgarden-lech']],
  'sex-ett-roma': ['Sex ett mot Roma', '2021', ['bodo'], 'I oktober 2021 kom Roma till Bodø. Tränaren hette José Mourinho.|Bodø/Glimt vann med 6–1.|Klubben hade vunnit sitt första ligaguld året innan. I dag har de fem.', 'bocl', ['glimt-varen', 'lask-celtic']],
  'glimt-varen': ['Från polcirkeln till Europas topp', '2025–2026', ['bodo'], 'Våren 2025 slog Bodø/Glimt ut Lazio på straffar och nådde semifinal i Europa League. Där blev Tottenham för svåra.|Säsongen därpå spelade de i Champions League och slog både Manchester City och Atlético Madrid.|Sedan slog de ut Inter med sammanlagt 5–2. Allt på en arena för drygt 8 000.', 'bocl', ['sex-ett-roma', 'fiorentina']],
  wembley71: ['Greklands enda Europacupfinal', '1971', ['aten'], 'Våren 1971 tränades Panathinaikos av Ferenc Puskás. De slog ut Everton och Röda Stjärnan på bortamål.|Den 2 juni väntade Ajax på Wembley, inför 83 179 åskådare.|Ajax vann med 2–0. Inget annat grekiskt lag har spelat en Europacupfinal.', 'at71', ['bari', 'blavitt-aten']],
  'blavitt-aten': ['Blåvitts kvartsfinal', '1985', ['aten'], 'Våren 1985 var IFK Göteborg i kvartsfinal i Europacupen. Motståndaren var Panathinaikos.|Grekerna vann med 1–0 i Göteborg. I Aten slutade det 2–2, och Blåvitt var ute.|2016 kom AIK till Aten i Europa League-kvalet. Då vann Panathinaikos med sammanlagt 3–0.', 'atpe', ['blavitt-legia', 'aik-aek']],
  'grannens-arena': ['Guldet på grannens plan', '2024', ['aten'], 'Conference League-finalen 2024 spelades i Aten, på AEK:s nya arena.|Olympiacos tog sig dit och mötte Fiorentina. I förlängningen nickade Ayoub El Kaabi in 1–0.|Det var den första Europatiteln för en grekisk klubb. Den vanns hemma hos en av de värsta rivalerna.', 'at24', ['wembley71', 'fiorentina']],
  'aik-aek': ['AIK:s väg till Champions League', '1999', ['aten'], 'Sommaren 1999 mötte AIK AEK från Aten i kvalet till Champions League.|I Aten stod det 0–0. På Råsunda gjorde Nebojša Novaković matchens enda mål.|AIK var i gruppspelet, och AEK fick nöja sig med Uefacupen.', 'atak', ['blavitt-aten', 'aik-sheriff']],
  'djurgarden-lech': ['Djurgårdens åttondelsfinal', '2023', ['poznan'], 'I mars 2023 mötte Djurgården Lech Poznań i åttondelsfinal i Conference League.|I Poznań vann Lech med 2–0. I Stockholm vann de med 3–0.|Lech gick vidare till kvartsfinal mot Fiorentina. De förlorade med 1–4 hemma men vann med 3–2 borta.', 'pocl', ['lech-svenskar', 'fiorentina']],
  'lech-svenskar': ['Lech och svenskarna', '1992–2020', ['poznan'], 'IFK Göteborg slog ut Lech både 1992 och 1999.|2012 var det AIK:s tur. De vann med 3–0 hemma, och Lechs 1–0 i returen räckte inte.|2020 åkte Lech till Hammarby och vann med 3–0.', 'pocl', ['djurgarden-lech', 'aik-aek']],
  'elfsborg-legia': ['Tio två', '2001', ['warszawa'], 'Hösten 2001 mötte Elfsborg Legia i Uefacupens första omgång.|Legia vann med 4–1 i Warszawa och 6–1 i Borås. Sammanlagt 10–2.|I nästa omgång fick Legia själva stryk. Det blev 1–1 hemma och 1–6 i Valencia.', 'waeu', ['blavitt-legia', 'legia-sjymkent']],
  'blavitt-legia': ['Vägen till Champions League gick genom Göteborg', '1995', ['warszawa'], 'I augusti 1995 stod IFK Göteborg och Legia mot varandra. Vinnaren fick spela i Champions League.|Legia vann med 1–0 hemma och 2–1 i Göteborg.|De tog sig till kvartsfinal, där Panathinaikos blev för svåra. 1970 hade Legia slagit ut Blåvitt med sammanlagt 6–1.', 'waeu wacl', ['elfsborg-legia', 'blavitt-aten']],
  olympiastadion67: ['Tretton hundra på Stadion', '1967', ['zabrze'], 'Hösten 1967 mötte Djurgården Górnik Zabrze i Europacupen. Górnik vann med 3–0 i Polen inför 35 665 åskådare.|Till returen på Stockholms stadion kom 1 364. Górnik vann igen, med 1–0.|Sedan slog de ut Dynamo Kiev. I kvartsfinalen föll de mot Manchester United, som vann hela turneringen.', 'za67', ['slantsingling', 'lissabon']],
  slantsingling: ['Vägen till finalen avgjordes med en slant', '1970', ['zabrze'], 'Våren 1970 stod det lika mellan Górnik och Roma i Cupvinnarcupens semifinal, även efter en tredje match.|Domaren singlade en skiva med en röd och en grön sida. Lagkaptenen Stanisław Oślizło valde grönt och vann.|I finalen i Wien vann Manchester City med 2–1 inför knappt 8 000 personer. Ingen annan polsk klubb har spelat en Europafinal.', 'za70 zago', ['olympiastadion67', 'wembley71']]
});

// Sources added when every tip without a source was checked (23 Dec 2026)
Object.assign(SOURCES, {
  t001: ['Wikipedia: Arlanda C', 'https://en.wikipedia.org/wiki/Arlanda_Central_Station', 'läst 23 dec 2026'],
  t002: ['Uefa: regler för bortabiljetter 2026/27', 'https://documents.uefa.com/r/Regulations-of-the-UEFA-Champions-League-2026/27/Article-45-Visiting-team-tickets-Online', 'läst 23 dec 2026'],
  t003: ['GOV.UK: inresa till Kosovo', 'https://www.gov.uk/foreign-travel-advice/kosovo/entry-requirements', 'läst 23 dec 2026'],
  t004: ['Wikipedia: Arlandas flyglinjer', 'https://en.wikipedia.org/wiki/Stockholm_Arlanda_Airport', 'läst 23 dec 2026'],
  t005: ['Wikipedia: Széchenyi-badet', 'https://en.wikipedia.org/wiki/Sz%C3%A9chenyi_thermal_bath', 'läst 23 dec 2026'],
  t006: ['Wikipedia: Ćevapi', 'https://en.wikipedia.org/wiki/%C4%86evapi', 'läst 23 dec 2026'],
  t007: ['Wikipedia: Pljeskavica', 'https://en.wikipedia.org/wiki/Pljeskavica', 'läst 23 dec 2026'],
  t008: ['Wikipedia: serbisk mat', 'https://en.wikipedia.org/wiki/Serbian_cuisine', 'läst 23 dec 2026'],
  t009: ['Wikipedia: sjopska', 'https://en.wikipedia.org/wiki/Shopska_salad', 'läst 23 dec 2026'],
  t010: ['Wikipedia: Kalemegdan', 'https://en.wikipedia.org/wiki/Kalemegdan', 'läst 23 dec 2026'],
  t011: ['Wikivoyage: Belgrad', 'https://en.wikivoyage.org/wiki/Belgrade', 'läst 23 dec 2026'],
  t012: ['Wikipedia: Bryndzové halušky', 'https://en.wikipedia.org/wiki/Bryndzov%C3%A9_halu%C5%A1ky', 'läst 23 dec 2026'],
  t013: ['Wikipedia: UFO-bron', 'https://en.wikipedia.org/wiki/Most_SNP', 'läst 23 dec 2026'],
  t014: ['Wikivoyage: Bratislava', 'https://en.wikivoyage.org/wiki/Bratislava', 'läst 23 dec 2026'],
  t015: ['Wikipedia: Bakus flygplats', 'https://en.wikipedia.org/wiki/Heydar_Aliyev_International_Airport', 'läst 23 dec 2026'],
  t016: ['Wikipedia: gamla stan i Baku', 'https://en.wikipedia.org/wiki/Icherisheher', 'läst 23 dec 2026'],
  t017: ['Wikipedia: Flame Towers', 'https://en.wikipedia.org/wiki/Flame_Towers', 'läst 23 dec 2026'],
  t018: ['Wikipedia: Edinburghs flygplats', 'https://en.wikipedia.org/wiki/Edinburgh_Airport', 'läst 23 dec 2026'],
  t019: ['Wikivoyage: Glasgow', 'https://en.wikivoyage.org/wiki/Glasgow', 'läst 23 dec 2026'],
  t020: ['Wikipedia: Haggis', 'https://en.wikipedia.org/wiki/Haggis', 'läst 23 dec 2026'],
  t021: ['Wikipedia: Kelvingrove', 'https://en.wikipedia.org/wiki/Kelvingrove_Art_Gallery_and_Museum', 'läst 23 dec 2026'],
  t022: ['Wikipedia: Museum of Broken Relationships', 'https://en.wikipedia.org/wiki/Museum_of_Broken_Relationships', 'läst 23 dec 2026'],
  t023: ['Wikivoyage: Salzburg', 'https://en.wikivoyage.org/wiki/Salzburg', 'läst 23 dec 2026'],
  t024: ['Wikipedia: arenan i Salzburg', 'https://en.wikipedia.org/wiki/Red_Bull_Arena_(Salzburg)', 'läst 23 dec 2026'],
  t025: ['Wikipedia: Salzburger Nockerl', 'https://en.wikipedia.org/wiki/Salzburger_Nockerl', 'läst 23 dec 2026'],
  t026: ['Wikipedia: Salzburgfestivalen', 'https://en.wikipedia.org/wiki/Salzburg_Festival', 'läst 23 dec 2026'],
  t027: ['Ludogorets: arenan', 'https://www.ludogorets.com/en/stadium/', 'läst 23 dec 2026'],
  t028: ['Wikipedia: Banitsa', 'https://en.wikipedia.org/wiki/Banitsa', 'läst 23 dec 2026'],
  t029: ['Wikipedia: Boxty', 'https://en.wikipedia.org/wiki/Boxty', 'läst 23 dec 2026'],
  t030: ['Wikipedia: sodabröd', 'https://en.wikipedia.org/wiki/Soda_bread', 'läst 23 dec 2026'],
  t031: ['Wikipedia: Croke Park', 'https://en.wikipedia.org/wiki/Croke_Park', 'läst 23 dec 2026'],
  t032: ['Wikivoyage: Howth', 'https://en.wikivoyage.org/wiki/Howth', 'läst 23 dec 2026'],
  t033: ['Wikipedia: Howth', 'https://en.wikipedia.org/wiki/Howth', 'läst 23 dec 2026'],
  t034: ['Wikipedia: Víkin', 'https://en.wikipedia.org/wiki/V%C3%ADkingsv%C3%B6llur', 'läst 23 dec 2026'],
  t035: ['Wikipedia: Skyr', 'https://en.wikipedia.org/wiki/Skyr', 'läst 23 dec 2026'],
  t036: ['Wikipedia: Mămăligă', 'https://en.wikipedia.org/wiki/M%C4%83m%C4%83lig%C4%83', 'läst 23 dec 2026'],
  t037: ['Wikipedia: Mici', 'https://en.wikipedia.org/wiki/Mici', 'läst 23 dec 2026'],
  t038: ['Wikipedia: Wankdorf', 'https://en.wikipedia.org/wiki/Stadion_Wankdorf', 'läst 23 dec 2026'],
  t039: ['Wikipedia: Rösti', 'https://en.wikipedia.org/wiki/R%C3%B6sti', 'läst 23 dec 2026'],
  t040: ['Wikipedia: Allianz Stadion', 'https://en.wikipedia.org/wiki/Allianz_Stadion', 'läst 23 dec 2026'],
  t041: ['Wikipedia: Kaiserschmarrn', 'https://en.wikipedia.org/wiki/Kaiserschmarrn', 'läst 23 dec 2026'],
  t042: ['Wikipedia: Schönbrunn', 'https://en.wikipedia.org/wiki/Sch%C3%B6nbrunn_Palace', 'läst 23 dec 2026'],
  t043: ['Wikipedia: Alberta iela', 'https://en.wikipedia.org/wiki/Alberta_iela', 'läst 23 dec 2026'],
  t044: ['Wikipedia: jugend i Riga', 'https://en.wikipedia.org/wiki/Art_Nouveau_architecture_in_Riga', 'läst 23 dec 2026'],
  t045: ['Wikipedia: Splits flygplats', 'https://en.wikipedia.org/wiki/Split_Airport', 'läst 23 dec 2026'],
  t046: ['Wikipedia: bosnisk mat', 'https://en.wikipedia.org/wiki/Bosnian_cuisine', 'läst 23 dec 2026'],
  t047: ['Wikipedia: Mostar', 'https://en.wikipedia.org/wiki/Mostar', 'läst 23 dec 2026'],
  t048: ['Wikipedia: Štruklji', 'https://en.wikipedia.org/wiki/%C5%A0truklji', 'läst 23 dec 2026'],
  t049: ['Wikipedia: Halloumi', 'https://en.wikipedia.org/wiki/Halloumi', 'läst 23 dec 2026'],
  t050: ['Wikipedia: Larnaca', 'https://en.wikipedia.org/wiki/Larnaca', 'läst 23 dec 2026'],
  t051: ['Wikipedia: Calentita', 'https://en.wikipedia.org/wiki/Calentita', 'läst 23 dec 2026'],
  t052: ['Wikivoyage: Uppsala', 'https://en.wikivoyage.org/wiki/Uppsala', 'läst 23 dec 2026'],
  t053: ['Visit Tallinn', 'https://visittallinn.ee/eng/professional/practical-info/guides/visitor/terms-of-use', 'läst 23 dec 2026'],
  t054: ['ERR: ölpriset på Rådhustorget', 'https://www.err.ee/1610079976/soojal-suvepaeval-valitseb-tallinna-raekoja-platsi-restoranides-tuhjus', 'juli 2026'],
  t055: ['Wikipedia: Meze', 'https://en.wikipedia.org/wiki/Meze', 'läst 23 dec 2026'],
  t056: ['Wikipedia: modernismen i Kaunas', 'https://en.wikipedia.org/wiki/Modernist_Kaunas:_Architecture_of_Optimism,_1919%E2%80%931939', 'läst 23 dec 2026'],
  t057: ['Wikipedia: Batumis flygplats', 'https://en.wikipedia.org/wiki/Batumi_International_Airport', 'läst 23 dec 2026'],
  t058: ['Wikipedia: Ali och Nino', 'https://en.wikipedia.org/wiki/Ali_and_Nino_(sculpture)', 'läst 23 dec 2026'],
  t059: ['Wikipedia: Jerevans flygplats', 'https://en.wikipedia.org/wiki/Zvartnots_International_Airport', 'läst 23 dec 2026'],
  t060: ['Wikipedia: tiden i Armenien', 'https://en.wikipedia.org/wiki/Armenia_Time', 'läst 23 dec 2026'],
  t061: ['Wikivoyage: Belfast', 'https://en.wikivoyage.org/wiki/Belfast', 'läst 23 dec 2026'],
  t062: ['Wikipedia: väggmålningarna', 'https://en.wikipedia.org/wiki/Murals_in_Northern_Ireland', 'läst 23 dec 2026'],
  t063: ['Wikipedia: 12 juli', 'https://en.wikipedia.org/wiki/The_Twelfth', 'läst 23 dec 2026'],
  t064: ['Wikipedia: Tbilisis flygplats', 'https://en.wikipedia.org/wiki/Tbilisi_International_Airport', 'läst 23 dec 2026'],
  t065: ['Wikipedia: tiden i Georgien', 'https://en.wikipedia.org/wiki/Time_in_Georgia_(country)', 'läst 23 dec 2026'],
  t066: ['Wikipedia: Lobio', 'https://en.wikipedia.org/wiki/Lobio', 'läst 23 dec 2026'],
  t067: ['Wikipedia: Khachapuri', 'https://en.wikipedia.org/wiki/Khachapuri', 'läst 23 dec 2026'],
  t068: ['UD: avrådan för Georgien', 'https://www.regeringen.se/ud-avrader/georgien---avradan/', 'läst 23 dec 2026'],
  t069: ['Wikipedia: Sofias flygplats', 'https://en.wikipedia.org/wiki/Sofia_Airport', 'läst 23 dec 2026'],
  t070: ['Wikipedia: Aleksandr Nevskij', 'https://en.wikipedia.org/wiki/Alexander_Nevsky_Cathedral,_Sofia', 'läst 23 dec 2026'],
  t071: ['Wikipedia: Diocletianus palats', 'https://en.wikipedia.org/wiki/Diocletian%27s_Palace', 'läst 23 dec 2026'],
  t072: ['Wikipedia: derbyt Hajduk–Dinamo', 'https://en.wikipedia.org/wiki/Eternal_derby_(Croatia)', 'läst 23 dec 2026'],
  t073: ['Wikipedia: Sjymkents flygplats', 'https://en.wikipedia.org/wiki/Shymkent_International_Airport', 'läst 23 dec 2026'],
  t074: ['Wikipedia: tiden i Kazakstan', 'https://en.wikipedia.org/wiki/Time_in_Kazakhstan', 'läst 23 dec 2026'],
  t075: ['Wikipedia: Turkistan', 'https://en.wikipedia.org/wiki/Turkistan_(city)', 'läst 23 dec 2026'],
  t076: ['Wikivoyage: Turkistan', 'https://en.wikivoyage.org/wiki/Turkistan', 'läst 23 dec 2026'],
  t077: ['Wikipedia: borgen i Limassol', 'https://en.wikipedia.org/wiki/Limassol_Castle', 'läst 23 dec 2026'],
  t078: ['Wikipedia: Limassol', 'https://en.wikipedia.org/wiki/Limassol', 'läst 23 dec 2026'],
  t079: ['Wikipedia: Conference League-slutspelet 2025', 'https://en.wikipedia.org/wiki/2024%E2%80%9325_UEFA_Conference_League_knockout_phase', 'läst 23 dec 2026'],
  t080: ['Wikipedia: arkeologiska parken', 'https://en.wikipedia.org/wiki/Paphos_Archaeological_Park', 'läst 23 dec 2026'],
  t081: ['Wikipedia: Afrodites klippa', 'https://en.wikipedia.org/wiki/Aphrodite%27s_Rock', 'läst 23 dec 2026'],
  t082: ['Wikipedia: Papanași', 'https://en.wikipedia.org/wiki/Papana%C8%99i', 'läst 23 dec 2026'],
  t083: ['Wikipedia: Pristinas flygplats', 'https://en.wikipedia.org/wiki/Pristina_International_Airport', 'läst 23 dec 2026'],
  t084: ['Wikipedia: Ljubljanas flygplats', 'https://en.wikipedia.org/wiki/Ljubljana_Jo%C5%BEe_Pu%C4%8Dnik_Airport', 'läst 23 dec 2026'],
  t085: ['Universitetet i Primorska: helgdagar', 'https://welcome.upr.si/?p=3265', 'läst 23 dec 2026'],
  t086: ['Wikivoyage: Stockholm', 'https://en.wikivoyage.org/wiki/Stockholm', 'läst 23 dec 2026'],
  t087: ['Wikipedia: saluhallen i Åbo', 'https://en.wikipedia.org/wiki/Turku_Market_Hall', 'läst 23 dec 2026'],
  t088: ['Wikipedia: Trinxat', 'https://en.wikipedia.org/wiki/Trinxat', 'läst 23 dec 2026'],
  t089: ['Wikipedia: Andorra la Vella', 'https://en.wikipedia.org/wiki/Andorra_la_Vella', 'läst 23 dec 2026'],
  t090: ['Wikipedia: Vágars flygplats', 'https://en.wikipedia.org/wiki/V%C3%A1gar_Airport', 'läst 23 dec 2026'],
  t091: ['Wikipedia: Tinganes', 'https://en.wikipedia.org/wiki/Tinganes', 'läst 23 dec 2026'],
  t092: ['Wikivoyage: Mykines', 'https://en.wikivoyage.org/wiki/Mykines', 'läst 23 dec 2026'],
  t093: ['Wikipedia: Bolognas flygplats', 'https://en.wikipedia.org/wiki/Bologna_Guglielmo_Marconi_Airport', 'läst 23 dec 2026'],
  t094: ['Wikipedia: Lángos', 'https://en.wikipedia.org/wiki/L%C3%A1ngos', 'läst 23 dec 2026'],
  t095: ['Wikipedia: luxemburgsk mat', 'https://en.wikipedia.org/wiki/Luxembourg_cuisine', 'läst 23 dec 2026'],
  t096: ['Wikipedia: Bock-klippan', 'https://en.wikipedia.org/wiki/Bock_(Luxembourg)', 'läst 23 dec 2026'],
  t097: ['Wikipedia: Fadil Vokrri', 'https://en.wikipedia.org/wiki/Fadil_Vokrri', 'läst 23 dec 2026'],
  t098: ['Wikipedia: plis', 'https://en.wikipedia.org/wiki/Qeleshe', 'läst 23 dec 2026'],
  t099: ['Wikipedia: nationalbiblioteket', 'https://en.wikipedia.org/wiki/National_Library_of_Kosovo', 'läst 23 dec 2026'],
  t100: ['Wikipedia: Tavče gravče', 'https://en.wikipedia.org/wiki/Tav%C4%8De_grav%C4%8De', 'läst 23 dec 2026'],
  t101: ['Wikipedia: Struga', 'https://en.wikipedia.org/wiki/Struga', 'läst 23 dec 2026'],
  t102: ['Wikipedia: Stenbron', 'https://en.wikipedia.org/wiki/Stone_Bridge_(Skopje)', 'läst 23 dec 2026'],
  t103: ['Wikipedia: Skopje 2014', 'https://en.wikipedia.org/wiki/Skopje_2014', 'läst 23 dec 2026'],
  t104: ['Wikipedia: Tivats flygplats', 'https://en.wikipedia.org/wiki/Tivat_Airport', 'läst 23 dec 2026'],
  t105: ['Wikipedia: Kačamak', 'https://en.wikipedia.org/wiki/Ka%C4%8Damak', 'läst 23 dec 2026'],
  t106: ['Wikipedia: Podgorica', 'https://en.wikipedia.org/wiki/Podgorica', 'läst 23 dec 2026'],
  t107: ['Wikipedia: Burek', 'https://en.wikipedia.org/wiki/Burek', 'läst 23 dec 2026'],
  t108: ['Wikipedia: Stara Maslina', 'https://en.wikipedia.org/wiki/Stara_Maslina', 'läst 23 dec 2026'],
  t109: ['Wikipedia: Fërgesë', 'https://en.wikipedia.org/wiki/F%C3%ABrges%C3%AB', 'läst 23 dec 2026'],
  t111: ['Wikipedia: Fuži', 'https://en.wikipedia.org/wiki/Fu%C5%BEi', 'läst 23 dec 2026'],
  t112: ['Wikipedia: Piran', 'https://en.wikipedia.org/wiki/Piran', 'läst 23 dec 2026'],
  t113: ['Wikivoyage: Piran', 'https://en.wikivoyage.org/wiki/Piran', 'läst 23 dec 2026'],
  t114: ['Wikipedia: Hrastovlje', 'https://en.wikipedia.org/wiki/Hrastovlje', 'läst 23 dec 2026'],
  t115: ['Wikipedia: Debrecens flygplats', 'https://en.wikipedia.org/wiki/Debrecen_International_Airport', 'läst 23 dec 2026'],
  t116: ['Wikipedia: Debrecener', 'https://en.wikipedia.org/wiki/Debrecener', 'läst 23 dec 2026'],
  t117: ['Wikipedia: Chișinăus flygplats', 'https://en.wikipedia.org/wiki/Chi%C8%99in%C4%83u_International_Airport', 'läst 23 dec 2026'],
  t118: ['Wikipedia: Cricova', 'https://en.wikipedia.org/wiki/Cricova_(winery)', 'läst 23 dec 2026'],
  t119: ['Wikipedia: Plăcintă', 'https://en.wikipedia.org/wiki/Pl%C4%83cint%C4%83', 'läst 23 dec 2026'],
  t120: ['Wikipedia: Mileștii Mici', 'https://en.wikipedia.org/wiki/Mile%C8%99tii_Mici_(winery)', 'läst 23 dec 2026'],
  t121: ['Wikivoyage: gamla stan i Edinburgh', 'https://en.wikivoyage.org/wiki/Edinburgh/Old_Town', 'läst 23 dec 2026'],
  t122: ["Wikipedia: Arthur's Seat", 'https://en.wikipedia.org/wiki/Arthur%27s_Seat', 'läst 23 dec 2026'],
  t123: ['Wikipedia: Edinburgh Festival Fringe', 'https://en.wikipedia.org/wiki/Edinburgh_Festival_Fringe', 'läst 23 dec 2026'],
  t125: ['Wikivoyage: Chester', 'https://en.wikivoyage.org/wiki/Chester', 'läst 23 dec 2026'],
  t126: ['Wikipedia: Chester Rows', 'https://en.wikipedia.org/wiki/Chester_Rows', 'läst 23 dec 2026'],
  t127: ['Wikipedia: Gobowens station', 'https://en.wikipedia.org/wiki/Gobowen_railway_station', 'läst 23 dec 2026'],
  t128: ["Wikipedia: Giant's Causeway", 'https://en.wikipedia.org/wiki/Giant%27s_Causeway', 'läst 23 dec 2026'],
  t129: ["Wikivoyage: Giant's Causeway", 'https://en.wikivoyage.org/wiki/Giant%27s_Causeway', 'läst 23 dec 2026'],
  t130: ['Wikipedia: Antrim Coast Road', 'https://en.wikipedia.org/wiki/Antrim_Coast_Road', 'läst 23 dec 2026'],
  t131: ['Wikipedia: Ftira', 'https://en.wikipedia.org/wiki/Ftira', 'läst 23 dec 2026'],
  t132: ['Wikipedia: Luzzu', 'https://en.wikipedia.org/wiki/Luzzu', 'läst 23 dec 2026'],
  t133: ['Wikipedia: Maltas klimat', 'https://en.wikipedia.org/wiki/Climate_of_Malta', 'läst 23 dec 2026'],
  t134: ['Wikipedia: Smørrebrød', 'https://en.wikipedia.org/wiki/Sm%C3%B8rrebr%C3%B8d', 'läst 23 dec 2026'],
  t135: ['Wikipedia: Bodø', 'https://en.wikipedia.org/wiki/Bod%C3%B8', 'läst 23 dec 2026'],
  t136: ['Wikipedia: Aten', 'https://en.wikipedia.org/wiki/Athens', 'läst 23 dec 2026'],
  t137: ['Wikipedia: The Poznań', 'https://en.wikipedia.org/wiki/The_Pozna%C5%84', 'läst 23 dec 2026'],
  t138: ['Wikipedia: kluski śląskie', 'https://en.wikipedia.org/wiki/Silesian_dumplings', 'läst 23 dec 2026'],
  t139: ['Terminair: Ryanairs nedlagda linjer från Arlanda', 'https://terminair.com/story/215267-ryanair-plans-63-fewer-stockholm-arlanda-flights-in', 'läst 23 dec 2026'],
  t142: ['The Gobbins, officiell sida', 'https://www.thegobbinscliffpath.com/', 'läst 23 dec 2026'],
  t144: ['Copenhagen Tourism: ölpriser', 'https://www.copenhagentourism.org/beer-prices-copenhagen/', 'nov 2026'],
  t145: ['Wikipedia: Sarajevos flygplats', 'https://en.wikipedia.org/wiki/Sarajevo_International_Airport', 'läst 23 dec 2026'],
  t150: ['Uefa: biljettregler i Conference League 2026/27', 'https://documents.uefa.com/r/Regulations-of-the-UEFA-Conference-League-2026/27/Article-45-Visiting-team-tickets-Online', 'läst 23 dec 2026'],
  t146: ['Ryanair: tidtabell', 'https://www.ryanair.com/', 'läst 23 dec 2026'],
  m14: ['Wikipedia: kvalet till Champions League 2014/15', 'https://en.wikipedia.org/wiki/2014%E2%80%9315_UEFA_Champions_League_qualifying_phase_and_play-off_round', LAST],
  m15: ['Wikipedia: kvalet till Champions League 2015/16', 'https://en.wikipedia.org/wiki/2015%E2%80%9316_UEFA_Champions_League_qualifying_phase_and_play-off_round', LAST],
  m21: ['Wikipedia: kvalet till Champions League 2021/22', 'https://en.wikipedia.org/wiki/2021%E2%80%9322_UEFA_Champions_League_qualifying_phase_and_play-off_round', LAST],
  hela: ['Wikipedia: Henrik Larsson', 'https://en.wikipedia.org/wiki/Henrik_Larsson', LAST]
});
