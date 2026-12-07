// Neapol 11–16.12.2026 – dane planu (wersja 3). Linki i lokale bezglutenowe zweryfikowane 07.12.2026.
// q = nazwa miejsca do wyszukania w Google/Apple Maps (otwiera kartę konkretnego miejsca).
const HOME = { name:"Nocleg – Largo Proprio d'Avellino 4", q:"Largo Proprio d'Avellino 4, 80138 Napoli", lat:40.8522, lng:14.2588 };

const LINKS = {
  artecard:"https://www.campaniartecard.it/campania-3-days/?lang=en",
  santachiara:"https://www.monasterodisantachiara.it/orari/",
  sotterranea:"https://www.napolisotterranea.org/orari/",
  mann:"https://www.museoarcheologiconapoli.it/en/timetables-and-fares/",
  eavLive:"https://orariotreni.eavsrl.it/",
  bus808:"https://www.eavsrl.it/download/808-pompei-vesuvio/",
  vesuvio:"https://vesuviopark.vivaticket.it/",
  pompei:"https://pompeiisites.org/info-per-la-visita/orari-e-tariffe/",
  sansevero:"https://ticket.museosansevero.it/en/eventi/ingresso/",
  catacombe:"https://www.tickets.catacombedinapoli.it/",
  santelmo:"https://cultura.gov.it/luogo/castel-sant-elmo-e-museo-del-novecento-a-napoli",
  certosa:"https://explore.napoli.it/it/sight/certosa-di-san-martino/",
  duomo:"https://duomonapoli.it/pianifica-la-visita/",
  anm:"https://www.anm.it/",
  trenitalia:"https://www.trenitalia.com/",
  paestum:"https://parchipaestumvelia.cultura.gov.it/info-biglietti/",
  luci:"https://cultura.comune.salerno.it/lucidartista/",
  piomonte:"https://piomontedellamisericordia.it/info-e-orari/",
  unico:"https://www.unicocampania.it/",
  aic:"https://www.celiachia.it/"
};

