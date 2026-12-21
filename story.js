"use strict";
const speakers=['Sołtys Józwa','Babka Rozalia','Hanka z kuźni','Ksiądz Leon','Ten spod ziemi','Mały Franek','Stach Bimbrownik','Kapitan Wrona'];
const stats=['Zdrowie','Majątek','Szacunek','Rozum'];
const jobs=[
 ['Kowal','Kowalka','Po ojcu została ci kuźnia. Po wojsku zostały zlecenia na podkowy rozmiaru sto osiem.',[12,0,0,0]],
 ['Młynarz','Młynarka','Mieszkasz we młynie na Czarnej. Z każdej miarki mąki zostaje ci garść na sprzedaż.',[0,12,0,0]],
 ['Listonosz','Listonoszka','Znasz każdą furtkę w Wilczych Dołach. Ludzie ufają ci nawet w sprawach, których nie powierzyliby księdzu.',[0,0,12,0]],
 ['Nauczyciel','Nauczycielka','Uczysz w jednej izbie sześć roczników. Trudno cię czymkolwiek zdziwić.',[0,0,0,12]],
 ['Pszczelarz','Pszczelarka','Masz siedem uli pod lasem. Za słoik lipowego można tu dostać więcej niż za złotówkę.',[6,6,0,0]],
 ['Krawiec','Krawcowa','Szyjesz ludziom ubrania od chrztu po pogrzeb. Podczas przymiarek sporo można usłyszeć.',[0,0,6,6]]
];
const past=[
 'Twój brat Witek zaginął na froncie. Od dziewięciu lat w Wigilię czeka na niego talerz.',
 'Babcia nauczyła cię jednego zaklęcia. Działa na brodawki i podobno na śmierć.',
 'W dzieciństwie przez trzy dni nikt nie mógł cię znaleźć. Potem studnia wypluła cię razem z wiadrem.',
 'Twój ojciec zbudował pierwszy kocioł dla wojska. Matka do dziś nie pozwala w domu gwizdać.'
];
const pick=a=>a[Math.floor(Math.random()*a.length)];
function start(){
 const face=pick([8,9,10,11]), female=face>=10, job=pick([0,1,2,3,4,5]), history=pick([0,1,2,3]);
 const name=pick(female?['Jadwiga','Helena','Antonina','Zofia','Józefa','Marianna']:['Jan','Władysław','Franciszek','Józef','Kazimierz','Antoni'])+' '+pick(['Kłos','Pietrzak','Zając','Kruk','Wróbel','Mazur','Wilk','Kaczmarek','Żuraw','Bąk']);
 const age=(face%2?43:26)+Math.floor(Math.random()*11);
 const pool=side.map((_,i)=>i), deck={};
 for(const d of [2,6,9,12,15,17]) deck[d]=pool.splice(Math.floor(Math.random()*pool.length),1)[0];
 return {face,job,history,name,age,deck,day:1,log:[],flags:{},values:[62,50,53,65].map((v,i)=>v+jobs[job][3][i]+pick([-4,0,4])),phase:'choice'};
}
// A scene contains a speaker, a prompt and two replies. Effects follow the order of stats.
const c=(person,text,...choices)=>({person,text,choices});
const a=(label,effects,result,flag='',icon='')=>({label,effects,result,flag,icon});
const side=[
 c(6,'Pędziłem ze śliwek, jak Pan Bóg przykazał. A z rurki zamiast gorzały leci czas. Łykniesz, zanim się ulotni?',
 a('Jeden kieliszek',[16,0,0,-12],'Znika ból w krzyżu i ostatnie trzy lata wspomnień.'),
 a('Sprzedajmy to',[-5,17,-8,0],'Rejent kupuje całą partię. Nazajutrz idzie do pierwszej komunii.')),
 c(3,'Organista zmarł w czwartek. Gra dalej. Rodzina chce pensję, a ja się pytam, czy nie lepiej kupić nowy miech?',
 a('Dorzucę do pensji',[0,-12,14,4],'Wdowa płacze ze wzruszenia. Z chóru płynie wyjątkowo radosny marsz żałobny.'),
 a('Naprawię miech',[-9,15,0,-5],'Z wnętrza organów wypadają trzy monety i czyjeś ostatnie tchnienie.')),
 c(5,'W sadzie rosną gruszki z zębami. Wczoraj jedna chapnęła mnie w palec. Może je strząśniemy, póki śpią?',
 a('Wejdę na drzewo',[-14,10,10,0],'Dwie gruszki wgryzają ci się w łydkę. Dentysta bierze resztę na naukę.'),
 a('Postawię płot',[0,-11,0,11],'W nocy zza płotu słychać zgrzytanie. Rano na ziemi leży pierwszy mleczak.')),
 c(0,'Gmina daje po pięć złotych za każdy niewybuch. Za wybuch już nie. Te pod twoją stodołą wyglądają dość porządnie.',
 a('Zaniosę do gminy',[-13,21,0,-6],'Przez całą drogę do urzędu coś cyka. Na szczęście to tylko serce.'),
 a('Oddam saperom',[0,-5,9,7],'Saperzy wynoszą pięć pocisków i jeden termos. Termos wybucha za wsią.')),
 c(1,'Na ból w kościach mam maść z żywokostu. Na ból duszy mam drugą, droższą. Którą ci zapakować?',
 a('Tę na kości',[22,-11,0,0],'Pierwszy raz od żniw wstajesz z łóżka bez pomocy laski i świętych.'),
 a('Tę na duszę',[0,-15,0,23],'Sny pachną miętą. Ktoś we śnie starannie zamiata ci wszystkie kąty.')),
 c(2,'Lokomobila hrabiego gwizdkiem wywołuje deszcz. Za suszę zapłaci gmina, za słoneczne wesele płaci hrabia. Co odkręcić?',
 a('Niech leje',[-6,0,19,0],'Po dwóch godzinach wieś ma wodę, a hrabia pierwsze w powiecie wesele podwodne.'),
 a('Zakręć zawór',[0,18,-14,0],'Młodzi jadą do ślubu w otwartym aucie. Kurz długo osiada na polach.')),
 c(7,'Szukam kogoś na wartę przy składzie części. Gdyby któraś noga chciała wrócić na front, trzeba ją zagadać.',
 a('Wezmę nocną zmianę',[-6,18,0,-11],'Do świtu opowiadasz stalowej nodze o grzybach. O czwartej prosi o przepis na rydze.'),
 a('Wolę się wyspać',[12,0,-8,4],'Śpisz jak kamień. Rano za oknem o jeden ślad przypominający lej po bombie więcej.')),
 c(5,'W rowie leży mosiężny bocian z połamanym skrzydłem. Ma w dziobie zawiniątko. Rusza się.',
 a('Naprawię skrzydło',[0,-12,15,3],'Bocian dolatuje do kuźni. Hanka ma od dziś małą, zdrową tokarkę.'),
 a('Zajrzę do środka',[0,14,-6,-8],'Zawiniątko pełne jest drobnych. Każdy grosz ma twoją twarz i inną datę śmierci.')),
 c(6,'Przyjechał poborca. Widzę, że u ciebie sporo miejsca w komórce. Schowamy tam aparaturę czy poborcę?',
 a('Aparaturę',[0,12,0,-7],'Całą noc kapie. O świcie Stach płaci czynsz w gotówce i przeprasza za zapach.'),
 a('Poborcę',[-8,-5,19,0],'Poborca wychodzi po obiedzie, syty i udobruchany. Wieś przypisuje ci zasługi dyplomatyczne.')),
 c(3,'Na plebanii objawiła się święta na kromce chleba. Tylko patrzeć, jak się zjadą pielgrzymi. A chleb czerstwieje.',
 a('Zrobię grzanki',[13,0,-12,7],'Z masłem i czosnkiem. Ksiądz bierze dokładkę, choć twierdzi, że z żalu.'),
 a('Wynajmę pokoje',[-8,19,0,-4],'Do niedzieli śpisz w chlewie. Za to pielgrzymi płacą z góry.')),
 c(1,'Twoje odbicie przyszło do mnie po poradę. Powiada, że ma już dosyć życia na odwrót. Zamienicie się na jeden dzień?',
 a('Niech sobie pożyje',[17,0,-12,-6],'Wracasz po dniu odpoczynku. We wsi wszyscy obrażeni, za to dom lśni.'),
 a('Zasłonię lustra',[0,-6,0,12],'Kupujesz czarny aksamit. Przez pierwszą godzinę ktoś szarpie go z drugiej strony.')),
 c(2,'Sprowadzili elektryczność! Tylko jeden kabel dochodzi do wsi. Podpiąć ochronkę czy twoją chałupę?',
 a('Ochronkę',[0,-6,18,0],'Dzieci czytają do późna. Tobie na dobranoc zostaje księżyc.'),
 a('Mój dom',[9,6,-14,4],'Można pracować po zmroku. Można też leżeć i patrzeć na żarówkę. Wybierasz jedno i drugie.')),
 c(0,'Sąsiad wyorał granicę z zaświatami. Teraz nie wiadomo, kto ma płacić za miedzę. Podejmiesz się pomiarów?',
 a('Pójdę z łańcuchem',[0,15,6,-14],'Po tamtej stronie znaleźli się świadkowie sprzed rozbiorów. Każdy pamiętał inną granicę.'),
 a('Dam na geodetę',[0,-12,5,11],'Geodeta stawia słupek, kreśli mapę i wraca o trzy centymetry niższy.')),
 c(4,'Sprzedaj mi jedną ciepłą chwilę. Tę, gdy matka rozcierała ci zmarznięte dłonie. Dam ci za nią pełną garść srebra.',
 a('Bierz',[0,24,0,-18],'Srebro parzy. Od tej pory pamiętasz śnieg, drogę i zamknięte drzwi.'),
 a('Zostaje ze mną',[-6,0,0,15],'Mróz łapie za palce. Wiesz już, że za zakrętem ktoś na ciebie czeka.'))
];
const work=[
 c(2,'Tylko ty we wsi potrafisz zgrzać pękniętą stal żniwiarza. Mam tu jego szczękę. Zrobimy z niej pług czy sprzedamy wojsku?',
 a('Wykuję pług',[-10,0,22,4],'Za pługiem rusza cała wieś. Stal pamięta, jak się gryzie, i sama kruszy skiby.'),
 a('Zostawię zęby',[0,23,-12,-4],'Kapitan przysyła kopertę. Przed następnym kuciem trzeba będzie zmyć krew.')),
 c(1,'Pod kołem twojego młyna mielą się nocą ludzkie sny. Odważysz mi funt? Mam we wsi pięcioro bezsennych.',
 a('Dla całej piątki',[-7,-6,17,9],'Nad ranem pięć osób śni ten sam sen. Podobno jesteś w nim kimś ważnym.'),
 a('Sprzedam do miasta',[0,21,-10,-4],'Piekarz sprzedaje bułki na dobranoc. Nareszcie stać cię na własny chleb.')),
 c(7,'W twojej torbie jest list do żołnierza poległego pod Łomżą. Przepisy nakazują zwrot. Adresat czeka za rogiem.',
 a('Doręczę osobiście',[0,9,14,-10],'Kościstym palcem kwituje odbiór. Daje ci napiwek w carskim złocie.'),
 a('Odeślę do matki',[0,0,-6,17],'W liście był tylko zasuszony listek. Matka wkłada go z powrotem do rodzinnej Biblii.')),
 c(5,'W szkolnym atlasie jest nowa wyspa. Jak jej Zośka z ostatniej ławki dotknęła palcem, to się jej rękaw zamoczył. Będzie z tego sprawdzian?',
 a('Zrobimy wyprawę',[-9,0,17,7],'Klasa wraca boso, za to każdy już wie, co to przypływ.'),
 a('Sprzedam atlas',[0,18,-8,0],'Profesor z Krakowa przysyła pieniądze. Pocztówka z wyspy przychodzi mokra.')),
 c(3,'Twoje pszczoły ulepiły z wosku idealną kopię kościoła. W środku ktoś odprawia mszę. Kupię, zanim dojdą do tacy.',
 a('Oddam za pół ceny',[0,10,12,-5],'Na niedzielnej sumie słychać teraz dwa kazania. Krótsze zbiera lepsze recenzje.'),
 a('Zostawię w ulu',[12,-6,0,12],'Miód z tego ula smakuje jak dzieciństwo. Leczy też niestrawność.')),
 c(6,'Uszyjesz mi spodnie z munduru po dziadku? Ostrzegam, że materiał na dźwięk trąbki sam biegnie do ataku.',
 a('Wszyję mocny pas',[-8,19,6,0],'Stach przywiązuje pas do płotu. Na hejnał z Krakowa wyrywa trzy sztachety.'),
 a('Uszyję kołdrę',[12,0,-7,11],'Ciężka, ciepła i raz na dobę sama się ściele.'))
];
const memories=[
 c(5,'Z pudła po amunicji słychać głos. Mówi, że ma na imię Witek i że u was zawsze stawiają dla niego talerz.',
 a('Otworzę pudło',[0,0,9,-14],'W środku jest list od brata. „Oni trzymają nas w kotle. Zgaście ogień”.','truth'),
 a('Zaniosę je do domu',[-6,0,0,14],'Rozmawiacie przez wieko do świtu. Witek pyta, czy matka dalej przesala rosół.')),
 c(1,'Pamiętasz babcine zaklęcie? Mam tu żabę, co od wtorku nie żyje. I brodawkę. Wybieraj.',
 a('Spróbuję na żabie',[-9,0,8,-4],'Żaba otwiera oczy. „Odłączcie kocioł” – mówi głosem babci.','truth'),
 a('Pokaż brodawkę',[0,12,7,0],'Brodawka znika. Po godzinie przed domem stoi kolejka.')),
 c(4,'Pamiętasz wiadro? Przez trzy dni nosiłem cię na rękach, bo na dnie było tyle szkła. Chcesz pamiętać resztę?',
 a('Pokaż mi dno',[0,0,0,-12],'Za szkłem kotła śpią żołnierze, tysiące. Piec karmi się ich snami.','truth'),
 a('Wolę zapomnieć',[9,0,0,9],'Znów umiesz patrzeć w studnię bez zawrotów głowy.')),
 c(2,'W płaszczu twojego ojca znalazłam instrukcję do kotła. Ostatnią stronę zaszyto w podszewce. Przeczytać?',
 a('Czytaj na głos',[0,0,5,-11],'„Po trzecim gwizdku załoga traci ciało. W żadnym razie nie podtrzymywać ognia”.','truth'),
 a('Sprzedam ją',[0,17,-6,0],'Oficer płaci bez targowania. Papier spala w twoim piecu.'))
];
function scene(s){
 const f=s.flags;
 if(s.deck[s.day]!==undefined)return side[s.deck[s.day]];
 switch(s.day){
 case 1:return c(0,'Na twoim polu stoi żelazny żniwiarz. Od wojny nie miał węgla w kotle, a dziś nad ranem zapukał mi w okno i pytał o ciebie.',
 a('Pójdę z latarnią',[-6,0,10,-7],'W świetle latarni otwiera się właz. Z pustej kabiny wypada gorący klucz i blaszka z twoim nazwiskiem.','key','lamp'),
 a('Zarygluję drzwi',[6,0,-10,5],'Zasypiasz przy piecu. Rano na drzwiach wisi wezwanie do wojska, przybite gwoździem grubości kciuka.','door','lock'));
 case 3:return c(5,'Wojskowi pytali, kto zabrał im z wagonu miedziany drut. Ja tylko chciałem zrobić radio, żeby mama mogła słuchać muzyki.',
 a('Wezmę winę na siebie',[0,-14,16,0],'Grzywna boli. Wieczorem przez ścianę słyszysz, jak matka Franka tańczy do walca.','boy'),
 a('Oddaj drut',[0,10,-7,4],'Kapitan wypłaca znaleźne. Franek do końca dnia kopie kamienie pod twoim oknem.'));
 case 4:return f.key?c(2,'Ten klucz pasuje do kotła. Gdy przyłożyć ucho, słychać cały pułk. Śpiewają, żeby ich wypuścić. Przekręcisz?',
 a('Otworzę zawór',[-10,0,7,-4],'Para układa się w ludzkie twarze. Hanka zdejmuje z zaworu pierścień hamulca.','brake'),
 a('Oddam klucz Hance',[0,15,0,3],'Hanka płaci z góry za możliwość rozebrania zamka. Zostawia ci mosiężny gwizdek.','whistle')):
 c(7,'Z wezwania wynika, że od siedmiu lat służysz w kotle numer sześć. Można to odkręcić. Stawka urzędowa albo dzień przy saperach.',
 a('Zapłacę za pieczątkę',[0,-12,0,10],'Na kwicie czytasz „zwolnienie z obowiązku pośmiertnego”. Do kwitu przypięto gwizdek.','whistle'),
 a('Idę do saperów',[-14,6,9,0],'Rozbierasz wrak. W kieszeni zostaje żelazny pierścień z napisem „hamulec”.','brake'));
 case 5:return work[s.job];
 case 7:return c(4,'W Zaduszki żniwiarz zejdzie pod ziemię po swoich poległych. Potrzebuję przewodnika. W zamian oddam ci dziesięć lat życia.',
 a('Podaj mi rękę',[19,0,0,-15],'Dłoń jest zimna i ma o trzy palce za dużo. Na twoim nadgarstku zostaje czarna obręcz.','pact'),
 a('Zawołam księdza',[0,-9,10,5],'Ksiądz przychodzi z krzyżem i dubeltówką. Zostawia obie rzeczy, zabiera zapłatę.'));
 case 8:return f.boy?c(5,'W radiu usłyszałem, dokąd idzie żniwiarz! Pod kościołem ma być brama. Przyniosłem słuchawki w podzięce za tamtą grzywnę.',
 a('Posłucham',[0,5,0,-6],'Słyszysz trzy niskie tony. Zapisujesz melodię na mankiecie.','song'),
 a('Ostrzeżmy wieś',[0,0,14,6],'W każdym domu ktoś pakuje tobołek. Matka Franka przynosi ci gorącą zupę.')):
 c(6,'Mały chce odkupić drut od kapitana. Nie stać go, więc załatwiłem drugi. Prosto ze słupa. Dorzucisz do radia?',
 a('Dorzucę',[0,-12,12,0],'Radio odbiera sygnał spod kościoła. Trzy niskie tony. Franek uczy cię melodii.','song'),
 a('Sprzedaj miedź',[0,11,-6,0],'Stach dzieli się utargiem. Franek znów przychodzi pod twoje okno z zapasem kamieni.'));
 case 10:return c(3,'Pod kościołem jest brama z żelaza. Dzwon trzyma ją zamkniętą, ale wczoraj pękło serce. Damy nowe czy zamurować zejście?',
 a('Kupię nowe serce',[0,-17,9,4],'Serce odlano z łusek. Przy pierwszym uderzeniu spod posadzki dobiega ryk.','bell'),
 a('Pomogę z murem',[-14,7,5,0],'Przez noc stawiasz trzy warstwy cegieł. Rano ktoś od drugiej strony zawiesza na nich obrazek.','wall'));
 case 11:return memories[s.history];
 case 13:return f.pact?c(4,'Obręcz już ciasna? Przynieś mi z cmentarza ziemi, a poluzuję. Niech umarli poczują zapach domu.',
 a('Przyniosę ziemię',[8,0,-9,-7],'Obręcz pęka, a na dłoni otwiera się złote oko. Widzisz drogę pod kościół.','guide'),
 a('Zerwę umowę',[-18,0,0,14],'Oddajesz pożyczone lata. W ciągu minuty siwieje ci skroń.')):
 c(1,'Ksiądz mówił, że masz w domu dubeltówkę. Zwykły śrut podziemnego nie ruszy. Mogę odlać kulę z twojej srebrnej łyżki.',
 a('Przetop łyżkę',[0,-10,0,12],'Kula drży w kieszeni, gdy zbliżasz się do kościoła.','silver'),
 a('Sprzedam broń',[0,20,-7,-5],'Kupiec bierze też krzyż. Tej nocy z piwnicy dobiega cichy śmiech.'));
 case 14:return c(7,'Za dwa dni do wsi wejdą moi ludzie. Potrzeba kwater. Za izbę płacę jak za hotel, za stodołę jak za izbę.',
 a('Oddam im dom',[-7,22,-9,0],'Żołnierze palą w piecu twoim płotem. W zamian dostajesz przepustkę.','army'),
 a('Ukryję sąsiadów',[0,-12,18,0],'W komórce mieści się sześć osób i jedna koza. Każde z osobna obiecuje pomoc.','village'));
 case 16:return f.bell?c(3,'Dzwon odzywa się sam. Za każdym uderzeniem jedno nazwisko znika z księgi zmarłych. Została ostatnia strona.',
 a('Zatrzymam dzwon',[-12,0,11,6],'Zawisasz na sznurze. Dzwon milknie tuż przed nazwiskiem twojej matki.','saved'),
 a('Niech bije',[0,6,-6,-10],'Z cmentarza wychodzą ludzie w odświętnych ubraniach. Każdy niesie grosz dla przewoźnika.','dead')):
 c(2,'Mur się trzyma, tylko cały kościół przesunął się o dwa metry. Mogę go przykuć do skały albo do żniwiarza.',
 a('Do skały',[0,-14,12,4],'Kotwy trzymają. Nad ranem kościół próbuje jeszcze podskoczyć.','saved'),
 a('Do żniwiarza',[-8,10,0,-5],'Żniwiarz klęka pod ciężarem. Z kotła dobiega westchnienie ulgi.','chain'));
 case 18:return f.army?c(7,'Przepustkę masz. Mogę cię zabrać za rzekę. Z tym że w ciężarówce czeka już rodzina młynarza. Kogoś trzeba wysadzić.',
 a('Rezerwuję miejsce',[9,0,-17,0],'Kapitan wpisuje cię na listę. Młynarz w milczeniu wyciąga z wozu walizkę.','ride'),
 a('Pojadą wszyscy',[0,-12,17,0],'Za twoje pieniądze żołnierze dokupują paliwo. Drugim kursem wywiozą dzieci.','evac')):
 c(0,'Ci z komórki dotrzymali słowa. Jedni zbijają tratwy, drudzy niosą narzędzia. Do czego ci bardziej potrzeba rąk?',
 a('Wywieźmy dzieci',[-9,0,16,0],'Przed zmierzchem po drugiej stronie rzeki płoną już małe ogniska.','evac'),
 a('Wzmocnimy hamulec',[0,-8,0,10],'Sąsiedzi przez noc kują drugi pierścień. Wytrzyma nawet pod ciężarem kościoła.','brake'));
 case 19:return c(2,f.truth?'Wiesz już, że w kotle śpią ludzie. Mogę ich obudzić, jeśli zagasimy palenisko. Trzeba będzie wejść do środka.':'Znam sposób na żniwiarza. Trzeba zgasić ogień w kotle. Tyle że z wnętrza ktoś woła cię po imieniu.',
 a(f.truth?'Odłączę dopływ pary':'Wejdę do kotła',f.truth?[-4,0,5,6]:[-14,0,0,-12],'Z ostatniej iskry wyskakuje na podłogę cień żołnierza. Potem następny.','cold'),
 a('Podtrzymam ogień',[7,-9,0,4],'Szufla węgla i maszyna prostuje nogi. Teraz słucha nawet szeptu.','hot'));
 case 20:return c(0,'Jutro Zaduszki. Od rana żniwiarz ryje w stronę kościoła. Została nam jedna noc. Czego ci trzeba?',
 a('Ludzi do pomocy',s.values[2]>=55?[12,-4,0,5]:[8,-18,0,4],s.values[2]>=55?'Pół wsi staje pod twoim oknem. Niosą lampy, chleb i widły.':'Za ostatnie drobne wynajmujesz kilku parobków. Przynoszą lampy i własne widły.','crowd'),
 a('Chwili spokoju',[6,0,-5,17],'W domu ciepło. Na stole chleb z masłem. Jesz powoli, aż wstaje bladoniebieski świt.'));
 case 21:return c(4,'Brama stoi otworem. Podaj mi rękę, a przeprowadzę cię na drugą stronę. Albo spróbuj zatrzymać tę górę żelaza.',
 a(f.song?'Zanucę trzy tony':f.brake?'Zaciągnę hamulec':'Stanę na drodze',[0,0,0,0],'','stop'),
 a(f.ride?'Ucieknę z wojskiem':f.guide?'Poprowadzę zmarłych':'Wejdę w ciemność',[0,0,0,0],'','go'));
 }}