// gf = bezpieczniejsza opcja dla celiaka przy posiłkach (szczegóły w zakładce „Bez glutenu”)
const DAYS = [
{ id:"pt", short:"Pt", date:"2026-12-11", label:"Pt 11.12", title:"Przylot",
  walk:"Z lotniska taksówką (postój przed halą przylotów). Adres: Largo Proprio d'Avellino 4. Jeśli taksówka nie wjedzie w uliczkę – wysiądź przy Via Duomo / Via dei Tribunali, 3–5 min pieszo.",
  artecard:"NIE aktywuj karty – aktywacja dopiero w niedzielę rano na bramce Circumvesuviany.",
  remember:"Przed jazdą ustal stałą stawkę: „tariffa predeterminata”.",
  weather:"Prognoza (7.12): w dzień słaby deszcz, wieczorem raczej sucho; ok. 15°C / 9°C.",
  guide:{ steps:"ok. 1–2 tys. kroków", wear:"Ubranie na podróż + lekka kurtka przeciwdeszczowa. Wieczorem ok. 9–10°C.",
   sections:[
    ["Na co się nastawić","Krótki wieczór: lądowanie 22:45, taksówka, zameldowanie. Nie planujcie niczego poza spacerem po Via dei Tribunali – w piątek wieczorem centrum żyje do późna, pizzerie i bary bywają otwarte po 23:00, więc jeszcze zdążycie coś przekąsić."],
    ["Gdzie mieszkacie","Largo Proprio d'Avellino leży w samym środku Centro Storico – historycznego centrum wpisanego na listę UNESCO. Układ ulic to wciąż siatka greckiego Neapolis z V w. p.n.e.: trzy równoległe „decumani” (Via dei Tribunali to dawny decumanus maior) przecinane wąskimi „cardini”. Chodzicie dosłownie po planie miasta sprzed 2500 lat."],
    ["Na co uważać","Taksówka: zawsze ustal cenę przed wejściem („tariffa predeterminata”). W wąskich uliczkach jeżdżą skutery – trzymajcie się bliżej ścian. Neapol w nocy w centrum jest tętniący i raczej bezpieczny, ale telefon i portfel trzymajcie w przedniej kieszeni."],
    ["🌾 Dla celiaka","Po przylocie najprościej: Pizzeria Antonio Sorbillo (Via dei Tribunali 38 – uwaga, NIE Gino Sorbillo pod 32) ma osobny piec do pizzy bez glutenu; Vesi (Piazzetta Miraglia) piecze pizzę GF w osobnym lokalu naprzeciwko. Sprawdźcie godzinę zamknięcia – po 23:00 kuchnia bywa już zamknięta."]
   ]},
  items:[
  {from:"20:20",to:"22:45",cat:"Lot",title:"Lot Wizz Air W4 1457 WAW → NAP",place:"Lotnisko Napoli Capodichino",q:"Aeroporto Internazionale di Napoli Capodichino",lat:40.8860,lng:14.2908,ac:"out",acText:"Poza kartą",how:"–",res:"Kupione"},
  {from:"23:10",to:"23:45",cat:"Transport",title:"Taksówka do noclegu",place:"Largo Proprio d'Avellino 4",q:HOME.q,price:12.5,lat:40.8522,lng:14.2588,ac:"out",acText:"Poza kartą",how:"🚕 Postój TAXI przed halą przylotów → Largo Proprio d'Avellino 4 (20–30 min). Jeśli auto nie wjedzie w uliczkę: wysiadka przy Via Duomo / Via dei Tribunali.",notes:"Ok. 25 € za kurs. Stałe stawki: 21 € Stazione Centrale, 24 € Beverello – do Centro Storico potwierdź PRZED jazdą."},
  {from:"23:45",to:"00:30",cat:"Spacer",title:"Zameldowanie + krótki spacer",place:"Via dei Tribunali",q:"Via dei Tribunali, Napoli",lat:40.8513,lng:14.2565,ac:"none",how:"🚶 Pieszo 2 min"}
]},
{ id:"sb", short:"Sb", date:"2026-12-12", label:"Sb 12.12", title:"Stare Miasto, Vomero o zachodzie, Quartieri",
  walk:"Rano pieszo: Via dei Tribunali → w dół Via San Gregorio Armeno → Spaccanapoli na zachód → Piazza San Domenico Maggiore (ok. 8 min). Po Sotterranei: ok. 20 min na Via Toledo do funikularu CENTRALE (stacja Augusteo).",
  artecard:"Karta NIEAKTYWNA – dziś wszystko płatne normalnie (także funikulary). NIE skanuj karty.",
  remember:"Sotterranea bez rezerwacji (kolejka). Santa Chiara – bilet tylko w kasie. Certosa: ostatnie wejście 17:30. Bilet ANM na funikular kup w kiosku tabacchi (2 przejazdy).",
  weather:"Prognoza (7.12): przeważnie słonecznie, ok. 14°C / 7°C – dobre warunki na zachód słońca z Vomero (ok. 16:35).",
  guide:{ steps:"ok. 16–19 tys. kroków (11–13 km), sporo schodów (136 w Sotterranei, wzgórze Vomero)", wear:"Wygodne buty z dobrą podeszwą (śliski bazalt w uliczkach!), warstwy: koszulka + bluza/sweter + kurtka. Na Vomero o zachodzie wieje – czapka. Do kościołów zakryte ramiona. Mała latarka/telefon do podziemi (tam ok. 15–17°C cały rok).",
   sections:[
    ["Na co się nastawić","Najbardziej „neapolitański” dzień całego wyjazdu: tłum, hałas, skutery, zapach kawy i smażonego ciasta. Rano spokojniej (Santa Chiara, Gesù Nuovo), od południa San Gregorio Armeno będzie zatłoczone – grudzień to szczyt sezonu szopek. Po południu zmiana klimatu: funikularem na Vomero, mieszczańską dzielnicę na wzgórzu, i zachód słońca nad całą zatoką z Wezuwiuszem w tle. Wieczorem kontrast: najgęstsze, najbardziej żywe uliczki Quartieri Spagnoli."],
    ["Spaccanapoli i Gesù Nuovo","Spaccanapoli („rozcinająca Neapol”) to dawny decumanus inferior – z Vomero widać, że ta prosta linia dosłownie dzieli miasto na pół. Gesù Nuovo ma surową fasadę z kamiennych „diamentów” (bugnato) – to pałac z XV w. przerobiony przez jezuitów na kościół, a za nią jedno z najbardziej przepychowych wnętrz barokowych w Europie. Na fasadzie ludzie szukają tajemniczych „znaków muzycznych” wyrytych w kamieniach – zapytajcie o legendę."],
    ["Santa Chiara","Kościół ufundowali w XIV w. Andegawenowie – królowie Neapolu z dynastii francuskiej. W 1943 r. spłonął po bombardowaniu i odbudowano go w surowej, gotyckiej formie. Największy skarb to krużganek klarysek: w XVIII w. Domenico Antonio Vaccaro obłożył ławki i kolumny majoliką z motywami cytryn, winorośli i scen z życia codziennego. To jedno z najbardziej fotogenicznych miejsc w mieście."],
    ["San Gregorio Armeno","Ulica rzemieślników szopek (presepe). Neapolitańska szopka to nie tylko Betlejem – to cały świat XVIII-wiecznego Neapolu: karczmy, sprzedawcy ryb, pizzaioli. Obok tradycyjnych figurek znajdziecie karykatury polityków, piłkarzy i celebrytów z ostatniego roku. Kupując figurkę, wybierajcie ręcznie malowaną terakotę – tanie z plastiku są „z Chin”."],
    ["Napoli Sotterranea","Pod Neapolem ciągnie się labirynt wydrążony w miękkim tufie: Grecy wydobywali tu kamień na budowę miasta, Rzymianie zrobili z tego akwedukt i cysterny, a w czasie II wojny tunele służyły jako schrony przeciwlotnicze. Zobaczycie też ruiny teatru rzymskiego, w którym podobno występował Neron – dziś schowanego pod zwykłymi kamienicami (wejście przez mieszkanie!). Jest jeden wąski korytarz (ok. 50 cm) przechodzony przy świecy – można go pominąć."],
    ["Castel Sant'Elmo i Certosa","Gwiaździsta forteca z XVI w. (Hiszpanie) pilnowała miasta – i jego mieszkańców – z góry. Z murów najlepsza panorama Neapolu: Wezuwiusz, zatoka, Capri, prosta linia Spaccanapoli. Obok Certosa di San Martino – dawny klasztor kartuzów, jedno z arcydzieł neapolitańskiego baroku, z wielkim krużgankiem i kolekcją szopek (słynny presepe Cuciniello)."],
    ["Quartieri Spagnoli","Dzielnica powstała w XVI w. jako kwatery dla hiszpańskich żołnierzy – stąd regularna siatka bardzo wąskich uliczek. Dziś to najbardziej autentyczny, ludowy Neapol: pranie nad głową, kapliczki, „bassi” (mieszkania na parterze, drzwi wprost na ulicę). Largo Maradona to sanktuarium kultu Diego Maradony, który dał Napoli dwa mistrzostwa Włoch (1987, 1990)."],
    ["Na co uważać","Certosa: ostatnie wejście 17:30 – nie przeciągajcie zachodu słońca. Bilety ANM na funikular kupcie rano w kiosku tabacchi (karta nieaktywna). W Quartieri skutery jeżdżą pod prąd i szybko. Wieczorem w tłumie – plecak z przodu."],
    ["🌾 Dla celiaka","Śniadanie: zamiast Scaturchio – Leopoldo Senza Glutine (Piazza Cavour 78, 100% bezglutenowa pracownia: sfogliatella, babà, pastiera GF). Obiad: Antonio Sorbillo (Via dei Tribunali 38, osobny piec) lub Vesi. Kolacja: zamiast Tandem – Zero Zero Grano (Via Carlo de Cesare 40, przy Quartieri, 100% bez glutenu i laktozy) – zarezerwujcie stolik! Alternatywa: Pizzaioli Veraci Toledo (Vico Tre Re a Toledo 1, osobne laboratorium GF), 3 min od muralu Maradony."]
   ]},
  items:[
  {from:"09:30",to:"10:15",cat:"Jedzenie",title:"Śniadanie: sfogliatella + espresso",place:"Scaturchio, Piazza S. Domenico Maggiore 19",q:"Pasticceria Scaturchio, Piazza San Domenico Maggiore 19, Napoli",price:5,lat:40.8486,lng:14.2547,ac:"none",how:"🚶 Pieszo ok. 8 min: nocleg → Via dei Tribunali (zachód) → w lewo Via San Gregorio Armeno (w dół) → Spaccanapoli na zachód → Piazza San Domenico Maggiore",gf:"Leopoldo Senza Glutine, Piazza Cavour 78 (100% GF, ok. 12 min pieszo)",gfq:"Leopoldo Cafebar Senza Glutine, Piazza Cavour 78, Napoli"},
  {from:"10:15",to:"11:15",cat:"Zwiedzanie",title:"Krużganek Santa Chiara",place:"Via Santa Chiara 49/c",q:"Chiostro di Santa Chiara, Via Santa Chiara 49/c, Napoli",price:7,link:LINKS.santachiara,lat:40.8462,lng:14.2536,ac:"out",acText:"Poza kartą",how:"🚶 Pieszo 5 min: Spaccanapoli (Via B. Croce) na zachód → w lewo Via Santa Chiara → wejście 49/c",res:"Nie – tylko kasa",notes:"7 €; Pn–Sb 9:30–17:00, Nd 10:00–14:00; bilet TYLKO w kasie; bazylika bezpłatna.",
   rating:"Nice to have",desc:"Wewnętrzny krużganek klasztoru z ławkami i kolumnami pokrytymi XVIII-wieczną majoliką – malowane cytryny i winorośl. Oaza ciszy w środku hałaśliwego centrum."},
  {from:"11:15",to:"12:00",cat:"Zwiedzanie",title:"Gesù Nuovo + Spaccanapoli",place:"Piazza del Gesù Nuovo",q:"Chiesa del Gesù Nuovo, Napoli",price:0,lat:40.8469,lng:14.2508,ac:"none",how:"🚶 Pieszo 2 min – kościół po drugiej stronie placu",notes:"Zakryte ramiona w kościołach.",
   rating:"Must have",desc:"Spaccanapoli to prosta ulica przecinająca całe Stare Miasto. Gesù Nuovo: surowa fasada z kamiennych „diamentów” i olśniewające barokowe wnętrze."},
  {from:"12:00",to:"12:30",cat:"Spacer",title:"Ulica szopek San Gregorio Armeno",place:"Via San Gregorio Armeno",q:"Via San Gregorio Armeno, Napoli",price:0,lat:40.8505,lng:14.2577,ac:"none",how:"🚶 Pieszo 8–10 min: Spaccanapoli na wschód → w lewo Via San Gregorio Armeno (pod górę)",notes:"W grudniu szczyt sezonu – tłoczno.",
   rating:"Must have (w grudniu)",desc:"Ulica rzemieślników robiących szopki (presepe) – od tradycyjnych po satyryczne figurki polityków i piłkarzy."},
  {from:"12:30",to:"13:45",cat:"Jedzenie",title:"Obiad: pizza",place:"Sorbillo, Via dei Tribunali",q:"Pizzeria Antonio Sorbillo, Via dei Tribunali 38, Napoli",price:12,lat:40.8506,lng:14.2551,ac:"none",how:"🚶 Pieszo 2 min. Alternatywa: Di Matteo, Via dei Tribunali 94",notes:"Na Via dei Tribunali są DWA różne Sorbillo: Gino (nr 32, kolejka) i Antonio (nr 38).",gf:"Antonio Sorbillo nr 38 – osobny piec GF; lub Vesi (pizza GF z osobnego lokalu)",gfq:"Pizzeria Antonio Sorbillo, Via dei Tribunali 38, Napoli"},
  {from:"14:00",to:"15:30",cat:"Zwiedzanie",title:"Napoli Sotterranea – podziemia + teatr rzymski",place:"Piazza San Gaetano 68",q:"Napoli Sotterranea, Piazza San Gaetano 68, Napoli",price:18,link:LINKS.sotterranea,lat:40.85113,lng:14.256823,ac:"out",acText:"Poza kartą",how:"🚶 Pieszo 1–3 min: Via dei Tribunali → Piazza San Gaetano (obok San Paolo Maggiore)",res:"Nie (grupy <10 os.)",notes:"18 €; wejścia co godzinę 10–18 (IT/EN); ok. 1 h 20 min; 136 schodów.",
   rating:"Nice to have",desc:"Zejście 40 m pod ziemię: greckie i rzymskie cysterny, schrony z II wojny, wąski korytarz ze świecą. Na górze ruiny teatru rzymskiego w zwykłej kamienicy."},
  {from:"15:30",to:"15:50",cat:"Spacer",title:"Przejście do funikularu Centrale",place:"Funicolare Centrale – stacja Augusteo",q:"Funicolare Centrale Augusteo, Napoli",price:0,lat:40.8394,lng:14.2490,ac:"none",how:"🚶 Pieszo ok. 20 min: Via dei Tribunali na zachód → Piazza Bellini → Port'Alba → Piazza Dante → Via Toledo na południe → FUNICOLARE CENTRALE „Augusteo” (przy Galleria Umberto I)"},
  {from:"15:50",to:"16:10",cat:"Transport",title:"Funikular Centrale → Piazza Fuga",place:"Stacja Piazza Fuga (Vomero)",q:"Funicolare Centrale Piazza Fuga, Napoli",price:1.5,link:LINKS.anm,lat:40.8433,lng:14.2367,ac:"inactive",acText:"Karta nieaktywna – płać",how:"🚡 FUNIKULAR CENTRALE: Augusteo → PIAZZA FUGA (ok. 5 min). Potem 🚶 10–12 min pod górę: Via Morghen → Via Tito Angelini → Castel Sant'Elmo."},
  {from:"16:10",to:"16:50",cat:"Zwiedzanie",title:"Castel Sant'Elmo – panorama 360° i zachód słońca",place:"Via Tito Angelini 20",q:"Castel Sant'Elmo, Via Tito Angelini 20, Napoli",price:5,link:LINKS.santelmo,lat:40.844444,lng:14.238884,ac:"inactive",acText:"Karta nieaktywna – płać",how:"🚶 Wejście od Via Tito Angelini 20/A",notes:"Intero 5 €; codziennie 8:30–19:30.",
   rating:"Nice to have",desc:"Gwiaździsta twierdza na szczycie Vomero. Z murów NAJLEPSZA panorama 360° na miasto, Wezuwiusza i zatokę."},
  {from:"16:55",to:"17:50",cat:"Zwiedzanie",title:"Certosa di San Martino – kościół, krużganek, taras",place:"Largo San Martino 5",q:"Certosa e Museo di San Martino, Largo San Martino 5, Napoli",price:6,link:LINKS.certosa,lat:40.8430,lng:14.2408,ac:"inactive",acText:"Karta nieaktywna – płać",how:"🚶 Pieszo 2 min w dół na Largo San Martino",notes:"6 €; OSTATNIE WEJŚCIE 17:30; zamknięte we wtorki.",
   rating:"Nice to have",desc:"Dawny klasztor kartuzów: barokowy kościół, wielki krużganek, taras widokowy i słynny presepe Cuciniello."},
  {from:"17:55",to:"18:10",cat:"Transport",title:"Funikular Montesanto w dół",place:"Stacja Morghen → Montesanto",q:"Funicolare di Montesanto stazione Morghen, Napoli",price:1.5,link:LINKS.anm,lat:40.8452,lng:14.2382,ac:"inactive",acText:"Karta nieaktywna – płać",how:"🚶 8–10 min: Largo San Martino → Via Tito Angelini → stacja „Morghen”. 🚡 Morghen → MONTESANTO (5 min). Nowy bilet ANM."},
  {from:"18:15",to:"19:15",cat:"Spacer",title:"Quartieri Spagnoli + mural Maradony",place:"Largo Maradona",q:"Murales Maradona, Largo Maradona, Napoli",price:0,lat:40.8445,lng:14.2470,ac:"none",how:"🚶 Pieszo 10 min: Montesanto → Via Pignasecca → uliczkami Quartieri Spagnoli → Largo Maradona",
   rating:"Nice to have",desc:"Gęsta zabudowa, wąskie uliczki i kult Maradony. Bardzo żywe miejsce, szczególnie wieczorem."},
  {from:"19:15",to:"20:15",cat:"Spacer",title:"Via Toledo → Piazza Dante → Port'Alba",place:"Port'Alba",q:"Port'Alba, Napoli",price:0,lat:40.8495,lng:14.2508,ac:"none",how:"🚶 Largo Maradona → Via Toledo na północ do Piazza Dante (10 min) → łuk Port'Alba"},
  {from:"20:30",to:"22:00",cat:"Jedzenie",title:"Kolacja: ragù",place:"Tandem, Via Giovanni Paladino 51",q:"Tandem Ragù, Via Giovanni Paladino 51, Napoli",price:25,lat:40.8475,lng:14.2563,ac:"none",how:"🚶 10 min: Port'Alba → Piazza Bellini → Via S. Pietro a Majella → Piazza S. Domenico → Via Mezzocannone → Via Paladino 51.",res:"Zalecana",gf:"Zero Zero Grano, Via Carlo de Cesare 40 (100% GF, przy Quartieri) – REZERWACJA 081 060 6698",gfq:"Zero Zero Grano, Via Carlo de Cesare 40, Napoli"}
]},
{ id:"nd", short:"Nd", date:"2026-12-13", label:"Nd 13.12", title:"Wezuwiusz + Pompeje (aktywacja karty)",
  walk:"Wyjście 7:10. Via dei Tribunali na wschód → Castel Capuano → Via Pietro Colletta / Corso Garibaldi → stacja Circumvesuviana NAPOLI PORTA NOLANA (15–20 min). Pociąg 7:30 linii Napoli–Sorrento → POMPEI SCAVI – VILLA DEI MISTERI (ok. 8:09).",
  artecard:"AKTYWACJA przed bramką Porta Nolana: „ATTIVA” w aplikacji (każdy na swoim telefonie) + skan QR TRANSPORTOWY. Pompeje = DARMOWE #1. Autobus 808 i krater – poza kartą.",
  remember:"Krater online na 10:00 (±120 min) – kup 10–11.12 po prognozie. Autobus 808: TYLKO kurs 8:35 (następny 9:55). Bilet 808 u kierowcy 3,10 €. Silny wiatr/mgła → od razu Pompeje.",
  weather:"Prognoza (7.12): słonecznie, ok. 12°C / 8°C, wiatr ok. 15 km/h. Na kraterze (1170 m) szacunkowo 3–6°C – czapka, rękawiczki, kurtka przeciwwiatrowa.",
  guide:{ steps:"ok. 22–26 tys. kroków (15–18 km): krater ok. 4 km z podejściem, Pompeje 8–10 km po nierównym bruku", wear:"NAJWAŻNIEJSZY dzień pod względem ubioru. Buty trekkingowe lub sportowe z grubą podeszwą (żwir na Wezuwiuszu, wielkie kamienie i koleiny w Pompejach). Na krater: czapka, rękawiczki, kurtka przeciwwiatrowa – na górze kilka stopni i wiatr. W Pompejach w słońcu może być ciepło – warstwy, które schowacie do małego plecaka (max 30×30×15 cm – większych nie wpuszczą!). Woda, przekąski, krem z filtrem, powerbank (aplikacja-audioprzewodnik zjada baterię).",
   sections:[
    ["Na co się nastawić","Najdłuższy i najbardziej wymagający dzień. Wczesna pobudka (ok. 6:30), sztywny poranny plan (pociąg 7:30 → autobus 8:35 – kolejny dopiero 9:55), potem 4 godziny chodzenia po Pompejach. Wieczorem będziecie zmęczeni – kolacja blisko noclegu. W zamian: dwa miejsca, które są absolutnym „must have” w skali świata."],
    ["Wezuwiusz","To jedyny czynny wulkan na lądzie Europy kontynentalnej. Obecny stożek (Gran Cono, ok. 1280 m) wyrósł wewnątrz starszego wulkanu Somma. Erupcja z 79 r. n.e. zasypała Pompeje, Herkulanum i Stabie; ostatni wybuch był w 1944 r. (zniszczył m.in. samoloty aliantów na pobliskim lotnisku). Dziś wulkan jest stale monitorowany przez Obserwatorium Wezuwiusza – najstarsze obserwatorium wulkanologiczne świata (1841). Szlak nr 5 to ok. 3,8 km w obie strony i ok. 140 m przewyższenia po luźnym żwirze – niby łatwy, ale męczący. Na krawędzi zobaczycie fumarole (dymiące szczeliny) i całą zatokę."],
    ["Pompeje – co zrozumieć przed wejściem","Pompeje to nie ruiny „jednego budynku”, tylko całe rzymskie miasto (66 ha, ok. 11–12 tys. mieszkańców) zatrzymane w sierpniu lub październiku 79 r. Nie zabiła ich lawa, lecz chmura pyłu i gorących gazów (spływ piroklastyczny). Puste przestrzenie po ciałach w popiele w XIX w. wypełniono gipsem – stąd słynne odlewy ofiar. Najbardziej poruszające jest to, jak bardzo „współczesne” było to miasto: przejścia dla pieszych z kamieni, bary uliczne (thermopolia), graffiti wyborcze i miłosne na ścianach, koleiny od wozów."],
    ["Pompeje – trasa","Wejście Piazza Esedra → Forum (centrum polityczne, widok na Wezuwiusza) → Termy Stabiańskie → Lupanar (dom publiczny z freskami) → Dom Fauna (kopia mozaiki z Aleksandrem – oryginał zobaczycie jutro w MANN!) → Via dell'Abbondanza → Teatry → Amfiteatr (najstarszy zachowany na świecie, 70 p.n.e.). Villa dei Misteri jest na drugim końcu – idźcie tam najpóźniej o 15:00 (ostatnie wejście przez Porta Ercolano 15:30). Oficjalna aplikacja parku działa jak audioprzewodnik i mapa."],
    ["Na co uważać","Autobus 808 o 8:35 jest jedynym sensownym kursem – na przystanku bądźcie 8:25. Jeśli rano będzie silny wiatr lub mgła, park zamyka szlak (wtedy należy się zwrot) – jedźcie od razu do Pompejów. W Pompejach brakuje cienia i ławek, a toalety są tylko w kilku punktach. Circumvesuviana: kieszonkowcy, trzymajcie plecaki z przodu."],
    ["🌾 Dla celiaka","Lunch przy wejściu: Ristorante Suisse (Piazza Esedra 10/13 – dosłownie przy bramie dla Artecard; celiacy chwalą pizzę i makaron GF). Alternatywa: Alleria Pizzeria Newpolitana (Via Sacra 23–27, wydzielona przestrzeń GF, w centrum Pompejów – 15 min pieszo). Na krater warto zabrać własne przekąski GF (na placu q.1000 nie ma nic). Kolacja w Neapolu: Bellillo (Via Depretis 124, AIC) lub Vesi / Antonio Sorbillo."]
   ]},
  items:[
  {from:"06:55",to:"07:10",cat:"Jedzenie",title:"Szybkie śniadanie (bar)",place:"Okolica noclegu",q:HOME.q,price:4,lat:40.8522,lng:14.2588,ac:"none",how:"–",gf:"Śniadanie GF kupcie dzień wcześniej w Leopoldo Senza Glutine",gfq:"Leopoldo Cafebar Senza Glutine, Piazza Cavour 78, Napoli"},
  {from:"07:30",to:"08:09",cat:"Transport",title:"Circumvesuviana 7:30 → Pompei Scavi",place:"Napoli Porta Nolana",q:"Stazione Circumvesuviana Napoli Porta Nolana",price:0,link:LINKS.eavLive,lat:40.8508,lng:14.2697,ac:"transport",acText:"AKTYWACJA + w cenie",how:"🚶 15–20 min do NAPOLI PORTA NOLANA. 🚆 Linia NAPOLI–SORRENTO (NIE Sarno / Poggiomarino!) → wysiadka POMPEI SCAVI – VILLA DEI MISTERI (ok. 39 min).",notes:"Odjazdy z Porta Nolana co 30 min (7:00, 7:30, 8:00). Sprawdź w aplikacji EAV."},
  {from:"08:35",to:"09:25",cat:"Transport",title:"Autobus EAV 808 → Vesuvio q.1000",place:"Przystanek Pompei – Villa dei Misteri",q:"Pompei Scavi Villa dei Misteri stazione",price:3.1,link:LINKS.bus808,lat:40.7490,lng:14.4845,ac:"out",acText:"Poza kartą",how:"🚌 EAV 808 z przystanku „Pompei – Villa dei Misteri” przy stacji → końcowy „Vesuvio – Quota 1000”, ok. 50 min",res:"Bilet u kierowcy",notes:"Rozkład zimowy od 1.12.2026, codziennie. To JEDYNY pasujący kurs!"},
  {from:"09:30",to:"10:50",cat:"Natura",title:"Krater Wezuwiusza – Gran Cono",place:"Vesuvio – Quota 1000 (szlak nr 5)",q:"Gran Cono del Vesuvio, Ercolano",price:11.68,link:LINKS.vesuvio,lat:40.8212,lng:14.4260,ac:"out",acText:"Poza kartą",how:"🥾 Z placu q.1000: kontrola biletów → szlak nr 5 „Il Gran Cono” (3,8 km w obie strony); zejście tą samą drogą",res:"TAK – online, 10:00",notes:"11,68 €, TYLKO vesuviopark.vivaticket.it; wejście ±120 min; w grudniu 9:00–15:00; brak WC na placu.",
   rating:"Must have (przy dobrej pogodzie)",desc:"Wejście na krawędź czynnego wulkanu – widok w głąb krateru i na całą Zatokę Neapolitańską."},
  {from:"11:00",to:"11:45",cat:"Transport",title:"Autobus EAV 808 powrót → Pompei",place:"Vesuvio q.1000",q:"Gran Cono del Vesuvio, Ercolano",price:3.1,link:LINKS.bus808,lat:40.8170,lng:14.4180,ac:"out",acText:"Poza kartą",how:"🚌 EAV 808 z Quota 1000 → wysiadka Pompei „Via Plinio (Oro e Pietra)”. Powiedz kierowcy: „Scavi, Piazza Esedra”.",notes:"Plan B: kurs 12:00 → Pompeje ok. 12:45."},
  {from:"11:50",to:"12:40",cat:"Jedzenie",title:"Lunch",place:"Okolice Piazza Esedra",q:"Piazza Esedra, Pompei",price:12,lat:40.7482,lng:14.4860,ac:"none",how:"🚶 5 min: Via Plinio → Piazza Esedra / Porta Marina",gf:"Ristorante Suisse, Piazza Esedra 10/13 (menu GF, przy bramie)",gfq:"Ristorante Suisse, Piazza Esedra 10, Pompei"},
  {from:"12:45",to:"17:00",cat:"Zwiedzanie",title:"Pompeje – Forum, Termy, Lupanar, Dom Fauna, Teatry, Amfiteatr",place:"Wejście Piazza Esedra",q:"Scavi di Pompei ingresso Piazza Esedra",price:0,link:LINKS.pompei,lat:40.7485,lng:14.4840,ac:"free",acText:"DARMOWE #1 – QR + dowód",how:"🚶 Wejście dla Artecard: PIAZZA ESEDRA (obok Porta Marina)",notes:"Normalnie 20 €. Zimą 9:00–17:00, ostatnie wejście 15:30. Bilety imienne. Torby max 30×30×15 cm!",
   rating:"Must have",desc:"Całe rzymskie miasto zasypane w 79 r.: forum, ulice z koleinami, domy z freskami, termy, lupanar, amfiteatr i odlewy ofiar."},
  {from:"15:00",to:"15:45",cat:"Zwiedzanie",title:"Villa dei Misteri",place:"Porta Ercolano",q:"Villa dei Misteri, Pompei",price:8,link:LINKS.pompei,lat:40.7535,lng:14.4775,ac:"discount",acText:"Dopłata 8 € w kasie",how:"🚶 15–20 min przez wykopaliska: Forum → Via Consolare → Porta Ercolano → Via dei Sepolcri.",notes:"Ostatnie wejście przez Porta Ercolano zimą 15:30.",
   rating:"Nice to have",desc:"Willa za murami miasta ze słynnym cyklem fresków na pompejańskiej czerwieni."},
  {from:"17:15",to:"18:00",cat:"Transport",title:"Circumvesuviana powrót → Porta Nolana",place:"Pompei Scavi – Villa dei Misteri",q:"Stazione Pompei Scavi Villa dei Misteri",price:0,link:LINKS.eavLive,lat:40.7492,lng:14.4838,ac:"transport",acText:"W cenie – QR",how:"🚆 Kierunek NAPOLI → końcowa PORTA NOLANA. 🚶 15–20 min do noclegu",notes:"Uważaj na kieszonkowców."},
  {from:"20:00",to:"21:30",cat:"Jedzenie",title:"Spokojna kolacja",place:"Centro Storico",q:"Via dei Tribunali, Napoli",price:25,lat:40.8515,lng:14.2570,ac:"none",how:"🚶 Pieszo",gf:"Vesi (Piazzetta Miraglia) lub Bellillo (Via Depretis 124, AIC)",gfq:"Pizzeria Vesi senza glutine, Piazzetta Miraglia, Napoli"}
]},
{ id:"pn", short:"Pn", date:"2026-12-14", label:"Pn 14.12", title:"Sansevero, MANN, katakumby, Lungomare",
  walk:"Wyjście 9:50. Sansevero 3–5 min (Via San Gregorio Armeno → Via De Sanctis). Z Sansevero do MANN 15 min (Via Costantinopoli). Z MANN do Sanità 10 min, do katakumb kolejne 10 min pod górę.",
  artecard:"Dzień 2. MANN = DARMOWE #2 – zeskanuj QR w MANN PRZED katakumbami. Katakumby – ZNIŻKA. Metro – w cenie.",
  remember:"Sansevero 10:00 (kupione). Katakumby 15:00 – rezerwacja obowiązkowa, bądź 15 min wcześniej (spóźnieni nie wchodzą).",
  weather:"Prognoza (7.12, niepewna): ok. 9°C / 4°C – dzień głównie pod dachem.",
  guide:{ steps:"ok. 15–18 tys. kroków (10–12 km), dużo stania w muzeum", wear:"Najzimniejszy dzień (ok. 4–9°C) – ciepła kurtka, szalik. W MANN i katakumbach wygodne buty i jedna warstwa do zdjęcia (w muzeum ciepło). Wieczorem nad morzem wieje – czapka. Szatnia w MANN: zostawcie tam plecak.",
   sections:[
    ["Na co się nastawić","Dzień „pod dachem” i najbardziej intelektualny: rzeźba, archeologia, podziemia. Rano kameralna kaplica (ok. 45 min), potem 3 godziny w jednym z najważniejszych muzeów świata, po południu katakumby i najbardziej autentyczna dzielnica Neapolu – Sanità. Wieczorem kontrast: elegancka Via Toledo, Piazza del Plebiscito i nabrzeże z zamkiem nad morzem."],
    ["Cappella Sansevero","Prywatna kaplica książąt di Sangro. Raimondo di Sangro (1710–1771) – alchemik, wynalazca, wolnomularz – uchodził za czarnoksiężnika. Główne dzieło to „Chrystus Zasłonięty” Giuseppe Sanmartino (1753): welon z jednego bloku marmuru wygląda na przezroczysty – legenda mówiła, że książę „zamienił w marmur” prawdziwą tkaninę. Zwróćcie też uwagę na „Rozczarowanie” (Disinganno) – człowieka wyplątującego się z marmurowej sieci. W podziemiu dwie „maszyny anatomiczne” – szkielety z zachowanym układem naczyń krwionośnych. Zakaz zdjęć – po prostu patrzcie."],
    ["MANN – co koniecznie zobaczyć","Muzeum ma ogromne zbiory – nie da się zobaczyć wszystkiego, więc priorytety: 1) parter – Kolekcja Farnese (Herkules Farnese, Byk Farnese – największa rzeźba antyczna z jednego bloku); 2) antresola – mozaiki z Pompejów, przede wszystkim Mozaika Aleksandra (bitwa pod Issos, ok. 1,5 mln kamyczków – wczoraj widzieliście kopię w Domu Fauna); 3) Gabinetto Segreto – erotyczne freski i przedmioty z Pompejów, przez stulecia zamknięte dla publiczności; 4) 1. piętro – freski z willi wezuwiańskich i model Pompejów. MANN to „druga połowa” wczorajszych Pompejów – najcenniejsze rzeczy przeniesiono tutaj."],
    ["Katakumby San Gennaro i Sanità","Wczesnochrześcijańskie cmentarzysko z II–X w., na dwóch poziomach, wykute w tufie – znacznie przestronniejsze niż rzymskie. Tu pochowano San Gennaro (św. Januarego), patrona miasta. Zobaczycie najstarszy jego wizerunek i freski z V–VI w. Katakumby prowadzi spółdzielnia młodych ludzi z dzielnicy Sanità – ich sukces stał się symbolem odrodzenia jednej z najtrudniejszych dzielnic Neapolu (tu urodził się Totò, legendarny komik). Palazzo dello Spagnolo ma słynne „skrzydlate” schody – typowy neapolitański barok."],
    ["Wieczór: Toledo, Plebiscito, Castel dell'Ovo","Stacja metra Toledo (2012, proj. Oscar Tusquets) uchodzi za jedną z najpiękniejszych w Europie – zjedźcie na najniższy poziom i spójrzcie w górę na niebieski świetlny lej. Galleria Umberto I (1890) to szklana „katedra handlu”. Piazza del Plebiscito z kościołem San Francesco di Paola wzorowanym na Panteonie. Castel dell'Ovo („zamek jajeczny”) – wg legendy poeta Wergiliusz ukrył w jego fundamentach magiczne jajo: gdy pęknie, miasto spotka nieszczęście."],
    ["Na co uważać","Kolejność Artecard: najpierw MANN (darmowe #2), dopiero potem katakumby (zniżka) – inaczej stracicie darmowe wejście. Katakumby: tylko z przewodnikiem o pełnej godzinie – spóźnieni nie wchodzą. Ostatnie metro z Municipio sprawdźcie wieczorem – w razie wątpliwości taksówka."],
    ["🌾 Dla celiaka","Idealny dzień: Leopoldo Senza Glutine jest na Piazza Cavour 78 – 2 minuty od MANN! Po muzeum zjedzcie tam lunch (pizzette, crocchè, panini, a na deser babà i sfogliatella – wszystko GF) zamiast w Concettina ai Tre Santi (tam jeden wspólny piec i niepewne opinie celiaków). Kupcie też prowiant GF na wtorek do Paestum. Kolacja: zamiast Borgo Marinari – Gino Sorbillo Lievito Madre al Mare (Via Partenope 1, dwa osobne piece, 5 min od Castel dell'Ovo)."]
   ]},
  items:[
  {from:"09:15",to:"09:50",cat:"Jedzenie",title:"Śniadanie",place:"Okolica noclegu",q:HOME.q,price:5,lat:40.8522,lng:14.2588,ac:"none",how:"–"},
  {from:"10:00",to:"10:45",cat:"Zwiedzanie",title:"Cappella Sansevero – Chrystus Zasłonięty",place:"Via Francesco De Sanctis 19/21",q:"Museo Cappella Sansevero, Via Francesco De Sanctis 19, Napoli",price:12,link:LINKS.sansevero,lat:40.849297,lng:14.25486,ac:"out",acText:"Poza kartą",how:"🚶 3–5 min: Via dei Tribunali → Via San Gregorio Armeno → Spaccanapoli → Via F. De Sanctis 19",res:"TAK – 10:00",notes:"12 €; zamknięte we wtorki; bez zwrotu; zakaz zdjęć; audioprzewodnik 3,50 €.",
   rating:"Must have",desc:"„Chrystus Zasłonięty” – marmurowa rzeźba, w której welon wygląda na przezroczysty. W podziemiu tajemnicze „maszyny anatomiczne”."},
  {from:"11:00",to:"14:00",cat:"Zwiedzanie",title:"MANN – Muzeum Archeologiczne",place:"Piazza Museo 19",q:"Museo Archeologico Nazionale di Napoli",price:0,link:LINKS.mann,lat:40.8536,lng:14.250545,ac:"free",acText:"DARMOWE #2 – QR w kasie",how:"🚶 15 min: Piazza S. Domenico → Via S. Pietro a Majella → Piazza Bellini → Via Costantinopoli → MANN",notes:"Normalnie 20 €; 9:00–19:30, ostatnie wejście 18:30; zamknięte we wtorki.",
   rating:"Must have",desc:"Mozaika Aleksandra, freski z Pompejów, rzeźby Farnese i Gabinetto Segreto."},
  {from:"14:10",to:"14:50",cat:"Jedzenie",title:"Lunch: pizza",place:"Concettina ai Tre Santi, Via Arena della Sanità 7",q:"Pizzeria Concettina ai Tre Santi, Via Arena della Sanità 7, Napoli",price:12,lat:40.857433,lng:14.252263,ac:"none",how:"🚶 10–12 min: MANN → Via Foria na wschód → w lewo Via Vergini → Via Arena della Sanità 7",gf:"Leopoldo Senza Glutine, Piazza Cavour 78 – 2 min od MANN (100% GF). Concettina NIE dla celiaka.",gfq:"Leopoldo Cafebar Senza Glutine, Piazza Cavour 78, Napoli"},
  {from:"15:00",to:"16:00",cat:"Zwiedzanie",title:"Katakumby San Gennaro (z przewodnikiem)",place:"Via Capodimonte 13",q:"Catacombe di San Gennaro, Via Capodimonte 13, Napoli",price:9,link:LINKS.catacombe,lat:40.865063,lng:14.247458,ac:"discount",acText:"ZNIŻKA – 9 € zamiast 13 €",how:"🚶 15 min pod górę lub 🚕 5 min. Kasa przy Bazylice Madre del Buon Consiglio",res:"TAK – 15:00",notes:"ZAMKNIĘTE W ŚRODY; tylko z przewodnikiem; spóźnieni nie wchodzą.",
   rating:"Nice to have",desc:"Wczesnochrześcijańskie podziemia na dwóch poziomach z freskami, m.in. najstarszym wizerunkiem San Gennaro."},
  {from:"16:00",to:"16:45",cat:"Spacer",title:"Rione Sanità – Palazzo dello Spagnolo",place:"Via Vergini 19",q:"Palazzo dello Spagnolo, Via Vergini 19, Napoli",price:0,lat:40.8570,lng:14.2530,ac:"none",how:"🚶 W dół do Rione Sanità"},
  {from:"17:00",to:"17:45",cat:"Zwiedzanie",title:"Duomo + kaplica San Gennaro",place:"Via Duomo 147",q:"Duomo di Napoli, Via Duomo 147",price:0,link:LINKS.duomo,lat:40.852398,lng:14.259069,ac:"none",how:"🚶 20 min: Via Vergini → Via Foria → Via Duomo na południe",notes:"Katedra 8:30–19:30, wstęp wolny; kaplica Skarbca do 18:00.",
   rating:"Średnie",desc:"Katedra z bogatą kaplicą patrona miasta, gdzie przechowywana jest jego krew."},
  {from:"17:50",to:"18:10",cat:"Transport",title:"Metro L1 Duomo → Toledo",place:"Stacja metra Toledo",q:"Stazione Toledo metropolitana Napoli",price:0,link:LINKS.anm,lat:40.8427,lng:14.2490,ac:"transport",acText:"W cenie – QR",how:"🚇 5 min do stacji DUOMO → kierunek PISCINOLA → TOLEDO (3 przystanki)",
   rating:"Nice to have",desc:"Stacja Toledo uchodzi za jedną z najpiękniejszych w Europie."},
  {from:"18:10",to:"19:00",cat:"Spacer",title:"Galleria Umberto I, Piazza del Plebiscito",place:"Galleria Umberto I",q:"Galleria Umberto I, Napoli",price:0,lat:40.8385,lng:14.2496,ac:"none",how:"🚶 10 min: Via Toledo → Galleria Umberto I → Gambrinus → Piazza del Plebiscito"},
  {from:"19:00",to:"20:00",cat:"Spacer",title:"Lungomare + Castel dell'Ovo nocą",place:"Castel dell'Ovo",q:"Castel dell'Ovo, Napoli",price:0,lat:40.8282,lng:14.2475,ac:"none",how:"🚶 15 min: Plebiscito → Via Cesario Console → Via Partenope → grobla do zamku",
   rating:"Nice to have",desc:"Nadmorska promenada z widokiem na Wezuwiusza i zamek na wysepce."},
  {from:"20:15",to:"21:45",cat:"Jedzenie",title:"Kolacja: owoce morza",place:"Borgo Marinari",q:"Borgo Marinari, Napoli",price:30,lat:40.8288,lng:14.2478,ac:"none",how:"🚶 2 min",res:"Zalecana",gf:"Gino Sorbillo Lievito Madre al Mare, Via Partenope 1 (dwa osobne piece)",gfq:"Gino Sorbillo Lievito Madre al Mare, Via Partenope 1, Napoli"},
  {from:"22:00",to:"22:30",cat:"Transport",title:"Powrót: metro Municipio → Duomo",place:"Stacja metra Municipio",q:"Stazione Municipio metropolitana Napoli",price:0,link:LINKS.anm,lat:40.8400,lng:14.2530,ac:"transport",acText:"W cenie (do północy)",how:"🚶 15 min do MUNICIPIO → 🚇 L1 kierunek GARIBALDI → DUOMO (2 przystanki) → 🚶 8–10 min",notes:"Sprawdź ostatnie metro; alternatywa taksówka."}
]},
{ id:"wt", short:"Wt", date:"2026-12-15", label:"Wt 15.12", title:"Paestum + Salerno (Luci d'Artista)",
  walk:"Wyjście 7:25. Via dei Tribunali na wschód → Castel Capuano → Via A. Poerio → Piazza Garibaldi → NAPOLI CENTRALE (perony naziemne Trenitalia, NIE podziemna stacja). 20–25 min.",
  artecard:"Dzień 3 (ostatni). Pociąg REGIONALE do Paestum w cenie (QR konduktorowi; Intercity NIE). Paestum – ZNIŻKA w kasie. Salerno → Napoli: kup zwykły bilet.",
  remember:"NOWY ROZKŁAD Trenitalia od 13.12 – sprawdź godziny 13–14.12. Z Salerno pociąg do NAPOLI CENTRALE (nie „Metropolitano”). Pełny teren Paestum do 15:00.",
  weather:"Prognoza (7.12, niepewna): ok. 11°C / 4°C, możliwy przelotny deszcz – muzeum jako schronienie.",
  guide:{ steps:"ok. 17–20 tys. kroków (12–14 km), płasko", wear:"Paestum to otwarty teren bez cienia i schronienia przed wiatrem – kurtka przeciwdeszczowa, czapka. Trawa i ścieżki po deszczu bywają błotniste – buty, które mogą się pobrudzić. Wieczorem w Salerno 4–6°C nad morzem – ciepła warstwa. Ładowarka/powerbank (cały dzień poza noclegiem).",
   sections:[
    ["Na co się nastawić","Dzień wyjazdowy: ok. 1 h 20 min pociągiem w jedną stronę. Rano spokój i przestrzeń – Paestum zimą bywa niemal puste, więc świątynie będziecie mieć prawie dla siebie. Wieczorem odwrotnie: Salerno pełne ludzi i świateł. Wracacie późno (ok. 22:00) – kolejny dzień jest luźny."],
    ["Paestum – historia","Miasto założyli Grecy z Sybaris ok. 600 r. p.n.e. jako Poseidonię (miasto Posejdona). Potem zajęli je Lukanowie, a od 273 r. p.n.e. Rzymianie (Paestum). W średniowieczu malaria i bagna wyludniły okolicę – i to paradoksalnie uratowało świątynie: nikt nie rozbierał ich na budulec. „Odkryto” je ponownie w XVIII w. i zachwyciły Goethego, a Piranesi je rysował. To jedne z najlepiej zachowanych świątyń greckich na świecie – lepiej niż wiele w samej Grecji."],
    ["Paestum – co oglądać","1) Świątynia Hery I (tzw. Bazylika, ok. 550 p.n.e.) – najstarsza, z charakterystycznie „spuchniętymi” kolumnami; 2) Świątynia Neptuna (ok. 460 p.n.e., w rzeczywistości także Hery) – niemal kompletna, monumentalna, dorycka; 3) Świątynia Ateny na północy. Między nimi forum rzymskie, amfiteatr przecięty współczesną drogą i mury miejskie (4,7 km). W muzeum KONIECZNIE „Grób Nurka” (ok. 480 p.n.e.) – jedyne zachowane greckie malowidło figuralne z epoki klasycznej: młody człowiek skaczący do wody jako metafora przejścia do zaświatów. Pełny teren tylko do 15:00 (od 14.11 brama Porta Cerere zamknięta od 16:00)."],
    ["Mozzarella di bufala","Okolica Paestum to serce produkcji mozzarelli z mleka bawolego (DOP). Bawoły sprowadzono tu prawdopodobnie w średniowieczu, gdy teren był bagnisty. Świeża mozzarella z dnia produkcji smakuje zupełnie inaczej niż ta w Polsce – jeśli będzie okazja, spróbujcie w caseificio."],
    ["Salerno i Luci d'Artista","Salerno było siedzibą Szkoły Medycznej (Schola Medica Salernitana) – najstarszej szkoły medycznej średniowiecznej Europy. Katedra San Matteo (XI w., Normanowie) kryje relikwie św. Mateusza Ewangelisty – zejdźcie do krypty, jest przepiękna. Luci d'Artista (od 2006) to świąteczne iluminacje zaprojektowane przez artystów – w tym roku XXI edycja: 31 instalacji i 4 videomappingi. Najładniejsze: Villa Comunale (bajki), Lungomare Trieste i Piazza della Libertà nad morzem."],
    ["Na co uważać","Nowy rozkład Trenitalia od 13.12 – godziny sprawdźcie dzień wcześniej. Do Paestum tylko pociągi REGIONALE (Intercity nie jest objęty Artecard). Bilet papierowy skasujcie przed wejściem do pociągu. Z Salerno wsiadajcie do pociągu z celem NAPOLI CENTRALE, nie „Metropolitano” (jedzie do S. Giovanni Barra). Przy złej pogodzie muzeum w Paestum jest świetnym schronieniem."],
    ["🌾 Dla celiaka","W Paestum nie znaleźliśmy w pełni pewnego, sprawdzonego miejsca blisko świątyń – najbezpieczniej zabrać prowiant GF kupiony w poniedziałek w Leopoldo Senza Glutine (pizzette, panini, słodkie). Opcja na miejscu (z ostrożnością): Oasi Ristorante Pizzeria (Via Magna Graecia 816, menu GF). Kolacja w Salerno: Salerno Centro Pizzeria Gourmet (Via Roma 212/214, pizza i fritto GF) – zadzwońcie wcześniej (339 629 6555). Spróbujcie mozzarelli di bufala – jest naturalnie bezglutenowa."]
   ]},
  items:[
  {from:"07:00",to:"07:20",cat:"Jedzenie",title:"Szybkie śniadanie",place:"Okolica noclegu",q:HOME.q,price:4,lat:40.8522,lng:14.2588,ac:"none",how:"–"},
  {from:"07:55",to:"09:13",cat:"Transport",title:"Pociąg REGIONALE Napoli Centrale → Paestum",place:"Napoli Centrale",q:"Stazione di Napoli Centrale",price:0,link:LINKS.trenitalia,lat:40.8530,lng:14.2720,ac:"transport",acText:"W cenie – tylko Regionale",how:"🚶 20–25 min do dworca. 🚆 REGIONALE kierunek Salerno / Agropoli / Sapri – na tablicy „Partenze” sprawdź postój PAESTUM.",notes:"Godzina DO POTWIERDZENIA (nowy rozkład); zapasowy ok. 8:55 → 10:10. Normalnie 7,60 €."},
  {from:"09:15",to:"09:30",cat:"Spacer",title:"Dojście do parku",place:"Porta Sirena",q:"Porta Sirena, Paestum",price:0,lat:40.4200,lng:15.0035,ac:"none",how:"🚶 800 m: Via della Stazione → Porta Sirena → Via Magna Grecia."},
  {from:"09:30",to:"15:00",cat:"Zwiedzanie",title:"Paestum: świątynie Hery, Neptuna, Ateny + Muzeum",place:"Parco Archeologico di Paestum, Via Magna Grecia 919",q:"Parco Archeologico di Paestum, Via Magna Grecia 919, Capaccio Paestum",price:5,link:LINKS.paestum,lat:40.419483,lng:15.005652,ac:"discount",acText:"ZNIŻKA w kasie (QR)",how:"🚶 Kasa: Museo, Via Magna Grecia 919 – świątynie po drugiej stronie ulicy",res:"NIE kupuj online",notes:"Intero 10 € (gru–lut), obejmuje muzeum; PEŁNE zwiedzanie terenu do 15:00.",
   rating:"Must have",desc:"Trzy greckie świątynie z VI–V w. p.n.e. i fresk „Grób Nurka”."},
  {from:"12:30",to:"13:30",cat:"Jedzenie",title:"Lunch (+ mozzarella di bufala!)",place:"Paestum",q:"Via Magna Grecia, Capaccio Paestum",price:15,lat:40.4215,lng:15.0070,ac:"none",how:"🚶 Okolice Via Magna Grecia",gf:"Najpewniej: prowiant GF z Leopoldo; na miejscu z ostrożnością Oasi Ristorante Pizzeria",gfq:"Oasi Ristorante Pizzeria, Via Magna Graecia 816, Paestum"},
  {from:"15:23",to:"16:00",cat:"Transport",title:"Pociąg REGIONALE Paestum → Salerno",place:"Stacja Paestum",q:"Stazione di Paestum",price:0,link:LINKS.trenitalia,lat:40.4183,lng:15.0050,ac:"transport",acText:"W cenie (QR)",how:"🚶 10–15 min do stacji. 🚆 REGIONALE → wysiadka SALERNO (35–40 min)",notes:"Źródła podają 15:23 lub 16:23 – sprawdź w aplikacji."},
  {from:"16:00",to:"17:00",cat:"Spacer",title:"Salerno: Duomo San Matteo, Via dei Mercanti",place:"Duomo di Salerno",q:"Duomo di Salerno, Piazza Alfano I",price:0,lat:40.6810,lng:14.7600,ac:"none",how:"🚶 10–15 min: stacja → Corso Vittorio Emanuele → Via dei Mercanti → Duomo"},
  {from:"17:00",to:"19:30",cat:"Spacer",title:"Luci d'Artista – iluminacje",place:"Villa Comunale, Lungomare Trieste, Piazza della Libertà",q:"Villa Comunale di Salerno",price:0,link:LINKS.luci,lat:40.6790,lng:14.7560,ac:"none",how:"🚶 Duomo → Villa Comunale → Lungomare Trieste → Piazza della Libertà (2–3 km)",notes:"7.11.2026–24.01.2027, wstęp wolny.",
   rating:"Nice to have",desc:"Świąteczne iluminacje Salerno – instalacje świetlne w parku, na ulicach i nad morzem."},
  {from:"19:30",to:"20:45",cat:"Jedzenie",title:"Kolacja",place:"Centrum Salerno",q:"Corso Vittorio Emanuele, Salerno",price:25,lat:40.6775,lng:14.7590,ac:"none",how:"🚶 Pieszo",gf:"Salerno Centro Pizzeria Gourmet, Via Roma 212/214 – zadzwoń wcześniej",gfq:"Salerno Centro Pizzeria Gourmet, Via Roma 212, Salerno"},
  {from:"21:00",to:"22:00",cat:"Transport",title:"Pociąg Salerno → Napoli Centrale",place:"Stacja Salerno",q:"Stazione di Salerno",price:4,link:LINKS.trenitalia,lat:40.6750,lng:14.7720,ac:"out",acText:"Kup zwykły bilet",how:"🚆 REGIONALE do NAPOLI CENTRALE (NIE „Metropolitano”). Potem 🚶 20–25 min lub 🚕.",notes:"Pociągi co ok. 15 min, ostatnie ok. 22:30."}
]},
{ id:"sr", short:"Śr", date:"2026-12-16", label:"Śr 16.12", title:"Spokojny poranek i wylot",
  walk:"Wszystko pieszo 5–10 min. Bagaż zostaw w noclegu. Na lotnisko taksówką albo Alibusem z Piazza Garibaldi.",
  artecard:"Karta NIEWAŻNA. Alibus nie jest objęty kartą (5 €, płatność kartą u kierowcy).",
  remember:"Najpóźniej 14:45 wyjazd na lotnisko.",
  weather:"Prognoza (7.12, niepewna): ok. 11°C / 4°C, częściowe zachmurzenie.",
  guide:{ steps:"ok. 6–9 tys. kroków", wear:"Ubranie na podróż, wygodne buty. Bagaż podręczny Wizz Air – sprawdźcie wymiary i płyny (limoncello, babà w syropie – max 100 ml w podręcznym!).",
   sections:[
    ["Na co się nastawić","Luźny dzień na pożegnanie z miastem: jedno arcydzieło (Caravaggio), kawa, zakupy pamiątek i ostatnia pizza. Pilnujcie tylko godziny 14:45 – wyjazd na lotnisko."],
    ["Pio Monte della Misericordia","Instytucja dobroczynna założona w 1602 r. przez siedmiu młodych neapolitańskich arystokratów – działa do dziś. W ołtarzu kaplicy wisi „Siedem uczynków miłosierdzia” Caravaggia (1607) – w miejscu, dla którego powstał. Caravaggio przybył do Neapolu, uciekając z Rzymu po zabójstwie; w jednym obrazie zmieścił wszystkie siedem uczynków jako scenę z neapolitańskiej uliczki. Na piętrze galeria barokowych mistrzów. Telefonu można używać tylko jako audioprzewodnika."],
    ["Zakupy na koniec","San Gregorio Armeno – figurki do szopki (ręcznie malowana terakota), „cornicello” (czerwony róg na szczęście). Kawa, makaron z Gragnano, pomidory San Marzano – w supermarkecie taniej niż w sklepach turystycznych. Pamiętajcie o limitach płynów."],
    ["Na co uważać","Bagaż zostawcie w noclegu (uzgodnijcie wcześniej). Taksówka na lotnisko: ustalcie cenę przed wejściem. Alibus płatny kartą u kierowcy, Artecard nie działa."],
    ["🌾 Dla celiaka","Ostatnie słodkości GF na drogę: Leopoldo Senza Glutine (Piazza Cavour 78, 10 min pieszo). Lunch: Antonio Sorbillo (Via dei Tribunali 38) lub Vesi; albo Bellillo (Via Depretis 124, AIC, czynne codziennie od 12:00) – po drodze w stronę portu. Na lotnisko zabierzcie przekąski GF."]
   ]},
  items:[
  {from:"09:00",to:"09:45",cat:"Logistyka",title:"Śniadanie, wymeldowanie, bagaż",place:"Nocleg",q:HOME.q,price:5,lat:40.8522,lng:14.2588,ac:"none",how:"–"},
  {from:"10:00",to:"11:00",cat:"Zwiedzanie",title:"OPCJA: Pio Monte della Misericordia (Caravaggio)",place:"Via dei Tribunali 253",q:"Pio Monte della Misericordia, Via dei Tribunali 253, Napoli",price:10,link:LINKS.piomonte,lat:40.85196,lng:14.260359,ac:"none",how:"🚶 3–5 min: Via dei Tribunali na wschód (naprzeciw Piazza Riario Sforza)",notes:"10 €; Pn–Sb 10:00–18:00. Bez zdjęć.",
   rating:"Nice to have",desc:"Caravaggio „Siedem uczynków miłosierdzia” w ołtarzu, dla którego powstał w 1607 r."},
  {from:"11:00",to:"12:30",cat:"Spacer",title:"Kawa, sfogliatella, pamiątki",place:"San Gregorio Armeno",q:"Via San Gregorio Armeno, Napoli",price:5,lat:40.8505,lng:14.2577,ac:"none",how:"🚶 Via dei Tribunali → San Gregorio Armeno",gf:"Sfogliatella GF: Leopoldo Senza Glutine (Piazza Cavour 78)",gfq:"Leopoldo Cafebar Senza Glutine, Piazza Cavour 78, Napoli"},
  {from:"12:30",to:"13:45",cat:"Jedzenie",title:"Lunch: pizza",place:"Di Matteo, Via dei Tribunali 94",q:"Pizzeria Di Matteo, Via dei Tribunali 94, Napoli",price:12,lat:40.8517,lng:14.2580,ac:"none",how:"🚶 Pieszo",gf:"Antonio Sorbillo (Via dei Tribunali 38) lub Vesi",gfq:"Pizzeria Antonio Sorbillo, Via dei Tribunali 38, Napoli"},
  {from:"14:45",to:"15:20",cat:"Transport",title:"Wyjazd na lotnisko",place:"Lotnisko NAP",q:"Aeroporto Internazionale di Napoli Capodichino",price:12.5,link:LINKS.anm,lat:40.8860,lng:14.2908,ac:"out",acText:"Poza kartą",how:"🚕 Taksówka (20–30 min) LUB 🚌 20–25 min pieszo do Piazza Garibaldi → ALIBUS (5 €)"},
  {from:"17:25",to:"19:45",cat:"Lot",title:"Lot Wizz Air W4 1458 NAP → WAW",place:"Lotnisko NAP",q:"Aeroporto Internazionale di Napoli Capodichino",lat:40.8860,lng:14.2908,ac:"out",acText:"Poza kartą",how:"–",res:"Kupione"}
]}];

// ===== Bez glutenu – sprawdzone miejsca dla celiaka =====
// lvl: "100" = lokal w 100% bezglutenowy; "ded" = osobny piec/laboratorium GF; "opt" = opcje GF, wymaga ostrożności
const GF_INTRO = [
 "Lista powstała na podstawie: Find Me Gluten Free (oceny bezpieczeństwa od celiaków), GlutenZero.it (recenzje z oceną „glutenscienza”), Celiaquita, Nutrixe, oficjalnych stron lokali i stowarzyszenia AIC. Stan na 07.12.2026.",
 "Kolejność według bezpieczeństwa: najpierw lokale w 100% bezglutenowe, potem pizzerie z osobnym piecem/laboratorium, na końcu miejsca z opcjami GF (wymagają rozmowy z obsługą).",
 "Zawsze mówcie wprost: „Sono celiaco/celiaca” (jestem celiakiem/celiaczką) – w Italii to słowo zna każdy kelner. Naklejka „AIC – Alimentazione Fuori Casa” na drzwiach oznacza lokal przeszkolony przez Włoskie Stowarzyszenie Celiakii."
];
const GF = [
 {id:"zzg",lvl:"100",n:"Zero Zero Grano",t:"Restauracja",a:"Via Carlo de Cesare 40 (Quartieri Spagnoli, przy Piazzetta Sant'Anna di Palazzo)",q:"Zero Zero Grano, Via Carlo de Cesare 40, Napoli",lat:40.837536,lng:14.246931,
  d:"Najczęściej polecana restauracja dla celiaków w Neapolu: od 2016 r. cała kuchnia bez glutenu (i laktozy) – do lokalu nie wchodzi mąka pszenna, żytnia ani jęczmienna. Domowy chleb, makaron i desery, kuchnia neapolitańska: parmigiana, fritto (arancini, crocchè), paccheri, polpette. Mała sala – rezerwacja konieczna.",
  h:"Pn zamknięte; Wt–Sb ok. 13:00–15:00 i 20:00–22:30; Nd 13:00–15:30 (godziny różnią się w źródłach – potwierdź telefonicznie)",tel:"081 060 6698",when:"Sb kolacja (5 min od muralu Maradony)",src:"Find Me Gluten Free: „dedicated GF”; Nutrixe: kuchnia w 100% dedykowana; TripAdvisor 4,5/5"},
 {id:"leo",lvl:"100",n:"Leopoldo Cafebar – Senza Glutine",t:"Cukiernia / bar / rosticceria",a:"Piazza Cavour 78/79 (róg Via Costantinopoli) – naprzeciw MANN",q:"Leopoldo Cafebar Senza Glutine, Piazza Cavour 78, Napoli",lat:40.853207,lng:14.251673,
  d:"Kultowe miejsce dla celiaków: cały lokal bezglutenowy, z osobnym laboratorium na piętrze. Wszystkie klasyki neapolitańskiej cukierni w wersji GF: sfogliatella riccia i frolla, babà, pastiera, zeppole, graffa, a do tego słone: pizzette, crocchè, panini, taralli. Idealne na śniadanie, lunch po MANN i prowiant na wycieczki.",
  h:"Pn–Czw 6:30–21:30, Pt–Nd 6:30–22:30 (wg strony Leopoldo)",tel:"081 010 8582",when:"Sb śniadanie, Pn lunch (2 min od MANN), prowiant na Wt",src:"Find Me Gluten Free: „cały lokal GF”; mangiaresenzaglutine.it: osobne laboratorium; strona leopoldoinfante.it",
  warn:"Obsługa bywa oceniana różnie – jakość produktów chwalona."},
 {id:"infante",lvl:"100",n:"Casa Infante Zero Glutine",t:"Cukiernia / piekarnia",a:"Largo Antignano 20, Vomero",q:"Casa Infante Zero Glutine, Largo Antignano 20, Napoli",lat:40.847622,lng:14.228005,
  d:"Bezglutenowy punkt historycznej cukierni Casa Infante (od 1940) – linia „Zero Glutine” z dedykowanego laboratorium: słodkie i słone wypieki, mała pizza, ciasta. Spokojna, ładna część Vomero.",
  h:"Sprawdź w Google Maps",tel:"081 1953 4637",when:"Sb – opcjonalnie przed Sant'Elmo (ok. 15 min pieszo od Piazza Fuga)",src:"Find Me Gluten Free: „dedicated GF”; howtoglutenfree.com"},
 {id:"antonio",lvl:"ded",n:"Pizzeria Antonio Sorbillo",t:"Pizzeria",a:"Via dei Tribunali 38 (Centro Storico, 3 min od noclegu)",q:"Pizzeria Antonio Sorbillo, Via dei Tribunali 38, Napoli",lat:40.8506,lng:14.2551,
  d:"Każda pizza z menu może być bez glutenu (i bez laktozy). Celiacy na Find Me Gluten Free zgłaszają osobny piec do pizzy GF i przeszkoloną obsługę. Prawdziwa pizza neapolitańska w samym sercu Via dei Tribunali.",
  h:"Codziennie od ok. 11:30",tel:"081 033 1009",when:"Sb obiad, Śr lunch, wieczory w centrum",src:"Find Me Gluten Free (18 ocen bezpieczeństwa, 6× „osobny piec GF”); strona pizzeriasorbilloantonio.it",
  warn:"UWAGA: na tej samej ulicy jest kilka różnych „Sorbillo” (m.in. Gino Sorbillo pod nr 32). Celiacy ostrzegają – idźcie do Antonio Sorbillo pod nr 38."},
 {id:"vesi",lvl:"ded",n:"Vesi – pizzeria per celiaci",t:"Pizzeria",a:"Piazzetta Miraglia (przy Via dei Tribunali), Centro Storico",q:"Pizzeria Vesi senza glutine, Piazzetta Miraglia, Napoli",lat:40.8503,lng:14.2519,
  d:"Rodzina Vesi otworzyła osobny lokal tylko do przygotowania pizzy bez glutenu – po drugiej stronie placyku od pizzerii historycznej: osobne stoły, piec i pizzaiolo. Zamawiacie siedząc w pizzerii, pizza GF przychodzi z lokalu dedykowanego. Wpisana do AIC. Jest też fritto i piwo GF.",
  h:"Codziennie, do późna",tel:"081 299995",when:"Pt wieczór / Nd kolacja / Śr lunch",src:"GlutenZero (luty 2026, AIC, glutenscienza 4/5); Luciano Pignataro Wine Blog",
  warn:"Dopłata ok. 3 € za wersję GF; opinie o smaku mieszane, jeden celiak zgłosił objawy – mówcie wyraźnie „celiaco”."},
 {id:"veraci",lvl:"ded",n:"Pizzaioli Veraci Toledo",t:"Pizzeria",a:"Vico Tre Re a Toledo 1 (róg Via Toledo, Quartieri Spagnoli)",q:"Pizzaioli Veraci, Vico Tre Re a Toledo 1, Napoli",lat:40.84037,lng:14.248488,
  d:"Jedna z najwyżej ocenianych pizz GF w mieście (celiacy piszą: „najlepsza pizza bez glutenu w życiu”). Pizzeria deklaruje osobny piec i osobny blat dla GF; w lokalu jest wydzielone laboratorium na dolnym poziomie. W menu GF: pizza, pizza fritta, calzone, fritti, a nawet makaron.",
  h:"Codziennie 12:00–16:00 i 18:00–23:30",tel:"081 020 9641",when:"Sb wieczór (blisko muralu Maradony) lub Pn wieczór",src:"Find Me Gluten Free (34 oceny bezpieczeństwa); strona pizzaioliveraci.it; GlutenZero",
  warn:"Nie jest na liście AIC – powiedzcie o celiakii przy zamówieniu."},
 {id:"marem",lvl:"ded",n:"Gino Sorbillo Lievito Madre al Mare",t:"Pizzeria",a:"Via Partenope 1 (nabrzeże, róg Piazza Vittoria)",q:"Gino Sorbillo Lievito Madre al Mare, Via Partenope 1, Napoli",lat:40.8316,lng:14.241766,
  d:"Nadmorski lokal Gino Sorbillo z pizzą GF na zakwasie – celiacy zgłaszają dwa osobne piece, wyraźnie oznaczane talerze i nawet calzone GF. Wielkie pizze, widok na zatokę.",
  h:"Codziennie 12:00–24:00",tel:"081 1933 1280",when:"Pn kolacja (5 min od Castel dell'Ovo)",src:"Find Me Gluten Free; GlutenZero (7,5/10); Celiaquita",
  warn:"Poza pizzą wybór GF jest mały."},
 {id:"bellillo",lvl:"ded",n:"Bellillo – A Taste of Napoli",t:"Pizzeria / restauracja",a:"Via Agostino Depretis 114/124 (przy Piazza Municipio)",q:"Bellillo A Taste of Napoli, Via Agostino Depretis 124, Napoli",lat:40.840508,lng:14.253759,
  d:"Wpisana do AIC, z osobnym menu GF: pizza, makaron (własny GF), arancini, tiramisù, piwo. Celiacy zgłaszają osobny piec i frytownicę GF.",
  h:"Codziennie 12:00–24:00",tel:"081 1889 3799",when:"Nd kolacja lub Śr lunch (w drodze do portu/centrum)",src:"GlutenZero (sierpień 2025, AIC); Find Me Gluten Free (12 ocen bezpieczeństwa)",
  warn:"Pizza GF wyraźnie droższa (ok. 11,50 € vs 6,90 €)."},
 {id:"grom",lvl:"opt",n:"GROM – gelato",t:"Lodziarnia",a:"Via Toledo 206",q:"GROM gelato, Via Toledo 206, Napoli",lat:40.8395,lng:14.2490,
  d:"Wszystkie lody bez glutenu, są też wafelki GF. Bezpieczna przekąska na Via Toledo.",
  h:"Codziennie",when:"Sb lub Pn wieczór na Via Toledo",src:"Find Me Gluten Free (44 oceny bezpieczeństwa)"},
 {id:"suisse",lvl:"opt",n:"Ristorante Suisse (Pompeje)",t:"Restauracja przy wykopaliskach",a:"Piazza Esedra 10/13, Pompei – przy wejściu dla Artecard",q:"Ristorante Suisse, Piazza Esedra 10, Pompei",lat:40.7483,lng:14.4862,
  d:"Najwygodniejsza opcja na lunch przed Pompejami – dosłownie przy bramie. Menu GF: pizza, makaron, lasagne, desery. Celiacy opisują jako „pyszne i bezpieczne”.",
  h:"Codziennie",when:"Nd lunch",src:"Find Me Gluten Free (4 oceny bezpieczeństwa)"},
 {id:"alleria",lvl:"ded",n:"Alleria Pizzeria Newpolitana (Pompeje)",t:"Pizzeria",a:"Via Sacra 23–27, Pompei (centrum miasta)",q:"Alleria Pizzeria Newpolitana, Via Sacra 25, Pompei",lat:40.7487,lng:14.4985,
  d:"Najwyżej oceniana pizza GF w Pompejach, z wydzieloną przestrzenią do przygotowania GF. Pizza, calzone, makaron, piwo GF.",
  h:"Od 12:00",when:"Nd – jeśli lunch po Pompejach (ok. 15 min pieszo od Piazza Esedra)",src:"Find Me Gluten Free (24 oceny bezpieczeństwa); noiconlevaligie.com"},
 {id:"peppino",lvl:"opt",n:"Osteria da Peppino – La Dispensa dell'Oste (Pompeje)",t:"Osteria",a:"Via Duca d'Aosta 39, Pompei",q:"La Dispensa dell'Oste Osteria da Peppino, Via Duca d'Aosta 39, Pompei",lat:40.74792,lng:14.502045,
  d:"Wpisana do AIC; prawie całe menu (z domowym makaronem i chlebem) dostępne bez glutenu. Ok. 1,2 km od wykopalisk.",
  h:"Codziennie 12:00–15:30 i 18:00–23:30",tel:"081 850 4821",when:"Alternatywa w Pompejach",src:"GlutenZero (AIC, 8/10)"},
 {id:"oasi",lvl:"opt",n:"Oasi Ristorante Pizzeria (Paestum)",t:"Pizzeria / restauracja",a:"Via Magna Graecia 816, Paestum – przy strefie archeologicznej",q:"Oasi Ristorante Pizzeria, Via Magna Graecia 816, Paestum",lat:40.4235,lng:15.0055,
  d:"Menu z opcjami GF: pizza, makaron, desery, piwo. W Paestum nie znaleźliśmy lokalu w pełni pewnego – to najlepsza dostępna opcja przy świątyniach.",
  h:"Sprawdź w Google Maps (zimą godziny bywają skrócone)",when:"Wt lunch – z ostrożnością",src:"Find Me Gluten Free (2 oceny bezpieczeństwa)",
  warn:"Mało zweryfikowanych opinii – najpewniej zabrać prowiant z Leopoldo."},
 {id:"salerno",lvl:"opt",n:"Salerno Centro Pizzeria Gourmet",t:"Pizzeria",a:"Via Roma 212/214, Salerno (centro storico)",q:"Salerno Centro Pizzeria Gourmet, Via Roma 212, Salerno",lat:40.6788,lng:14.7575,
  d:"Pizza i fritto bez glutenu, personel zna procedury przeciw zanieczyszczeniu krzyżowemu. Blisko trasy Luci d'Artista.",
  h:"Wieczorem – zadzwoń",tel:"339 629 6555",when:"Wt kolacja",src:"Celiaquita (lista Salerno); celiachiaitalia.com",
  warn:"Mniej niezależnych opinii niż w Neapolu – zadzwońcie wcześniej i potwierdźcie."}
];
const GF_AVOID = [
 ["Sfogliate e Sfogliatelle (San Gregorio Armeno 24)","Niektóre serwisy błędnie podają ją jako „bezglutenową”. Według składu na stronie lokalu wszystkie wypieki są z mąki pszennej. NIE dla celiaka."],
 ["Concettina ai Tre Santi (Sanità)","Jeden wspólny piec; w recenzjach celiaków z 2025 r.: „nie robią już bez glutenu”. Zamiast tego Leopoldo Senza Glutine przy MANN."],
 ["Gino Sorbillo, Via dei Tribunali 32","Inny lokal niż Antonio Sorbillo pod nr 38 – celiacy ostrzegają przed myleniem."],
 ["Klasyczne cukiernie (Scaturchio, Gambrinus, Mary) i friggitorie","Sfogliatelle, babà, cuoppo, pizza fritta – wszystko z mąki pszennej, a olej wspólny. Słodkości tylko w Leopoldo Senza Glutine / Casa Infante Zero Glutine."]
];
const GF_TIPS = [
 "Przydatne zwroty: „Sono celiaco/celiaca” – jestem celiakiem/celiaczką; „Senza glutine, per favore” – bez glutenu, proszę; „Forno separato?” – osobny piec?; „Friggitrice separata?” – osobna frytkownica?; „Contaminazione” – zanieczyszczenie.",
 "Naturalnie bezpieczne zwykle są: mozzarella di bufala, grillowana ryba/mięso, caprese, warzywa – ale zawsze pytajcie o mąkę w sosie i wspólny olej.",
 "Fritto (arancini, crocchè, frytki) jest bezpieczne tylko z osobnej frytkownicy – pytajcie wprost.",
 "Apteki (farmacia) i supermarkety mają działy „senza glutine” – na wypadek potrzeby szybkiej przekąski.",
 "Aplikacje: AIC Mobile (oficjalna lista lokali AIC) i Find Me Gluten Free (recenzje celiaków)."
];