const endings=[
 ['Cicha niedziela','Serce zatrzymuje się przed świtem. Ze składki wieś stawia ci krzyż. Na pogrzebie nawet żniwiarz zdejmuje komin.'],
 ['Na przednówku','Za ostatnie długi komornik zabiera dom i buty. Ruszasz za pracą do miasta. Z pociągu widać jeszcze dym nad wsią.'],
 ['Za miedzą','Na każdej furtce wisi ten sam znak. Nikt już nie otworzy. Opuszczasz Wilcze Doły, zanim sąsiedzi zdążą zapalić pochodnie.'],
 ['Nowy głos','Wreszcie rozumiesz, o czym szumi żyto. Wchodzisz między kłosy. Od dziś na każde pytanie we wsi wiatr odpowiada twoim głosem.'],
 ['Ostatnia warta','Żniwiarz staje o krok od bramy. Z zimnego kotła wychodzi cały pułk. Każdy ma chwilę, żeby pożegnać się z rodziną. Rano na polu zostało tylko żelazo.'],
 ['Żelazny parobek','Maszyna posłusznie zawraca. Na wiosnę sama orze pola. Co wieczór trzeba jej przeczytać listy do żołnierzy, których wciąż nosi w brzuchu.'],
 ['Pod nową wsią','Żniwiarz zapada się razem z kościołem. Z dna krateru widać gwiazdy, nawet w południe. Tam, gdzie stał twój dom, ktoś z dołu zapala lampę.'],
 ['Za rzeką','Ciężarówka rusza. Za plecami cichną dzwony. Po latach trafia do ciebie pocztówka z Wilczych Dołów. Na zdjęciu wszyscy stoją tyłem.'],
 ['Przewodnik','Prowadzisz kolumnę zmarłych przez ciemność. O świcie brama się zamyka. Raz w roku wieś zostawia ci pod kościołem talerz gorącej zupy.'],
 ['Druga strona','Za bramą leżą drugie Wilcze Doły. Matka prosi, żeby wytrzeć buty. Przy stole ktoś łudząco do ciebie podobny powoli odkłada łyżkę.'],
 ['Srebrny świt','W ciemności srebrna kula zaczyna świecić. W jej świetle odnajdujesz drogę do domu, a za tobą idą wszyscy, których zabrała wojna.']
];
function finale(s){
 const f=s.flags;
 if(f.go)return f.ride?7:f.guide?8:f.silver?10:9;
 const force=[f.song,f.brake,f.saved,f.chain,f.crowd,f.whistle&&f.hot,s.values[2]>=65].filter(Boolean).length;
 return force>=2?(f.cold?4:5):6;
}
function decide(s,i){
 if(s.phase!=='choice')return;
 const event=scene(s), reply=event.choices[i];
 if(reply.flag)s.flags[reply.flag]=true;
 const next=s.values.map((v,j)=>Math.max(0,Math.min(100,v+reply.effects[j])));
 s.log.push({day:s.day,person:event.person,text:event.text,choice:reply.label,result:reply.result,diff:next.map((v,j)=>v-s.values[j])});
 s.values=next;
 const zero=next.indexOf(0);
 if(zero>=0||s.day===21){
   s.ending=zero>=0?zero:finale(s);s.phase='end';
   let extra=s.day===21&&s.flags.evac?' Dzieci są bezpieczne za rzeką.':'';
   if(s.ending===4&&s.history===0)extra+=' Witek zdążył na kolację.';
   s.log.at(-1).result=endings[s.ending][1]+extra;
 }else s.phase='result';
}
function advance(s){if(s.phase==='result'){s.day++;s.phase='choice'}}