const TODO = [
 {id:"ac",t:"Campania Artecard 3 giorni ×2",d:"1–2 dni przed wyjazdem · 41 €/os. · 2 osobne konta e-mail",l:LINKS.artecard},
 {id:"ves",t:"Wezuwiusz – Gran Cono, Nd 13.12, 10:00",d:"Kup 10–11.12 po prognozie · 11,68 € · bez zwrotu",l:LINKS.vesuvio},
 {id:"san",t:"Cappella Sansevero, Pn 14.12, 10:00",d:"12 € · bez zwrotu",l:LINKS.sansevero},
 {id:"cat",t:"Katakumby San Gennaro, Pn 14.12, 15:00",d:"Po MANN! 9 € z Artecard (lub w kasie z QR)",l:LINKS.catacombe},
 {id:"zzg",t:"🌾 Rezerwacja Zero Zero Grano – Sb 12.12 kolacja",d:"Tel. 081 060 6698 (100% bez glutenu, mała sala)",l:"tel:+390810606698"},
 {id:"tr",t:"Sprawdź godziny pociągów na 15.12",d:"13–14.12, nowy rozkład Trenitalia",l:LINKS.trenitalia},
 {id:"eav",t:"Sprawdź Circumvesuvianę na niedzielę",d:"Pociąg 7:30 z Porta Nolana",l:LINKS.eavLive},
 {id:"wx",t:"Sprawdź wiatr na Wezuwiuszu",d:"Sobota wieczór i niedziela rano",l:"https://www.google.com/search?q=meteo+vesuvio"}
];

const ARTECARD = [
 ["Zakup","2 karty Campania 3 giorni (41 €/os.) w aplikacji >artecard lub na stronie. Każda na OSOBNE konto e-mail i telefon. Zapisz numery kart."],
 ["Aktywacja","Nd 13.12 ok. 7:25 przed bramką Porta Nolana: „ATTIVA” → skan QR transportowego. Ważna Nd, Pn, Wt – każdy dzień do północy."],
 ["Muzea","QR muzealny w kasie. DARMOWE są 2 pierwsze miejsca: Pompeje (Nd), MANN (Pn). Dalej zniżki: katakumby (9 €), Paestum."],
 ["Transport","Metro, funikulary, Circumvesuviana, pociągi REGIONALE (nie Intercity). Poza kartą: Alibus, autobus 808, promy."],
 ["Gdy nie działa","Bramka nie czyta → pokaż aplikację obsłudze („non funziona”). Aplikacja nie działa → kasjer może wpisać numer karty."],
 ["Sobota","Karta NIEAKTYWNA – nie skanuj jej nigdzie!"]
];

// ===== Lokalne smaki – check-in =====
const FOOD = [
 { id:"dania", icon:"🍝", name:"Dania obiadowe", items:[
  {id:"margherita",n:"Pizza margherita",d:"Neapolitańska klasyka z miękkim, „lamparcim” brzegiem.",w:"Da Michele, Sorbillo, Di Matteo, Concettina ai Tre Santi",q:"L'Antica Pizzeria da Michele, Napoli"},
  {id:"pizzafritta",n:"Pizza fritta",d:"Smażony pieróg z ricottą, ciccioli i pomidorem.",w:"Zia Esterina Sorbillo (Via dei Tribunali)",q:"Antica Pizza Fritta da Zia Esterina Sorbillo, Napoli"},
  {id:"portafoglio",n:"Pizza a portafoglio",d:"Mała pizza złożona na cztery „jak portfel”, jedzona na ulicy.",w:"Di Matteo, okienka na Via dei Tribunali",q:"Pizzeria Di Matteo, Via dei Tribunali 94, Napoli"},
  {id:"frittatina",n:"Frittatina di pasta",d:"Smażony krążek z makaronu, beszamelu, groszku i szynki.",w:"Di Matteo, friggitorie",q:"Pizzeria Di Matteo, Via dei Tribunali 94, Napoli"},
  {id:"cuoppo",n:"Cuoppo fritto",d:"Rożek z papieru pełen smażonych przysmaków.",w:"Friggitorie w Centro Storico",q:"friggitoria Napoli centro storico"},
  {id:"ragu",n:"Ragù napoletano",d:"Sos z mięsa duszonego wiele godzin.",w:"Tandem (Via Paladino)",q:"Tandem Ragù, Via Giovanni Paladino 51, Napoli"},
  {id:"genovese",n:"Pasta alla genovese",d:"Makaron z wołowiną i cebulą duszoną na słodko.",w:"Tradycyjne trattorie",q:"trattoria genovese Napoli"},
  {id:"vongole",n:"Spaghetti alle vongole",d:"Makaron z małżami, czosnkiem i natką.",w:"Borgo Marinari, Lungomare",q:"Borgo Marinari, Napoli"},
  {id:"pastapatate",n:"Pasta e patate con provola",d:"Kremowy makaron z ziemniakami i wędzonym serem.",w:"Trattoria da Nennella",q:"Trattoria da Nennella, Napoli"},
  {id:"parmigiana",n:"Parmigiana di melanzane",d:"Zapiekane bakłażany z pomidorami i mozzarellą.",w:"Trattorie, Zero Zero Grano (GF)",q:"Zero Zero Grano, Via Carlo de Cesare 40, Napoli"},
  {id:"polpo",n:"Polpo alla luciana",d:"Ośmiornica duszona w pomidorach z oliwkami i kaparami.",w:"Borgo Marinari",q:"Borgo Marinari, Napoli"},
  {id:"mozzarella",n:"Mozzarella di bufala (świeża)",d:"Z mleka bawolicy – w Paestum jesteście w sercu jej produkcji.",w:"Caseifici w okolicy Paestum",q:"caseificio mozzarella di bufala Paestum"},
  {id:"friarielli",n:"Salsiccia e friarielli",d:"Kiełbaska z gorzkawymi pędami brokułu.",w:"Pizzerie, panini",q:"salsiccia e friarielli Napoli"}
 ]},
 { id:"desery", icon:"🧁", name:"Desery", items:[
  {id:"sfogliatella",n:"Sfogliatella riccia",d:"Chrupiąca muszelka z ciasta warstwowego z ricottą.",w:"Scaturchio, Sfogliatella Mary; GF: Leopoldo Senza Glutine",q:"Sfogliatella Mary, Galleria Umberto I, Napoli"},
  {id:"frolla",n:"Sfogliatella frolla",d:"Miękka wersja z kruchego ciasta.",w:"Te same cukiernie",q:"Pasticceria Scaturchio, Napoli"},
  {id:"baba",n:"Babà al rum",d:"Drożdżowe ciastko nasączone rumem.",w:"Scaturchio, Gambrinus; GF: Leopoldo",q:"Gran Caffè Gambrinus, Napoli"},
  {id:"ministeriale",n:"Ministeriale",d:"Czekoladowy medalion z kremem likierowym.",w:"Scaturchio",q:"Pasticceria Scaturchio, Piazza San Domenico Maggiore 19, Napoli"},
  {id:"struffoli",n:"Struffoli",d:"Świąteczne kuleczki w miodzie – tylko w grudniu!",w:"Każda cukiernia w grudniu",q:"pasticceria struffoli Napoli"},
  {id:"roccoco",n:"Roccocò i mostaccioli",d:"Świąteczne ciastka z migdałami i przyprawami.",w:"Cukiernie, Gay-Odin",q:"pasticceria roccocò Napoli"},
  {id:"fiocco",n:"Fiocco di neve",d:"Bułeczka z kremem z ricotty – kultowa w Sanità.",w:"Pasticceria Poppella",q:"Pasticceria Poppella, Via Arena della Sanità, Napoli"},
  {id:"pastiera",n:"Pastiera",d:"Tarta z ricottą, pszenicą i wodą z kwiatu pomarańczy.",w:"Cukiernie; GF: Leopoldo",q:"pastiera Napoli pasticceria"},
  {id:"zeppola",n:"Graffa",d:"Neapolitański pączek z ziemniaczanego ciasta.",w:"Bary i cukiernie",q:"graffa napoletana Napoli"},
  {id:"delizia",n:"Delizia al limone",d:"Biszkoptowa kopułka z kremem cytrynowym.",w:"Cukiernie",q:"delizia al limone pasticceria Napoli"},
  {id:"caprese",n:"Torta caprese",d:"Ciasto czekoladowo-migdałowe z Capri (naturalnie bez mąki pszennej – pytaj o GF).",w:"Cukiernie",q:"torta caprese Napoli"},
  {id:"cioccolata",n:"Czekolada Gay-Odin",d:"Historyczna manufaktura czekolady.",w:"Gay-Odin",q:"Gay-Odin, Napoli"}
 ]},
 { id:"sklep", icon:"🛒", name:"Produkty ze sklepu", items:[
  {id:"pastagragnano",n:"Pasta di Gragnano IGP",d:"Makaron ciągnięty przez brązowe matryce.",w:"Supermarkety, delikatesy",q:"pasta di Gragnano negozio Napoli"},
  {id:"sanmarzano",n:"Pomidory San Marzano DOP",d:"Podłużne pomidory z puszki.",w:"Supermarkety",q:"supermercato centro storico Napoli"},
  {id:"piennolo",n:"Pomodorino del Piennolo del Vesuvio",d:"Pomidorki z wulkanicznych zboczy.",w:"Delikatesy",q:"pomodorino del piennolo del Vesuvio negozio"},
  {id:"limoncello",n:"Limoncello",d:"Likier z cytryn – limity płynów w bagażu!",w:"Sklepy w Centro Storico",q:"limoncello negozio Napoli"},
  {id:"caffe",n:"Kawa neapolitańska",d:"Mocno palone mieszanki (Kimbo, Passalacqua, Borbone).",w:"Supermarkety",q:"supermercato Napoli"},
  {id:"taralli",n:"Taralli 'nzogna e pepe",d:"Obwarzanki ze smalcem, pieprzem i migdałami.",w:"Taralleria Leopoldo; GF: Leopoldo Senza Glutine",q:"Leopoldo Taralli, Napoli"},
  {id:"colatura",n:"Colatura di alici di Cetara",d:"Sos z sardeli (rzymskie garum).",w:"Delikatesy",q:"colatura di alici di Cetara negozio Napoli"},
  {id:"provolone",n:"Provolone del Monaco DOP",d:"Dojrzewający ser z Półwyspu Sorrentyńskiego.",w:"Delikatesy",q:"salumeria Napoli centro storico"},
  {id:"torrone",n:"Torrone",d:"Świąteczny nugat z orzechami.",w:"Cukiernie, sklepy",q:"torrone Napoli"},
  {id:"babavasetto",n:"Babà w słoiku",d:"Babà w syropie rumowym – uwaga na płyny w podręcznym.",w:"Cukiernie, sklepy",q:"babà in barattolo Napoli"}
 ]},
 { id:"napoje", icon:"☕", name:"Napoje", items:[
  {id:"espresso",n:"Espresso al banco",d:"Pite na stojąco przy barze.",w:"Gambrinus, Caffè Mexico",q:"Caffè Mexico, Piazza Garibaldi, Napoli"},
  {id:"sospeso",n:"Caffè sospeso",d:"Zapłać za dwie kawy – jedna „zawieszona” dla potrzebującego.",w:"Gran Caffè Gambrinus",q:"Gran Caffè Gambrinus, Napoli"},
  {id:"nocciola",n:"Caffè alla nocciola",d:"Espresso z kremem orzechowym.",w:"Bary w Centro Storico",q:"caffè nocciola Napoli bar"},
  {id:"cioccolatacalda",n:"Cioccolata calda",d:"Gęsta gorąca czekolada.",w:"Gambrinus, Gay-Odin",q:"Gran Caffè Gambrinus, Napoli"},
  {id:"limoncellobar",n:"Limoncello (na zimno)",d:"Podawany jako digestivo.",w:"Każda trattoria",q:"limoncello Napoli"},
  {id:"lacryma",n:"Lacryma Christi del Vesuvio",d:"Wino ze zboczy Wezuwiusza.",w:"Restauracje, enoteki",q:"enoteca Napoli centro"},
  {id:"falanghina",n:"Falanghina",d:"Świeże białe wino z Kampanii.",w:"Restauracje",q:"enoteca Napoli"},
  {id:"aglianico",n:"Aglianico / Taurasi",d:"Mocne czerwone z Irpinii.",w:"Trattorie",q:"enoteca Napoli"},
  {id:"fiano",n:"Fiano di Avellino / Greco di Tufo",d:"Najlepsze białe DOCG regionu.",w:"Enoteki",q:"enoteca Napoli"},
  {id:"nocillo",n:"Nocillo / finocchietto",d:"Domowe likiery: orzechowy i koprowy.",w:"Trattorie",q:"trattoria Napoli"},
  {id:"acquaelimone",n:"Acqua e limone (con bicarbonato)",d:"Uliczny napój ze świeżej cytryny z sodą.",w:"Kioski na Lungomare",q:"chiosco acqua e limone Napoli"}
 ]}
];
