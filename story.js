"use strict";
function village(s,place){
 const f=s.flags, night=s.period===3;
 if(!night&&(place==='plac'&&s.day===16&&s.period===1||place==='wyrzyk'&&s.day>=17)){
  const fair=place==='plac';
  return [
   (!fair||f.egg)&&act(s,'eggChild',fair?'Sprawdzę, co z chłopcem, który przyniósł jajko.':'Zapytam Helenę, jak się skończył niedzielny handel.',D(
    fair?'Za parkanem Helena trzyma na kolanach chłopca w za dużym palcie. Wyciąga z jego kieszeni po jednym kasztanie, żeby miał czym obracać w zdrowej dłoni.':
    f.egg?[16,'Tego małego to jeszcze w niedzielę ojciec zawiózł do doktora.']:[16,'Mało nam się dziecko nie spaliło pod kościołem. Przyniósł taki jeden na sprzedaż żelazne jajko. Na wadze aż farba zlazła.'],
    [16,fair?'Franuś, leć po ojca Antka. Tylko mu powiedz od razu, że mały jest przytomny.':'Antek młynarzów ma rękę w bandażu. A dziś już przyszedł do nas, bo mu się za tamto należy pięć groszy.'],
    s.hero==='milk'?'Razem z twoim Józkiem darli spodnie na jabłonce. Jeszcze w zeszłym tygodniu przyszywałaś Antkowi łatę na łokciu.':null,
    f.hand?'Na widok twojej dłoni Helena przestaje mówić. Wyciąga z koszyka resztę czystego płótna.':null),
    {cost:6,relations:{Helena:1},self:fair?'Helena posłała po ojca poparzonego chłopca.':'Poparzony chłopiec wrócił od lekarza.'}),
   f.eggChild&&act(s,'eggSource','„Pani Heleno, gdzie Antek znalazł to jajko?”',D(
    [16,'Powiada, że za naszą stodołą. Zaraz ci pokażę, ile w tym prawdy.'],
    fair?'Helena podnosi trepek, który zsunął się chłopcu z nogi. W rowkach na podeszwie utkwiły białe muszelki. Takie same chrupią pod nogami na drodze od przystani.':'Helena zmiata ze schodów na dłoń okruszyny białych muszelek. Przyniósł je tu na trepach, kiedy się upominał o swoje pięć groszy. Tylko na drodze od przystani jest ich tyle.',
    ['ja','A za stodołą?'],[16,'Za stodołą to ja mam pół morgi szczawiu.']),
    {cost:4,self:'Na butach chłopca zostały muszelki z drogi do przystani.'}),
   owns(s,'Wtyczka w pudełku')&&fair&&act(s,'prWireParents','Pokażę rodzicom zamknięte pudełko od Hanki. Zostawię je u sołtysa.',D(
    'Nie zdejmujesz wieczka. Żeby pokazać wielkość wtyczki, rozsuwasz kciuk i palec wskazujący. Kobieta z koszem jaj od razu wie, o czym mowa. Zdejmuje z ucha kolczyk i chowa go za pazuchę.',
    [0,'Hanka naprawdę daje za to sprzączki?'],['ja','Obiecała mi.'],
    'Józwa bierze od ciebie pudełko. Na odwrocie obwieszczenia wypisuje, dokąd zanieść znaleziska.'),
    {cost:8,remove:['Wtyczka w pudełku'],village:'Po sumie Józwa skierował rodziców z wojskowymi drobiazgami do kuźni.'}),
   fair&&act(s,'notice','Poproszę Józwę, żeby przeczytał głośno, co przybił do wierzby.',D(
    'Józwa odpina od kamizelki okulary. Spogląda w górę, składa je z powrotem i odwraca się do gospodarzy.',
    [0,'Kto ma łąkę od rzeki, dziś do stodoły. We wtorek do południa można jeszcze zmienić granice. Potem już tylko przez gminę.'],
    'Pawluk rusza pierwszy. W drodze zdejmuje z wozu długą tyczkę, którą zwykle sprawdza głębokość wody na łące.'),{cost:4})
  ];
 }
 if(place==='toska'&&s.day>=17){
  const beads=f.zQuestion&&(f.zPresent||noticed(s,'zCollar',[4,15]));
  return [
   !night&&owns(s,'Paczka dla Tośki')&&act(s,'prBundle','Oddam Tośce paczkę z Łomży.',D(
    'Tośka rozpoznaje pismo na kartce, zanim jeszcze zdążysz powiedzieć, od kogo przesyłka. Przynosi nożyczki, ale zamiast przeciąć sznurek, siada i paznokciem rozluźnia supeł.',
    [29,'A pisała co do mnie?'],
    ['ja','Tylko tyle, co na wierzchu.'],
    'Z rozwiniętej pończochy wypadają dwie maleńkie rękawiczki. Tośka kładzie jedną na swojej dłoni.',
    [29,'Już by jej chyba trzeba napisać, że starsza tej jesieni do szkoły poszła.']
   ),{remove:['Paczka dla Tośki'],relations:{Tośka:1}}),
   f.prMessage&&!night&&act(s,'prDelivered','Przekażę Tośce zaproszenie na święta od siostry.',D(
    'Tośka przestaje składać bieliznę. Przez chwilę trzyma rozpostartą koszulę przed sobą, tak że widać jej tylko oczy.',
    [29,'I co jeszcze mówiła?'],
    ['ja','Żebyście przyjechały, choćbyście się jeszcze na nią gniewały.'],
    'Za koszulą rozlega się cichy śmiech.',[29,'A która to się porwała i trzasnęła drzwiami, już księdzu nie mówiła?']
   ),{relations:{Tośka:1},self:'Tośka dostała zaproszenie na święta od siostry.'}),
   f.prBundle&&!night&&act(s,'prSisters','„Mogę jej napisać. A mogę zaprosić na święta, jeśli pozwolicie”.',D(
    [29,'Niech ksiądz nie pisze, że zapraszam.'],
    'Chowa rękawiczki za stanik. Już przy drzwiach dogania cię z kartką.',
    [29,'Niech ksiądz napisze, że jak przyjedzie, to Józek wyjdzie po nią z saniami. Żeby jej się nie zachciało znowu po ciemku iść przez rzekę.']
   ),{self:'Obiecujesz napisać gospodyni z Łomży, że na święta będzie miał ją kto odebrać.'}),
   act(s,'zQuestion','Zapytam Tośkę, czemu wynosi pierzynę na ganek.',D(
    'W progu musisz ustąpić miejsca Tośce. Zasłania jej oczy róg pierzyny, a na drugim, ku twojemu zdziwieniu, jedzie okrakiem mała dziewczynka w koszuli. Śmieje się, póki matka nie zsadzi jej na ławę.',
    [29,'Już mi i łóżko sąsiad wyniósł. Spróbuję z nią tutaj.'],
    ['ja','A w izbie co?'],
    [29,'Jak tylko zaśnie, zaraz mi się dusi. A wczoraj, jakem już lampę zapaliła, to jeszcze rączkami odpychała od siebie tę zmorę.'],
    'Mała przedrzeźnia właśnie matkę, kiedy ta, nawet się nie obejrzawszy, strzepuje w jej stronę mokre palce. Dziewczynka z piskiem chowa się pod pierzynę.')),
   f.zQuestion&&!f.zAway&&!beads&&act(s,'zPresent','Spytam, od kiedy mała tak źle sypia.',D(
    'Tośka liczy na palcach prania, które od tego czasu zdążyła oddać. Córka wyciąga spod koszuli sznurek zielonych paciorków i pokazuje na migi, jak spała z nimi pierwszej nocy.',
    [29,'A prawda. To było w dzień, jak starsza wróciła z pastwiska. Tych szkiełek spod Klęcznika cały fartuch przyniosła.'])),
   beads&&!f.zAway&&act(s,'zExchange',f.zPresent?'Poproszę Tośkę, żeby na próbę schowała paciorki.':'Obejrzę szyję małej. Co ją tak swędzi?',D(
    'Skóra pod sznurkiem jest zdrowa. Tylko tam, gdzie szkiełka leżą wprost na piersi, widać półkole czerwonych plamek. Tośka rozwiązuje supeł na karku córki. Na widok pierwszej łzy zaraz oddaje jej własne korale.',
    [29,'Masz. Tylko mi nie mów, żem ci ich na zawsze dała.'],
    'Zielone paciorki razem z zapasem starszej córki Tośka wynosi do szopy.'),
    {flags:['zAway'],relations:{Tośka:1},village:'Tośka zamieniła córce szkiełka spod Klęcznika na własne ślubne korale.'}),
   f.zQuestion&&f.zThread&&!f.zWatch&&act(s,'zKnot','Przeciągnę pod siennikiem nić od Rozalii.',D(
    'Mała chce wiązać węzły sama. Pierwsze trzy wychodzą jej pięknie, przy czwartym udaje, że nić ugryzła ją w palec. Tośka pochyla głowę i ze śmiechu aż jej się trzęsą plecy.',
    [29,'Wiesz, córuś, chybaś ty dla tej zmory gorsza niż ona dla ciebie.']),
    {remove:['Czerwona nić'],san:1,relations:{Tośka:1},village:'Pod siennikiem córki Tośki zostało dziewięć węzełków na zmorę.'}),
   night&&f.zQuestion&&(f.zAway||f.zKnot)&&act(s,'zWatch','Zastąpię Tośkę przy łóżku córki.',D(
    'Siadasz w nogach łóżka. Od szpar między deskami ganku ciągnie chłodem. Tośka wraca jeszcze z izby z kożuchem, narzuca ci go na plecy i zasypia na stołeczku przy drzwiach.',
    f.zAway?'Przez dwie godziny mała ani razu się nie budzi. Kiedy wstajesz rozprostować nogi, zsuwa się w ciepłe po tobie miejsce.':'Jeszcze przed północą mała budzi się gwałtownie, łapiąc ustami powietrze. Sadzacie ją z Tośką na łóżku. W pośpiechu rozrywasz sznurek na jej szyi. Zielone paciorki spadają, podskakując na deskach ganku.',
    noticed(s,'zWeight',[4,17])&&'Przy bosych stopach dziecka słoma pod płótnem ugina się głęboko. Słyszysz, jak po kolei pękają źdźbła.'),
    {cost:120,flags:['zAway'],village:f.zAway?'Córka Tośki spała spokojnie pod gołym niebem.':'Po kolejnym napadzie duszności Tośka wyzbierała z ganku wszystkie zielone paciorki.'})
  ];
 }
 if(place==='rozalia'&&!night)return [
  f.zQuestion&&!f.zWatch&&act(s,'zThread','Poproszę Rozalię o radę w sprawie córki Tośki.',D(
   'Rozalia odmierza przez łokieć kawałek czerwonej nici. Zrywa ją zębami, ale drugiego końca nie wypuszcza z ręki.',
   [1,'Dziewięć supełków. Pod siennik. A co zrobisz, jak się znów zacznie dusić?'],
   ['ja','Przyjdę po was.'],
   [1,'Po konia pójdziesz, do sołtysa. I do doktora.']),{add:['Czerwona nić']}),
  act(s,'wBowl','Odsunę miseczkę z mlekiem, bo Michał zaraz w nią wdepnie.',D(
   'Michał przestępuje nad tobą z siekierą. Spod podwaliny wysuwa się łeb sporego zaskrońca. Wąż wsuwa się za leżącą przy ścianie wiązkę chrustu.',
   [24,'O, ten ci jest! Pisklęta mi wyjada.'],
   'Rozalia łapie męża za pasek od portek, aż mu się koszula z przodu wydyma.',
   [1,'Michał, za mojego ojca już tu mieszkał. Prędzej ja się ciebie z chałupy pozbędę.'])),
  f.wBowl&&!f.wDone&&act(s,'wHen','Zajrzę najpierw pod kwokę, może pisklęta się znajdą.',D(
   'Spod skrzydeł kury wygląda sześć łebków. Siódmy, ósmy i dziewiąty znajdujesz przy prosiaku w chlewie. Żółte kulki siedzą na nim rzędem, dwie już śpią.',
   'Michał odstawia siekierę i długo wyciera podeszwę buta o próg.',
   [24,'A com ja mówił, żeby tę dziurę w ścianie zatkać?']),
   {flags:['wDone'],relations:{Rozalia:1},village:'Michał zabijał deskami dziury w kurniku, a Rozalia pilnowała, żeby zostawił w spokoju podwalinę domu.'}),
  f.wBowl&&!f.wDone&&act(s,'wCatch','Wyniosę węża razem z chrustem za płot.',D(
   'W połowie podwórza czujesz na przegubie chłód gładkich łusek. Trzymasz ręce całkiem nieruchomo, póki zaskroniec nie ześlizgnie się w trawę.',
   [24,'I patrz, prościutko do sąsiada. Że ja też na to nie wpadłem.']),
   {flags:['wDone'],relations:{Michał:1,Rozalia:-1},village:'Zaskroniec Rozalii zamieszkał po drugiej stronie płotu.'},[3,12],
   'Rozsypujesz chrust pod nogami Michała. Wąż znika znów pod progiem. Rozalia wciska ci do ręki miotłę.',{relations:{Rozalia:-1}})
 ];
 if(place==='pastwisko'&&!night)return [
  act(s,'pOffer','Sprawdzę, co Pawluk wozi po pastwisku w dziecięcym wózku.',D(
   'Pod kocykiem, między dwiema poduszkami, leżą cztery słoje kiszonych ogórków. Jeden przecieka. Pawluk przysuwa usta do wieczka i wysysa zalewę z zagłębienia w szkle.',
   [35,'Weźże mi to do studni, tam baby wszystko rozkupią. Złotówkę mi przynieś, a co utargujesz więcej, to twoje.'],
   ['ja','A samemu to ciężko?'],
   [35,'Moja tam pranie płucze. Jeszczem jej o wczorajszych kartach nie mówił.'])),
  f.pOffer&&!f.pSale&&!f.pDecline&&!owns(s,'Cztery słoje ogórków')&&act(s,'pTake','Zaniosę cztery słoje do studni. Złotówkę oddam Pawlukowi.',D(
   'Pawluk szuka, czym by tu wyścielić koszyk. W końcu ściąga z szyi szalik i owija nim słoje, żeby po drodze nie dzwoniły.',
   [35,'Jakby moja pytała, to szalik ci dałem zeszłej zimy.']),{cost:3,add:['Cztery słoje ogórków']}),
  f.pOffer&&!f.pSale&&!f.pTake&&!owns(s,'Cztery słoje ogórków')&&act(s,'pDecline','„Sam zanieś, Pawluku. Poczekaj tylko, aż skończy prać”.',D(
   'Pawluk spogląda na słońce, a potem na swoje mankiety. Z jednego zeskrobuje paznokciem zaschniętą glinę.',
   [35,'To ja tu do jutra postoję. Wzięła pościel z całego domu.']),{cost:1}),
  f.pOffer&&act(s,'pClay','Obejrzę grządki pod brzuchem Klęcznika.',D(
   'Tutaj wciąż kwitnie koper. Gdy wyrywasz jedną łodygę, z grudki gliny przy korzeniach unosi się para. Kilka kroków dalej, za obręczą wystającą z ziemi, krowy wyskubały trawę niemal do gołej ziemi. W obręczy sięga ci do kolan.',
   'Pawluk przychodzi po koce. Nocą ma być przymrozek, a on liczy jeszcze na jeden zbiór.'),{self:'Pod Klęcznikiem ziemia grzeje nawet w październiku.'}),
  f.pSale&&act(s,'pPay','Oddam Pawlukowi należną złotówkę.',D(
   'Pawluk właśnie pomaga żonie rozwiesić pranie. Kiedy podajesz mu złotówkę, zza prześcieradła wyciąga się druga ręka. Żona zabiera mu monetę prosto z garści.',
   'Pawluk patrzy na ciebie z takim wyrzutem, że zostajesz jeszcze chwilę, żeby chociaż podawać mu klamerki.'),
   {money:-100,relations:{Pawluk:1},village:'Złotówka za ogórki trafiła do żony Pawluka.'})
 ];
 if(place==='studnia'&&!night)return [
  owns(s,'Cztery słoje ogórków')&&act(s,'pSale','Sprzedam ogórki Pawluka gospodyniom przy studni.',D(
   'Po otwarciu pierwszego słoja Józefa zjada jeden ogórek, drugi, a przy trzecim każe ci zamknąć wieczko.',
   [28,'Biorę wszystkie. A ten otwarty daj na spód do koszyka, bo mi dla proboszcza ani jeden nie zostanie.']),
   {money:150,remove:['Cztery słoje ogórków']},[0,12],
   'Kiedy wreszcie dobijasz targu, pod czterema słoikami leży w sumie złotówka. Cały zarobek należy się Pawlukowi.',{money:100,remove:['Cztery słoje ogórków']})
 ];
 if(place==='kwoka')return [
  act(s,'kChicks','Obejrzę drobne ślady wokół wraku.',D(
   'Każdy dołek w błocie ma pośrodku dziurkę jak po gwoździu. Przy odgiętej blasze widzisz pierwszą parę mosiężnych nóg, potem drugą i trzecią. Spod Kwoki wypełza coś wielkości pięści. Ciągnie za sobą na druciku nadłamaną łyżeczkę.',
   'Kiedy łyżeczka grzęźnie między kamieniami, stworzenie odcina jej trzonek jednym kłapnięciem szczęk.')),
  f.kChicks&&!f.kDone&&act(s,'kTrack','Poczekam, aż zaniosą zdobycz do środka.',D(
   'Przycupnąwszy za wygiętą płytą, liczysz, ile ich wraca. Przy siódmym drętwieje ci noga. Ostatnie zgarnia z ziemi trzonek łyżeczki. Z otwartych przy tym szczęk wypadają mu dwie monety.',
   'Podnosisz je, kiedy ostatnia para nóg znika w otworze. Dwie dwudziestogroszówki. Po jednej stronie orły mają na szyjach wianuszki drobnych nakłuć.'),
   {cost:120,money:40,flags:['kDone'],self:'Wiesz, co spod Kwoki wychodzi po złom.'}),
  f.kChicks&&!f.kDone&&act(s,'kTrap',owns(s,'Łom')?'Podważę łomem blachę i nakryję nią stworzenie.':'Chwycę stworzenie za grzbiet. Ryzykuję palce i utratę 4 punktów życia.',D(
   'Złapane stworzenie podciąga nogi pod brzuch. Układasz je ostrożnie w zagłębieniu pod korzeniem, szczękami do ziemi. Spod blaszanej klapki na grzbiecie wystaje ząbkowane kółko.'),
   {flags:['kPin','kDone']},owns(s,'Łom')?null:[3,17],
   'Ostrza schodzą się na rękawie i przez chwilę czujesz tylko mocne szarpnięcie. Dopiero kiedy próbujesz zacisnąć dłoń, widzisz, jak głęboko przecięły skórę u nasady kciuka.',{hp:-4,flags:['kDone'],self:'Od spotkania z dziećmi Kwoki trudno ci zacisnąć dłoń.'}),
  f.kPin&&!f.kEnd&&act(s,'kWind','Obrócę kółko na grzbiecie.',D(
   'W środku przeskakuje zapadka. Po całym wraku niesie się terkot, jak gdyby ktoś sypał groch na blachę. Ze wszystkich otworów naraz wysuwają się cienkie mosiężne nogi.',
   'Do drogi biegniesz bez oglądania się za siebie.'),{san:-2,flags:['kEnd'],self:'Kiedy jedno z dzieci Kwoki zaterkotało, odpowiedziało mu całe stado.'}),
  f.kPin&&!f.kEnd&&act(s,'kRelease','Odstawię je ostrożnie pod blachę.',D(
   'Przez chwilę wymachuje wszystkimi nogami naraz. Wreszcie staje na ziemi i, jakby nic się nie stało, wraca do ułamanego trzonka łyżeczki.'),{san:1,flags:['kEnd']})
 ];
 if(place==='przystan')return [
  f.eggSource&&!night&&act(s,'eggBag','Sprawdzę, co dzieci wygrzebały spod schodków.',D(
   'Worek zahacza o wystający gwóźdź. Odrywasz go razem z kawałkiem deski i dopiero wtedy widzisz, co jest od spodu. Wzdłuż nadpalonej burty tkwi w równych odstępach sześć żelaznych jaj. Po siódmym zostało puste gniazdo.',
   'Na najniższym schodku ktoś wyciął scyzorykiem strzałkę, żeby i przy wysokiej wodzie trafić na miejsce.'),{cost:20,self:'Pod schodami przystani tkwi jeszcze sześć jaj. Józwę spotkasz pod wierzbą.'}),
  !night&&act(s,'rCall','Zapytam woźnicę, po co przywiązał dzwonek do wiosła.',D(
   'Woźnica porusza wiosłem, a dzwonek od końskiej uprzęży odzywa się żałośnie.',
   [37,'Trzecią noc woła stamtąd jakiś jeden, żeby go przewieźć. Podpływam, a tam pusto. To teraz zadzwonię z połowy rzeki. Jak mi nie odkrzyknie, zawracam.'],
   'Po drugiej stronie Narwi ostatnie chałupy stoją dobrą wiorstę od brzegu. Z miejsca, które pokazuje, widać tylko wystającą z wody wieżę Topielca.')),
  night&&!f.rDone&&act(s,'rListen','Przeczekam przy łodziach, aż ucichnie wiatr.',D(
   'Słyszysz, jak na drugim brzegu ktoś długo kaszle. Odchrząkuje wreszcie i woła o przewóz. Tuż obok ciebie brzęczy dzwonek przywiązany do wiosła.',
   f.rCall?[37,'No i co? Mówiłem?']:[37,'Wsiadasz? Sam drugi raz za nic tam nie popłynę.'])),
  night&&f.rListen&&!f.rDone&&act(s,'rBoat','Popłynę z woźnicą do Topielca.',D(
   'Przy wieży prąd obraca łódź burtą do brzegu. Między trzciny wplątał się wojskowy tornister z nadgniłymi paskami. Woźnica przytrzymuje łódź, a ty wydobywasz z tornistra blaszane pudełko z fotografią dwóch żołnierzy.',
   noticed(s,'rShore',[4,17])&&'Spomiędzy wierzb wychodzi wysoki człowiek. Zdejmuje czapkę i stoi tak na baczność, póki nurt nie wyniesie was za zakole.',
   'Gdy wracacie, ktoś znowu woła o przewóz. Tym razem od strony Wilczych Dołów.'),
   {cost:120,san:-1,flags:['rDone'],add:['Fotografia dwóch żołnierzy'],self:'Masz fotografię z tornistra znalezionego przy Topielcu.'},owns(s,'Latarnia')?null:[4,14,'Lina'],
   'W ciemności nie trafiasz bosakiem w brzeg. Nurt spycha was na płyciznę. Do świtu wybieracie wodę z łodzi i ani razu więcej nie słyszycie wołania.',{cost:s.left,hp:-1,flags:['rDone']})
 ];
 return [];
}
function smithTalk(s){
 const f=s.flags;
 const first=s.node==='prSmith'&&s.log.at(-1)?.topic==='prForge';
 return [
  act(s,'prWireAnswer',first?'„Za podkowę? U nas kowal woli pieniądze. A jak się ten drut zachowuje w ogniu?”':s.node==='prSmith'?'„Pani Haniu, a można taki drut włożyć do ognia?”':'„Dużo wam jeszcze przynoszą tego drutu zamiast pieniędzy?”',D(
   s.node==='prSmith'?[2,'Niech ksiądz podejdzie. Z tej strony lepiej widać.']:[2,'Dziś już trzech było. Trzeciemu nawet pokazałam, co mi zrobił.'],
   'Hanka prowadzi cię do drzwi. Zawias jest świeżo odkuty, ale w desce tuż pod nim tkwi czarny kłębek. Kiedy schylasz głowę, czujesz zapach przypalonego rogu.',
   [2,'Na zimno można nim konia uwiązać. Jak tylko złapał ciepło, skurczył się tak, że mi drzwi z zawiasów zdjął.'],
   ['ja','A gdyby tak zostawić ten kawałek na widoku?'],
   'Pomagasz jej odwrócić skrzydło drzwi na oścież. Teraz każdy, kto wjeżdża na podwórze, ma ślad po drucie tuż przed nosem.'),
   {cost:4,relations:{Hanka:1},self:'W kuźni widzisz, co się stało z drutem po rozgrzaniu.'}),
  act(s,'prWireAsk',first?'„A po co temu od siwej klaczy te zielone końcówki?”':s.node==='prSmith'?'„A te zielone końcówki, o które pani pytała… Co z nimi robią?”':'„Czemu na tych drutach ktoś poodcinał końcówki?”',D(
   [2,'Za jedną taką z zielonym szkiełkiem Wyrzyk daje więcej niż za cały zwój.'],
   'Z pudełka po gwoździach wytrząsa na dłoń mosiężną wtyczkę. W zielonym oczku odbija się okno kuźni. Nawet pęknięcie na szybie widać.',
   ['ja','A skąd to biorą?'],
   [2,'Spod Klęcznika. Kiedyś po takie rzeczy szedł chłop z siekierą. Teraz się tam dzieciaki przeciskają.'],
   'Hanka odstawia pudełko na najwyższą półkę.'),{cost:5,self:'Hanka mówi, że Wyrzyk skupuje od dzieci wtyczki z Klęcznika.'}),
  (s.day===15||s.day===16&&s.period===1)&&f.prWireAsk&&f.prWireAnswer&&act(s,'prWireShow','„Pożyczy mi pani tę wtyczkę? Pokażę ją rodzicom”.',D(
   [2,'Zaraz. Niech ksiądz nie bierze gołą ręką.'],
   'Hanka wysypuje wtyczkę do małego pudełka po paście do butów. Denko wciska obcasem.',
   [2,'I niech ksiądz powie, że jak który ma w domu taką, to ja mu za nią dam zwykłą sprzączkę. Mnie już i tak nie chcą słuchać.']),
   {cost:3,add:['Wtyczka w pudełku']})
 ];
}
function personal(s,place){
 const f=s.flags, night=s.period===3;
 if(s.hero==='priest'){
  if(place==='wyrzyk'&&!night)return [
   !f.prBetrayed&&!f.prLesson&&!(s.day===16&&s.period===1)&&act(s,'prAlphabet','Siądę z chłopcem przy zeszycie i pomogę mu pisać.',D(
    'Chłopiec zakrywa dłonią kleksy. Przez dłuższą chwilę składa litery swojego imienia, ale przy ostatniej znowu ucieka mu ołówek.',
    [5,'Jak ksiądz kogo uczy, to można przyjść we dwóch?'],
    ['ja','A masz kogoś chętnego?'],
    [5,'Spytam taty. Tylko ja sam, dobrze?']),
    {relations:{Franek:1}}),
   !f.prBetrayed&&(f.prAlphabet||f.prPermission)&&s.period===2&&s.day<20&&s.day!==18&&act(s,'prLesson','Zaczekam, aż Janek wróci z obory. Zaproponuję wspólną lekcję.',D(
    f.prAlphabet?'Franek wypada na ganek i szepcze ojcu do ucha, że czekasz przy stole. Janek zerka na zegar.':'Janek wyciera ręce w spodnie i zerka na zegar.',
    ['ja','Pół godziny wystarczy.'],
    [17,'Dobrze. Tylko przy tej lampie to ja muszę od okna, bo mi ręka cień robi.']
   ),{facts:[{who:[RPG.actor(s),'Janek'],fact:'lessonAgreed',source:'wyrzyk'}]}),
   !f.prBetrayed&&f.prLesson&&s.period===2&&s.day<20&&s.day!==18&&act(s,'prAfterDark','Pokażę Frankowi i jego ojcu, jak napisać „Jan”.',D(
    'Janek siada na najdalszym końcu stołu. Franek chce mu od razu prowadzić rękę, dostaje więc za zadanie ostruganie ołówka. Pod koniec lekcji na papierze da się już rozpoznać imię, za to z ołówka została ledwie jedna trzecia.',
    [17,'Dajcie mi, księże, tę kartkę. Jutro spróbuję sam.']),
    {relations:{Janek:1},self:'Janek pierwszy raz napisał przy tobie własne imię. Kartkę schował za pazuchę.'})
  ];
  if(place==='plebania'&&!night)return [
   f.prTalkPay&&act(s,'prAccounts','Przepiszę rachunki Leona i zaniosę je do zakrystii.',D(
    'Przy zakupie wosku Leon zanotował tylko ilość. Godzinę później znajdujesz koszt pod inną datą, wciśnięty między wino a naprawę dachu.',
    [3,'Pięćdziesiąt groszy za pisanie. Weź od razu, póki pamiętam, gdzie wpisać.']
   ),{money:50,account:'Leon',cost:75}),
   s.debts.walek>0&&act(s,'prSettleDebt','Zostawię u Józefy '+zl(s.debts.walek)+' dla Walka za podwodę.',D(
    'Józefa odlicza pieniądze, zawija je w kawałek gazety i wciska w szparę za ramą lustra.',
    [28,'Drozdowi? To dobrze, że mi ksiądz mówi. Jeszcze bym mu za mąkę drugi raz zapłaciła.']),
    {money:-s.debts.walek,debt:-s.debts.walek,creditor:'walek',self:'Pieniądze dla Walka czekają u Józefy na plebanii.'}),
   !f.diaryRumor&&act(s,'prGossip','Spytam Józefę, kto zajmował przede mną izbę na górze.',D(
    [28,'Poprzedni wikary. Dnia jednego zapłacił mi do końca miesiąca za pranie, a nazajutrz już go nie było.'],
    ['ja','A co się stało?'],
    [28,'Wyjechał. To proboszczowi było przykro, że się z nim nawet nie pożegnał.']),{flags:['diaryRumor']}),
   f.diaryRumor&&act(s,'prChest','Poproszę Józefę o rzeczy po wikarym.',D(
    'Józefa zagląda pod kredens i z pewnym oporem wyciąga spod krótszej nogi oprawny w skórę notes. Wewnątrz kredensu pobrzękują filiżanki.',
    [28,'Jak ksiądz skończy, to proszę mi odnieść.'],
    'Na tylnej wyklejce widzisz rzut dzwonnicy, a pod nim słupek godzin. Najczęściej powtarza się siódma wieczór. Na czytanie przydałoby się trochę spokoju. Za cmentarnym murem, na ławce, nikt nie będzie ci zaglądał przez ramię.'),{add:['Notes wikarego']}),
   (f.prBell||f.prChest||f.prFourth)&&act(s,'prBellKey','Poproszę Leona o klucz do piwnicy pod dzwonnicą.',D(
    [3,'Tylko mi zamknij za sobą. Raz zostawiłem otwarte na czas sumy i musiałem potem po całej piwnicy dzieci szukać.'],
    'Razem z kluczem proboszcz podaje ci ogarek świecy.'),{add:['Klucz do dzwonnicy']})
  ];
  if(place==='kosciol')return [
   s.period===2&&act(s,'prBell','Posłucham dzwonów od strony chóru.',D(
    'Jeden po drugim milkną oba czynne dzwony. Trzeci, pęknięty, nie ma nawet serca. Gdy dzwonnik zamyka drzwi, kamienne płyty pod twoimi stopami zaczynają drżeć.',
    f.prFourth?'Poznajesz głęboki głos, który w sobotę o północy słyszałeś na wieży. Tym razem dobiega cię spod samych płyt.':'Od strony schodów do piwnicy dobiega niski pomruk.',
    f.prChest?'Wyjmujesz notes. Dochodzi siódma.':'Ciekawe, czy poprzedni wikary też go słyszał. Józefa powinna wiedzieć, co się stało z jego rzeczami.')),
   (f.prBell||f.prChest||f.prFourth)&&act(s,'prCellar',f.prBellKey?'Otworzę drzwi i zejdę pod dzwonnicę.':'Przecisnę się do piwnicy przez wąskie okienko.',D(
    f.prDarkWire?'Na wysokości zaznaczonej na mankiecie belki spod stropu wyłania się przewód w drucianym oplocie. Te same haki trzymają go aż do podłogi.':null,
    'Pod schodami, gdzie tynk odpada całymi płatami, ktoś przytwierdził do fundamentu żelazne pudło. Do grubej wiązki kabli przywiązano sznurkiem kartkę. Rozpoznajesz godło Rzeczypospolitej i datę sprzed siedmiu lat.',
    'Na widok zielonych paciorków wciśniętych między miedziane zwoje cofasz rękę.',
    f.prDiscTalk?'Takie same szklane paciorki widziałeś pod rondlem Józefy.':f.prForbidden?'Przypominasz sobie ostrzeżenie z Łomży.':'Kiedy odwracasz głowę, po murze wciąż wędrują zielone plamy.'),
    {cost:f.prBellKey?60:120,flags:['prWires']},f.prBellKey?null:[3,14],
    (f.leonKnows?'Marynarka':'Sutanna')+' zaczepia się o pręt. Nim zeskoczysz z powrotem na ziemię, masz już w niej dziurę na szerokość dłoni. Proboszcz powinien mieć klucz.',{cost:120}),
   f.prCellar&&!f.prWires&&f.prBellKey&&act(s,'prWires','Zejdę tym razem po schodach, z kluczem od proboszcza.',D(
    'Za płatami opadłego tynku widać kabel grubości przedramienia, przytwierdzony do fundamentu żelaznymi klamrami. Na wojskowej przywieszce widnieje godło Rzeczypospolitej i data sprzed siedmiu lat.'))
  ];
  if(place==='bolek'&&f.impostor&&!night&&s.day>=17&&!f.prMet)return [
   act(s,'prHorse','Przysiądę się do woźnicy, który tak mi się przygląda.',D(
    [37,'Ksiądz Lis, prawda?'],
    'Ruchem głowy potwierdzasz. Woźnica przesuwa się, żebyś mógł usiąść. Widocznie coś go bawi, bo ani na chwilę nie przestaje się uśmiechać.',
    [37,'Toć my, bracie, na pierwszym roku razem do rektora na dyżury chodzili. Pamiętasz, jak nas jego psisko za każdym razem witało?'])),
   f.prHorse&&f.seminaryDetail&&act(s,'prMet','Pirat? Wystarczyło zajść go od ślepego oka.',D(
    'Woźnica poklepuje cię po kolanie i śmieje się tak głośno, że Bolek wychyla się z sieni.',
    [37,'A już myślałem, żeś mnie zapomniał. Zmizerniałeś, bracie. Co oni tu dają jeść?']),
    {self:'Pies rektora ocalił twoje dobre imię. A właściwie imię Antoniego.'}),
   f.prHorse&&act(s,'prMet','Powiem mu po cichu, gdzie poznałem Lisa.',D(
    'Kiedy kończysz, woźnica zdejmuje z ławy swój kożuch. Zanim odejdzie, nachyla się do ciebie.',
    [37,'A jego matce kto powie?'],
    'Zanim zdążysz odpowiedzieć, woźnica idzie do stajni po konia.'),
    {flags:['driverKnows'],self:'W drodze do Łomży woźnica wiezie twoją tajemnicę.'}),
   f.prHorse&&act(s,'prMet','Spróbuję wmówić mu, że pomylił roczniki.',D(
    [37,'Toby musiało być dwóch Lisów. No, proszę. A ja bym przysiągł, że ten sam.']),
    {},[0,16],D(f.leonKnows?'Woźnica zerka na twoją pożyczoną marynarkę.':'Woźnica przygląda ci się tak długo, że zaczynasz się pocić pod koloratką.',[37,'To ja przy okazji w Łomży dopytam.']),{san:-1,flags:['driverWary'],self:'Woźnica obiecał zasięgnąć języka w seminarium.'})
  ];
  if(f.prChest&&place==='cmentarz')return [
   act(s,'diaryRead','Przeczytam na ławce pod murem zapiski dawnego wikarego.',D(
    'Początkowo zaznaczał tylko dni, kiedy nie mógł usnąć. Dalej, przy coraz gorszym piśmie, pojawiają się nazwy pól i odległości od kościoła, starannie wymierzone krokami.',
    '„Za furtką od cmentarza, wzdłuż zakopanego przewodu aż do olszyny, mogę odróżnić poszczególne słowa. Dziś wołał mnie do siebie mój brat Jan. Próbowałem sobie przypomnieć, ile miał lat, kiedyśmy go chowali. Musiałem napisać do matki”.',
    'Na ostatniej stronie podliczył, ile dostanie za stół i szafę. Bilet kolejowy do Warszawy kupił już w marcu.'),
    {self:'W notesie poprzednika znalazłeś przebieg przewodu między cmentarzem a olszyną.'})
  ];
 }
 if(s.hero==='milk'){
  const file=owns(s,'Pilnik Kazika');
  if(place==='warsztat'&&!night)return [
   (!f.jdNew||f.jdAccess||!f.jdKey&&!f.jdIntruder)&&act(s,'miWardrobe',f.jdSecret?'Wrócę przez okno po poszewki.':f.jdAccess?'Wrócę na górę po poszewki.':'Zapytam Sawickiego, czy mogę wejść do izby Kazika.',D(
    f.jdSecret?'Z szopy bez trudu sięgasz parapetu. Na dole Sawicki akurat uruchomił tokarkę.':f.jdAccess?'Schody pod tobą skrzypią. Za drzwiami wszystko tak, jak ostatnio.':[33,f.miGift?'Jadziu, tę koszulę to ja sobie zostawię na święta. A po swoje płótno zajrzyj do kufra, nim się myszy dobiorą.':'Jadziu, weź ty stamtąd przy okazji to twoje płótno. Już mi się myszy do kufra dobierają.'],
    f.miCut?'Długo nie możesz się zdecydować, czy otworzyć kufer. Pod paznokciem została ci jeszcze nitka z odprutego kołnierza.':null,
    'Wszystkie sześć poszewek leży jak dawniej pod przykryciem. Na pięciu wyszyłaś sobie czerwoną nitką J. S. Szóstej nie zdążyłaś wykończyć. Wciąż tkwi w niej igła, a tam, gdzie dotykała płótna, rozlała się brązowa plama.',
    'Pod spodem znajdujesz skórzany zwijak na narzędzia. Z najdłuższej przegródki ktoś wyjął pilnik.',
    file?'Przymierzasz ten, który odzyskałaś od woźnicy. Rdzawy odcisk na skórze pokrywa się z nim co do ząbka.':null)),
   f.miWardrobe&&!f.miSheets&&act(s,'miInitials','Dokończę monogram i zabiorę poszewki.',D(
    'Zanim przystępujesz do ostatniej litery, długo obracasz igłę w palcach. Kiedy wychodzisz, stary czeka już z kawałkiem szpagatu, żeby ci związać tobołek.'),
    {flags:['miSheets'],add:['Poszewki z monogramem J. S.'],self:'W domu masz już wszystkie sześć poszewek wyprawnych.'}),
   f.miWardrobe&&!f.miSheets&&act(s,'miSheets','Oddam płótno Sawickiemu. Niech je komuś podaruje.',D(
    'Stary patrzy na ostatnią, niedokończoną poszewkę. Składa ją starannie i chowa do kieszeni fartucha. Pozostałe obiecuje zanieść wdowie po kolejarzu.'),
    {village:'Tośka otrzyma pięć poszewek z niedoszłej wyprawy ślubnej Jadwigi.'})
  ];
  if(place==='kuznia'&&!night)return [
   (f.kazikClue||f.jdFileSeen||f.miWardrobe||file)&&act(s,'miFile','Spytam Hankę, czy pamięta pilnik Kazika z trzema karbami.',D(
    [2,'Pamiętam. Sprzedałam, jak minął rok. Choć tyle mi się z jego długu wróciło.'],
    ['ja','A za co ci był winien?'],
    [2,'Za dwie pary raków do łażenia po żelazie. Jedną mi potem Stach przyniósł, żebym ząb wspawała. Do dziś po nią nie zaszedł.'],
    'Hanka zza miecha wyciąga parę niewielkich obręczy z zębami. Przy jednej zwisa ucięty pasek z twoją srebrną sprzączką. Dałaś kiedyś Kazikowi stare trzewiki do zelowania.'),
    {flags:['miSawClasp'],add:['Sprzączka z trzewika']}),
   !f.miCourt&&!f.miNoSuit&&act(s,'miWalk',f.wladekHope?'Przypomnę Władkowi o obiecanym spacerze.':'Zaproponuję Władkowi spacer nad rzekę.',D(
    'Władek myje ręce nad cebrzykiem. Kiedy podajesz mu ręcznik, dostrzegasz, że zdążył się już uczesać mokrymi palcami.',
    [32,'Zaczekasz na mnie przy przystani? Muszę jeszcze ogień wygarnąć.'],
    f.wladekHope?[32,'I chustkę weź, tę modrą. Ładnie ci w niej.']:null),
    {flags:['miCourt'],relations:{Władek:1}}),
   !f.miCourt&&!f.miNoSuit&&act(s,'miCourt','Poproszę Władka, żeby nie posyłał już do nas swatów.',D(
    [32,'Moja matka znowu u was była?'],
    'Wzdycha i wyciera ręce w fartuch.',
    [32,'Już ja jej powiem. Tylko jak będziesz szła jutro po mleko, to zajdź i do nas. Bo gotowa twojej matce jeszcze mleko wypomnieć.']),
    {self:'Z Władkiem umówiliście się, że położy kres zalotom swojej matki.'})
  ];
  if(place==='przystan'&&f.miWalk&&!night&&!f.miReturn)return [
   act(s,'miPier','Usiądę obok Władka na wyciągniętej łodzi.',D(
    'Władek przyniósł dwa jabłka. Jedno daje tobie, drugie obraca w ręku, dopóki nie przychodzi ci do głowy, że pewnie chciałby cię tą ręką objąć.',
    ['ja','No co?'],
    [32,'Jadzia, ja bym chciał raz do was przyjść i nic nie naprawiać.'],
    ['ja','A kto ci każe z tym młotkiem latać?'],
    [32,'Jak ostatnio przyszedłem bez niego, to twoja mama mi swojego pożyczyła.'])),
   f.miPier&&act(s,'miKiss','Zabiorę mu jabłko i przysunę się bliżej.',D(
    'Obejmuje cię tak ostrożnie, że musisz mu sama poprawić rękę. Pachnie szarym mydłem, a za uchem ma smugę sadzy. Ścierasz mu ją kciukiem.',
    ['ja','Przyjdź w przyszłą niedzielę. Po obiedzie.'],
    [32,'Bez młotka?'],
    ['ja','Po mnie.']),
    {flags:['miReturn','wladekDate'],relations:{Władek:2},san:1,self:'W przyszłą niedzielę po obiedzie jesteś umówiona z Władkiem.'}),
   f.miPier&&act(s,'miReturn','Powiem mu szczerze, że sama jeszcze nie wiem.',D(
    [32,'To dobrze, żeś mi powiedziała.'],
    'Wreszcie nadgryza jabłko. Jeszcze długo siedzicie na łodzi i plujecie pestkami do wody.'),{relations:{Władek:1}})
  ];
  if(place==='wiatrak'&&f.miSawClasp)return [
   act(s,'miStach','Pokażę Stachowi sprzączkę. Skąd ją miał?',D(
    'Stach wyciąga po nią rękę, a ty zamykasz dłoń.',
    [10,'Daj no, pokaż z drugiej strony.'],
    ['ja','Z drugiej strony jest moje imię.'],
    'Siada na dolnym stopniu schodów i głaszcze kciukiem łysą skórę na kostce.'),
    {flags:['miHesitation']}),
   f.miHesitation&&act(s,'miRope','Usiądę obok i poczekam, aż sam się odezwie.',D(
    file?'Kładziesz między wami pilnik. Stach gładzi kciukiem trzy nacięcia.':null,
    [10,'Ja mu mówię, że w tym gównie to się zabiję. A on na to, że jego Jadźka całe odpusty w tych sprzączkach przetańczyła.'],
    'Mimowolnie prostujesz nogę, na której trzewik po każdym tańcu obcierał ci piętę.',
    ['ja','Gdzieście byli, Stachu?'],
    [10,'Na Siódemce. Ja wlazłem pierwszy i spuściłem mu sznur.'],
    ['ja','Wciągnąłeś go?'],
    'Stach pobladł. Wpatruje się we własne ręce, jakby to na nich spodziewał się znaleźć odpowiedź.'),
    {flags:['kazikTrail'],self:'Od Stacha wiesz, że Kazik doszedł z nim aż do Siódemki.'},file?null:[0,14],
    'Przesiedzieliście tak dobrą godzinę. Kiedy wstajesz, Stach odwraca się twarzą do ściany.',{cost:60})
  ];
  if(place==='klos'&&f.dentedCan&&f.trustedJozek&&!night)return [
   act(s,'miCream','Poproszę Józka, żeby sprawdził ze mną, ile mleka brakuje.',D(
    'Przy ostatniej bańce chłopak dla pewności przelewa wszystko jeszcze raz.',
    [31,'Dziś pół kwarty, Jadzia. W piątek toś mówiła, że cała.'],
    ['ja','A próbowałeś, czy przez to wgniecenie nie cieknie?'],
    [31,'Całą noc na gazecie stała w mleczarni. Rano można było czytać.'],
    'Józek przynosi ci garść mąki w chustce. Tak zeszłej zimy wytropił kunę na strychu.'),{add:['Mąka w chustce']})
  ];
  if(place==='mleczarnia'&&f.jdNew)return jdGuest(s);
  if(place==='mleczarnia'&&f.miCream&&owns(s,'Wgnieciona kanka')){
   const tracks=f.miFlour&&night&&!f.miLid&&noticed(s,'bareFeet',[4,17]);
   return [
    !night&&act(s,'miFlour','Na noc oprószę mąką podłogę wokół wgniecionej kanki.',D(
     'Mleko zostawiasz przy oknie. Na wierzchu kładziesz pokrywkę, podkładając pod nią patyczek. Jeśli kto uniesie wieko, patyk stuknie o podłogę. Wrócisz tu nocą.'),{remove:['Mąka w chustce']}),
    f.miFlour&&night&&!tracks&&!f.miLid&&act(s,'miLid','Poszukam w mące tropów złodzieja.',D(
     'Wiatr uchylił okiennicę i nawiał do środka suchych liści. W mące widać same esy-floresy. Mleka znowu ubyło.')),
    tracks&&act(s,'miLid','Uchylę wieko po cichu.',D(
     'Spod pokrywki, tuż nad powierzchnią mleka, spogląda na ciebie para oczu. Pomiędzy krzaczastymi brwiami utkwił kożuch. Przez dobrą chwilę żadne z was się nie rusza.',
     [38,'A zamknijże, dziewczyno. Zimno.']),
     {flags:['miGuest']},[3,16],
     'Patyczek z trzaskiem pęka pod twoim butem. Z wnętrza kanki pryska ci mleko w oczy. Zanim je przetrzesz, słyszysz jeszcze, jak ktoś maleńkimi pięściami bębni po parapecie.'),
    night&&f.miGuest&&!f.miPact&&act(s,'miCup','„Dam ci spodek mleka co noc, tylko do bańki mi nie właź”.',D(
     [38,'Głęboki?'],
     ['ja','Po ojcu mam taki od filiżanki.'],
     'Przez chwilę zza pokrywki słychać ciche mlaskanie.',
     [38,'Ten z Łomży, ze złotym brzeżkiem? Ten może być.'],
     'Z dna kanki wyłania się pomarszczona łapka. Kładzie ci na dłoni mokrą złotówkę.'),
     {flags:['miPact','chochlikAlly'],money:100,self:'Za nocny poczęstunek gość z mleczarni zapłacił ci srebrną złotówką.'}),
    night&&f.miGuest&&!f.miPact&&act(s,'miPact','Wystawię go razem z kanką na dwór.',D(
     'Zanim dotrzesz do drzwi, z kanki dobiegnie tak długa i zawiła obelga pod adresem twojej rodziny, że nawet Józek miałby się czego nauczyć.'),{remove:['Wgnieciona kanka']})
   ];
  }
 }
 if(s.hero==='tramp'){
  const cap=owns(s,'Czapka z podszewką');
  if(place==='warsztat'&&!night)return [
   act(s,'stBeam','Pogadam z Sawickim. Może zarobię przy kołach.',D(
    'Stary każe ci zdjąć znad warsztatu pęk jesionowych szprych. Ledwie wsunąłeś rękę za belkę, a już masz w garści płaską butelkę z drucianym uchem. Pod szkłem brzęczy drobna moneta.',
    [33,'Wiedziałem, że któryś z was w końcu po nią przyjdzie.'],
    'Dopiero teraz spostrzegasz, że kołodziej odłożył strug. Podsuwa ci pod nogi stołek, żebyś mógł bezpiecznie zejść.'),{money:25}),
   f.stBeam&&act(s,'stFund',f.sbStory?'„Panie Sawicki, co się stało z pieniędzmi na wesele?”':'Spytam, z kim odkładałem pieniądze.',D(
    f.sbStory?[33,'A jak myślisz, z czegośmy tym ludziom płacili, co go przez dwa tygodnie szukali?']:[33,'Z moim Kazikiem.'],
    [33,'Po coś ty mu, Stachu, nagadał, że w tym żelastwie po lesie złoto siedzi?'],
    'Próbujesz wytrząsnąć ostatni grosz. Utknął w szyjce, a stary czeka, aż mu odpowiesz.',
    f.stachMemory||f.stRecall?['ja','Mnie tam szło o miedź. Za miedź Bolek płacił od ręki.']:[33,'Idź do Bolka, jak ci pamięć nie służy. On wam ten kram skupował.']),
    {self:'Za belką u Sawickiego została reszta waszych wspólnych oszczędności.'})
  ];
  if(place==='bolek'&&!night)return [
   ...stSalesAtBolek(s),
   f.sbSilent&&f.sbPrivate&&!(s.day===18&&s.period===2)&&act(s,'stReturnReason','„Pamiętasz, Boluś, jakeś mnie pytał, kiedy się ze mną tak porobiło?”',D(
    'Bolek odkłada ręcznik i zagania ostatnich gości spod szynkwasu do stołu pod oknem.',[6,'No, teraz mów.']),
    {cost:2}),
   f.stReturnReason&&!f.sbTellReason&&!(s.day===18&&s.period===2)&&sbTellBolek(s),
   f.sbTaste&&f.sbTellReason&&act(s,'stOwnBottle','„Boluś, a jakbym chciał tego, co sam pijesz?”',D(
    'Bolek zagląda za przepierzenie. Wraca z kubkiem, który stawia tak, żeby od szynkwasu nie było widać, co ci nalał.',
    'Powąchałeś i już wiesz. Od jesieni do wiosny matka gotowała ci taki sam kompot z suszonych gruszek.',
    [6,'Cicho, bo mi jeszcze każą sprzedawać.']),{cost:5,hp:1}),
   f.sbFib&&act(s,'stDoctor','„A pytałeś o tego doktora od serca?”',D(
    [6,'Posłałem kartkę z furmanem. Wiesz, com dostał?'],'Z fartucha wyciąga złożony na czworo papier. Na odwrocie kartki z nazwiskiem doktora ktoś niebieskim ołówkiem wyrysował końską głowę.',[6,'Był taki. Leczył konie.']),{cost:3}),
   f.stDoctor&&!f.stKeepFib&&act(s,'stAdmitFib','„Nie było żadnego doktora, Boluś. Tak mi się palnęło”.',D(
    'Bolek wygładza na kolanie zmiętą kartkę.',
    [6,'A ja sobie myślę, że jak tobie pomogło, to może i mojej pomoże. Ona po schodach już bez odpoczynku nie wejdzie.'],
    'Podsuwa ci kartkę i czeka, aż sam ją wrzucisz do pieca.'),{cost:4,relations:{Bolek:-1},facts:[{fact:'doctorLie',source:s.node,who:['tramp','Bolek']}]}),
   f.stDoctor&&!f.stAdmitFib&&act(s,'stKeepFib','„Końskie serce też serce. Mnie pomógł”.',D(
    [6,'To powiesz mojej, jak wróci. Jużem jej obiecał, że go sprowadzę.'],
    'Z kuchni dobiega kaszel. Bolek odwraca się ku drzwiom. Zanim tam wejdzie, składa kartkę na czworo i wkłada do kieszeni.'),{cost:3,self:'Bolek wciąż wierzy, że znasz lekarza dla jego żony.'}),
   (f.stachMemory||f.stRecall||f.stFund||f.stAskBolek||f.trDate)&&act(s,'stReceipt',f.sbLedger?'„Boluś, znalazłeś ten rachunek od butów?”':f.stachMemory||f.stRecall?'Co przyniosłem, jakem wrócił bez Kazika?':'Masz jeszcze rachunki z września dwudziestego trzeciego roku?',D(
    f.sbLedger?'Bolek wyciąga spod szynkwasu otwarty zeszyt. Kwit z butami włożył między kartki na zakładkę.':'Bolek zaczyna od najnowszego zeszytu. Dopiero kiedy mu przypominasz, że wtedy jeszcze miał obie jedynki, schyla się po drewniane pudło spod szynkwasu.',
    [6,'Patrzaj. Tuś wziął sznura dziesięć sążni, dwie świece i pół litra.'],
    ['ja','A com przyniósł?'],
    [6,'Buty. Jedną parę. Przysięgałeś mi, że swoje.'],
    'Na marginesie Bolek narysował kanciastego Niemca spod lasu. Tak oznaczał, skąd pochodził towar.'),{san:-1})
  ];
  if(place==='niemiec')return [
   f.stLead&&!night&&act(s,'stVisit','Zaprowadzę Jadwigę do miejsca, gdzie sypiałem.',D(
    'Na drabinie podajesz jej rękę. Ze zdziwieniem patrzysz, jak bez pomocy przerzuca nogę przez wysoki próg. Przed ślubem Kazik chciał jej pokazać, gdzie trzymacie worki. Teraz ona pierwsza znajduje haczyk.',
    f.trScrape?[9,'Czemuś swoje zeskrobał?']:[9,'To on te litery robił. Po tym krzywym ogonku poznam.'],
    'Klęka na podłodze i obrysowuje palcem ślad po bucie. Kiedy wychodzicie, sama zdejmuje z haka kawałek sznurka i chowa go za pazuchę.'),{cost:45,flags:['stNames','kazikTrail'],relations:{Jadwiga:1},village:'Jadwiga poznała drogę do skrytki w Niemcu.'}),
   act(s,'stNames','Zajrzę za blachę tam, gdzie dawniej sypiałem.',D(
    'Wciągasz się przez wyrwę w brzuchu maszyny. Z siennika ptaki wyniosły niemal całą słomę. Kiedy odgarniasz płótno, odsłaniasz obrysy dwóch par butów wycięte scyzorykiem w miękkiej okładzinie podłogi.',
    'Mniejsza para ma pod obcasem napis K. SAWICKI. Na swoim obrysie poznajesz szczerbę po gwoździu, na który nadziałeś się kiedyś w tartaku. Jedne i drugie buty zwrócone są noskami w stronę Bielu.')),
   f.stNames&&!f.stRecall&&act(s,'stRelive','Stanę w swoich śladach i spróbuję sobie przypomnieć, po cośmy tu przyszli.',D(
    'Musisz schylić głowę, żeby się zmieścić pod rurą. W tej samej chwili przypominasz sobie, jak Kazik nabił sobie o nią guza. Przytrzymywał na czole mokry łach i jedną ręką próbował rozsznurować but.',
    [34,'Stach, a pijawki? Tyś widział, ile ich tam siedzi?'],
    'W końcu dał ci oba buty. Kiedy wiązałeś je za sznurowadła na kiju, od strony Siódemki zerwało się stado kaczek. Kazik pokazał ci między trzcinami wąską ścieżkę, którą mieliście obejść najgłębszą wodę.',
    !f.stachMemory&&'Usiłujesz sobie przypomnieć, który z was pierwszy wszedł w trzciny. Widzisz już pole za wsią i siebie, jak wracasz przez nie sam. A przecież to ty przyszedłeś po niego do warsztatu, jeszcze przed świtem.'),
    {flags:['stRecall','kazikTrail'],self:'Pamiętasz, jak się Kazik wzbraniał przed pójściem boso na Biel.'},f.stReceipt||f.stachMemory?null:[1,15],
    'Stoisz tak długo, aż drętwieje ci kark. Pamiętasz, że Bolek kupował wszystko, co stąd wynosiłeś. Może ma jeszcze stare rachunki.',{flags:['stAskBolek'],san:-1}),
   f.stRelive&&!f.stRecall&&f.stReceipt&&act(s,'stBare','Zdejmę buty i przyłożę je do śladów Kazika.',D(
    'Obcasy wystają o dwa palce poza kreskę. Pamiętasz teraz, jak przed świtem wyciągałeś Kazika z warsztatu. Potem już tylko to, jak na skraju mokradeł usiłowałeś wcisnąć stopy w tamte buty. Dalej szedłeś boso. Niosłeś je pod pachą aż do tylnych drzwi karczmy.'),
    {flags:['stRecall','kazikTrail'],san:-1,self:'Z Bielu wróciłeś boso, z butami Kazika pod pachą.'})
  ];
  if(place==='klos'&&!night&&!sbWalkedAway(s))return stJadwiga(s);
  if(place==='magazyn'&&!night&&f.sbCourier)return [
   act(s,'stCourier','Poszukam woźnicy, któremu kupiec oddał paczkę.',D(
    'Poznajesz wóz po świeżo zbitych burtach. Zanim podejdziesz, woźnica wsadza stopę w szprychy i zeskakuje na ziemię.',
    ['ja','A pan w okularach dzisiaj też nad wodą? Mam dla niego jeszcze parę blaszek.'],
    [37,'To już do Walentego. Tamten się na tym nie zna, zabiera, co mu ludzie zniosą.'],
    'Ze szpary między deskami wyciąga strzęp znajomej gazety. W środku odciśnięty jest rządek cyfr.'),{cost:15,flags:['sbDealerLead'],self:'Woźnica poradził ci spytać Walentego o części skupowane nad rzeką.'})
  ];
  if(place==='kosciol'&&!night&&owns(s,'Zegarek żołnierza')){
   const dayOf=key=>s.log.find(l=>l.topic===key)?.day;
   return [
    act(s,'stTime','Porównam zegarek żołnierza z zegarem na wieży.',D(
     'Żeby rozróżnić wskazówki na małej tarczy pod daszkiem wieży, musisz stanąć na kamieniu przy bramie. Według zegarka w twojej dłoni kościelny spóźnia się już dobry kwadrans.',
     'Przesuwasz wskazówki z powrotem i jeszcze raz sprawdzasz obie tarcze.'),{cost:3}),
    f.stTime&&s.day>dayOf('stTime')&&s.day>=dayOf('sbWatch')+2&&act(s,'stTimeAgain','Sprawdzę, czy zegarek znów się spieszy.',D(
     'Zdejmujesz czapkę, żeby zasłonić szkło przed słońcem. Siedemnaście minut do przodu. Zrównujesz obie tarcze. Nim zdążysz zamknąć kopertę, minutowa wskazówka sama obraca się o siedemnaście kresek.',
     'Za plecami słyszysz brzęk tłuczonej szyby i zaraz potem chłopięcy płacz. Na drodze od plebanii nie widać żywego ducha.'),{cost:4,self:'Zegarek żołnierza wyprzedza zegar na wieży o siedemnaście minut.',effect:t=>t.world.events.sbGlass=t.time+17}),
    f.stTimeAgain&&!f.stSaved&&s.time<s.world.events.sbGlass&&noticed(s,'stPane',[4,17])&&act(s,'stSaved','Zagrodzę chłopcom drogę przy oknie zakrystii.',D('Kiedy nadbiegają, wystawiasz nogę. Obręcz zatacza krąg wokół buta. Łapiesz wyślizgujący się z małej dłoni kij, nim uderzy w szybę.','Na zegarze pod daszkiem dochodzi właśnie ta minuta. Zza całego szkła, od strony pustej zakrystii, słyszysz jeszcze jedno cichutkie chlipnięcie.'),{cost:s.world.events.sbGlass-s.time,san:1,village:'Chłopcy z obręczą pobiegli dalej. Szyba w zakrystii ocalała.'}),
    f.stTimeAgain&&!f.stSaved&&act(s,'stGlass',s.time<s.world.events.sbGlass?'Poczekam przy bramie i popatrzę na drogę do plebanii.':'Obejdę kościół, poszukam stłuczonego szkła.',s.time<s.world.events.sbGlass?'Od wsi biegną chłopcy z obręczą. Jeden z nich potyka się i wypuszcza z ręki kij. Szyba w oknie zakrystii pęka z tym samym wysokim brzękiem. Jeszcze zanim mały otworzy usta, wiesz, jak będzie płakał.':s.time>s.world.events.sbGlass+30?'Zamiast szyby w ramę wstawiono kawałek deski. W szparze między kamieniami wciąż tkwią dwa kawałki szkła.':'Pod oknem zakrystii kościelny zbiera kawałki wybitej szyby. Chłopiec z obręczą wyciera nos w rękaw.',{cost:Math.max(1,s.world.events.sbGlass-s.time),san:-1})
   ];
  }
  if(place==='kuznia'&&!night)return [
   ...sbSales(s,false),
   f.sbHammer&&act(s,'stHammer','Sprawdzę, czy dźwignia nadal trzyma.',D('Chłopiec porusza miechem tak lekko, że po drodze może sobie jeszcze raz po raz podrzucić jabłko.',[2,'No, dobra. Jak obiecałam, tak będzie.'],'Dostajesz od Hanki dwadzieścia groszy. Chłopak śmieje się nad ogryzkiem.'),{money:20,cost:3,account:'Hanka'}),
   owns(s,'Mosiężna ważka')&&act(s,'stFix','Poproszę Hankę, żeby wyprostowała skrzydło ważki.',D(
    'Hanka zaciska w imadle dwie deseczki. Między nimi, ostrożnie, rozpłaszcza pogięte skrzydło.',
    [2,'Dmuchnij. Ale zejdź mi z drogi, jakby miało polecieć.'],
    'Zanim nabierasz powietrza, od strony drzwi cienki głosik powtarza „dmuchnij”. Hanka upuszcza obcęgi.'),{cost:35,remove:['Mosiężna ważka'],add:['Gadająca ważka'],relations:{Hanka:1}}),
   owns(s,'Mosiężna ważka')&&act(s,'stSell','Zostawię ważkę Hance za złotówkę.',D([2,'Tylko mi powiedz, czym to się karmi.'],'Wychodzisz z kuźni ze złotówką. Do samej studni ktoś woła za tobą głosem Hanki.'),{money:100,remove:['Mosiężna ważka']})
  ];
  const ash=place==='przystan'&&f.sbWarmTalk&&!night&&act(s,'stAsh','Zajrzę do znajomego pod pancerzem.',D('Po omacku sięgasz po garnuszek. Palce przechodzą przez zetlałą tkaninę rękawa. W głębi, na posłaniu z sitowia, leżą kości w zapiętym po szyję mundurze.',f.sbWarTalk&&'Na spodzie płyty poznajesz rysy po wiośle. Gdy uderza o nie woda, rozlega się ten sam stuk, przy którym obaj zamilkliście.',f.sbGift?'Na menażce poznajesz rysę po swoim nożu.':'Spod metalowego kubka unosi się smużka pary.'),{cost:25,san:-2});
  if(ash&&(!cap||!(f.sbSnag||f.oldCap)))return [ash];
  if(cap&&(f.sbSnag||f.oldCap)&&['pastwisko','przystan','grobla','olszyna','wiatrak'].includes(place)){
   const first=s.log.find(l=>l.topic==='stWind'),echo=s.log.find(l=>l.topic==='stEcho');
   const hear=f.stEcho&&!f.stTurn&&s.day>=17&&s.day>echo?.day&&place!==echo.node&&place!=='wiatrak'&&noticed(s,'capSide',[4,17]);
   return [
    ash,!f.capDrone&&stWind(s),
    f.stWind&&!f.stTurn&&s.day>first?.day&&place!==first.node&&act(s,'stEcho','Przystanę pod wiatr. Czyje to słowa?',D(
     '„Stasiu, wyłaź”. Mógłbyś przysiąc, że to Bolek. Podnosisz ręce do głowy i głos urywa się w połowie następnego słowa. Kiedy opuszczasz dłonie, w lewym uchu słyszysz własne chrząknięcie, tylko jakieś takie cienkie.'),{cost:3}),
    hear&&act(s,'stTurn','Przekręcę czapkę daszkiem do tyłu.','Tym razem wołają od prawego ucha. Gdy trzymasz czapkę na wyciągniętej ręce, pod podszewką drapie coś małego. W wiatraku wciąż masz igłę i nitkę.'),
    place==='wiatrak'&&f.stTurn&&!f.capDrone&&act(s,'stSeam','Podejdę pod okno i rozpruję szew nad uchem.',D(
     'Pod ostatnią nitką tkwi nóżka mosiężnej ważki. Podważasz ją igłą. Owad jest ciężki jak kula do karabinu, a zamiast jednego skrzydła ma tylko zmięty listek blachy.',
     'Na przeciągu w jego brzuszku zaczyna się kręcić maleńki wiatraczek. Z otwartego pyszczka słyszysz, jak po raz drugi dzisiaj odchrząkujesz.'),
     {flags:['capDrone'],add:['Mosiężna ważka'],self:'W szwie czapki siedziała ważka. Na wietrze powtarzała zasłyszane słowa.'},[3,16,'Szczypce'],
     'Nić puszcza nagle. Przytrzaskujesz dłonią mosiężne skrzydełka. Z pogiętego odwłoka wysypują się drobniutkie kółka. Ostatniego szukasz w słomie na próżno.',{cost:25,flags:['sbCrushed'],add:['Pognieciona ważka']}),
    f.capDrone&&(owns(s,'Mosiężna ważka')||owns(s,'Mosiężny chrabąszcz'))&&act(s,'stCapReturn','Wszyję znajomka z powrotem. Przywykłem, że ktoś się do mnie odzywa.','Obszywasz w podszewce miejsce wielkości pięciogroszówki. Podczas roboty kichasz. Za chwilę czapka kicha ci prosto w ucho.',{remove:['Mosiężna ważka','Mosiężny chrabąszcz'],san:1}),
    owns(s,'Gadająca ważka')&&act(s,'stTeach','Nauczę ważkę przywoływać psa.','Na czwarty gwizd spod wierzby wybiega znajomy kundel. Kiedy przestajesz gwizdać, pies nadal siedzi z nosem przy twojej kieszeni.',{san:1})
   ];
  }
 }
 return [];
}
function stWind(s){
 return act(s,'stWind','Odkrzyknę i sprawdzę, skąd mnie wołają.',D(s.flags.sbVoices?'Tamten głos zawsze dochodził z domu. Teraz wołają od pola, chociaż między tobą a rzeką nie widać żywego ducha.':null,'Wracasz kilkanaście kroków. Za osłoną krzaków wiatr cichnie i więcej już nic nie słyszysz. Kiedy ruszasz dalej, tuż przy uchu odzywa się bardzo ciche „Stachu”. Tym razem nie odpowiadasz.'));
}
// Pilna odpowiedź należy do tej rozmowy, a nie do każdej kolejnej wizyty.
function sbWalkedAway(s){
 const l=s.log.at(-1);
 return l?.node==='klos'&&/^(stAvoid|stRefuse|stPart)/.test(l.topic);
}
function sbInTalk(s){
 const l=s.log.at(-1);
 return l?.node===s.node&&(['stConfess','stBoots','stBlank','stReceiptOnly','stLie','stTrace','stApology'].includes(l.topic)
  ||s.node==='sbSunday'&&['stAlone','stRepeat'].includes(l.topic))
  &&s.time<(s.node==='sbSunday'?RPG.at(16,12):RPG.limit);
}
function sbAnswers(s){
 const last=s.log.at(-1).topic;
 const options=stJadwiga(s).filter(c=>c&&c.topic!=='stAvoid'&&(last!=='stBoots'||['stLead','stDecline'].includes(c.topic)));
 if(last!=='stConfess'||!options.some(c=>c.topic==='stRefuse'&&s.time+c.ok.cost<=(s.node==='sbSunday'?RPG.at(16,12):RPG.limit))){
  options.push(act(s,s.flags.stPart?'stPart'+last:'stPart','„Jadźka, daj mi chwilę”. Odejdę.',D(
   'Jadwiga robi ci miejsce. Odchodzisz. Po kilku krokach słyszysz za sobą jej głos.',
   [9,s.node==='klos'?'Jak wrócisz, zastukaj od kuchni.':'Będę w domu, Stachu.']),{cost:1,flags:s.node==='sbSunday'?['sbGone']:[]}));
 }
 return options;
}
function stJadText(s){
 const f=s.flags;
 const last=s.log.at(-1),here=last?.node===s.node&&last.day===s.day;
 if(f.stVisit)return 'Jadwiga ma w ręku kawałek sznurka z waszej skrytki. Powoli rozwiązuje pętelkę, którą kiedyś pokazywałeś Kazikowi.';
 if(f.stLead)return 'Jadwiga włożyła już buty po ojcu. Przypomina ci, że będzie czekać przy dolnej skrzyni Niemca, od pola.';
 if(f.stDecline)return 'Jadwiga stara się zapamiętać narysowaną przez ciebie drogę. Wygładza czubkiem buta ziemię, zanim ktokolwiek zdąży podejść.';
 if(f.stBoots)return 'Jadwiga czeka, aż powiesz, czy pójdziesz z nią do wraku. Rąbek chustki owinęła sobie tak ciasno wokół palca, że aż pobielał.';
 if(f.stRepeat&&(!here||last.topic!=='stRepeat'))return 'Jadwiga podchodzi sama. Pyta, czy pamiętasz jeszcze coś z tamtej drogi.';
 if(f.stRepeat)return 'Janina nadal trzyma w dłoniach obie ręce córki. Jadwiga usiłuje zawiązać chustkę. W końcu matka poprawia jej węzeł pod brodą.';
 if(f.stAlone)return 'Jadwiga przysuwa się bliżej, żebyś mógł mówić ciszej. Pyta, jak daleko zaszliście razem.';
 if(f.stRefuse)return 'Kiedy znów podchodzisz, Jadwiga sprawdza, czy jesteście sami. Janina odeszła, zanim zdążyłeś się odezwać.';
 if(f.stConfess&&(!here||last.topic!=='stConfess'))return 'Jadwiga wychodzi ci naprzeciw. Tym razem o nic nie pyta. Patrzy ponad twoim ramieniem w stronę matki.';
 if(f.stConfess)return 'Janina jest już tak blisko, że słyszysz jej ciężki oddech. Jadwiga patrzy ci w oczy. Wciąż czeka, aż powtórzysz matce, z kim wyszedłeś tamtego ranka.';
 if(f.stLie)return 'Na twój widok Jadwiga zaciska usta i ogląda się na drogę do warsztatu Sawickich.';
 if(f.stApology&&s.log.at(-1)?.topic==='stApology')return 'Jadwiga czeka. Za płotem sąsiadka przystanęła znowu, tym razem niby to przy psie.';
 if(f.stTrace&&!f.stBlank&&!f.stReceiptOnly)return 'Jadwiga wciąż czeka na odpowiedź. Gładzi tasiemkę, którą wyjęła z kieszeni, aż rozprostowują się wszystkie załamania.';
 if(f.stMark)return 'Jadwiga czyści podeszwę o kamień. Po rysunku nie ma śladu.';
 if(f.stReceiptOnly)return 'Jadwiga podaje ci patyk. Wciąż czeka, aż pokażesz jej znak z marginesu zeszytu.';
 if(f.stReceipt&&f.stBlank)return 'Jadwiga już z daleka widzi, że wracasz od karczmy. Zamiast się przywitać, wyciąga z kieszeni tasiemkę od buta.';
 if(f.stPromise)return 'Jadwiga ogląda się w stronę karczmy. Obiecałeś przecież spytać Bolka o zeszyt.';
 if(f.stBlank)return 'Jadwiga wygładza na dłoni kawałek szarej tasiemki. Widziałeś już taką przy sznurowadłach.';
 if(f.sbCanPaid)return 'Jadwiga zakłada na łokieć pałąk naprawionej bańki. Z daleka pokazuje ci na palcach, ile ją kosztowałeś.';
 if(f.sbMend)return 'Jadwiga pokazuje ci pałąk. Twoja zawleczka wciąż trzyma. Na ostrym końcu owinęła kawałek płótna, żeby nie zaczepiał o ubranie.';
 if(f.sbShame&&!f.stachMemory&&!f.stRecall)return f.trScrape?'Kiedy Jadwiga podnosi rękę na powitanie, chowasz dłoń za plecami. Do ciemna czyściłeś paznokcie, a pod jednym wciąż siedzi okruszek farby z waszej skrytki.':'Jadwiga wypatruje kogoś ponad głowami ludzi. Na wspomnienie toastu za umarłych robi ci się gorąco pod kołnierzem.';
 return f.stachMemory?'Jadwiga osłania od wiatru płomień zapałki, którą podaje starej kobiecie. Przypominasz sobie, jak osłaniała tamtą lampę.':'Jadwiga wypatruje kogoś ponad głowami przechodniów. Zobaczyła cię. Jeszcze możesz skręcić w bok.';
}
function stJadwiga(s){
 const f=s.flags,known=f.stRecall||f.stachMemory;
 const witness=(fact,...who)=>[{fact,source:s.node,who:['tramp',...who]}];
 const sunday=s.node==='sbSunday';
 const until=sunday?RPG.at(16,12):RPG.limit;
 if(!f.stConfess)return [
  !known&&!f.stBlank&&(f.trDate||f.stNames)&&act(s,'stTrace','„Jadźka, pod Niemcem znalazłem nazwisko Kaźka”.',D(
   [9,'A gdzie? W środku?'],['ja',f.stNames?'Na podłodze, pod obcasem. Ktoś oba buty obrysował.':'Na ścianie. I miesiąc nawet jest. Wrzesień.'],
   'Jadwiga skręca w palcach róg chustki.',[9,'Stasiu, a tyś go tam widział?']),{cost:3,flags:['stAskBolek'],facts:witness('kazikSign','Jadwiga')}),
  !known&&!f.stBlank&&act(s,'stBlank',f.stTrace?'„Nie pamiętam, Jadźka. A ty kiedy go ostatni raz widziałaś?”':'„Jadźka, przypomnij mi, kiedyś ostatni raz widziała Kazika”.',D(
   [9,'A pamiętasz, jakem mu przed ślubem przyszywała tasiemki do butów?'],
   ['ja','Nie pamiętam, Jadźka. Naprawdę.'],
   'Sięga do kieszeni. Wyciąga z niej kawałek szarej tasiemki i rozprostowuje go na twojej dłoni.',
   [9,'To jak sobie przypomnisz, powiedz mi chociaż, czy te buty miał na nogach.']),{cost:5,flags:['stAskBolek'],facts:witness('kazikGap','Jadwiga')}),
  !known&&f.stBlank&&!f.stReceipt&&act(s,'stPromise','„Popytam u Bolka. On wtedy brał w zastaw, co kto przyniósł”.',D(
   [9,'Sama już byłam. Mnie powiedział, że starą księgą napalił w piecu.'],
   'Zabiera tasiemkę, ale nim zdąży ją schować, jeszcze raz przytyka ci koniec do rękawa, żebyś zapamiętał kolor.'),{cost:2,relations:{Jadwiga:1},self:'Obiecałeś Jadwidze spytać Bolka o buty.'}),
  !known&&f.stReceipt&&act(s,'stReceiptOnly','Opowiem o butach z rachunku. Nie wiem, czyje były.',D([9,'A w środku, pod piętą, była skóra naszyta na krzyż?'],['ja','Ja ich nawet przed oczami nie mam. W zeszycie stało, że para.'],[9,'A mnie przysięgał, że ten zeszyt spalił. Przy butach też rysował, skąd je miał?']),{cost:5,facts:witness('shoes','Jadwiga')}),
  !known&&f.stReceiptOnly&&act(s,'stMark','„Narysował Niemca. Więcej tam nie stoi”.',D('Patykiem kreślisz w ziemi kanciaste plecy Niemca, tak jak je narysował Bolek.',[9,'Z takim kominem? To już wiem, z której strony patrzeć.'],'Nim wstaniesz, Jadwiga zagarnia rysunek podeszwą.'),{cost:3,facts:witness('receiptMark','Jadwiga')}),
   known&&f.sbShame&&!f.stLie&&!f.stApology&&s.time+4<=until&&act(s,'stApology','„Przepraszam cię, Jadźka. Tyle razy miałem do was zajść”.',D(
    'Jadwiga chce ci odpowiedzieć, ale obok was przystaje sąsiadka. Czekacie oboje, aż kobieta poprawi chustkę i ruszy dalej.',
    [9,'A ile razy ja ci otwierałam, Stachu? Jeszcze cię było słychać na drodze, a ja już przy furtce. I zawsześ skręcał.']),{cost:3,relations:{Jadwiga:1}}),
  known&&s.time+6<=until&&act(s,'stConfess',f.stLie?'„Jadźka, skłamałem. Byłem wtedy z Kazikiem”.':f.stRecall?'Powiem Jadwidze, że poszliśmy z Kazikiem na Biel.':'„Jadźka, byłem wtedy z Kazikiem. Widziałem, jakeś z lampą czekała”.',D(
   f.sbDenyFault&&!f.stLie&&'Chciałeś jej od razu powiedzieć, że to on nalegał. Kiedy Jadwiga robi krok w twoją stronę, cofasz się aż pod płot.',
   f.sbShame&&!f.sbGuilt&&'Aż do ostatniego słowa patrzysz na własne buty. Kiedy wreszcie podnosisz głowę, widzisz, że Jadwiga patrzy w to samo miejsce.',
   f.stBlank?'Na dźwięk imienia Kazika Jadwiga wyciąga rękę, jakby chciała ci oddać tasiemkę. W połowie drogi zatrzymuje dłoń.':'Jadwiga przestaje poprawiać zawinięty brzeg chustki.',
   f.stLie&&s.log.at(-1)?.topic!=='stLie'?[9,'Przecie mówiłeś, żeś go już wtedy od tygodnia nie widział.']:f.stLie?[9,'Dopiero co patrzyłeś mi w oczy i mówiłeś, żeś go nie widział.']:[9,'A kiedym po chałupach chodziła, jak głupia pytała, toś mi co powiedział?'],
   !f.stLie&&['ja','Żem go wcale nie widział.'],
   f.sbGuilt?'Chcesz ją przeprosić za tamten ranek. Zdołałeś ledwie wymówić jej imię, kiedy Jadwiga obróciła się ku furtce.':'Jadwiga ogląda się przez ramię. Janina jest jeszcze za daleko, żeby was usłyszeć.',
   [9,'Mamo! Chodź no tutaj!'],
   [9,'Powiesz jeszcze raz. Od początku, od tego, jak wyszliście.']),{cost:4,relations:{Jadwiga:-1},flags:['sbShame'],facts:witness('kazikTogether','Jadwiga'),self:'Jadwiga usłyszała od ciebie, że wyszliście razem.'}),
  known&&act(s,'stLie','Skłamię. „Ja go już wtedy od tygodnia nie widziałem”.',D([9,'Nawet w warsztacie?'],['ja','Nawet tam.'],'Jadwiga powtarza cicho ostatnie słowo. Widzisz, jak próbuje przypomnieć sobie jeszcze coś, o co miała cię zapytać.',[9,'To muszę jeszcze raz do starego.']),{cost:2,flags:['sbShame'],facts:witness('kazikDenial','Jadwiga')}),
  act(s,'stAvoid',sunday?'Schowam się za wozem, aż Jadwiga przejdzie.':'Przeczekam za węgłem, aż Jadwiga wejdzie do izby.',sunday?'Za szprychami koła miga czerwona spódnica. Kiedy wstajesz, Jadwiga jest już po drugiej stronie placu.':'Pies Kłosów wyczuwa cię i zaczyna szczekać. Uchodzisz przez porzeczki jak chłopaczek przyłapany na kradzieży jabłek.',{cost:5,san:known?-1:0,flags:sunday?['sbGone']:[]})
 ];
 const told=f.stRepeat||f.stAlone;
 return [
  !f.stRepeat&&act(s,'stRepeat',f.stRefuse||f.stAlone||s.log.at(-1)?.topic!=='stConfess'?'Poproszę, żeby Janina przyszła. Powtórzę wszystko.':'Powtórzę przy Janinie, że wyszliśmy razem.',D(
   'Jadwiga robi matce miejsce przy sobie. Patrzysz na starszą z kobiet. Tak ci łatwiej zacząć.',
   ['ja','Przyszedłem po niego przed świtem. Poszliśmy do żelaza. Wróciłem sam.'],
   [30,'A moja chodziła do was co dzień.'],[9,'Mamo, daj mu skończyć.'],
   'Janina chwyta córkę za ręce. Teraz widzisz, że Jadwidze tak drżą palce, że nie może nawet zawiązać chustki.'),{cost:8,flags:['stAnswer'],facts:[...witness('kazikTogether','Jadwiga','Janina'),...witness('dawn','Jadwiga','Janina')],self:'Janina usłyszała, że wróciłeś bez Kazika.'}),
  !told&&act(s,'stAlone','„Tylko tobie, Jadźka. Nie dam rady przy matce”.',D(
   f.stRefuse||s.log.at(-1)?.topic!=='stConfess'?'Jadwiga ogląda się za siebie. Nie przywołuje matki.':'Jadwiga wychodzi matce naprzeciw. Przez chwilę mówią coś do siebie tak cicho, że nie sposób rozróżnić słów. Janina odchodzi.',
   [9,'Teraz możesz?'],['ja','Po niego przyszedłem ja. Jeszcze ciemno było.'],[9,'I on tak od razu z tobą poszedł?'],['ja','Tego ci nie powiem. Pamiętam, jak już byliśmy pod Niemcem.']),{cost:5,flags:['stAnswer'],facts:witness('dawn','Jadwiga')}),
  !told&&act(s,'stRefuse','„Nie będę drugi raz mówił”. Odejdę.',D(
   'Janina zatrzymuje się o krok od was.',[30,'Jadziu, coś chciała?'],[9,'Nic już, mamo. Później.'],
   'Wystarczyłoby odwrócić głowę, żeby sprawdzić, czy Jadwiga za tobą patrzy. Idziesz prosto przed siebie.'),{cost:2,flags:sunday?['sbGone']:[],relations:{Jadwiga:-1}}),
  told&&s.time+11<=until&&act(s,'stBoots','Powiem jej, co pamiętam z drogi.',D(
   f.stRecall?['ja','Pod mokradłami zdjął buty. Miałem je na kiju, za sznurówki.']:['ja','Bał się, że ojcu przemoczy buty. Potem już tylko pamiętam, jakem boso wracał.'],
   'Jadwiga pociera kciukiem kostki lewej dłoni.',
   [9,'Powiedziałam mu, że jak mi na ślub przyjdzie w tych ojcowych, to mu na środku kościoła każę je zdjąć.'],
   'Stoisz przy niej, aż sama odrywa rękę od ust.',[9,'Zaprowadzisz mnie tam?']),{cost:10,facts:witness('boots',...s.log.at(-1)?.topic==='stRepeat'&&s.log.at(-1).node===s.node?['Jadwiga','Janina']:['Jadwiga'])}),
  f.stBoots&&!f.stDecline&&act(s,'stLead','„Pójdę z tobą. Zaczekam przy Niemcu, póki widno”.',D(
   [9,'Wezmę sobie buty po ojcu. Nie będziesz mnie niósł przez wodę.'],
   'Zawiązuje supeł na rogu chustki. Zawsze tak robiła, kiedy ktoś jej coś obiecał.'),{cost:3,relations:{Jadwiga:1},self:'Za dnia masz spotkać się z Jadwigą pod Niemcem.'}),
  f.stBoots&&!f.stLead&&act(s,'stDecline','„Nie pójdę tam więcej”.',D([9,'To chociaż narysuj. Tu, na ziemi.'],'Przytrzymuje ci rękaw, póki czubkiem buta nie zaznaczysz drogi do mokradeł.'),{cost:5,facts:witness('route','Jadwiga')})
 ];
}

function lastNight(s){
 const f=s.flags;
 const toBank=f.retreat?'Walenty odbiera od Janka pieniądze, podpisuje kwit i wskazuje drogę do łodzi. Kiedy Janek kręci głową, drugi mężczyzna zachodzi go od tyłu.':
 'Janek wchodzi na pomost i odbiera od przewoźnika długi hak. Kiedy pochyla się nad wodą, spod desek uderza w oczy białe światło.';
 const anchored=f.ropeJan||owns(s,'Lina');
 const prepared=f.lightJan&&(f.warning||f.files||f.marshVoice||f.diaryRead||f.cacheFound);
 const mechanism=!f.retreat&&f.sketch;
 const located={cost:s.left,flags:['alert','located']};
 return {title:'Przeładunek torfu',face:76,...D(toBank,
 f.lightJan?'Na wozie pali się twoja latarnia. W jej świetle na rękawie przewoźnika widać czerwoną jaskółkę.':'Kasztanka cofa się, a koło wozu zapada w grząski brzeg.',
 f.searchParty?'Od strony zakrętu rzeki trzy razy ktoś uderza w blachę. Między gałęziami przesuwa się nisko nad wodą światełko.':f.tell&&'Na grobli od strony wsi pojawiają się światła dwóch latarni.'),
 choices:[
  mechanism&&s.hero==='priest'&&act(s,'prCall','Zawołam do ludzi przy łodzi. „Kto z was miał stanąć przy korbie?”',D(
   'Jeden z nich machinalnie odwraca się ku olchom. Idziesz za jego spojrzeniem. Między korzeniami, w żelaznym jarzmie, tkwi ramię korby.',
   ['ja','Stać! Ręce precz!'],
   'Przewoźnik puszcza uchwyt. Uderzenie od spodu rozrzuca deski pomostu. Kiedy docierasz do wyrwy, od wody słychać cichy szept.',
   [17,'Księże, ja tu nie mogę wstać.'],
   f.searchParty||f.tell?'Woda zalewa wyrwę. Zdejmujesz koloratkę i zaznaczasz nią pal, żeby nad wodą było widać, gdzie szukać.':'Zanim sprowadzisz ludzi, woda zamknie się nad wyrwą. Zdejmujesz koloratkę i zaznaczasz nią właściwy pal.'),
   {...located,self:'Przy palu z białą koloratką spod wody odezwał się Janek.'}),
  mechanism&&s.hero==='milk'&&act(s,'jdMarks','Zejdę pod pomost od strony, po której na rysunku stał drugi człowiek.',D(
   f.kazikTrail||f.jdDesk?'Tuż nad wodą znajdujesz na belce podwójne nacięcie. Kazik tak znaczył drewno, zanim przyłożył piłę.':'Przeciskasz się bokiem pod pierwszą belką. Tak samo, jak pod wozem, kiedy przyjdzie w biegu poprawiać dno skrzyni z bańkami.',
   'Żelazny uchwyt zaczyna się obracać. Cofasz rękę w ostatniej chwili. Deski nad tobą rozchodzą się z trzaskiem. Przez szparę przelatuje czapka Janka i spada na wodę.',
   ['ja','Jasiu!'],[17,'Jadźka?'],
   'Słyszysz go z drugiej strony grubej blachy. Na brzegu łamiesz po kolei gałęzie, żeby ludzie z łodzi trafili tu nawet po ciemku.'),
   {...located,self:'Pod pomostem Janek odpowiedział na twoje wołanie. Z brzegu widać drogę po złamanych gałęziach.'}),
  mechanism&&s.hero==='tramp'&&act(s,'stRatchet','Zablokuję zapadkę przy korbie, zanim obróci się po raz drugi.',D(
   'Na pierwszy stuk klękasz przy żelaznym kole. Między zęby wsuwasz trzonek znalezionego pod deską młotka. Trzonek strzela, ale klin zostaje w środku.',
   f.stachMemory||f.stRecall?'Pamiętasz, jak Kazik naglił cię wtedy, żebyś już puścił. Teraz czekasz, aż koło całkiem znieruchomieje.':'Od drżenia żelaza aż ci zęby dzwonią.',
   'Kiedy wstajesz, na pomoście leży już tylko hak. Poniżej, za kratą, miga skrawek Jankowego rękawa. Próbujesz podnieść kratę. Ktoś z dołu pomaga ci z całej siły.',
   'Do świtu udaje się wam podważyć jeden róg na tyle, żebyś mógł wsunąć pod niego kamień.'),
   {...located,self:'Wiesz, gdzie podważyć kratę. Ktoś od środka pomagał ci ją podnieść.'}),
  prepared&&act(s,'signal',f.retreat?'Oświetlę obu mężczyzn. „Janku, za tobą!”':'Zaświecę pod pomost. Poszukam drugiego końca przewodu.',D(
   f.retreat?'Zdejmujesz latarnię z wozu. W jej świetle widzisz, jak Walenty chwyta Janka za nogi, a tamten drugi trzyma go pod pachy. Łódź pod ich ciężarem nabiera wody.':'Pod deskami błyska korba. Janek szarpie się, próbuje wypuścić hak, ale palce u obu rąk ma zaciśnięte na drzewcu.',
   f.retreat?[17,'Walenty, puść!']:[17,'Zakręć!'],
   f.retreat?'Dopadasz końca pomostu, kiedy Walenty odpycha się od pali. Przez chwilę masz Janka na wyciągnięcie ręki. Chwytasz go za kołnierz i już czujesz pod palcami kark, gdy na drugim brzegu ktoś napręża linę. Łódź szarpie w bok. W ręku zostaje ci garść baraniego futra.':
   'Kiedy wreszcie udaje ci się ruszyć korbę, spod wody wychodzi żelazna krata. Janek wypuszcza hak i zapada się między belkami. Z dołu słyszysz jego przekleństwo, potem głośny łomot, jakby ktoś zatrzasnął klapę.',
   f.retreat?'Przywiązujesz chustkę do gałęzi na wprost miejsca, w którym łódź przybiła do brzegu. '+(f.searchParty||f.tell?'Kiedy na grobli pokazuje się Józwa, dajesz mu znak latarnią.':'Latarnia wystarcza jeszcze na drogę do sołtysa.'):
   'Kładziesz latarnię na boku. Za kratą, o dobre dwa sążnie pod tobą, Janek zasłania oczy przed światłem. Widzisz, jak porusza ustami. Słowa docierają do ciebie dopiero wtedy, kiedy on już milczy.',
   f.retreat?null:[17,'Hela wie, gdzie jestem?']),
   {cost:s.left,flags:['alert'],self:f.retreat?'Potrafisz pokazać Józwie, gdzie Walenty dobił do brzegu z Jankiem.':'Janek żył, gdy zwołano ludzi. Wiesz, gdzie szukać zejścia za kratę.'}),
  anchored&&act(s,'anchor','Rzucę Jankowi pętlę i zaprę linę o słup.',D(
   f.retreat?'Janek łapie sznur, ale mężczyzna na pomoście wyjmuje nóż. Ostatnie, co widzisz, to ostrze przecinające konopie.':'Janek wsuwa rękę w pętlę. Przez chwilę czujesz jego ciężar. Potem ktoś mocno ciągnie za drugi koniec i aż do rana nie możesz sobie przypomnieć, po co tu jesteś.',
   f.retreat?'Budzisz się o świcie. W zaciśniętej dłoni trzymasz strzęp płaszcza Walentego.':'O świcie lina jest wciąż napięta. Trzykrotnie szarpiesz za koniec. Spod pomostu odpowiadają ci trzy szarpnięcia.'),
   {cost:s.left,san:-2,self:f.retreat?'Wiesz, kto przeciął linę i zabrał Janka.':'Ktoś pod pomostem wciąż żyje. Znasz miejsce, od którego zacząć poszukiwania.'}),
  act(s,'rush','Rzucę się na pomost.',D(
   'Dopadasz do Janka i chwytasz go za rękaw. Ktoś krzyczy ci prosto do ucha, że już za późno.',
   'Leżysz na boku, z policzkiem przyciśniętym do mokrej darni. Przez trawę widzisz urwany postronek. Od strony rzeki zrywa się stado dzikich gęsi. Jest już widno.',
   f.retreat?'W błocie obok leży guzik z płaszcza Walentego.':'W kieszeni masz pudełko zapałek, którego wczoraj tam nie było.'),
   {cost:s.left,add:[f.retreat?'Guzik Walentego':'Zapałki'],san:-2,self:'Nie pamiętasz kilku godzin z nocy na piątek.'},[3,14],
   'Deska pęka pod stopą. Po uderzeniu w głowę odzyskujesz przytomność dopiero o świcie. Na deskach ktoś odcisnął zakrwawioną dłoń.',{cost:s.left,hp:-3,san:-2,self:'Krew na deskach pomostu wyznacza miejsce, gdzie urwał się ślad Janka.'}),
  act(s,'runBack',f.searchParty?'Zawołam Hankę i pokażę jej, gdzie przybić.':f.tell?'Wybiegnę na groblę naprzeciw ludziom z latarniami.':'Pobiegnę po pomoc do sołtysa.',f.searchParty?D(
   ['ja','Hanka! Tutaj!'],
   'Po trzecim uderzeniu słyszysz już tylko skrzypienie dulek. Wyciągasz się na deskach i chwytasz za dziób łodzi. Hanka podaje ci koniec liny.',
   f.retreat?['ja','Za nimi! Wzięli Janka!']:['ja','Świeć pod pomost!'],
   f.retreat?'Hanka odpycha się wiosłem od pala. Zanim łódź wyjdzie na nurt, za zakrętem cichnie plusk wioseł tamtych.':'Hanka opuszcza latarnię tak nisko, że płomień przygasa. Z wody wystaje rękaw. Kiedy za niego ciągniesz, wyławiasz pustą kapotę.',
   f.tell?'Od strony szosy nadbiega Helena z Józwą. Helena wyrywa mu z ręki latarnię i schodzi po stopniach aż do wody.':'Z szosy zbiega Józwa z ludźmi od młyna. Pokazujesz im, gdzie ostatni raz było widać Janka.'):
   f.tell?D(
    'Na grobli wpadasz prosto na Józwę. Za nim biegnie młynarczyk z drugą latarnią.',
    [0,'Helena nas przysłała. Gdzie on?'],
    f.retreat?['ja','Zabrali go łodzią!']:['ja','Przy pomoście!'],
    f.retreat?'Józwa posyła chłopaka po łódź do młyna. Do pierwszego zakrętu biegniecie brzegiem, dalej po ciemku nie sposób przejść przez trzciny.':'Kiedy dobiegacie na miejsce, światło pod deskami już zgasło. Józwa kładzie się na brzuchu i po sam łokieć zanurza rękę w wodzie.'):
   D(
   'Na szosie oglądasz się jeszcze raz. W miejscu, gdzie stał Janek, dostrzegasz tylko dwa rozkołysane światła.',
   'Józwa otwiera okno, wysłuchuje cię do końca i woła przez ramię, żeby mu podali spodnie. Wracacie w siedmioro. Na przystani nie ma już nawet łodzi.'),
   {cost:s.left,flags:['alert'],self:'Pamiętasz, w którym miejscu stał Janek. Do rana Józwa i jego ludzie przeszukali obie strony pomostu.'})
 ].filter(Boolean)};
}
function placeFace(id,d,p){
 if(p===3){
  if(id==='kosciol')return 51;
  if(['plebania','rozalia','bolek','kuznia','klos','warsztat','wyrzyk','magazyn'].includes(id))return 69;
 }
 if(id==='toska'&&d===16)return 67;
 if(id==='magazyn'&&(d>18||d===18&&p>0))return 68;
 return places[id][1];
}
// Starsze zapisy między wyborem a „Dalej” mają obraz sprzed zmiany ilustracji.
function resultFace(l){
 if(l.face>=50)return l.face;
 if(l.title==='Przeładunek torfu')return 76;
 if(places[l.node])return placeFace(l.node,l.day,l.period);
 if(l.node==='prNight'&&l.next==='prTower')return 60;
 return ({prWalk:52,prWreck:52,prHill:52,prChurchHistory:60,prGraves:65,prNightGraves:65})[l.topic]
  ??sceneFaces[l.node]??l.face;
}
// Przy wczytaniu odtwarzamy kurs z dziennika. Sama umowa nie oznacza wyjazdu.
const milkTrip=180, janLeaves=RPG.at(20,21), loadingEnds=janLeaves-30;
function villageHours(s){
 const d=s.day,p=s.period;
 const trip=s.flags.jdHired&&s.flags['jdRun'+d]&&s.log.find(l=>l.topic==='jdRun'+d);
 const back=trip?trip.until+milkTrip:0;
 const jan=s.time>=janLeaves?'wyjazd':s.time<back?'mleko':
  d===16&&p===1?'plac':d===17&&p<2?'kuznia':
  d===18&&p===1?'olszyna':d===18&&p===2?'bolek':'wyrzyk';
 const plans=d===18&&p===0;
 const party=d===20&&s.flags.searchParty;
 return {jan,back,plans,party,searching:party&&s.time>=janLeaves,
  pawlukAway:plans&&!s.flags.holdField||d===16&&p===1,
  helenaAway:plans&&!s.flags.objection};
}
// Gracz może wyjść i wrócić. Ograniczenie dotyczy tylko pracy i rozmów z mieszkańcami.
function visitingHours(s,id,hours,actions){
 if(s.period===3)return;
 for(const c of actions){
  if(!c||!c.ok||c.ok.travel||c.ok.sleep)continue;
  const k=c.topic;
  let end=RPG.at(s.day,23),reason='Nie zdążysz przed końcem wieczoru o 23:00.';
  if(id==='plac'&&hours.jan==='plac'||k==='sleeveAsk'||k==='hook'&&hours.jan==='kuznia'){
   end=RPG.at(s.day,18);
   reason=id==='plac'?'O 18:00 kończy się targ.':'Janek zabierze hak i wyjdzie o 18:00.';
  }else if(id==='wyrzyk'&&hours.jan==='wyrzyk'&&cartTopics.has(k)){
   if(s.day===18)end=RPG.at(18,12);
   if(s.day===20)end=janLeaves;
   if(s.day===18||s.day===20)reason=s.day===18?'O 12:00 Janek idzie do olszyny.':'Janek odjedzie o 21:00. Nie wystarczy już czasu.';
  }else if(hours.party&&(id==='plac'||id==='kuznia')){
   end=janLeaves;
   reason='O 21:00 Hanka i Józwa ruszają nad rzekę.';
  }else if(id==='magazyn'&&['askTrials','keyAsk','boundary','objection','holdField','meeting'].includes(k)){
   end=RPG.at(s.day,hours.plans?12:18);
   reason='Gospodarze i mierniczy rozejdą się o '+RPG.clock(end)+'.';
  }else if(!['miPier','miKiss','miReturn'].includes(k)&&!['kuznia','plac','plebania','wyrzyk','bolek','warsztat','rozalia','pastwisko','klos','toska'].includes(id))continue;
  c.latest=end-Math.max(c.cost,c.failCost);
  if(k==='ride'||k==='trailCart'||k==='searchParty')c.latest=loadingEnds;
  if(s.time>c.latest)c.locked=reason;
 }
}

function milkReturn(s,id,back,actions,special){
 const d=s.day,time=RPG.clock(back);
 const franek=d===18&&!s.flags.objection;
 const straightToRiver=d===18&&back===RPG.at(18,12);
 if(id==='wyrzyk'){
  const onward=d===17?' i zajedzie prosto do kuźni.':straightToRiver?' i pojedzie prosto do olszyny.':d===18?' i w południe ruszy do olszyny.':'.';
  special.text+='\n\nJanek wróci z Łomży około '+time+onward;
  if(s.time+3<=back&&!s.flags['askJanTrip'+d])actions.push(act(s,'askJanTrip'+d,franek?'„Franiu, tata zdąży do olszyny?”':'„Pani Heleno, długo mu schodzi u piekarza?”',D(
   [franek?5:16,d===17?'Jak mu pozwolą, to by tam i do wieczora siedział. Ale dziś Hanka czeka z kołem. Kazałam mu nawet do domu nie zajeżdżać.':
    d===18?(franek?'Zdąży. Michał będzie na niego czekał na rozstajach.':'Dziś nawet chleba nie weźmie. Michał w południe czeka na niego na rozstajach.'):
    d===19?'Póki nie wyjmą chleba z pieca. Obiecał mi przywieźć ciepły bochenek na pole.':
    'Zwykle czeka na chleb, ale dziś ani myśli. Przed wieczorem musi jeszcze przyszykować wóz.']),{cost:3}));
 }
 if(!straightToRiver&&id===(d===17?'kuznia':'wyrzyk')){
  actions.push(act(s,null,'Zaczekam na powrót Janka do '+time+'.',d===17?
   'Hanka daje ci do łuskania miskę bobu. Kiedy na dnie zostaje garść łupin, na podwórze wjeżdża kasztanka. Janek zeskakuje z kozła i wprost z drogi bierze się do koła.':
   franek?'Franek posuwa się na ławie, żeby i dla ciebie starczyło miejsca. Pierwszą furmankę oboje bierzecie za jego ojca. Drugiej już nie sposób pomylić. Janek z daleka macha wam czapką.':
   'Siadasz na przyzbie i pomagasz Helenie obierać marchew. Najpierw słyszysz, jak na zakręcie dzwonią puste bańki. Za chwilę Janek staje w furtce z lejcami w ręku.',{cost:back-s.time}));
 }
}

function villageScene(s,id){
 const [title,,base]=places[id],d=s.day,p=s.period,f=s.flags;
 const face=placeFace(id,d,p);
 if(d===20&&p===3&&f.witness)return lastNight(s);
 const night=p===3,dusk=p===2,final=d===20&&night;
 const hours=villageHours(s),departed=hours.jan==='wyjazd';
 const onTrip=hours.jan==='mleko',janAway=hours.jan!=='wyrzyk';
 if(id==='klos'&&s.hero==='tramp'&&sbInTalk(s))return {face:9,title:'U Kłosów',...D(stJadText(s)),choices:sbAnswers(s)};
 const last=s.log.at(-1),just=last?.node===id&&last.day===d&&last.period===p?last.topic:null;
 const atFair=id==='plac'&&d===16&&p===1;
 let description=base;
 if(id==='plac')description='Na tablicy pod wierzbą ktoś przybił do ogłoszenia o nowych miedzach dwie podeszwy, które zdarł, chodząc w tej samej sprawie do gminy.';
 if(id==='magazyn'&&(d>18||d===18&&p>0)){
  description='Wozy mierniczych odjechały po obiedzie. Plany zostały w stodole do podpisu sołtysa.';
 }
 if(id==='wyrzyk'){
  if(onTrip)description=d===17?'Franek siedzi w pustej stajni na przewróconym cebrzyku. Przez otwarte wrota ma dobry widok na drogę z Łomży.':'Drzwi stajni stoją otworem. W miejscu, gdzie zwykle wisi chomąto, Helena rozwiesiła do wyschnięcia mokry worek.';
  else if(janAway)description=departed?(night?'Franek śpi na ławie w kożuchu ojca. Gdy w sieni skrzypi deska, przez sen chwyta obiema rękami za kołnierz.':'Wóz odjechał o dziewiątej. Helena trzyma jeszcze lampę na progu. Na ziemi, gdzie stała kasztanka, pies wyjada rozsypany owies.'):
   ['Franek i jego ojciec są jeszcze przy wadze. Helena na chwilę zeszła z targu do domu. Próbuje zagrodzić wejście na podwórze drabiną. Janek zabrał jej furtkę, żeby mieć na czym postawić wagę.',f.receiver?'Obie puszki leżą pod gankiem. Na kawałku sznurka Franek ćwiczy wiązanie węzłów.':f.phone?'Franek przyniósł zza stodoły koniec grubego drutu. Czeka na ciebie z puszką w dłoni.':'Janek poszedł do kuźni. Franek od śniadania szuka pustych puszek.',p===1&&f.wireDone?'Helena wypatruje męża na drodze od olszyny. Odłożyła na ławę igłę, dratwę i kawałek skóry.':p===1?'Michał zabrał Janka do olszyny. Obaj obiecali wrócić przed wieczorem.':'Helena odgrzewa mężowi kolację. Poszedł po tytoń do Bolka, a siedzi już drugą godzinę.'][d-16];
  else if(d===19&&dusk)description=f.supper?'Franek na ławie ćwiczy wiązanie supełków na ślepo. Helena prosi, żebyście ściszyli głosy, bo chłopiec za chwilę ma iść spać.':'Helena otwiera piec. Na łopacie wyjeżdża rumiany kartoflak, a za nim z sykiem skapuje na węgle tłuszcz.';
  else if(f.limp)description='Janek podłożył pod spuchniętą stopę przewrócone wiaderko. Zdjął but, ale co chwila wkłada go z powrotem, żeby sprawdzić, czy noga jeszcze się mieści.';
  else if(f.order)description=f.tell?'Kiedy wchodzisz, Helena i Janek przestają się kłócić. Słychać jeszcze, jak za ścianą Franek próbuje po literze złożyć słowo „owies”.':'Gdy przechodzisz koło stajni, Janek daje ci znak, żeby mówić ciszej. Przez otwarte okno słychać, jak Helena odpytuje syna z tabliczki mnożenia.';
 }
 if(id==='rozalia'&&d===17&&!f.axle)description=p===0?'Na zakręcie za sadem wóz ojca Aleksego stoi w poprzek przejazdu. Koń zaplątał się w postronki. Z drzwi przechylonego ustępu sterczy złamany koniec dyszla. Rozalia, jeszcze w koszuli, usiłuje zajrzeć do środka.':'Po porannej kraksie został na płocie kawałek brzozowego dyszla. Ktoś postawił wychodek na nogi i podparł go żerdzią.';
 if(id==='toska'){
  if(d===16){
   description=night?'Po drugiej stronie drzwi nikt się nie poruszył. W oknach od drogi też ciemno.':'Pukasz drugi raz, tym razem tak mocno, że aż zadrżała szybka w oknie. W izbie wciąż cicho. Sąsiadka zza płotu woła, że Tośka wróci z Łomży dopiero jutro z rana.';
  }
  else if(f.zWatch)description='Mała w grubym swetrze przysiadła na łóżku. Skrzętnie zawija lalkę w kożuch, którym Tośka cię okryła podczas czuwania.';
  else if(f.zQuestion)description=f.zAway?'Dziewczynka trzyma w zębach koniec sznura korali po matce. Tośka ostrożnie wyjmuje jej go z buzi.':'Na ganku stoi łóżko. Mała ściąga koszulę pod brodą i patrzy, czy matka pozwoli jej jeszcze zostać na dworze.';
  else description='Z sieni wysuwa się róg pierzyny. Ktoś po drugiej stronie progu mocuje się z klamką.';
 }
 if(id==='pastwisko'&&f.pOffer)description=f.pDecline?'Pawluk kołysze wózkiem. Przy każdym pchnięciu pod kocem trącają o siebie słoje.':!f.pSale&&!owns(s,'Cztery słoje ogórków')?'Pawluk obciera wieczko rękawem i czeka, co mu odpowiesz.':f.pPay?'Po ogórkach w wózku Pawluka zostały dwie mokre poduszki. Jedną z nich podłożył sobie teraz pod głowę.':'Na grządce pod Klęcznikiem Pawluk podwiązuje sznurkiem połamane łodygi. Tutejszy koper wciąż kwitnie.';
 if(id==='klos'&&f.jdNew&&!night){
  const fixedAt=f.jdBootFixed?s.log.find(l=>l.topic==='jdBootFix')?.until:0;
  const seen=s.log.some(l=>l.node==='klos'&&l.period!==3&&l.time>=fixedAt);
  if(seen)description=f.jdBootBought?'Józek starannie omija rozlane pod studnią pomyje. Na czubkach trzewików wciąż lśni pasta, którą znalazł u matki w kufrze.':
   f.jdBootFixed?'Na mokrych deskach ganku po każdym kroku Józka zostaje ślad lewego buta. Pośrodku odbija się owalna łata.':
   'Na piecu suszą się papierowe wkładki. Na jednej z nich Józek odrysował ołówkiem kształt podeszwy.';
  else description=f.jdBootBought?'Zza węgła dobiega tupot. Józek w trzewikach z kramu próbuje przeskoczyć rów za stodołą. Tuż przed skokiem zmienia zdanie, zdejmuje je i przerzuca na drugi brzeg.':
   f.jdBootFixed?'Józek niesie z podwórza pełną konewkę. Po drodze umyślnie włazi lewą nogą w kałużę. Na progu zdejmuje but i sprawdza palcem, czy w środku sucho. Łata trzyma.':
   'Józek przysiada na progu z zeszytem na kolanach. Z ostatniej kartki wydziera pasek i składa go we czworo, żeby zatkać dziurę w podeszwie.';
 }
 if(id==='klos'&&s.hero==='tramp'&&!night)description=sbWalkedAway(s)?'Wychodzisz za furtkę. Przez płot widzisz, jak Jadwiga znika w sieni. Z drogi do studni jest bliżej niż do karczmy.':f.stConfess||f.stLie||f.stBlank||f.stTrace?stJadText(s):description+' Jadwiga przystaje przy furtce i osłania dłonią oczy od słońca.';
 if(id==='klos'&&f.jdHired&&d===18&&p===0&&!f.jdRun18){
  const {latest}=jdLoading(f,d);
  description+=s.time<=latest?' Janek najpóźniej o dziewiątej musi już być w drodze do Łomży. Z ładowaniem baniek możesz czekać do '+RPG.clock(latest)+'.':' Minęła umówiona pora załadunku. Dziś Janek nie obróci już do Łomży przed spotkaniem z Michałem.';
 }
 if(id==='niemiec'&&s.hero==='tramp'&&f.stLead&&!f.stVisit&&!night)description='Przy skrzyni czeka Jadwiga. Ma na sobie męskie buty. Łydki obwiązała pod kolanami szpagatem.';
 if(id==='niemiec'&&s.hero==='tramp'&&(!f.stLead||f.stVisit||night)&&(f.trScrape||f.trDate||f.stachMemory))description=f.trScrape?'Świeży ślad klucza na farbie lśni już z dołu. Nie trzeba się wspinać, żeby wiedzieć, czyje nazwisko zostało obok.':'Po drabince możesz się dostać do przedziału, gdzie widziałeś oba nazwiska.';
 if(id==='olszyna'&&(f.wireDone||d>18||d===18&&p>1))description=f.limp?'Na gałęzi wisi pasek skóry z cholewy Janka. Dalej, na odcinku kilku sążni, turzyca leży równo przycięta nad ziemią.':'Pod olchami kawałek polana tkwi w świeżej ranie na pniu. Z wody sterczy urwany koniec przewodu. Ktoś przygniótł go kamieniem.';
 if(id==='wyrzyk'&&d>=19&&!night&&!departed&&f.boundary)description+=f.objection?' Przy bramie stoją dwa paliki. Ten od strony studni ktoś przekreślił czerwoną kredką.':' Przez podwórze biegnie sznur mierniczych. Helena za każdym razem podnosi go, żeby przepuścić krowę.';
 if(id==='magazyn'&&d===18&&p===0)description=f.objection?'Rudzki odłożył arkusz Wyrzyków do osobnej teczki. Pawluk przysiadł na niej i teraz nikt nie śmie go ruszyć.':'Oba skrzydła wrót stoją otworem. Feliks obciążył rogi planu kamieniami. Gospodarze czekają w kolejce z wyciągami z ksiąg, a jeden nawet z kawałkiem płotu.';
 if(id==='magazyn'&&d===16&&f.meeting)description='Po zebraniu Józwa gasi lampy. Pawluk został przy swoim kawałku łąki i wciąż usiłuje zetrzeć go z planu kciukiem.';
 if(id==='pastwisko'&&d>=18&&f.holdField)description+=' Przy rowie stoją trzy tyczki z przybitymi w poprzek deskami. Pawluk przegania krowy na wyższą łąkę.';
 if(id==='magazyn'&&d>=18&&f.holdField)description+=' Nazwisko Pawluka Rudzki przekreślił na liście tych, którzy mają dziś odebrać ziemię.';
 if(id==='kuznia'&&hours.jan==='kuznia')description='Janek trzyma koło oburącz, a Hanka podważa obręcz. Na dębowym pieńku obok imadła leży hak, w którego zagięciu zmieściłaby się twoja głowa.';
 if(id==='kuznia'&&onTrip&&d===17)description='Koło czeka oparte o ścianę. Hanka wyciąga z paleniska żelazny hak i ogląda go pod światło. Co jakiś czas zerka na drogę od młyna.';
 if(id==='kuznia'&&!night&&s.hero==='priest'&&!f.prWireParents)description+=f.prWireShow?' Hanka stawia przy oknie miskę z blaszanymi sprzączkami.':f.prWireAsk?' Pudełko po gwoździach wciąż stoi na najwyższej półce.':f.prForge?' Pod ścianą poznajesz zwój z obciętymi końcami.':' Hanka odwija z podkowy pęk srebrzystego drutu. Na każdym końcu znać świeży ślad obcęgów. Przy haku wisi kartka „Podkowy tylko za gotówkę”.';
 if(id==='kuznia'&&!night&&d>=17&&(d!==17||p>=2))description+=' Hanka przykłada żelazny pręt do wyrysowanego kredą na stole wielkiego haka. Przy rysunku leży wyszczerbiony pilnik.';
 if(id==='kuznia'&&!night&&f.prWireParents)description+=' Przy drzwiach matki wybierają sprzączki. Hanka zdejmuje je z paska własnego fartucha, bo miska jest już pusta.';
 if(id==='przystan'&&!night&&f.eggSource)description+=f.eggReport?' Zamiast schodków zastajesz dwa gołe pale i sznur rozciągnięty w poprzek dojścia.':f.eggBag?' Z dołu widać teraz czarne gniazda w burcie. Nikt ich jeszcze nie ogrodził.':' Pod schodkami do wody leży rozpruty worek. W rozsypanych muszelkach widać małe ślady drewniaków.'
 if(id==='klos'&&s.hero!=='milk'&&!(s.hero==='tramp'&&sbWalkedAway(s))&&d<=18&&p<2)description+=' Na ławie Józek czyści ojcowe szczypce. Michał pożyczył je do wtorkowej roboty przy drucie w olszynie.';
 if(id==='bolek'&&hours.jan==='bolek')description=f.spied?'Janek mocniej zaciągnął rzemień na cholewie. Walenty wkłada rękawiczki, nie spuszczając z niego oka.':'Na kołku za piecem wiszą obok siebie czapka Wyrzyka i czarny melonik. Janek siedzi do ciebie plecami. Na twój widok jego gość składa na pół kartkę papieru.';
 if(id==='mleczarnia'&&f.jdNew)description=jdMilkRoom(s);
 else if(id==='mleczarnia'&&f.miFlour)description=f.miGuest?'Przy oknie na drożdżowym placku, który ktoś tu zostawił, pojawiły się równe, maleńkie odciski zębów.':'Przez szparę w okiennicy pada wąski pas światła. Wystarczy go na obejrzenie mąki pod bańką.';
 if(id==='wiatrak'&&s.hero==='milk'&&f.miSawClasp)description='Stach na progu obraca w ręku kawałek skórzanego paska. Na twój widok chowa ręce za plecami.';
 if(night&&!final&&!['toska','mleczarnia','olszyna','wiatrak','niemiec','grobla','kwoka','przystan','cmentarz'].includes(id)){
  description=({kosciol:'Boczną furtkę kościelny owiązał drutem, ale od strony cmentarza da się podejść pod samą wieżę.',wyrzyk:'Helena zdmuchnęła lampę w izbie. Przez deskę w okiennicy przesącza się jeszcze światło z kuchni.',pastwisko:'Wysoko w gnieździe na końcu lufy coś porządkuje gałęzie. Bociany odleciały jeszcze w sierpniu.'})[id]||'Od strony drogi widać już tylko ciemne okna. Kiedy stajesz przy furtce, za płotem podnosi łeb pies.';
 }
 if(just){
  const after={
   prLesson:'Franek pilnuje teraz zeszytu jak oka w głowie. Gdy tylko ojciec zajrzy do izby, chłopiec przysuwa ci ławkę.',
   prChest:'Józefa przytrzymuje biodrem chwiejący się kredens. Na próbę wsunęła pod nóżkę książeczkę do nabożeństwa. Wciąż za cienka.',
   stBeam:'W butelce został jeden grosz. Chociaż zatykasz szyjkę kciukiem, moneta brzęczy przy każdym poruszeniu.',
   miWardrobe:'Na schodach skrzypi stopień. Sawicki widocznie się rozmyślił, bo po chwili słyszysz, jak schodzi z powrotem do warsztatu.',
   miPier:'Władek turla swoje jabłko po kolanie. Kiedy próbujesz nakryć je dłonią, po raz pierwszy od przyjścia nad rzekę patrzy ci w oczy.',
   miStach:'W dole ktoś zawołał na konia. Stach trze palcem kość nad piętą, wciąż wpatrzony w twoją zaciśniętą dłoń.',
   prHorse:'Woźnica przesuwa ci półmisek ze śledziem. Czeka, czy poznasz go po tamtym psie.',
   inquiry:f.order?'Kasztanka obwąchuje ci rękaw. Janek podnosi lampę, żeby światło padało wprost na rysunek.':'Janek milczy. Ogląda ten sam rzemień raz z jednej strony, raz z drugiej.',
   sketch:'Janek trzyma lampę tak nisko, że po chwili zaczyna mu się przypalać mankiet. Odsuwasz mu rękę.',
   bootTalk:'Helena wciąga na nogę drugi chodak. Przy każdym kroku słychać, jak w środku chrzęści żwir.',
   argue:f.retreat?'Janek zawija banknot w papier. Wpatruje się w drzwi do izby, jakby za nimi wciąż miał do załatwienia gorszą część sprawy.':'Przez otwarte drzwi widać stół w kuchni. Helena wysypuje na ceratę drobne z portmonetki.',
   axle:p===0?'Odprowadzasz konia pod płot. Za stodołą Michał usiłuje zasypać butem ślady płóz.':'Rozalia idzie po młotek i gwoździe. Michał, korzystając z okazji, próbuje cię odciągnąć w stronę stodoły.',
   wBowl:'Michał nadal trzyma siekierę. Z kurnika słychać gwałtowne gdakanie i ledwo dosłyszalny pisk.',
   kTrap:f.kPin?'Pod korzeniem chrobocze metal o kamień. Ząbkowane kółko daje się poruszyć paznokciem.':null,
   silt:'Wyjmujesz z błota tyczkę. Drugi koniec jest gładko ucięty tuż poniżej miejsca, do którego przed chwilą sięgały ci palce.',
   rListen:'Woźnica czeka na odpowiedź z nogą na burcie. Nurt powoli odciąga dziób od brzegu.'
  };
  if(after[just]&&!(departed&&id==='wyrzyk'))description=after[just];
 }
 if(id==='olszyna'&&d===20&&dusk)description+=s.left>=30?' Z rozwidlenia widać oba trakty i pomost za łozami. Pod skarpą można usiąść, a z góry nikt cię nie dostrzeże.':'Świeże koleiny przecinają ścieżkę. W ciemności za groblą przygasa ostatnie światło.';
 const wire=id==='olszyna'&&hours.jan==='olszyna'&&!f.wireDone;
 const special=wire?D('Janek nawija drut na brzozowe polano. Obok, na darni, leży już taki zwój, że Michał musi go toczyć do wozu. Z olszyny dobiega głuchy stuk.',
   noticed(s,'loop',[4,16])||f.cable?'Na wodzie w rowie pojawia się cienka bruzda. Drut się napina, a Janek właśnie wstawia nogę w pętlę.':'Pętla zaciska się wokół kostki Janka. Polano wyrywa mu się z rąk.'):
   id==='plac'&&d===16&&p===1?D(f.notice?'Na stołku pod wierzbą ktoś zostawił okulary Józwy.':base,f.weigh?'Franek zagania młodsze dzieci za kościelny parkan. Starsi próbują wdrapać się na mur, żeby lepiej widzieć, co ojciec zrobi ze znaleziskiem.':'Pod wierzbą Janek rozstawił wagę. Z kieszeni i zza pazuch dzieci wyciągają rurki, śrubki i pozwijany drut. Za ostatnimi dachami, między podporami Klęcznika, suszy się pranie.',f.meeting?'Od stodoły wracają pierwsi gospodarze, każdy z własną miarą.':'W stodole mierniczych zbierają się gospodarze.'):
   id==='wyrzyk'&&d===20&&dusk&&!departed?D(f.farewell?'Franek podtrzymuje sznurek, żeby go koło nie chwyciło. Janek spogląda na zegar w sieni.':'Kasztanka już w zaprzęgu. Helena wkłada mężowi pod siedzenie zawiniątko na drogę.',s.time<=loadingEnds?'Janek chce ruszyć o dziewiątej. Prosi, żeby każdy, kto z nim jedzie, przyszedł pół godziny wcześniej pomóc z ładunkiem.':'Janek zaciągnął już ostatni rzemień. Na koźle obok siebie ułożył jeszcze dwa worki.'):
   D(description,night?'Od rzeki niesie zapach dymu. Za wodą ktoś dogląda ognia na kartoflisku.':id==='plac'?bulletin(s):null);
 const partyAway=hours.searching&&(id==='plac'||id==='kuznia');
 if(partyAway)special.text=id==='plac'?'Pod wierzbą zostały dwa osmalone kawałki łuczywa. Od placu w stronę młyna ciągną się świeże ślady kół.': 'Przed zamkniętymi wrotami kuźni leży przewrócony cebrzyk. Od szopy po mokrym piasku ciągnie się w stronę rzeki szeroka bruzda po dnie łodzi.';
 if(hours.pawlukAway&&id==='pastwisko')special.text='Wózek stoi pod ścianą, otulony kocem. Pawluk poszedł do stodoły mierniczych. '+(d===16?'Wróci wieczorem.':'Wróci po dwunastej.');
 if(hours.helenaAway&&id==='wyrzyk')special.text=(onTrip?'Stajnia jest pusta. ': 'Janek palcami wyczesuje z końskiej grzywy źdźbła siana. ')+(f.askJanTrip18?'Na dnie garnka zostały trzy kluski. Franek podpiera pokrywkę łyżką, żeby wyglądało, że jeszcze się gotują.':'Franek pilnuje garnka, póki matka nie wróci ze stodoły mierniczych. Co chwila wyławia łyżką kluskę i dmucha na nią, zanim spróbuje.');
 const urgent=atFair&&f.weigh&&!f.egg;
 const absent=id==='pastwisko'&&hours.pawlukAway||id==='wyrzyk'&&hours.helenaAway;
 const options=[];
 if(wire)options.push(...work(s,id,hours));
 else if(urgent)options.push(...calendar(s,id,hours).filter(c=>c?.topic==='egg'));
 else if(!partyAway){
  options.push(...calendar(s,id,hours),...work(s,id,hours));
  if(!absent)options.push(...village(s,id));
  options.push(...personal(s,id));
  if(f.jdNew)options.push(...jdChapter(s,id,janAway));
 }
 const actions=options.filter(Boolean);
 if(id==='rozalia'&&!night&&s.hp<RPG.heroes.find(h=>h.id===s.hero).maxHp)actions.push(act(s,'cure'+d,'Poproszę o opatrunek · 35 gr','Rozalia odwija płótno, przemywa ranę i zawiązuje węzeł tak, żeby można go było rozplątać jedną ręką.',{money:-35,hp:3}));
 if(onTrip)milkReturn(s,id,hours.back,actions,special);
 if(urgent)actions.push(act(s,'egg','Zabiorę dzieci za parkan.',D(
  'Franek szarpie się, żeby wrócić po zeszyt. Przez szparę w płocie widzicie, jak ojciec zsuwa znalezisko z szalki do wiadra z piaskiem. Chłopak przestaje się wyrywać dopiero wtedy, kiedy Janek wyprostował się i pokazał mu obie dłonie.'
 ),{flags:['safeEgg'],relations:{Franek:1}}));
 const observations={
  zExchange:!f.zPresent&&'Dziewczynka sięga pod koszulę, żeby się podrapać. W rozcięciu przy szyi błyska sznurek zielonych szkiełek.',
  stSaved:'Zza muru dobiega grzechot obręczy po bruku. Między wystającym kamieniem a niskim oknem zakrystii ledwie mieści się jeden człowiek.',
  stEcho:'Za twoimi plecami odzywa się znajomy głos, a przecież do karczmy stąd kawał drogi.',
  stWind:'Z pierwszym podmuchem wiatru ktoś woła cię po imieniu. Głos brzmi tak blisko, że cofasz łokieć, żeby nie potrącić człowieka.',
  stTurn:'Zasłaniasz od wiatru ucho i wołanie ustaje. Zdejmujesz dłoń. Znowu cię wołają, tuż nad lewym uchem.',
  miLid:s.hidden.bareFeet&&'Przy samym progu odcisnęła się w mące bosa stopa. Obok druga, z pięcioma palcami rozcapierzonymi tak szeroko, że prawie dotykają pięty. Obie zmieściłyby się na twoim paznokciu. Trop prowadzi pod okno.',
  prLook:'Gdy na podwórzu trzaska furtka, proboszcz urywa w pół słowa. Zerka na okno, potem na skraj biurka. Spod suszki wystaje róg kwitu, a na nim trzy krzyżyki i koguci dziób.',
  sleeveAsk:'Kiedy Janek podaje Hance szczypce, z jego mankietu wysuwa się kartka z czerwoną jaskółką.',
  prBundle:'Wystarczy rozchylić poły płaszcza, żeby poczuć, jak przez dziurkę w papierze drapie czerwona wełna.'
 };
 for(const a of actions)if(a&&observations[a.topic])special.text+='\n\n'+observations[a.topic];
 if(!night&&id==='wiatrak'&&s.hero!=='tramp'&&!f.stachHelp){
  actions.push(act(s,'stachHelp','Zapytam Stacha, jak wyjąć miedź z Niemca bez kaleczenia rąk.',D(
   'Stach wyciąga spod siennika klucz, drugą ręką maca w pustej kieszeni i zerka na ciebie.',
   [10,'Przynieś mi stamtąd choć łokieć na nową sprzączkę. Jak zacznie grzać przez rękaw, masz zostawić wszystko i zejść.'],
   'Na twojej dłoni pokazuje, w którą stronę odkręca się lewy gwint.'),{add:['Klucz francuski'],relations:{Stach:1}}));
 }
 if(!night&&id==='plebania'&&s.hero!=='priest'&&f.order&&!f.readForMe){
  actions.push(act(s,'readForMe','Poproszę Antoniego, żeby odczytał dopiski ze szkicu Janka.',D(
   'Antoni prostuje paznokciem zagięty róg kartki. Odwraca ją na bok, żeby odczytać drobne pismo wzdłuż krawędzi.',
   [8,'„Obsługa wyłącznie w dwie osoby”.'],
   f.sketch?['ja','To ten na brzegu też musi tam być.']:['ja','A po co im drugi?'],
   f.sketch?'Pokazujesz mu korbę. Wikary przesuwa palcem od jednej postaci do drugiej.':'Wikary jeszcze raz ogląda kartkę z obu stron. Wreszcie kręci głową.',
   [8,f.sketch?'Daleko od siebie stoją. Jak się jeden odezwie, drugi go tam w ogóle usłyszy?':'Więcej nie napisali. Tylko data i numer jednostki.'],
   'Przepisuje ci jedno i drugie. Przy dacie dwa razy poprawia ostatnie zero.'),{flags:['warning'],relations:{Antoni:1}}));
 }
 if(!night&&id==='klos'&&s.hero!=='milk'&&!(s.hero==='tramp'&&sbWalkedAway(s))&&d<=18&&p<2&&!(d===18&&p>0)){
  actions.push(act(s,'helpField','Spytam Jadwigę, czy pozwoli Józkowi iść z Michałem do olszyny.',D(
   [9,'A Michał już wczoraj powiedział Józkowi, że mu da potrzymać za koniec.'],
   'Odstawia bańkę, wyciera ręce w fartuch i woła brata. We wtorek sama pójdzie dopilnować, żeby nie kręcił się przy drucie.'),{relations:{Jadwiga:1}}));
 }
 if(wire)actions.push(act(s,'wireDone','Odskoczę na pobocze.',D('Michał podcina drut ostrzem łopaty. Janek dźwiga się pomału, wsparty na jego ramieniu. Kiedy ruszasz im z pomocą, pokazuje ci ręką, żeby się trzymać z daleka.'),{flags:['limp'],relations:{Janek:-1}}));
 if(!partyAway&&id==='plac'&&!atFair&&!night&&owns(s,'Wtyczka w pudełku'))actions.push(act(s,'prWireParents','Poproszę Józwę, żeby pokazał rodzicom, co dzieci sprzedają Wyrzykowi.',D(
   'Józwa bierze od ciebie pudełko. Kiedy próbuje podważyć wieczko paznokciem, przytrzymujesz mu rękę.',
   ['ja','Niech zostanie zamknięte. Hanka za każdą taką wtyczkę daje sprzączkę. Miałem powiedzieć ludziom po sumie.'],
   [0,'To dobrze, że ksiądz chociaż mnie złapał. Idę po składkę na most, to i o tym powiem.'],
   'Sołtys zawija pudełko w chustkę. Przekłada je do drugiej kieszeni, z dala od pieniędzy.'),
   {cost:8,remove:['Wtyczka w pudełku'],village:'Chodząc od domu do domu po składkę na most, Józwa rozpowiedział, co Hanka daje w zamian za wtyczki.'}));
 if(!partyAway&&id==='plac'&&!urgent&&!night&&f.eggBag)actions.push(act(s,'eggReport','Pojadę z Józwą do przystani. Pokażę mu, co jest pod schodkami, i wrócę na plac.',D(
   'Młynarz zabiera was na wóz. Tuż przed przystanią mijacie dwóch chłopców z workiem. Józwa każe stanąć i zeskakuje na drogę. Kiedy pokazujesz mu gniazda w burcie, odsyła obu pędem po siekiery.',
   [0,'Nie do żelaza! Schody trzeba zdjąć, nim się dzieci zlecą.'],
   'Na plac wracasz na wozie młynarza. Ojciec Antka zabrał z domu wszystko, co miał do grodzenia.'),{cost:60,relations:{Józwa:1}}));
 if(atFair&&f.egg)special.text=D(
  f.safeEgg?'Józwa pilnuje wiadra z piaskiem. Od strony drogi zastawił je taboretem, żeby nikt na nie nie wpadł.':
  f.hand?'Na piasku obok wagi dymi twoja chustka. Janek łopatą nagarnia na nią ziemię.':'Na szalce została sina plama. Janek obija odważnikiem przypaloną farbę.',
  f.eggBag?'Młynarz zabrał już małego. Za parkanem schnie na słońcu płótno po opatrunku.':f.eggChild?'Helena wypatruje na drodze ojca chłopca.':'Za kościelnym parkanem słychać płacz. Helena woła o czyste płótno.',
  f.frCount?'Zeszyt Franka leży na stopniach kościoła.':'Wiatr przegania po placu kartki z rachunkami.',
  !f.notice&&'Józwa przybił do wierzby ogłoszenie o nowych miedzach. Gospodarze przenoszą się do stodoły.'
 ).text;
 if(!partyAway&&!absent&&!onTrip&&!actions.length&&!night&&!(id==='klos'&&s.hero==='tramp'&&sbWalkedAway(s))){
  const hint=localHint(s,id);
  if(hint)special.text+='\n\n'+hint;
 }
 visitingHours(s,id,hours,actions);
 if(!wire&&!urgent){
  if(s.letter?.held&&!f.impostor)actions.push({...act(s,null,'Wyjmę część pieniędzy odłożonych dla rodziców.',
   'Wysuwasz z portmonetki papier z napisem „Dom” i odliczasz potrzebną kwotę.',{cost:1}),transfer:'out'});
  if(owns(s,'Bochenek'))actions.push(act(s,null,'Posilę się chlebem.','Zawijasz ostatni kawałek skórki w papier i dojadasz go po drodze.',{cost:15,remove:['Bochenek'],hp:2}));

  actions.push(go('Mapa · dokąd pójdę?', 'mapa'));
  if(night)actions.push(act(s,null,final?'Prześpię się do piątku.':'Prześpię resztę nocy.','Nad ranem budzi cię stukot pierwszych wozów na szosie.',{cost:s.left,sleep:true,hp:s.left>=240?2:0,san:s.left>=240?1:0}));
  actions.push(act(s,null,night?'Będę czuwać do rana.':'Zaczekam · '+RPG.periods[p+1].toLowerCase(),
    night?'Kiedy na niebie bledną gwiazdy, oczy pieką cię ze zmęczenia.':d===20&&dusk?'Z daleka słychać jeszcze turkot kół. Po chwili cichnie i ten.':
    p===0?'Od strony kościoła dolatuje dzwon na Anioł Pański.':p===1?'Nad łąkami dym z ognisk miesza się z pierwszą mgłą.':'W sadach odzywają się puszczyki.',{cost:s.left}));
 }
 return {face,title,...special,choices:actions.filter(Boolean)};
}
function work(s,id,hours){
 const f=s.flags,d=s.day,p=s.period,night=p===3,open=p<2;
 const buy=(item,price,text)=>!owns(s,item)&&act(s,null,'Kupię · '+item+' · '+zl(price),text,{money:-price,add:[item]});
 if(id==='bolek'&&!night)return [
  !s.debts.bolek&&act(s,f.loan?null:'loan','Pożyczę od Bolka trzy złote. Do oddania trzy i pół.',D(
   [6,f.loan?'Czekaj, niech znajdę twoją stronę. Trzeba było palec założyć.':'Dobrze, tylko policz przy mnie. Ostatnio mi tu jeden przyszedł, że go niby na dwadzieścia groszy ukrzywdziłem.'],
   'Bolek układa monety w trzy równe stosiki, po czym zabiera z powrotem tę, którą na próbę przycisnął palcem do blatu.'),{money:300,debt:350}),
  s.debts.bolek>0&&act(s,null,'Oddam Bolkowi '+zl(s.debts.bolek)+'.',D('Bolek jednym pociągnięciem ołówka przekreśla cały wiersz w zeszycie.',[6,'No, teraz mogę ci znowu pożyczyć.']),{money:-s.debts.bolek,debt:-s.debts.bolek,flags:['bolekRepaid'],relations:f.bolekRepaid?{}:{Bolek:1}}),
  open&&act(s,'wood'+d,'Narąbię drewna na podpałkę · 80 gr','Bolek liczy naręcza, oparty o futrynę kuchni. Na ostatnie dwa przymyka oko, bo już go żona woła do stołu.',{money:80,cost:120}),
  buy('Bochenek',25,'Dostajesz jeszcze ciepły bochenek owinięty w wczorajszą gazetę.'),
  owns(s,'Gorące jajko')&&act(s,'soldEgg','Sprzedam Bolkowi jajko za 3 zł.','Bolek chowa je szczypcami do puszki po herbacie. Puszkę wynosi na podwórze.',{money:300,remove:['Gorące jajko']}),
  owns(s,'Miedź')&&act(s,null,'Sprzedam miedź · 1,70 zł','Szalka ledwie drgnęła, a już masz odliczone pieniądze w dłoni.',{money:170,remove:['Miedź']}),
  p===2&&act(s,'cards'+d,'Zagram w karty o złotówkę.',D([6,'Ile ty tych asów masz jeszcze w rękawie?'],'Zgarniając monety, dostrzegasz odbicie kart Bolka w wiszącym za nim lusterku.'),{money:100,flags:['mirror']},[3,f.mirror?9:14],
   'Bolek na pożegnanie oddaje ci dwie najładniejsze karty. Za chwilę i tak będą grali nową talią.',{money:-100}),
  f.moved&&!f.refundPrivy&&act(s,'refundPrivy','Bolek, za ten sam wychodek dwa razy wziąłeś?',D(
   [6,'Michał płacił za to, żeby tam już nigdy nie stał, a Rozalia, żeby tam stał do śmierci. Jak ja mam obojgu dogodzić?'],
   'Dzwoni klamka. Rozalia kładzie na kontuarze odłamany koniec dyszla.',
   [1,'To sobie, Bolku, wybierz. Albo mi oddasz moje trzy złote, albo kupisz księdzu nowy dyszel.'],
   'Jeszcze dobrze nie skończyła mówić, a Bolek już jej odliczył drobnymi.'),{relations:{Rozalia:2,Bolek:-1},village:'Rozalia odzyskała swoje trzy złote. Bolek do wieczora klął na oba przejazdy.'}),
  hours.jan==='bolek'&&!f.retreat&&act(s,'spied','Usiądę przy piecu, gdzie Janek rozmawia z Walentym.',D(
   'Walenty kreśli coś na odwrocie jadłospisu. Janek dwa razy prowadzi paznokciem wzdłuż tej samej linii, od szosy do olszyny.',
   [26,'Przyjedź, jak się ściemni. Jakby kto pytał, jedziesz po torf. Konia zostaw przy drodze.'],
   'Walenty wyjmuje z portfela złożoną we czworo kartkę. Kiedy Janek próbuje rozłożyć ją na stole, Walenty przytrzymuje mu rękę. Dopiero gdy Bolek odchodzi z piwem do drugiej izby, Janek zagląda do środka. Potem wsuwa kartkę za cholewę.'),{flags:['lead','wal']}),
  hours.jan==='bolek'&&f.retreat&&act(s,'spied','Przysiądę za plecami Janka i Walentego.',D(
   [17,'Proszę mi przeliczyć. Tu jest całe pięć.'],
   'Walenty przysuwa banknot z powrotem do Janka i bardzo starannie rozprostowuje zagięty róg.',
   [26,'Bez kwitu ani grosza. W czwartek będę miał księgę przy sobie. Poczekam przy przeładunku.']),{flags:['wal']}),
  f.lead&&act(s,'bolekCredit','„Boluś, a ile ci jeszcze Wyrzyk zalega?”',D(
   [6,'A co, będziesz za niego płacić?'],
   'Przy nazwisku Wyrzyka Bolek przytrzymuje kciukiem jedną z dwóch kolumn. Odsłonił tylko tę z wpłatami. Ostatnie dwie pozycje dzieli cała zima.',
   [6,'Jak chcesz wiedzieć, co od niego biorę, to widać. O resztę pytaj jego.']),{flags:['credit']}),
  f.bolekCredit&&act(s,'bolekFavour','„Przez całą zimę nie przyniósł ani grosza?”',D(
   (s.relations.Bolek||0)<0?[6,s.hero==='milk'?'A tyś mi zawsze w porę przynosiła?':'A tyś mi zawsze w porę przynosił?']: [6,'Przyniósł. O, tędy.'],
   'Bolek stuka podeszwą w podłogę. Pod stołem widać jeszcze jasny prostokąt nowych desek.',
   [6,'Trzy niedziele mi tu klęczał z młotkiem. Miałem mu za to w zeszycie kreski stawiać?']),
   {cost:4})];
 if(id==='kuznia'&&!night)return [
  ...(s.hero==='priest'?smithTalk(s):[]),
  d>=17&&act(s,'hook',d===17&&open?'Zapytam Hankę, komu szykuje ten hak.':'„Pani Haniu, a po co komu taki hak jak ten na rysunku?”',D(
   [2,d===17&&open?'Wyrzykowi. Jeszcze w sobotę szpadel mi przyniósł do oklepania, a potem wyjął z worka jeszcze to.':'Niech się pan Wyrzyk tłumaczy. W poniedziałek zabrał razem ze szpadlem.'],
   d===17&&open?'Kiedy Hanka unosi hak, dostrzegasz na stali maleńką siódemkę.':'Hanka kładzie na rysunku pilnik. Wyrwa w zębach wypada po wewnętrznej stronie łuku.',
   [2,'Za oba zapłacił z góry. Żeby ci tak wszyscy.']),{flags:['lead']}),
  f.hook&&act(s,'hookEdge','„Do czego mu ostry hak?”',D(
   [2,'Jakbym wiedziała, tobym mu powiedziała, czy dobrze wymyślił.'],
   'Hanka zgina kawałek drutu i zahacza nim o ucho wiadra. Pokazuje, w którym miejscu Janek kazał jej wyprowadzić ostrze.',
   ['ja','Przecież jak pociągnie, to przetnie.'],[2,'No. To samo mu mówiłam. A on na to, że właśnie o to chodzi.']),{cost:4}),
  hours.jan==='kuznia'&&noticed(s,'sleeve',[4,16])&&act(s,'sleeveAsk','„Janku, skąd masz tę kartkę?”',D(
   [17,'Dajże, jeszcze mi tu spalisz.'], 'Wyrywa kartkę znad paleniska. Na odwrocie widać szkic drogi przez olszynę. W rogu widnieje kwota czterdziestu złotych.'),{flags:['lead','credit']}),
  buy('Łom',120,'Hanka podgina końcówkę łomu i dla próby wyciąga nim gwóźdź z roboczego stołu.'),
  buy('Latarnia',85,'Hanka dolewa nafty do pełna i uczy cię tak podkręcać knot, żeby nie kopcił.'),
  buy('Siekiera',180,'Trzonek jest jeszcze lepki od żywicy.'),
  buy('Lina',70,'Dziesięć sążni konopnej liny zajmuje prawie całą torbę.'),
  buy('Szpadel',95,'Hanka wbija klin w rozeschnięty trzonek. Szpadel będzie trzymał.')];
 if(id==='rozalia'&&d===17&&!night)return [
  p===0?act(s,'axle','Pomogę ojcu Aleksemu wyprząc konia.',D(
   'Gdy rozplątujesz ostatni postronek, koń wreszcie staje spokojnie. Aleksy oddaje ci lejce i zagląda przez dziurę w drzwiach. Dopiero teraz odważa się zdjąć czapkę i otrzeć czoło.',
   [25,'Rozalio, ja wczoraj tędy dwa razy jechałem. Przecież tu było pusto.'],
   [1,'A bo mnie wczoraj w domu nie było. Michał! Chodźże tu, wytłumacz księdzu.'],
   'Michał, który dotąd stał za wozem, znika za stodołą. Po ziemi ciągną się dwie głębokie bruzdy.')):
  act(s,'axle','Zapytam Rozalię, kto jej wjechał w drzwi.',D(
   [1,'Ojciec Aleksy. Jeszcze mi przysięgał, że wczoraj tamtędy przejechał.'],
   'Rozalia próbuje zamknąć drzwi. Zawias puszcza i musisz jej pomóc odstawić je pod płot.',
   [1,'A owszem, przejechał. Chodź, zobacz, gdzie ja wczoraj po nocy musiałam za swoim wychodkiem latać.'],
   'Prowadzi cię pod sad. Wzdłuż płotu ciągną się dwie głębokie bruzdy. Michał zasypuje je pośpiesznie.')),
  f.axle&&act(s,'moved','Obejdę z Michałem podwórze po śladach płóz.',D(
   'Dwa równoległe rowki biegną aż pod sad. W tym samym śladzie widać odciski końskich kopyt w obie strony.',
   ['ja','Michał, kto tu saniami w październiku jeździł?'],
   [24,'Bolek podłożył sanie pod wychodek i za trzy złote mi go pod sad przeciągnął. Józwa obiecał, że jak puszczę ludzi tędy do młyna, to mi przy scaleniu dorzuci łąkę.'],
   ['ja','A po coś go kazał ciągnąć z powrotem?'],
   [24,'Ja? Przecie ja wieczorem już spałem. Jak mnie obudziła i spytała, kto nam wychodek ukradł, tom powiedział, że nie wiem.'],
   'Z sieni wychyla się Rozalia.',[1,'Zapłaciłam Bolkowi trzy złote, żeby mi odciągnął na miejsce. Michał, ty tu chodź.']))];
 if(id==='magazyn'&&!night){
  const access=f.key||f.broken||f.stDecoy||d===18&&p===0;
  return [
   !access&&s.hero==='tramp'&&f.stTeach&&owns(s,'Gadająca ważka')&&act(s,'stDecoy','Zagwiżdżę ważką za stodołą i wywabię psa.',D(
    'Za pierwszym razem pies tylko podnosi łeb. Wsuwasz ważkę w szparę między deskami i dmuchasz jeszcze raz. Pies wypada zza węgła, a za nim dozorca z rzemieniem.',
    'Wchodzisz przez otwarte wrota. Zanim je za sobą przymkniesz, podkładasz pod skobel kawałek drewna, żebyś i później mógł tu wejść.'),{cost:8,self:'Wrota stodoły z planami możesz teraz otworzyć od podwórza.'}),
   d===18&&p===0&&f.files&&s.left>=20&&act(s,'holdField','Położę kalkę na planie łąki Pawluka. „Kto podpisał, że już można tu paść?”',D(
    'Rudzki odwraca jeden arkusz, potem drugi. Przez chwilę słyszysz tylko, jak za twoimi plecami Pawluk wyciera nos w rękaw.',
    [27,'Nikt. Do wczoraj nawet nie wiedziałem, że ten papier tu jest.'],
    [35,'No, a krowy już tam poszły.'],
    'Rudzki odsuwa księgę od gospodarzy. Dwóch parobków posyła z tyczkami nad rów. Pawluk goni za nimi, żeby nie próbowali łapać czerwonej za rogi.'),
    {cost:20,relations:{Pawluk:1},village:'Rudzki wstrzymał przekazanie łąki Pawluka do oględzin. Na pozostałych polach podział poszedł dalej.'}),
   d===18&&p===0&&s.left>=10&&act(s,'boundary','Odszukam na planie zagrodę Wyrzyków.',D(
    f.prOffice?'Poznajesz wóz narysowany na marginesie. Teraz widzisz też drogę, po której miałby przejechać.':'Od studni Wyrzyków do bramy ktoś poprowadził ołówkiem nową granicę. Pas ziemi pod płotem ma przypaść sąsiadowi.',
    'Helena przykłada do rysunku rozstawione palce. Potem kładzie obok sznurek z dwoma węzłami.',
    [16,'Tyle jest od piasty do piasty. Niech mi pan pokaże, którędy my z wozem wyjedziemy.'],
    'Rudzki podaje jej linijkę. Kolejka z tyłu napiera, aż stół odsuwa się od ściany.'),{cost:10}),
   d===18&&p===0&&f.boundary&&s.left>=15&&act(s,'objection','Przytrzymam plan. Poproszę Rudzkiego, żeby wpisał zastrzeżenie Heleny.',D(
    'Odganiasz od stołu dwóch gospodarzy. Helena jeszcze raz przykłada sznurek, a Rudzki sam przelicza podziałkę.',
    [27,'Przejść przejdziecie. A z wozem… Pani mi zostawi ten sznurek.'],
    'Wolną ręką wpisuje do księgi nazwisko Wyrzyków. Przy dacie rysuje dwa małe kółka połączone osią.'),{cost:15,relations:{Helena:1},self:'We wtorek w stodole udało ci się dopilnować, żeby Rudzki wpisał do księgi zastrzeżenie Heleny.'}),
   d===16&&p===1&&s.left>=30&&act(s,'meeting','Wysłucham gospodarzy na zebraniu.',D(
    'Pawluk przytrzymuje palcem na planie pasek łąki, którą ma dostać po scaleniu. Na papierze wygląda okazale. Wiosną, jak twierdzi, cała mieści się pod wodą.',
    [0,'Niech każdy obejdzie swoje, póki Rudzki jest we wsi. We wtorek rano podpisujemy.']),{flags:['consent']}),
   (d<18||d===18&&p===0)&&p<2&&act(s,'keyAsk','Poproszę Feliksa o klucz do stodoły.',D(
    [27,'Proszę mi tylko psów nie wpuścić. Jeden przez noc zjadł kawał Łomży.'],
    'Pokazuje nadgryziony róg arkusza i wręcza ci klucz.'),{flags:['key'],add:['Klucz mierniczego']},f.consent?null:[0,14],D([27,'We wtorek do południa może tu wejść każdy. Poza tym proszę się umówić z sołtysem.'])),
   !access&&act(s,'breakIn','Podważę drzwi stodoły pod nieobecność Feliksa.','Skobel wysuwa się z miękkiego drewna razem z gwoździami.',{cost:owns(s,'Łom')?60:120,flags:['broken'],relations:{Feliks:-1}},[2,owns(s,'Łom')?13:17,'Łom'],'W drzwiach pęka deska. Ciasno, ale przez wyrwę można już przejść.',{cost:180,hp:-1,flags:['broken'],relations:{Feliks:-2}}),
   !access&&d<=18&&f.keyAsk&&act(s,'bribe','Wsunę dozorcy złotówkę za otwarcie drzwi.','Dozorca sprawdza zębami monetę. Zostawia klucz w drzwiach i odchodzi pod płot zapalić.',{money:-100,flags:['key'],add:['Klucz mierniczego']}),
   access&&act(s,'copy',f.key?'Otworzę kluczem i odrysuję skróty.':'Skopiuję z planu drogę przez nowe miedze.',
    'Prowadzisz ołówkiem przez furtki, przepusty i suche przejścia między kępami. Od tej pory nawet na Biel dojdziesz w godzinę.',{flags:['survey'],add:['Odpis planu'],self:'Masz odpis nowych miedz z zaznaczonymi skrótami.'},f.key?null:[1,14],
    'Mylisz drogę z rowem melioracyjnym. Trzeba od nowa przeliczyć podziałkę, ale wreszcie masz użyteczny plan.',{cost:120,flags:['survey'],add:['Odpis planu']}),
   access&&act(s,'files','Porównam nowe oznaczenia ze starym planem.',D(
    'Na arkuszu z 1920 roku linia czerwonych krzyżyków prowadzi od dzwonnicy przez olszynę na Biel. W miejscu dzisiejszego pastwiska stoi dopisek „Do czasu zakończenia prób nie wydawać gospodarzom”.',
    s.hero==='priest'?'W Łomży widywałeś takie tablice na ogrodzeniach wojskowych składów. Nawet przy pustych wartowniach omijało się je z daleka.':'W rubryce przeznaczonej na datę zakończenia prób mucha zostawiła jedyny czarny punkcik.'),{add:['Kalka z 1920 roku']}),
   f.files&&d<=18&&open&&!(d===18&&p>0)&&act(s,'askTrials','„Panie Rudzki, co tu próbowali na tym pastwisku?”',D(
    'Rudzki odwraca kalkę, żeby odczytać nazwisko pod pieczęcią. Przesuwa palcem po podpisie.',
    [27,'Mój brat. Wtedy jeszcze inżynier, potem już tylko kreślił mapy. Ręce mu się tak trzęsły, że musiałem mu rano golić brodę.'],
    'Przenosi swoją szklankę z brzegu stołu na parapet.',
    [27,'Pisał mi, że jak uruchomią choć jednego, to ani Niemiec, ani Moskal drugi raz nam tu nie wejdzie. A na koniec z Warszawy przysłali mu to.'],
    'Po dłuższym szukaniu znajduje w teczce pokwitowanie za cztery fury drutu. Ostatni rozkaz nakazywał zwinąć przewody i zasypać wykopy. Pod rozkazem brakuje podpisu.'),
    {self:'Feliks rozpoznał na planie podpis brata. Siedem lat temu tu, gdzie dziś wytyczono chłopom łąki, pracowali polscy inżynierowie.'})];
 }
 if(id==='olszyna'&&d===20&&p===2&&s.left>=30&&(f.order||f.spied||f.sleeveAsk||f.wheelTrack))return [
  act(s,'watchCart','Zaczekam pod skarpą na wóz Wyrzyka. Będę mieć oko na pomost.',D(
   s.time<RPG.at(20,21)?'Kiedy w oddali bije dziewiąta, spod twoich nóg wybiega zając. Zdążył się tu położyć i przez cały ten czas żadne z was nie wiedziało o drugim.':'Wciskasz się pod korzenie olchy. Słychać już turkot nadjeżdżającego wozu.',
   f.lightJan?'Najpierw dostrzegasz kołyszące się nad drogą światło swojej latarni.':'Gdy wóz wyjeżdża na jaśniejszy piach, rozpoznajesz kasztankę.',
   'Janek zeskakuje na ziemię. Mężczyzna z łodzi daje mu znak ręką, a drugi człowiek obchodzi wóz od tyłu. Przez chwilę dzieli cię od niego tylko pień olchy.'),
   {cost:s.left,flags:['witness']})
 ];
 if(id==='olszyna'&&hours.jan==='olszyna'&&!f.wireDone){
  const safe=noticed(s,'loop',[4,16])||f.cable;
  const saved={flags:['wireDone','invite','lead'],relations:{Janek:2},village:'Janek zabrał z olszyny tylko tyle przewodu, ile zdążył wcześniej odciąć.'};
  const hurt={flags:['wireDone','invite','lead','limp'],hp:-2,village:'Do domu Janek wracał o lasce. Helena do późna zszywała mu rozcięty but.'};
  return [
   s.hero==='tramp'&&f.sbDead&&act(s,'stProp','Zaprę polano o pień, żeby drut nie wciągnął Janka.',D(
    'Dopadasz polana, zanim Janek je wypuści. Obracasz je w poprzek rozwidlenia olchy. Szarpnięcie jest tak silne, że kora schodzi ci w garści.',
    ['ja','Już?'],[17,'Czekaj!'],'Tym razem czekasz. Dopiero gdy Michał odciąga Janka od rowu, puszczasz drewno.'),saved),
   f.helpField&&act(s,'twoHands','Razem z Jadwigą pociągniemy Janka do tyłu.',D([9,'Łap go!'],'Chwytasz Janka wpół, a Jadwiga obcasem przyciska mu do ziemi but. Noga wyskakuje z cholewy. Pusty but znika w rowie.'),saved),
   safe&&act(s,'warnWire','Krzyknę, żeby Janek wyskoczył z pętli.',D(['ja','Jasiu, noga!'],'Janek odskakuje. W miejscu, gdzie przed chwilą miał piętę, przewód ścina kępę turzycy. Dopiero na szosie Janek spostrzega, że wciąż ściska w garści twoją rękę.'),saved),
   owns(s,'Siekiera')&&act(s,'chop','Przetnę przewód siekierą.','Pierwszy cios przecina kilka żył. Po drugim oba końce rozlatują się w trawę. Janek ze śmiechu i przestrachu musi przysiąść na pieńku.',{...saved,add:['Miedź']}),
  act(s,'pull','Szarpnę Janka za kapotę.','Razem lądujecie w rowie. Nad waszymi głowami polano, na które Janek nawijał drut, roztrzaskuje się o olchę.',saved,[2,13],
    D('Przewód wżyna się w cholewę. Kiedy wreszcie udaje wam się go zsunąć, masz zakrwawione obie dłonie. Janek podaje ci scyzoryk.',
    [17,'Rozetnij tu, po szwie. Hela mi to jeszcze zszyje.']),hurt)];
 }
 if(id==='pastwisko')return [act(s,'shortcut','Odszukam przejście pod podporą Klęcznika.','Po śladach bosego chłopaka trafiasz na twardą ścieżkę aż do wsi. Tędy dojdziesz na pastwisko w godzinę.',{flags:['shortcut']})];
 if(id==='niemiec')return [
  act(s,'scrap','Wydobędę miedź ze skrzynki pod siedzeniem.','Ostatnia nakrętka puszcza. Nawijasz sobie na rękę kawał ciężkiego przewodu.',{add:['Miedź']},owns(s,'Klucz francuski')?null:[3,14,'Łom'],
   'Ostra krawędź rozcina skórę u nasady dłoni. Owijasz ją szmatą. Dopiero za drugim podejściem wydobywasz miedź.',{cost:120,hp:-2,add:['Miedź']})];
 if(id==='grobla')return [
  act(s,'silt','Sprawdzę, dokąd da się dojść po grobli.',
   'Po trzech krokach tyczka znika w torfie po całą długość. Na spróchniałym pomoście ktoś złożył nowiutkie wiosła. Z mgły dobiega twój własny głos. Słyszysz, jak prosisz kogoś o pomoc.',{san:-1}),
  f.silt&&act(s,'sink','Zaryzykuję życie i spróbuję przejść na drugą stronę.',
   'Zapadasz się po pierś. Chwytasz korzeń i wydostajesz się na pomost. Pod deskami wisi worek z czerwoną jaskółką, a w nim dwa komplety ubrań w twoim rozmiarze.',{san:-3,flags:['cacheFound']},[2,18,'Lina'],
   owns(s,'Lina')?'Napięta lina zatrzymuje cię tuż pod powierzchnią. Gdy docierasz do brzegu, z trudem łapiesz oddech.':'Gdy zapadasz się po szyję, próbujesz wołać. Na drugim brzegu ktoś odpowiada twoim głosem.',{hp:owns(s,'Lina')?-4:-30,san:-3}),
  f.silt&&act(s,'listenDeep','Odpowiem głosowi. Mogę bezpowrotnie stracić poczytalność.',
   'Głos powtarza słowo po słowie twoją odpowiedź, zanim zdążysz dokończyć zdanie. Na pomoście rozpoznajesz odcisk podkowy kasztanki Wyrzyków.',{san:-3,flags:['marshVoice']},[1,17],
   'Kiedy znowu otwierasz usta, nie potrafisz już odróżnić tego, co mówisz, od tego, co słyszysz.',{san:-30})];
 return [];
}
const captions=['Sołtys Józwa','Babka Rozalia','Hanka z kuźni','Proboszcz Leon','Pod ziemią','Mały Franek','Bolek Bimbrownik','Kapitan Wrona','Antoni Lis','Jadwiga Kłos','Stach Biel','Jądro mecha','Rozstaje','Izba tkaczek','Żelazny kroczak','Wilcze Doły','Helena Wyrzykowa','Jan Wyrzyk','Człowiek w kapturze','List','Kolejka','Na Bielu','Wilcze Doły','Stacja nasłuchu'];
captions.push('Michał','Pop z sąsiedniej parafii');
captions.push('Walenty','Feliks Rudzki','Józefa','Tośka','Janina Kłos','Józek Kłos','Władek','Sawicki','Kazik','Pawluk','Towarzysz z Łomży','Woźnica','Chochlik');
captions.push('Franciszek Kulesza','Seweryn','Walek Drozd');
captions.push('Michalina','Bronisława','Kostek','Handlarz drobiem','Matka z dzieckiem','Weteran','Podróżny ze skrzynką','Kasjerka');
captions.push('Pod gruszą','Od kościoła do rzeki','Klęcznik','Pod Złotym Jeleniem','Przy kartach','Pod schodami',
 'Wagon kolejki','Przed stacją','Rozstaje','Okno nad sadem','Dzwonnica','Pod wierzbą','Studnia','Stara mleczarnia',
 'Kuźnia','Cmentarz','Stary wiatrak','Dom Tośki','Stodoła mierniczych','Przy furtce','Nad Narwią','Szkielet Niemca',
 'Kwoka','Przystań','Grobla na Biel','Olszyna','Przeładunek torfu','Towarzysz z Łomży');
captions.push(captions[2],captions[9],captions[3]);
captions[81]='Kupiec znad rzeki';
captions[82]='Człowiek spod pancerza';
captions[83]='Skrzynia narzędziowa';
captions.push('Sawicka','U Kłosów','Darcie pierza','U kołodzieja','Izba Kazika');
const portraits={priest:8,milk:9,tramp:10};
const bios={
 priest:'W seminarium chwalili go za kazania. W piątek przed wyjazdem na pierwszą parafię dostał list z domu. Rodzice wciąż są winni pieniądze doktorowi, który leczył ojcu nogę.',
 milk:'Od kilku lat organizuje dostawy mleka do Łomży. Na skróty przez łąki trafia nawet po ciemku.',
 tramp:'Z tego, co inni zostawią we wraku, Stach jeszcze wyciągnie dość miedzi na pół kwarty. Jak się trafi padła bestia, za same kły może przeżyć tydzień.'
};
const shortBio={
 priest:'Nowy w parafii. Włada słowem i łaciną.',
 milk:'Dźwiga dwie bańki naraz. Mówi, co myśli.',
 tramp:'Żyje ze złomu i trofeów. Pije na kredyt.'
};
const chapterNames=['Prolog','I · Nowe miedze'];
const dates=['14–16 października','16–21 października'];
const routeNames={army:'Tajemnica wojskowa',smug:'Na zeszyt',folk:'Odczynianie',keep:'Kołysanka',break:'Pod młotem'};
const route=s=>Object.keys(routeNames).find(r=>s.flags[r]);
const owns=(s,item)=>s.items.includes(item);
const scenes=Object.create(null), chaptersById=Object.create(null), sceneFaces=Object.create(null);
const chapter=id=>chaptersById[id];
// Najwcześniejszy czas wejścia do scen, między którymi opowieść pomija część dnia.
const sceneTime={
 jdHome:RPG.at(14,4,45),
 priest:RPG.at(14,18),prCards:RPG.at(14,18,10),prBackRoom:RPG.at(14,18,20),
 prDebt:RPG.at(14,18,30),prLastRound:RPG.at(14,18,45),prOffer:RPG.at(14,19,5),
 prInn:RPG.at(15,5,15),prDeal:RPG.at(15,5,45),prGoodbye:RPG.at(15,5,55),
 prTrain:RPG.at(15,7),prDesk:RPG.at(15,8),prKitchen:RPG.at(15,8),
 prSunday:RPG.at(16,11,55),
 milk:RPG.at(14,15),miBench:RPG.at(14,18),miCan:RPG.at(14,18,30),
 miCart:RPG.at(15,5),miFile:RPG.at(15,6),miHelen:RPG.at(15,9),miSuit:RPG.at(15,18),miSunday:RPG.at(16,11,55),
 sbBox:RPG.at(14,7),tramp:RPG.at(14,15),trDoor:RPG.at(14,18),trNight:RPG.at(14,23),trBank:RPG.at(15,7),
 trCap:RPG.at(15,8),trCopper:RPG.at(15,9),trMark:RPG.at(15,10),trTrade:RPG.at(15,18),
 trSunday:RPG.at(16,11,55),plac:RPG.at(16,12)
};
function overnight(s,next){
 if(next==='prInn'&&['prRoom','prLastRound'].includes(s.node))return false;
 return ['prInn','prDeal','trBank','trSunday','miCart','miSunday'].includes(next);
}
const sellerArrives=RPG.at(14,19,15),sellerLeaves=RPG.at(14,19,45);
const walekLeaves=RPG.at(14,21,30),cartLeaves=RPG.at(15,7,10);
const innSchedule=[
 ['certificate',RPG.at(14,18,30),'Michalina wyciera ręce w fartuch i po raz drugi tego wieczoru prosi gospodarza o świadectwo. Tym razem czeka przy kasie, aż Kulesza wyjmie papier z szuflady.'],
 ['sewerynIn',sellerArrives,'Gdy tylko mężczyzna w kożuchu kładzie na kontuarze zawiniątko, Kulesza kręci głową i obiema rękami odsuwa je od siebie. Jeden z węzłów puszcza. Coś ciężkiego toczy się po blacie, aż za ladą brzęczą szklanki.'],
 ['sewerynOut',sellerLeaves,'Gość w kożuchu chowa zawiniątko za pazuchę. Ledwo zdążył wyjść, a Kulesza już trze blat garścią soli.'],
 ['piano',RPG.at(14,20),'Na piętrze ktoś próbuje zagrać walca. Za trzecim razem udaje mu się przebrnąć przez początek i teraz już słychać, jak w takt muzyki skrzypią deski nad twoją głową.'],
 ['cardsOver',RPG.at(14,20,30),'Jeden z furmanów wstaje od stołu, bo mu syn zasnął na ławie. Póki ojciec owija chłopca kożuchem, pozostali dzielą między siebie drobne i chowają karty.'],
 ['kitchenClosed',RPG.at(14,21),'Michalina wynosi z sali ostatnie talerze. Kiedy któryś z gości prosi jeszcze o gorącą strawę, pokazuje mu przez otwarte drzwi, jak kucharka wygarnia popiół spod blachy.'],
 ['walekOut',walekLeaves,'Na podwórzu koń kopnął w dyszel. Walek zostawia na ławie niedopitą herbatę i wybiega w samej koszuli.'],
 ['bills',RPG.at(14,22,30),'Kulesza obchodzi stoły z ołówkiem za uchem. Ci, którzy już zapłacili, szukają pod ławami swoich tobołów.'],
 ['innClosed',RPG.at(14,23),'Kulesza przekręca tabliczkę w oknie i zasuwa rygiel od ulicy. Chwilę później ktoś jeszcze szarpie za klamkę. Gospodarz nawet się nie odwraca.'],
 ['partyOver',RPG.at(15,1)],['train',RPG.at(15,6)]
];
const cardSignal={who:['priest'],fact:'cardSignal',source:'prCards'};
function actionFacts(s,flags,topic,source=s.node){
 const who=RPG.actor(s),facts=[];
 function add(flag,fact,...people){
  if(topic===flag||flags.includes(flag))facts.push({fact,source,who:[who,...people]});
 }
 add('prPromise','lessonPromise','Franek');
 add('prFather','rooster','Franek');
 add('frCount','rooster','Franek');
 if(flags.includes('prSurety'))facts.push({fact:'surety',source,who:['priest','furman']});
 add('prVisit','parcel','Bronisława');
 add('diaryRumor','diaryRumor','Józefa');
 add('seminaryDetail','seminaryDetail','priest');
 add('prAdmitted','confessedIdentity','Leon');
 add('prOwes','confessedSurety','Leon');
 add('prMoney',s.flags.prLost||s.cardNet<0?'confessedLoss':'confessedMoney','Leon');
 add('prClassmate','confessedClassmate','Leon');
 add('leonKnows','declaredIdentity','Leon');
 add('order','order','Janek');
 add('tell','meetingPlace','Helena');
 return facts;
}
function prologueCost(id,c){
 const target=c.ok.next;
 switch(id){
  case 'priest':return target==='prCards'?10:15;
  case 'prCards':return c.ok.money===0?15:c.test?10:2;
  case 'prBackRoom':return target==='prDebt'?10:5;
  case 'prDebt':return 15;
  case 'prOffer':case 'prLastRound':return 20;
  case 'prGoodbye':case 'prTrain':case 'prInn':return 2;
  case 'tramp':return c.ok.debt?120:5;
  case 'trBank':return target==='trCap'?60:120;
  case 'trCopper':return 60;
  case 'miCart':return 10;
  case 'miBench':case 'miCan':case 'miSuit':return 15;
  default:return 5;
 }
}
function atTable(s,scene){
 const events=s.world.events;
 if(events.innClosed){
  scene.title='Przez podwórze';
  scene.choices=[go('Zbiorę swoje rzeczy.','prExit')];
  return;
 }
 if(events.cardsOver||s.stake||s.flags.prPlayed||s.flags.prReported)scene.choices=scene.choices.filter(c=>c.ok?.next!=='prCards');
 const [id,time,text]=innSchedule.find(([,time])=>time>s.time);
 const wait=C('Zaczekam przy stoliku.','priest',id==='sewerynOut'&&s.flags.prDiscDeal?
  'Kiedy Seweryn wychodzi, Kulesza bierze garść soli i zaczyna szorować blat. Przez papier w twojej kieszeni czuć już kant krążka.':text,{facts:[{who:['priest'],source:'priest',fact:id}]});
 wait.cost=time-s.time;
 scene.choices.push(wait);
}
// Zwykłe akapity i kwestie [portret, tekst] zostają w dzienniku jednym tekstem.
function D(...paragraphs){
 const voices=[];
 const text=paragraphs.filter(Boolean).map(p=>{
  if(typeof p==='string')return p;
  voices.push(p[0]);
  return '- '+p[1];
 }).join('\n\n');
 return {text,voices};
}
const passage=value=>value?.voices?value:{text:value};
function S(id,n,face,title,text,last){
 if(scenes[id])throw Error('Powtórzona scena '+id);
 chaptersById[id]=n;
 sceneFaces[id]=face;
 scenes[id]=s=>{
  const continuation=typeof last==='function'?last(s):last;
  const read=typeof continuation==='string';
  const scene={face,title,...passage(typeof text==='function'?text(s):text),
   choices:read?[]:continuation.filter(Boolean),next:read?continuation:null};
  if(n===0&&!read){
   scene.choices=scene.choices.map(c=>{
    if(c.to)return c;
    if(c.ok.ride){c.beforeRide=s.ride;c.rideTime=s.time}
    const price=Math.max(-(c.ok.money||0),c.test?-(c.fail.money||0):0);
    return {...c,cost:c.ok.cost??(id.startsWith('jd')?c.cost:undefined)??prologueCost(id,c),locked:price>s.money?'Brakuje '+zl(price-s.money):c.locked};
   });
   if(id==='priest')atTable(s,scene);
   if(id==='prCards'&&s.hidden.prSignal)RPG.remember(s,cardSignal);
  }
  return scene;
 };
}
function C(label,next,text,effects={},test=null,fail,failEffects={},failNext=next){
 return {label,test,ok:{...effects,next,...passage(text)},fail:{...failEffects,next:failNext,...passage(fail)}};
}
const go=(label,to)=>({label,to});
function ask(s,topic,label,reply,effects={},test,fail,failEffects={}){
 return {...C(label,s.node,reply,effects,test,fail,failEffects),topic,used:!!s.flags[topic]};
}
function personalDebts(s){
 return {bolek:s.debts.bolek,kulesza:s.flags?.impostor?0:s.debts.kulesza,...(s.debts.walek?{walek:s.debts.walek}:{})};
}
function recapFor(s){
 const n=chapter(s.node),events=s.log.filter(e=>chapter(e.node)===n);
 const village=events.map(e=>e.village).filter(Boolean),self=events.map(e=>e.self).filter(Boolean);
 const prev=s.chapters.at(-1),h=RPG.heroes.find(h=>h.id===s.hero), f=s.flags;
 let theme='W niedzielę po sumie pod wierzbą stanęła waga Jana Wyrzyka. Nawet kościelny znalazł w zakrystii jakiś kawałek miedzi na sprzedaż.';
 if(n===1){
  s.fate=f.retreat?'bractwo':f.witness?(f.anchor||f.signal||f.located?'uwięziony':'pod ziemią'):f.partner?'ranny':'zaginiony';
  theme=f.alert?'Kiedy kasztanka wróciła sama, Helena była już ubrana. Wcisnęła Frankowi lampę w ręce i kazała mu stanąć w bramie, żeby idący od rzeki ludzie widzieli, do której chałupy trafić.':'W piątek o świcie kasztanka Wyrzyków stanęła pod własną stajnią. Helena w samej koszuli obiegła całą zagrodę, wołając męża. Potem kazała Frankowi ubrać się i lecieć po sołtysa.';
  village.push(f.located?'Hanka kazała przynieść z kuźni przecinak. Kiedy ludzie rozebrali pomost, pod deskami odsłonił się drugi, z grubej blachy. Od spodu wciąż słychać było stukanie.':f.signal?(f.retreat?'Nad ranem Józwa przeprawił pierwszych ludzi na drugi brzeg. W trzcinach naprzeciwko twojej chustki znaleźli ślad wleczonych butów.':'Hanka zabrała z kuźni przecinak i dwa młoty. Pod pomostem ludzie pracowali już po pas w wodzie, gdy przyszedł Franek.'):f.alert?'Kiedy zjawił się Franek, Józwa miał już ludzi przy starym miejscu przeładunku.':f.witness?'O świcie Józwa usłyszał wołanie od strony olszyny. Pierwszych ludzi z latarniami posłał na pomost.':f.lightJan?'Pierwsi zbudzili się ludzie od Pawluka. Z pola widzieli jeszcze światło między drzewami.':'Najpierw szukano Janka wzdłuż szosy do Łomży. Do południa nikt nie znalazł wozu.');
  if(f.retreat)village.push(f.witness?'W błocie przy przystani znaleziono kwit odbioru zaliczki.':'W kieszeni niedzielnej marynarki Janka Helena znalazła kartkę od Walentego. Prosił, żeby pieniądze oddać mu przy olszynie.');
  if(f.boots)village.push('Pieniądze na buty Franka leżały w cukiernicy. Helena wydała je na naftę dla szukających.');
  if(f.ropeJan)village.push(f.anchor&&!f.retreat?'Do napiętego sznura Józwa dowiązał drugi. Ludzie trzymali oba końce, kiedy spod pomostu znowu szarpnęło.':f.anchor&&f.retreat?'Przy palu został koniec twojej liny. Józwa przesuwa kciukiem po gładkim cięciu.':'Twój sznur znaleźli dopiero za groblą. Jeden koniec oplótł wystającą z wody stopę Siódemki.');
  if(f.winterJob)village.push('Pod kuźnią czekał na Janka pierwszy wóz drewna. Hanka sama zawiozła je szewcowi i wróciła z parą butów dla Franka.');
  if(f.objection)village.push('Rudzki przesunął granicę przy studni. Przez poszerzoną bramę Józwa wyprowadził wóz z ludźmi na poszukiwania.');
  if(f.eggReport)village.push('Przy przystani Józwa kazał rozebrać schodki. Po południu żołnierze ogrodzili cały brzeg.');
  if(f.searchParty)village.push('Na umówiony znak ruszyły obie grupy. Od strony rzeki ludzie Hanki przynieśli przemoczony worek z wozu Wyrzyków.');
  if(f.pSale&&!f.pPay)self.push('Pawluk nadal czeka na złotówkę za sprzedane ogórki.');
  if(f.lightJan&&!f.witness)village.push('To po świetle latarni, zawieszonej przez Janka na wozie, ludzie z pastwiska znaleźli pusty wóz pod olszyną.');
  if(f.harness)village.push('Na szyi kasztanki wisiało całe, świeżo przeszyte chomąto. Ktoś starannie rozpiął sprzączki.');
  if(f.supper&&!f.winterJob)self.push('Przy śniadaniu Franek wciąż pyta, czy ojciec zdążył choć wstąpić do szewca.');
  if(f.partner&&!f.witness)self.push('W umówionym miejscu pod wierzbą czeka na ciebie szpadel. Na trzonku została smuga krwi.');
  if(f.farewell&&!f.witness)self.push('Franek przynosi ci sznurek ze swoją miarą. Znalazł go przy bramie, w miejscu, gdzie ojciec zatrzymał wóz.');
  if(!self.length)self.push('Kiedy Józwa pyta, kto ostatni widział Wyrzyka, w izbie robi się tak cicho, że słychać kroki Heleny na podwórzu.');
 }
 if(n===0&&s.letter&&!f.impostor&&s.letter.place!=='legacy')self.push(mailSummary(s));
 if(n===0&&s.hero==='priest'){
  if(f.prInvite)self.push('Po obrządku Janek czeka u siebie na pierwszą lekcję.');
  else if(f.prBetrayed)village.push('Pod plebanią przechodzień słyszał, co mówisz o podpisie Jana Wyrzyka.');
  else if(f.prOath)self.push('Na brewiarz przysięgasz Frankowi, że zachowasz jego sekret.');
  if(f.prMessage)self.push('Tośce masz przekazać zaproszenie na święta od siostry.');
  if(f.prTalkPay)self.push('Na plebanii czekają rachunki do przepisania za pięćdziesiąt groszy.');
 }
 if(f.jdNew)jdRecap(f,n,self);
 return {n,theme,village,self,items:[...s.items],relations:{...s.relations},money:s.money,debts:personalDebts(s),
  letter:s.letter&&!f.impostor?{...s.letter}:undefined,
  hp:s.hp,san:s.san,dh:s.hp-(prev?.hp??h.maxHp),ds:s.san-(prev?.san??h.maxSan)};
}
// A5–A7. Zegar nie wymusza odwiedzin. Czekanie do kolacji, czuwanie i sen są decyzjami.
function defineParish(){
 const sat=(h,m)=>RPG.at(15,h,m),sun=(h,m)=>RPG.at(16,h,m);
 const supper=sat(18),lastPlate=sat(18,45),dawn=sun(6),sum=sun(10);
 const away=s=>s.time>=sat(10)&&s.time<sat(13),late=s=>s.time>=lastPlate;
 const deadline=(s,options,t)=>options.filter(c=>c&&(c.to||s.time+c.ok.cost<=t));
 const fact=(s,name,...who)=>[{fact:name,who:[RPG.actor(s),...who],source:s.node}];

 function doOnce(s,key,label,minutes,lines,effects={},next=s.node){
  if(s.flags[key])return null;
  return {...C(label,next,D(...lines),{cost:minutes,...effects}),topic:key};
 }
 function notes(s){
  return s.flags.prLeonMet&&owns(s,'Nuty dla Leona')&&doOnce(s,'prNotes','Podam Leonowi nuty z Łomży.',6,[
   'Leon przewraca od razu na ostatnią stronę i próbuje zaśpiewać dwa końcowe takty. Przy drugim zrywa mu się głos.',
   [3,'A widzisz. W tym samym miejscu co w maju. Spróbujesz ze mną?'],
   'Za drugim razem przeciągasz ostatnią nutę tak długo, aż Leon zdoła zaczerpnąć powietrza i dołączyć do ciebie.'
  ],{remove:['Nuty dla Leona'],relations:{Leon:1}});
 }
 const toHouse=go('Wrócę do sieni na plebanii.','prHouse');
 function meet(s){
  if(s.flags.prLeonMet||away(s)||s.time>=supper)return null;
  return C('Zapukam do kancelarii.','prLeon',D(
   s.flags.prLetters?'Na biurku leży twój list. Podczas twojej nieobecności ktoś rozciął kopertę.':
    'Od strony kancelarii słychać przesuwanie krzesła. Pukasz, a gdy nikt nie odpowiada, naciskasz ostrożnie klamkę.',
   [3,'Mocniej! Ta klamka musi do samego dołu.']),{cost:1});
 }
 S('prKitchen',0,28,'U Józefy',s=>D(
  'Józefa wyciera ręce w fartuch. Zanim zdążysz się przedstawić, podsuwa ci pod nogi worek po mące i prosi, żebyś wytarł także spód walizki.',
  s.flags.prBoard||s.flags.prBoardSolo?[28,'Wiem, wiem, że od młyna. Jak Drozd zaczyna wozić zboże, to ja mniej mąki w dzieży mam niż na podłodze.']:
   [28,'Ja tu tylko do południa mam czysto. Co ksiądz tak patrzy? Jeszcze mam nadzieję.'],
  away(s)?'Józefa zagląda przez ramię do sieni. Na kołku przy drzwiach brakuje płaszcza. Józefa mówi, że Leon pojechał do chorego za rzekę i ma wrócić koło pierwszej.':
  'Uchylonymi drzwiami kancelarii widać rząd ksiąg. Ktoś po drugiej stronie progu cicho pogwizduje przez zęby.'
 ),s=>[
  meet(s),
  C('Poproszę, żeby mi najpierw pokazała pokój.','prHouse',D(
   [28,'Na górze pierwsze drzwi, te bez numeru.'],
   'Na podeście widzisz troje drzwi. Z dołu dobiega cię głos Józefy.',
   [28,'Oj, prawda, żem do malowania pozdejmowała. Te po lewej!']),{cost:4,flags:['prRoomOnly']}),
  C('Zostawię dla proboszcza list z kurii i pójdę się rozpakować.','prHouse',D(
   'Józefa trzyma kopertę za sam róg, żeby nie pobrudzić jej ciastem.',
   [28,'Położę na bibule, to mu się na pewno na oczy nawinie. Księdza izba na górze, po lewej.']
  ),{cost:3,flags:['prLetters','prRoomOnly']})
 ]);
 S('prLeon',0,3,'Ksiądz Leon',s=>D(
  'Starszy ksiądz siedzi nad rozłożoną księgą i suszy ostatni wpis, kołysząc nad nim złożoną na pół gazetą. Prawą rękę ma po nadgarstek w atramencie.',
  [3,'Szczęść Boże. Ręki to ja ci dziś nie podam.'],
  s.flags.prLetters?[3,'Mam już pański list. A co mam wpisać w rubryce „przybył z”?']:
  'Czubkiem obsadki przytrzymuje miejsce w księdze. Czeka, aż się przedstawisz.'
 ),s=>{
  const f=s.flags;
  const knows=f.prName||f.prCheckedLetter;
  const intro=f.prLetters?'„Antoni Lis. Przyjechałem z Łomży, proszę księdza proboszcza”.':'„Antoni Lis, z Łomży”. Podam mu nominację.';
  return [
   C(intro,'prHouse',D(
    f.impostor&&f.prName?'Zdjęcie, które znalazłeś w kolejce, zostało w walizce. Kiedy Leon wytrząsa zawartość koperty nad księgą, na biurko spada tylko pismo z kurii.':
    'Leon kładzie obok twojej nominacji drugi list, z taką samą pieczęcią. Podsuwa ci go pod nos i pokazuje palcem ostatnie zdanie.',
    [3,'„Przyślemy księdzu kogoś do pomocy przy śpiewie”. A ja ich prosiłem o kogoś do rachunków.'],
    'Zanim odłoży pióro, sprawdza jeszcze, czy na pewno wpisał cię pod właściwą datą.',
    [3,'Jutro ja odprawiam sumę. Tobie zostawię ogłoszenia i kazanie, jeżeli zechcesz. Pomyśl do kolacji. Siadamy o szóstej.'],
    f.prRoomOnly?'Gdy wstajesz, proboszcz nakrywa mokry wpis bibułą.':'W sieni czeka Józefa. Wskazuje ci na piętrze drzwi po lewej i wręcza klucz.'
   ),{cost:6,flags:['prLeonMet','prDocuments'],facts:fact(s,'presentedLis','Leon')}),
   f.impostor&&knows&&C('Sam się wpiszę do księgi jako Antoni Lis.', 'prHouse',D(
    'Wyciągasz rękę po pióro. Leon chętnie by ci je oddał, ale próbując go dosięgnąć, zostawia na stronie pięć mokrych śladów.',
    [3,'Na litość boską, podaj mi stamtąd szmatę.'],
    f.prCheckedLetter?'Kiedy wyciera palce, wpisujesz z pamięci datę nominacji. Duże A wychodzi ci tak samo jak na kartce, którą znalazłeś przy rozpakowywaniu walizki.':
    'Zanim Leon zdąży wytrzeć palce, masz już wypełnione wszystkie rubryki. Przy podpisie przytrzymujesz kartkę kciukiem, żeby nie rozmazać atramentu.',
    [3,'I taką ręką piszesz na co dzień? To ci jutro pokażę, w jakim stanie są u nas rachunki.'],
    'Leon sprawdza wpis z nominacją i kładzie bibułę na podpisie. O szóstej przy kolacji macie ustalić, komu przypadnie jutrzejsze kazanie.'
   ),{cost:5,flags:['prLeonMet','prDocuments','prSigned'],relations:{Leon:1},facts:fact(s,'presentedLis','Leon')}),
   !f.prLetters&&C('Przedstawię się i poproszę, żebyśmy z papierami poczekali do kolacji.','prHouse',D(
    ['ja','Antoni Lis. Mógłbym najpierw zanieść rzeczy na górę?'],
    [3,'Idź, idź. I powiedz Józefie, żeby ci od razu dała drugi koc. Sam zobaczysz, jak wieje od okna.'],
    'Leon odkłada księgę. Zanim wyjdziesz, prosi, żebyś przed kolacją zajrzał z nominacją. O szóstej siadają do stołu.'
   ),{cost:5,flags:['prLeonMet','prDeferred'],facts:fact(s,'presentedLis','Leon')}),
   f.impostor&&!f.prLetters&&C('Spróbuję zyskać na czasie. Powiem, że kuria miała wysłać papiery pocztą.','prHouse',
    D([3,'U nas pocztę przynoszą z mlekiem. Zobaczymy rano.'],'Leon zasuwa szufladę, zostawiając księgę otwartą na stole.'),
    {cost:4,flags:['prLeonMet','prDeferred']},[0,15],D(
     'Z wewnętrznej kieszeni wystaje ci róg koperty z pieczęcią. Leon przez chwilę zatrzymuje na niej wzrok.',
     [3,'Do kolacji masz czas. Potem już ja będę musiał napisać do kurii.']
    ),{cost:4,flags:['prLeonMet','prDeferred','prSuspect'],relations:{Leon:-1}}),
   f.impostor&&C('„Nazywam się Wacław Radecki. List jest na kogo innego.”','prHouse',D(
    'Leon odkłada gazetę. Na mokrej stronie od razu zostaje czarny prostokąt.',
    [3,'Zamknij drzwi. Teraz od początku, tylko powoli.'],
    'Wszystko to, co wczoraj przychodziło wam w gospodzie z taką łatwością, opowiadasz teraz drugi raz, bo za pierwszym Leon nie zrozumiał, który z was pojechał do Warszawy.',
    [3,'W sobotę pojedziemy do kurii. Przenocować możesz tutaj, na górze.'],
    [3,'Sutannę zostaw tu. Zajrzyj za drzwi, powinna tam wisieć moja marynarka.']
   ),{cost:25,flags:['prLeonMet','leonKnows'],self:'W kancelarii padło twoje prawdziwe nazwisko. Leon pozwolił ci zostać do soboty.'})
  ];
 });
 const supperTime=s=>Math.max(3,supper-s.time);
 function meal(s){
  return C(s.time<supper?'Spędzę resztę dnia na plebanii. O szóstej zejdę na kolację.':
   late(s)?'Zajrzę do kuchni po odłożoną porcję.':'Zejdę na kolację.','prSupper',D(
   s.time<supper?'Zanosisz walizkę pod łóżko i wreszcie ściągasz buty. Przez otwarte okno słyszysz, jak po południu dzieci kopią piłkę o ścianę stodoły. Kiedy cichną, na dole zaczynają już nakrywać do stołu.':null,
   !s.flags.prLeonMet?'Przy schodach zatrzymuje cię starszy ksiądz z serwetką przewieszoną przez ramię. Ogląda się na Józefę, jakby liczył, że was sobie przedstawi.':null,
   late(s)?'Józefa podnosi z twojego talerza odwróconą miskę. Z jej brzegów ścieka do kaszy skroplona para.':
   'Na stole stoją trzy jednakowe talerze. Józefa stawia czwarty, na kości, i zaraz pod stołem zaczyna cię grzać w nogę mokry psi nos.'
  ),{cost:supperTime(s)});
 }
 S('prHouse',0,28,'Na plebanii',s=>D(
  s.time>=supper?(late(s)?'Józefa zmywa już naczynia. Przez kuchenne drzwi widać, że zostawiła ci nakryty talerz.':'Od kuchni pachnie krupnikiem. Ze stołowego dobiega brzęk łyżek.'):
  away(s)?'W sieni wciąż brakuje płaszcza Leona. Proboszcz wróci od chorego około pierwszej.':
  'W głębi sieni widać przez otwarte drzwi ogród. Po przeciwnej stronie, tuż przy schodach do twojej izby, jest kancelaria.',
  s.flags.prDeferred&&!s.flags.prDocuments?'Na stojącym tuż przy drzwiach krześle leży otwarta księga. Przy twoim wpisie brakuje jeszcze daty nominacji.':null,
  s.time<supper?'Kolacja będzie o szóstej. Nad drzwiami kuchni wisi zegar, którego wahadło przy każdym nawrocie ociera się o szybkę.':null
 ),s=>[
  meal(s),meet(s),
  ...deadline(s,[
   s.time<sat(19,30)&&go('Pójdę do swojego pokoju.','prStudy'),
   s.time<=sat(19,20)&&go('Wyjdę rozejrzeć się po wsi.','prExplore'),
   !away(s)&&s.time<supper&&notes(s),
   s.flags.prDeferred&&!s.flags.prDocuments&&!away(s)&&doOnce(s,'prDeliver','Zaniosę Leonowi nominację.',5,[
    'Leon sprawdza pieczęć, dopisuje datę i zamyka księgę.',[3,'Jutro suma o dziesiątej. Kazanie chcesz wziąć? Pomyśl do wieczora.']
   ],{flags:['prDocuments'],relations:{Leon:1}}),
   away(s)&&C('Poczekam w ogrodzie, aż proboszcz wróci.','prHouse',D(
    'Zanim przed bramą zaturkocze wóz, zdołasz już obrać z łupin wszystkie orzechy, które pospadały na ławkę. Wysiadający z bryczki ksiądz podnosi kapelusz na powitanie.'
   ),{cost:sat(13)-s.time}),
   doOnce(s,'prLinen','Pomogę Józefie znieść bieliznę ze strychu.',35,[
    'Na zakręcie schodów musisz podnieść prześcieradła nad głowę, żeby zobaczyć, gdzie postawić nogę. Z dołu odzywa się gospodyni.',
    [28,'Niech ksiądz stoi! Jeszcze jedna jest.'],
    'Kiedy na wierzchu sterty ląduje ostatnia powłoczka, Józefa sama prowadzi cię za łokieć aż do magla.',
    [28,'Wie ksiądz co? Zostawię księdzu klucz do zakrystii. Któryś musi mi rano pomóc z obrusami.']
   ],{add:['Klucz do zakrystii'],relations:{Józefa:1}}),
   !s.flags.diaryRumor&&doOnce(s,'prOldRoom','„Pani Józefo, kto przede mną mieszkał na górze?”',6,[
    [28,'Ksiądz wikary. W maju pojechał do Warszawy.'],
    'Józefa próbuje domknąć kredens. Kiedy jedne drzwiczki ustępują, drugie otwierają się na oścież.',
    [28,'Gdyby go ksiądz kiedy spotkał, niech mu ksiądz powie, że tę jego książeczkę to ja tu musiałam podłożyć pod nogę.']
   ],{flags:['diaryRumor']}),
   s.flags.diaryRumor&&doOnce(s,'prChest','Podeprę kredens listewką i wyjmę książeczkę.',15,[
    'Józefa siada na podłodze i trzyma za kredens, a ty wydobywasz spod nóżki oprawny w skórę notes. Na wyklejce ktoś narysował dzwonnicę. Najwięcej kresek stoi przy godzinie siódmej wieczorem, jedna przy północy.'
   ],{add:['Notes wikarego']})
  ],sat(19,30))
 ]);


 S('prStudy',0,19,'Pokój z oknem na cmentarz',s=>D(
  'Izdebka jest tak wąska, że chcąc otworzyć szafę na oścież, musisz stanąć na łóżku. Przy oknie stoi biurko z trzema szufladami.',
  s.flags.prDrawer?'Dolna szuflada wysuwa się sama, ilekroć oprzesz łokcie na blacie.':s.flags.prLibrary?'W zamku dolnej szuflady tkwi teraz mosiężny kluczyk.':
  'Jedną z nóg biurka skrócono o dobre dwa palce. Książki na blacie przechylają się ku ścianie.',
  s.flags.prStove?'Na piecu schnie wyjęty z popielnika papier.':s.flags.prCasement?'Haczyk w lufciku trzyma. Na podłodze masz już tylko stertę gazet.':'Ze szpary nad wezgłowiem zwisa róg gazety. Ktoś napchał tam więcej papieru, niż masz go w całej walizce.'
 ),s=>[toHouse,...deadline(s,[
  !s.flags.impostor&&s.letter.place!=='legacy'&&doOnce(s,'prMailHome','Sprawdzę, co zostało do załatwienia z listem do rodziców.',4,[
   mailSummary(s),s.letter.place==='pocket'&&!s.letter.destroyed&&!s.letter.sealed?letterText(s):null
  ]),
  !s.flags.impostor&&s.letter.held&&{...C('Wyjmę część pieniędzy odłożonych dla rodziców.','prStudy',
   'Siadasz na łóżku i odliczasz drobne z przegródki przeznaczonej na pieniądze dla rodziców.',{cost:1}),transfer:'out'},
  doOnce(s,'prCasement','Wyciągnę stare gazety ze szpary i uszczelnię okno.',20,[
   'Wydobywasz z ramy pół rocznika gazety. Przy ostatnim zwitku otwiera się lufcik i w twarz dostajesz garść suchego listowia. Od tej strony, jak się okazuje, da się domknąć okno na haczyk.',
   'Wśród gazet znajdujesz stronę z ogłoszeniami. Przy sprzedaży szafy i biurka ktoś zakreślił adres plebanii.'
  ]),
  doOnce(s,'prUnpack','Rozpakuję walizkę i uporządkuję papiery.',15,[
   'Wkładasz bieliznę do szafy. Spod ostatniej koszuli wypada kartka z modlitwą za podróżnych. Na odwrocie ktoś zanotował datę nominacji.',
   s.flags.impostor?'Sprawdzasz, jak Lis stawia wielkie A. Spróbowawszy raz na marginesie gazety, zamazujesz próbkę atramentem.':'Chowasz kartkę między strony brewiarza.'
  ],{flags:['prCheckedLetter']}),
  doOnce(s,'prLibrary','Przejrzę książki pod oknem.',30,[
   'Trzy tomiki kazań mają jeszcze nierozcięte kartki. Czwarty otwiera się od razu na przypowieści o synu marnotrawnym. Na marginesach ktoś pozapisywał imiona miejscowych gospodarzy.',
   'Gdy odkładasz książkę, z rozprutego grzbietu wysuwa się mosiężny kluczyk. Pasuje do dolnej szuflady.'
  ],{add:['Kluczyk do biurka','Kazania poprzednika']}),
  s.flags.prLibrary&&doOnce(s,'prDrawer','Otworzę dolną szufladę kluczykiem.',10,[
   'W szufladzie jest tylko linijka, kilka stalówek i długi pasek tapety zapisany po wewnętrznej stronie.',
   '„O siódmej głos niesie od łąk. O północy najlepiej słychać na wieży. Ostatniej nocy wołał mnie Jan. Wyjeżdżam, bo już trzeci dzień zapominam, żeśmy go z matką pochowali”.',
   'Listę rzeczy do sprzedania autor prowadził na drugim końcu paska. Przy szafie i stole postawił krzyżyki.'
  ],{flags:['prMidnight'],add:['Zapiski z szuflady']}),
  !s.flags.prLibrary&&doOnce(s,'prDeskLock','Sprawdzę, czy szufladę da się wysunąć bez klucza.',15,[
   'Podważasz szufladę od spodu. Zamek trzyma, za to na blacie przewracają się książki. W jednej z nich coś grzechocze, kiedy podnosisz ją z podłogi.'
  ]),
  doOnce(s,'prStove','Wyjmę popielnik i obejrzę resztki papierów.',20,[
   'Wśród zwęglonych brzegów kopert zachował się skrawek rachunku za zdjęcie serca z dzwonu. W rogu widnieje rok 1919 i chwiejny podpis kowala.',
   'Do białej koszuli przylgnęła ci smuga sadzy. Ścierasz ją mokrym palcem, a drugą ręką odkładasz papier na piec.'
  ],{add:['Rachunek za zdjęcie serca']}),
  doOnce(s,'prPrepared','Napiszę własne kazanie na niedzielę.',90,[
   'Po godzinie masz zapisane trzy strony o powrocie syna marnotrawnego. Z dołu dochodzi stukot wałka. Przypominasz sobie, że u was w domu matka też rozgniatała nim pieprz przez ścierkę.',
   'Na nowej kartce piszesz o tym, co musiało się dziać w kuchni, kiedy ojciec kazał zarżnąć cielę. Tym razem mieścisz się na jednej stronie.'
  ],{add:['Własne kazanie']}),
  doOnce(s,'prRest','Położę się na dwie godziny.',120,[
   'Pod głowę podsuwasz sobie zwinięty płaszcz. Budzisz się, gdy na parapecie gołąb próbuje wyciągnąć źdźbło z tynku. Z dołu dobiega skrzypienie wahadła.'
  ],{hp:1,san:1})
 ],sat(19,30))]);
 S('prExplore',0,51,'Od kościoła do rzeki',s=>D(
  'Od furtki rozchodzą się dwie wydeptane ścieżki. Jedna biegnie wzdłuż kamiennego murku przy kościele, druga przez sad na drogę do wsi. Stamtąd dobiega uderzenie młotka i po chwili drugie, znacznie cichsze.',
  s.flags.prForge&&s.time<sat(19,30)?'Przez otwarte wrota kuźni widać Hankę przy warsztacie.':null,
  s.time>=supper?'Z plebanii dochodzi nawoływanie Józefy. Przez otwarte okna widać już zapalone lampy.':null
 ),s=>{
  const f=s.flags;
  return [toHouse,...deadline(s,[
   doOnce(s,'prChurchHistory','Obejrzę kościół i napisy przy schodach na wieżę.',35,[
    'Pod schodami ktoś wypisał na desce trzy imiona i wagę każdego z dzwonów. Przy najcięższym, Janie, inną ręką dopisano „pękł w sierpniu piętnastego”.',
    f.prStove?'Na dwóch cegłach leży żelazne serce, za którego zdjęcie zapłacono kowalowi w dziewiętnastym roku.':'Obok balustrady, na dwóch cegłach, leży żelazne serce zdjęte z Jana.',
    'Pociągasz za klamkę. Od środka na drzwi naciska ciężar drewnianych schodków. Wystarczy je lekko unieść ramieniem.'
   ],{face:60}),
   doOnce(s,'prSacristy',f.prLinen?'Otworzę zakrystię kluczem Józefy.':'Poczekam, aż kościelny otworzy zakrystię.',f.prLinen?10:50,[
    'W szufladzie pod ornatami znajdujesz jutrzejsze ogłoszenia. Na końcu, ołówkiem, Leon dopisał prośbę o oddawanie wojskowego złomu z dala od kościoła.',
    'Ktoś inny dopisał pod spodem „a gdzie?”.'
   ],{add:['Odpis ogłoszeń']}),
   doOnce(s,'prOffice','Zajrzę do kancelarii po księgę ogłoszeń.',25,[
    away(s)||!f.prLeonMet||s.time>=supper?'Drzwi są zamknięte. Na zewnętrznej tablicy, pod przypomnieniem o składce na dach, wisi za to szkic pól przeznaczonych do zamiany.':
    'Leon wyciąga z księgi złożony na czworo szkic. Wzdłuż czerwonych linii na papierze biegną rzędy nakłuć od cyrkla.',
    'Nowa granica działki przecina podwórze między stodołą a studnią. Ktoś dopisał na marginesie nazwisko gospodarza i obok narysował wóz.'
   ]),
   doOnce(s,'prGarden','Pomogę Józefie wyciągnąć z ogrodu skrzynie z jabłkami.',55,[
    'W dnie pierwszej skrzyni spróchniała deska. Nim dotrzecie do kuchni, oboje macie pełne kieszenie poobijanych jabłek. Józefa z powagą wyjmuje ci jedno zza kołnierza.',
    [28,'Tamte niech ksiądz zje. Z tych się szarlotki nie doczekamy.']
   ],{relations:{Józefa:1},add:['Jabłka z plebanii']}),
   doOnce(s,'prVisitJan','Zajdę do Wyrzyków.',60,[
    'Na podwórzu gospodarz trzyma nad głową drewnianą furtkę. Nim zdążysz się przywitać, prosi, żebyś mu wsunął pod spód kawałek cegły.',
    [17,'Dziękuję. Jan Wyrzyk. Na jutro mi blat potrzebny pod wagę, a jak zacznę deski z płotu wyciągać, żona mnie zabije.'],
    ['ja','A furtki nie zauważy?'],
    'Janek ogląda się na puste zawiasy.',[17,'Jak ksiądz będzie wychodził, to niech ksiądz trzaśnie. Choćby i tą cegłą.']
   ],{relations:{Janek:1},facts:fact(s,'metJan','Janek')}),
   f.prVisitJan&&(f.prPermission||f.prPromise&&!f.prGreet)&&!f.prBetrayed&&doOnce(s,'prInvite','Poczekam na osobność i zapytam Janka, czy chciałby przyjść z synem.',15,[
    'Pod pretekstem obejrzenia zawiasu Janek klęka przy słupku. Odpowiada tak cicho, że musisz się nachylić.',
    [17,'A u nas by się nie dało? Na plebanię jak człowiek idzie, zaraz mu pół wsi z drogi szczęścia życzy.'],
    ['ja','To przyjdę do was po obrządku.']
   ],{flags:['prLesson'],facts:fact(s,'lessonAgreed','Janek')}),
   f.prForge?s.time<sat(19,30)&&go('Wrócę do Hanki w kuźni.','prSmith'):doOnce(s,'prForge','Pójdę za odgłosem młotka do kuźni.',40,[
    'Pod kuźnią chłop w przepoconej sukmanie trzyma za uzdę siwą klacz. Przy każdym kroku luźna podkowa uderza o bruk. Kiedy kowalka wyciąga rękę po zapłatę, chłop wręcza jej zwój srebrnego drutu.',
    [2,'A te zielone, coś tu miał na końcach?'],
    'Chłop klepie się po kieszeni i prowadzi klacz pod płot. Kobieta ogląda oba ucięte końce, po czym podsuwa ci je pod nos.',
    [2,'Niech mi ksiądz powie, bo ksiądz z miasta. U was też się już drutem za podkowę płaci?']
   ],{},'prSmith'),
   doOnce(s,'prShop','Wejdę do sklepu po świecę za 10 gr.',25,[
    'W sklepie wszystkie świece stoją w puszce po herbacie. Wybierasz najprostszą. Sprzedawca przed wydaniem reszty przykłada ją jeszcze do linijki.'
   ],{money:-10,account:'Sklep',add:['Świeca']} ),
   doOnce(s,'prHill',f.prWreck?'Obejdę Klęcznik od drugiej strony.':'Pójdę miedzą pod Klęcznik.',120,[
    'Przez pierwsze pół godziny nad wierzbami widać tylko czubek lufy. Dopiero gdy obchodzisz staw, dostrzegasz drugą i zardzewiały bok machiny.',
    'Na polu pod nią dwaj ludzie ładują brukiew. Co kilka kroków jeden z nich wchodzi po kolana w brunatną wodę. Choć do wozu prościej po suchym, obaj obchodzą cień rzucony przez zgiętą nogę.',
    f.prForbidden?'Z drogi poznajesz tablicę z ostrzeżeniem. Z tej strony ktoś przymocował do niej budkę dla szpaków.':'Od strony wsi niesie się bicie zegara. Jeszcze długo po drodze słyszysz w butach chlupot wody.'
   ],{face:52,san:-1})
  ],sat(19,30))];
 });

 S('prSmith',0,2,'Podkowa na kredyt',s=>{
  const f=s.flags;
  if(s.log.at(-1)?.topic==='prForge')return D('Hanka czeka na odpowiedź. Z podwórza słychać jeszcze, jak przy każdym kroku klaczy podkowa pobrzękuje o kamienie.');
  return D(f.prWireShow?'Na półce po pudełku zostało jasne kółko w pyle. Hanka zgarnia z blatu sprzączki do blaszanej miski.':
   f.prWireAsk?'Na najwyższej półce widać róg pudełka po gwoździach. Pod nim Hanka wiesza pęk takich samych drutów jak ten, który przyniósł gospodarz.':
   'Zwój, który przyniósł gospodarz, wisi na kołku przy drzwiach. Oba końce drutu są ucięte tuż przy mosiężnych tulejkach.',
   f.prWireAnswer?'Przez otwarte na oścież drzwi widać czarny ślad pod zawiasem.':null);
 },s=>[...deadline(s,smithTalk(s),sat(19,30)),go('Zostawię Hankę przy robocie. Wyjdę na drogę.','prExplore')]);
 const retired=s=>s.time>=sat(21,30);
 S('prSupper',0,28,'Przy stole',s=>D(
  !s.flags.prLeonMet?[3,'Na kogo właściwie mam jutro ludziom zapowiedzieć kazanie?']:
  retired(s)?'Józefa narzuca na piec ostatnią szczapę. Proboszcz odszedł już do siebie.':
  late(s)?'Za ścianą Leon przewraca kartki. Józefa odstawia na półkę wytarte do sucha talerze.':
  s.flags.prEaten?'Józefa zsuwa ze stołu okruszki w złożoną dłoń. Pies opiera jej łeb na kolanie.':
  'Proboszcz trzyma oburącz kubek, żeby rozgrzać dłonie. Siadasz przy nim od strony kuchni.',
  !s.flags.prDiscTalk&&!late(s)?'Józefa odstawia rondel na zielonej podkładce. Na wewnętrznej stronie metalowego kołnierza połyskują drobne wypustki.':null,
  s.flags.prLeonMet&&s.flags.prDeferred&&!s.flags.prDocuments?'Obok talerza Leon położył obsadkę i otwarty kałamarz.':null
 ),s=>{
  const f=s.flags;
  if(!f.prLeonMet)return [
   C('„Antoni Lis.” Przedstawię się i pokażę dokumenty.','prSupper',D(
    f.prLetters?'Leon przynosi z kancelarii list, który zostawiłeś dla niego u Józefy.':'Leon ostrożnie wyciera ręce, nim weźmie od ciebie list z kurii.',
    [3,'Dobrze, żeś przyszedł. Jeszcze godzina, a posłałbym po ciebie na stację. Ja jutro odprawiam, ty możesz powiedzieć kazanie albo przeczytać ogłoszenia.']
   ),{cost:5,flags:['prLeonMet','prDocuments'],facts:fact(s,'presentedLis','Leon')}),
   C('Poproszę, żebyśmy formalności zostawili do jutra.','prSupper',D(
    'Leon odkłada serwetkę na parapet.',[3,'A ja mam ludziom jutro ogłosić, że przyjechał ktoś, kto się przedstawi w poniedziałek?'],
    'Czeka chwilę, po czym zabiera z wieszaka klucze do kościoła.',[3,'Dobrze. Rano sam wszystkim się zajmę.']
   ),{cost:4,flags:['prLeonMet','prSuspect','prNoName'],relations:{Leon:-1}})
  ];
  return [
   C('Zakończę wieczór bez spowiedzi. Pójdę na górę.','prNight',
    'Na podeście wyjmujesz klucz z kieszeni. Przez okno na końcu korytarza widać, jak w kolejnych domach zapalają lampy.',{cost:4,flags:['prSkippedConfession']}),
   !retired(s)&&C('Poproszę Leona na osobności, żeby mnie dziś wyspowiadał.','prConfession',D(
    'Czekasz w sieni, aż Leon zostanie sam. Kiedy słyszy twoją prośbę, odwiesza na kołek klucz do kancelarii i wybiera drugi, znacznie większy.',
    [3,'Zabierz lampę. Z boku jest taki stopień, na którym już niejeden u nas klęknął.'],
    'Idziecie przez sad. Pod drzwiami kościoła Leon zasłania dłonią płomień, żebyś mógł zobaczyć, gdzie postawić nogę.'
   ),{cost:8}),
   ...deadline(s,[
    !late(s)&&notes(s),
    late(s)&&doOnce(s,'prLateBrief','„Pani Józefo, co proboszcz postanowił w sprawie niedzieli?”',3,[
     [28,f.leonKnows||f.prNoName?'Że sam się zajmie wszystkim. Jak już skończy z papierami, może jeszcze zdąży spać.':'Powiedział, żebym obudziła księdza o szóstej, to zdąży ksiądz do sumy i trzy kazania napisać.'],
     'Józefa zagląda pod pokrywkę i widelcem rozgarnia kaszę.',[28,'Mnie by starczyło jedno.']
    ]),
    doOnce(s,'prEaten','Zjem w spokoju to, co mi podano.',18,[
     late(s)?'Zeskrobujesz z brzegów talerza przyschniętą kaszę. Pod spodem jest jeszcze ciepła.':'Gdy po raz trzeci odkładasz łyżkę, Józefa odwraca garnek i pokazuje ci dno. Dopiero teraz możesz się bezpiecznie odsunąć od stołu.'
    ],{hp:1}),
    f.prDeferred&&!f.prDocuments&&doOnce(s,'prDocuments','Podam Leonowi obiecaną nominację.',3,[
     'Proboszcz wpisuje datę na mankiecie koszuli. Na widok miny Józefy starannie zawija rękaw.',[3,'Masz rację. Przepiszę od razu.']
    ],{facts:fact(s,'presentedLis','Leon')}),
    !late(s)&&doOnce(s,'prTomorrow','„Co mam jutro przygotować?”',6,[
     [3,f.leonKnows||f.prNoName?'Nic. Proszę rano zostać z tyłu, pod chórem.':'Na początek wystarczy dziesięć minut kazania. Kiedy zaczniesz drugie dziesięć, Józefa kaszlnie.'],
     [28,'Proszę na mnie nie liczyć. Ja jutro siedzę z tyłu.']
    ]),
    !late(s)&&doOnce(s,'prDiscTalk',owns(s,'Krążek Seweryna')?'Pokażę Józefie krążek. „Skąd pani ma drugi taki?”':'„Pani Józefo, na czym pani postawiła rondel?”',5,[
     'Józefa unosi garnek. Spod kołnierza wyrasta z pół tuzina zielonych szklanych paciorków.',
     [28,'Znalazłam przy torze. Nic a nic się nie grzeje. Może ksiądz wziąć w rękę.'],
     f.prForbidden?'Z Łomży pamiętasz afisze rozwieszane na szkołach. Nawet przy rysunkach odłamków z wybitym szkłem widniało ostrzeżenie, żeby ich nie dotykać.':
     'Przy jednym z paciorków sznurek, którym gospodyni obwiązała podkładkę, sczerniał na długość paznokcia.',
     'Kiedy Józefa odwraca podkładkę, widzisz resztkę etykiety z ceną. „Skup części wojskowych. Przy kościele, po sumie”.'
    ],{flags:['prSawGlass']}),
    f.prDiscTalk&&!late(s)&&doOnce(s,'prRemovePad','Podsunę pod rondel deskę i poproszę, żeby Józefa odłożyła znalezisko.',4,[
     [28,'To ksiądz będzie mi teraz szorował stół?'], 'Podsuwasz jej jeszcze drugą deskę. Gospodyni chowa obie do kredensu, a zieloną podkładkę wynosi na podwórze.'
    ]),
    !late(s)&&doOnce(s,'prDinnerJan',f.prDiscTalk?'„A ten skup pod kościołem to czyj pomysł?”':f.prSacristy?'„Kogo ksiądz prosi w ogłoszeniach, żeby ze złomem poszedł gdzie indziej?”':f.prWireAsk?'„Gdzie Wyrzyk kupuje od dzieci te końcówki z drutu?”':'„Dużo ludzi zostaje po sumie?”',5,[
     [3,f.prDiscTalk?'Jana Wyrzyka. Wiosną prosił, żebym mu pozwolił stanąć przy murze. U Bolka mu raz odważniki przepili.':
      f.prSacristy?'Jana Wyrzyka. Pozwoliłem mu stanąć pod murem, a on mi w zeszłą niedzielę tak zastawił bramę, że chrzciny musiałem wpuścić przez zakrystię.':
      f.prWireAsk?'Jan Wyrzyk? Tu, pod samym kościołem. Zaraz po sumie. A mówił mi, że dzieci odgania.':
      'Pół wsi. Odkąd Jan Wyrzyk skupuje pod murem żelastwo, do obiadu się stamtąd nie ruszą.'],
     'Józefa przestaje zeskrobywać spaleniznę ze skórki chleba.',
     [28,'Jak go ksiądz jutro zobaczy, niech mu ksiądz powie, że ja też czasem muszę na czymś usiąść. Taboret mi wziął w maju.']
    ]),
    !late(s)&&doOnce(s,'prPay','„Kiedy tu księdzu wypłacają pieniądze?”',5,[
     'Proboszcz przestaje obierać jabłko. Z długiej spirali skórki odcina paznokciem niewielki kawałek.',
     [3,'Czasem po ślubie. Czasem po żniwach. Ostatnio przynieśli dwie kury. Jak trzeba gotówki, przyjdź do mnie rano.']
    ]),
    !late(s)&&!f.diaryRumor&&doOnce(s,'prPredecessor','„Co się stało z księdzem, który tu mieszkał?”',5,[
     [28,'W maju kupił sobie walizę i tyleśmy go widzieli. Tylko pod kredensem jego notes został.'],
     [3,'Przez miesiąc pisałem do Warszawy, żeby go zabrał. Aż wreszcie przyszła odpowiedź, żebym się nie trudził.']
    ],{flags:['diaryRumor']})
   ],sat(21,30))
  ];
 });

 // Wybrane przeżycie zna bohater. Dopiero wypowiedziana wersja trafia do spowiednika.
 const memories=[
  ['prWar','Za frontem',[
   ['prBrother','Gdy zaczęli strzelać, zostawiłem brata na dworze.',4,
    'Kiedy wypadło szkło z okien, obaj z bratem liczyliście, ile kroków stawia machina od mostu do waszej bramy. Pamiętasz, że zdążyłeś zatrzasnąć klapę piwnicy, zanim osypał się tynk.',
    '„Antoś, poczekajże na mnie!” Usłyszałem go i przytrzymałem klapę, bo się bałem, że mi się tam za nim wciśnie odłamek.',
    'A kto otworzył?', 'Matka. Najpierw musiała mnie ściągnąć z tej klapy.', 'Nie dosłyszałem, że wołał.'],
   ['prLoot','Po przejściu frontu chodziłem po kieszeniach zabitych.',3,
    'W chlebaku był kawał słoniny zawinięty w gazetę. Potem już wiedziałeś, gdzie szukać pieniędzy. Pod podszewką, zaraz przy szwie, żołnierze wszywali sobie płócienne kieszonki.',
    'Matce dawałem tylko jedzenie. Za zegarek kupiłem na jarmarku harmonijkę.',
    'Grałeś na niej w domu?', 'Nie. Mama by zaraz spytała, skąd mam.', 'Zbierałem tylko jedzenie dla swoich.'],
   ['prMechanic','Najmowałem się do pomocy przy wojskowych maszynach.',1,
    'Rosjanin z osmaloną brodą pokazał ci trzy litery. Skrzynki z nimi trzeba było odkładać osobno. Po miesiącu poznawałeś je nawet wtedy, kiedy z pieczęci został jeden róg.',
    'Płacili od skrzynki. Małym chłopakom mówiłem, że zapłacą nam dopiero w sobotę, a w sobotę już mnie tam nie było.',
    'Umiałbyś ich dziś odszukać?', 'Jednego. Wiem, gdzie mieszka jego siostra.', 'Pracowałem tam sam.']
  ]],
  ['prField','Latem dwudziestego roku',[
   ['prMedic','Nosiłem rannych. Jednego zostawiłem na drodze.',2,
    'Nosze miałeś obwiązane paskiem od spodni. Przy każdym podniesieniu klamra wbijała ci się w dłoń. Do dziś potrafisz po ciemku związać końce pasa tak, żeby się nie rozeszły.',
    'Widziałem, że się rusza. Powiedziałem drugiemu, że już nie żyje, bo byśmy musieli wracać.',
    'Czy potem ktoś po niego poszedł?', 'Nie pytałem. Bałem się, że mnie poślą.', 'Myślałem, że już nie żyje.'],
   ['prExecution','Strzelałem do jeńców.',null,
    'Kazali im zostawić buty przy drodze. Jeden się schylił i związał swoje sznurowadłami, żeby mu się para nie zawieruszyła.',
    'Kiedy go prowadzili pod ścianę, niosłem za nim te buty. Potem stanąłem w szeregu i strzelałem razem z innymi.',
    'Co zrobiłeś z butami?', 'Zaniosłem do domu. Jeszcze całą zimę w nich chodziłem.', 'Stałem na warcie przy drodze.'],
   ['prConvoy','Przy taborach otwieraliśmy wojskowe skrzynie.',3,
    'Paznokciem podważałeś drut tuż przy plombie. Po godzinie skrzynia znowu miała pieczęć, a wam przybywało kilka puszek i dwie koszule. Tylko tej z numerem siedem nie otworzyliście.',
    'O pierwszej w nocy ktoś ze środka zawołał woźnicę po imieniu. Obiecałem mu, że pójdę z nim do porucznika. Rano powiedziałem, że nic nie słyszałem.',
    'A dlaczego?', 'Kazaliby pokazać, co mam w tornistrze.', 'Widziałem, jak inni kradli. Sam nic nie brałem.'],
   ['prDraft','Okłamałem lekarza na komisji.',0,
    'W kolejce stał przed tobą chłopak przygłuchy po wybuchu. Zanim weszliście do izby, zdążyłeś się nauczyć od niego, w którą stronę nadstawiać ucha.',
    'Lekarz uwierzył mnie, a tamtemu kazał przestać udawać. Słyszałem, jak na niego krzyczał, jeszcze na schodach.',
    'Próbowałeś to odwołać?', 'Przed drzwiami byłem dwa razy.', 'Potem wszystko lekarzowi wyjaśniłem.']
  ]],
  ['prCalling','Długa droga do seminarium',[
   ['prVocation','Chciałem się uczyć. Powiedziałem, że mam powołanie.',null,
    'Gdy ojciec z matką zaczęli rozmawiać wieczorami, za ile można sprzedać pościel, przyniosłeś im list od księdza, który obiecał wystarać się dla ciebie o stypendium.',
    'Ojciec przy każdym obiedzie mówił, jak to dobrze, że nasz chłopak będzie służył Panu Bogu. Nigdy nie miałem odwagi powiedzieć mu, po com tam poszedł.',
    'A po co zostałeś?', 'Bo mi się tam dobrze żyło.', 'Od dziecka chciałem zostać księdzem.'],
   ['prDoubt','Zazdrościłem młodszym kolegom, że potrafią się modlić.',null,
    'Kiedy w kaplicy pogasły już świece, zdarzało ci się po cichu wzdychać, żeby klęczący w ostatnich ławkach wiedzieli, jak długo tam siedzisz.',
    'Modlić się umiem tylko wtedy, kiedy ktoś na mnie patrzy.',
    'A jak jesteś sam?', 'Wtedy też sobie kogoś wyobrażam.', 'Przyszła mi raz taka wątpliwość, ale już dawno przeszła.'],
   ['prBetrayal','Wydałem kolegę, który mi się zwierzył.',null,
    'Tamtej zimy dzieliła was jedna ściana. Wystarczyło, że zapukał, a już trzeba było zagrzać mleka i słuchać do rana o matce, o młodszych siostrach i o tym, jak bardzo chciałby do nich wrócić.',
    'To ja napisałem do rektora, że się chłopak do niczego nie nadaje. Kiedy go zabierali, jeszcze do mnie przyszedł się wypłakać.',
    'Wiesz, gdzie mieszka?', 'Tak. Na Wielkanoc przysyła mi kartkę.', 'Jego matka sama do rektora napisała.']
  ]]
 ];
 const optionsFor=(s,group)=>group[2].filter(([key])=>!(s.flags.impostor&&key==='prVocation'));
 const remembered=s=>memories.flatMap(group=>group[2]).find(([id])=>s.flags[id]&&!s.flags[id+'Told']);
 const breakOff=C('Urwę spowiedź.','prNight',D(
  ['ja','Nie umiem księdzu powiedzieć, że drugi raz postąpiłbym inaczej.'],
  [3,'To może jeszcze chwilę posiedzimy?'],
  'Siedzicie, aż zgaśnie ostatnia z dwóch świec przy bocznym ołtarzu. Na plebanię wracasz bez rozgrzeszenia.'
 ),{cost:14,flags:['prLeft'],self:'W połowie spowiedzi odchodzisz od kratki.'});
 const spoken=s=>s.flags.prSpoken||s.flags.prMoney||s.flags.prOwes;
 S('prConfession',0,3,'Pierwsza spowiedź w Wilczych Dołach',s=>D(
  spoken(s)||s.flags.prKept?'Przez szparę w desce widzisz, jak Leon przesuwa paciorki różańca. Kiedy bierzesz oddech, jego palce zatrzymują się na krzyżyku.':
  'Klęcznik ugina się pod tobą ze skrzypieniem. Wypowiadasz formułę i czekasz, aż Leon coś powie. On czeka na ciebie.',
  s.flags.impostor&&!s.flags.leonKnows?'Na przegubie zostały ci dwa czerwone dołki po guziku od mankietu. Lis musi mieć dłuższe ręce.':null
 ),s=>{
  const f=s.flags;
  const close=C(spoken(s)||f.prKept?'Skończę spowiedź.':'Wymienię tylko drobne przewinienia i na tym skończę.','prNight',D(
   !spoken(s)&&!f.prKept?'Po trzecim grzechu zapominasz, czy o pysze zdążyłeś już wspomnieć. Na wszelki wypadek wymieniasz ją jeszcze raz.':null,
   !spoken(s)&&!f.prKept?[3,'O tym już mówiłeś, synu.']:null,
   'Przy wstawaniu chwytasz się oburącz krawędzi konfesjonału. Leon czeka w drzwiach, aż rozprostujesz kolana, i podaje ci lampę. Tym razem ty świecisz mu na stopień.'
  ),{cost:9,flags:[spoken(s)?'prFinished':'prSilent']});
  return [
   f.impostor&&!f.leonKnows&&C('„Nazywam się Wacław Radecki. Proszę księdza, ja nie mam święceń”.','prTruth',D(
    'Opowiadasz Leonowi o gospodzie i o tym, jak Lis dał ci swój list. Zaczynasz wyliczać, co wypiliście.',
    [3,'Wacławie, a dzisiaj, kiedy tu wchodziłeś, też byłeś pijany?'],['ja','Nie.'],
    'Słyszysz, jak Leon opiera czoło o kratkę.',
    [3,'Jeśli chcesz, żebym pojechał z tobą do kurii, przyjdź do mnie po spowiedzi i powtórz mi to w kancelarii.']
   ),{cost:15,flags:['prAdmitted'],self:'W konfesjonale podajesz Leonowi nazwisko Wacława Radeckiego.'}),
   close,
   ...memories.map(([id,title])=>!f[id]&&go('Wrócę myślą do tamtych lat. '+title+'.',id)),
   !f.impostor&&f.prSurety&&doOnce(s,'prOwes','Opowiem o poręczeniu w gospodzie.',5,[
    ['ja','Zapowiedziałem furmanowi, że dostanie tu sześć złotych z pensji parobka.'],
    [3,'Którego parobka?'],
    'W głosie Leona słyszysz takie szczere zdumienie, że aż ci się robi gorąco.',
    ['ja','Wymyśliłem go, proszę księdza.']
   ]),
   !f.impostor&&doOnce(s,'prMoney',f.prLost||s.cardNet<0?'Przyznam, że przegrałem pieniądze w karty.':'Opowiem, na co wziąłem kiedyś pieniądze od matki.',6,[
    ['ja',f.prLost||s.cardNet<0?'Matka mi pisze, że doktor czeka na pieniądze. A ja wieczorem siadam do kart.':
     'Matka przysłała mi na buty. Powiedziałem jej, że moje przemakają. Chciałem takie z cholewką, jak miał kolega. A ona do dziś chodzi w ojcowych.'],
    [3,'Posłałeś jej coś z Łomży?'],
    ['ja',s.letter.place==='legacy'?(f.prHome?'Tak, jeszcze przed wyjazdem.':'Pieniędzy nie.'):
     s.letter.place==='given'?(s.letter.remitted?'Zostawiłem gospodyni '+zl(s.letter.remitted)+', żeby nadała razem z listem.':'Gospodyni ma wysłać mój list.'):
     s.letter.place==='sent'?'Wrzuciłem list do skrzynki. Pieniędzy nie posłałem.':
     s.letter.held?'Odłożyłem '+zl(s.letter.held)+'. Jeszcze ich nie wysłałem.':'Jeszcze nic.']
   ]),breakOff
  ];
 });
 for(const group of memories){
  const [id,title]=group;
  S(id,0,3,title,s=>D(
   id==='prWar'?'W kościele pachnie zwilgotniałym wapnem. Kiedy front szedł przez wasze miasteczko, tak właśnie pachniały wszystkie domy przy rynku. Po deszczu, zanim zdołano je przykryć, bielały wśród gruzu kawałki tynku.':
   id==='prField'?'Przez kratkę widzisz na dłoni Leona bliznę, jaka zostaje, gdy się za mocno ściągnie bandaż. Siedem lat temu widywałeś takich na każdym kroku.':
   'Na ścianie wisi obrazek świętego Józefa z Dzieciątkiem. Pod takim samym obrazkiem w seminarium wystawiało się na noc buty do czyszczenia.',
   'Co ci wtedy najbardziej utkwiło w pamięci?'
  ),s=>[
   ...optionsFor(s,group).map(([key,label,stat,memory])=>doOnce(s,key,label,1,[memory],{
    flags:[id],facts:fact(s,key),stats:stat===null?{}:{[stat]:1}
   },'prRelive')),
   go('Jeszcze o tym nie teraz.','prConfession'),breakOff
  ]);
 }
 const excuses={
  prBrother:['Kiedy się zaczęło, zatrzasnąłem klapę przed bratem. Przecież jakby zawaliło piwnicę, tobyśmy obaj pod nią zostali.','A brat co na to?','On już pewnie nie pamięta.'],
  prLoot:['Wyciągałem czasem co z kieszeni zabitych. W domu czekali, co im przyniosę do jedzenia.','I zawsze zanosiłeś do domu?','Matka miała z czego ugotować.'],
  prMechanic:['Byłem winien paru chłopcom za robotę. Tylko że jak przyszło do płacenia, wojsko już szło dalej.','A pieniądze?','Co ja miałem zrobić? Za wojskiem musiałem iść.'],
  prMedic:['Jednego zostawiliśmy przy drodze. Musielibyśmy po niego wrócić z noszami, a my już ledwo staliśmy na nogach.','Prosił was?','Ja go nie słyszałem.'],
  prExecution:['Kazali nam strzelać do jeńców. Stał za mną kapral z pistoletem.','Groził ci?','A po co by tam stał?'],
  prConvoy:['Wzięliśmy z taborów trochę żywności. Nasz woźnica tak się bał, że nam to policzą, że nocą już mu się głosy śniły.','Skąd wiesz, że mu się śniły?','Noc była, proszę księdza.'],
  prDraft:['Na komisji udawałem głuchego. Matka by sobie beze mnie w żniwa nie poradziła.','A ojciec?','Ktoś przecież musiał mu pomóc.'],
  prVocation:['Szedłem do seminarium głównie dlatego, że za szkołę trzeba było płacić. Który chłopak w tych latach wie, czego chce?','A kiedy ojciec pytał?','Ojciec się tak cieszył, że już nie było o co pytać.'],
  prDoubt:['Nieraz w kaplicy myślałem więcej o tym, kto też mnie widzi, niż o modlitwie. Tam się każdy za każdym oglądał.','I ty się oglądałeś?','A skąd bym wiedział, że patrzą?'],
  prBetrayal:['Napisałem rektorowi o koledze. Z tęsknoty za domem chłopak po nocach nie sypiał.','Prosił cię, żebyś się za nim wstawił?','Sam by się nie zdobył.']
 };
 S('prRelive',0,3,'Przy kratce',
  'Zza kratki słyszysz oddech Leona. Wystarczy, że pochylisz się odrobinę, a będziesz mógł mówić prawie bezgłośnie.',s=>{
  const [key,,,,truth,question,answer,lie]=remembered(s)||memories[0][2][0];
  const [excuse,follow,reply]=excuses[key];
  const tell=(label,version,lines,flags=[])=>C(label,'prConfession',D(...lines),{
   cost:4,flags:[key+'Told',key+version,...flags],
   facts:version==='Kept'?fact(s,key+version):[...fact(s,key+version,'Leon'),...actionFacts(s,flags)]
  });
  return [
   tell('Powiem, jak było.','Honest',[
    ['ja',s.flags.impostor?truth.replace('Antoś','Wacek'):truth],[3,question],['ja',answer]
   ],['prSpoken',...(key==='prBetrayal'?['prClassmate']:[])]),
   tell('Spróbuję się usprawiedliwić.','Excused',[['ja',excuse],[3,follow],['ja',reply]],['prSpoken']),
   tell('Skłamię. „'+lie+'”','Lied',[['ja',lie],
    'Kiedy Leon pyta o szczegóły, powtarzasz mu to samo wolniej, jak gdyby za pierwszym razem mógł nie dosłyszeć.'
   ],['prSpoken','prLied']),
   tell('Zachowam to dla siebie.','Kept',[
    'Obejmujesz dłonią brzeg klęcznika i powoli rozprostowujesz na nim palce. Pierwsze zdanie, które miałeś powiedzieć, dawno już zdążyłeś ułożyć inaczej.'
   ],['prKept']),breakOff
  ];
 });
 S('prTruth',0,3,'W kancelarii',s=>D(
  s.time>=dawn?'Kiedy przynosisz Leonowi poranną kawę, na biurku leżą już twoje papiery.':
   'Po spowiedzi Leon wraca do swoich ksiąg. Doganiasz go w sieni i, zanim zdąży zamknąć za sobą drzwi, wchodzisz za nim do kancelarii.',
  'Proboszcz zdejmuje okulary i odkłada je na biurko.',[3,'Słucham cię.']
 ),s=>[
  C('Powtórzę wszystko pod własnym nazwiskiem.',s.time>=dawn?'prMorning':'prNight',D(
   ['ja','Nazywam się Wacław Radecki. List, który tu przyniosłem, jest na nazwisko innego człowieka.'],
   'Tym razem Leon słucha z ołówkiem w ręku. Zapisuje nazwę gospody i godzinę odjazdu pociągu. Na odwrocie kartki wypisuje ci adres w Łomży.',
   [3,'W sobotę pojedziemy tam razem. Do tego czasu możesz u mnie mieszkać. Sutannę zostaw na krześle. Zaraz ci znajdę marynarkę.']
  ),{cost:17,flags:['leonKnows'],relations:{Leon:1},self:'W kancelarii podałeś prawdziwe nazwisko. W sobotę Leon pojedzie z tobą do kurii.'}),
  C('„Przyszedłem tylko zapytać, o której suma.”',s.time>=dawn?'prMorning':'prNight',D(
   [3,'O dziesiątej.'], 'Proboszcz wyciera szkła chusteczką, podnosi okulary do światła i zaczyna wycierać od nowa. Zamykasz cicho drzwi.'
  ),{cost:2,flags:['prSeal'],self:'W kancelarii nadal jesteś Antonim Lisem.'})
 ]);

 function dream(f){
  if(f.prBrotherHonest)return 'Śni ci się, że nie możesz otworzyć klapy piwnicy. Ktoś siedzi na niej z drugiej strony, a ty wiesz, że gdybyś się odezwał, to by cię poznał.';
  if(f.prBetrayalHonest)return 'Po nocy znów ktoś puka do ciebie przez ścianę. Wstajesz we śnie, żeby zagrzać mleka, i budzisz się na środku izby z pustym kubkiem w ręku.';
  if(f.prConvoyHonest)return 'We śnie próbujesz rozwiązać drut przy plombie. Teraz głos woła już tylko ciebie. Leżysz chwilę z otwartymi oczami, zanim poznasz, że to Józefa krzyczy ze schodów.';
  if(f.prLied)return 'Przez sen powtarzasz sobie zdanie po zdaniu, co powiedziałeś za kratką. Rano masz wciąż na końcu języka pierwsze słowa drugiej wersji.';
 }
 S('prNight',0,59,'Okno nad sadem',s=>D(
  s.log.at(-1)?.topic==='prLight'?'W swojej izbie układasz jajko w spodku pod świecą. Z dołu dochodzi jeszcze gdakanie.':'Gdy zamykasz drzwi swojej izby, po podłodze idzie przeciąg. Przesuwasz świecę w głąb parapetu. W oknie, między odbiciem własnej twarzy a płomieniem, widać ścieżkę na cmentarz.',
  !s.flags.prLight?'Zza drzew przebija światło w oknie zakrystii. Ktoś tam chodzi z lampą, raz po raz przesłaniając ją sobą.':null,
  s.flags.prMidnight||s.flags.prChest?s.flags.prFourth?'Zegarek idzie już jak należy. Na północy obie wskazówki stały dość długo, żeby odliczyć kilkadziesiąt uderzeń serca.':
   'Kładziesz zegarek obok zapisków wikarego. Przy rysunku wieży widnieje godzina dwunasta w nocy.':null,
  s.time>=sun(2)?'Do pobudki o szóstej zostało już tak niewiele czasu, że na dole słychać pierwsze kroki.':null
 ),s=>{
  const f=s.flags;
  return [
   C('Położę się spać do szóstej.','prMorning',D(
    'Zanim wstawisz buty pod łóżko, wytrząsasz z nich piasek. Jeden kamyczek toczy się po podłodze, aż uderza w drzwi szafy.',
    dream(f)||'Rano budzi cię szuranie miotły na schodach. Pod oknem już od jakiegoś czasu szczeka pies.'
   ),{cost:Math.max(1,dawn-s.time),sleep:true,flags:['prSlept']}),
   f.prChurchHistory&&(f.prMidnight||f.prChest)&&s.time<sun(0)&&C('Wejdę na wieżę i zostanę tam do północy.','prTower',D(
    'Unosisz ramieniem drzwi. Zanim zapalisz świecę, obmacujesz każdy stopień. Przy ostatnim brakuje poręczy i ręka wpada po łokieć w gołębie gniazdo.',
    'Z wysoka widzisz niemal całe Wilcze Doły. Gdy gaśnie ostatnia lampa za młynem, wciąż jeszcze możesz odróżnić na tle nieba lufy Klęcznika.'
   ),{face:60,cost:sun(0)-s.time+1,flags:['prFourth'],san:-1,self:'O północy na wieży słyszysz pod stopami głos czwartego dzwonu.'}),
   ...deadline(s,[
    doOnce(s,'prLight',f.prLinen?'Zajrzę do oświetlonej zakrystii przez boczne drzwi.':'Obejdę kościół i zajrzę przez okno zakrystii.',f.prLinen?20:40,[
     f.prLinen?'Klucz obraca się ze zgrzytem. Ledwie uchylasz boczne drzwi, Józefa odwraca się na krześle i wymachuje w twoją stronę miotłą.':
      'Stajesz na podmurówce. Przez szybę widzisz Józefę, jak z krzesła zagląda za szafę z ornatami. Stukasz w okno. Gospodyni odsuwa zasuwkę i wychyla się do ciebie.',
     f.prLinen?[28,'Drzwi! Niech ksiądz zamknie!']:[28,'Niech ksiądz stanie przy drzwiach. Tylko prędko!'],
     f.prLinen?'Zatrzaskujesz je tuż przed dziobem burej kury. Ptak zawraca i pakuje ci się pod sutannę. Nim Józefa zejdzie z krzesła, trzymasz już kurę pod pachą.':
      'Ledwie dobiegasz do bocznych drzwi, kiedy z zakrystii wypada kura. Udaje ci się przycisnąć ją połami sutanny do ściany. Józefa odbiera ją od ciebie na progu.',
     [28,'Trzy tygodnie ją po stodołach ganiałam. A wie ksiądz, gdzie się niosła?'],
     'Józefa odchyla rąbek obrusa w koszu na bieliznę. W zagłębieniu leży sześć jajek. Jedno, jeszcze ciepłe, wsuwa ci do kieszeni.'
    ],{add:['Jajko od Józefy']}),
    s.time<sat(23)&&doOnce(s,'prListenLeon','Przystanę pod drzwiami kancelarii, skąd słychać cichą rozmowę.',8,[
     [3,'Skoro już pan tu jest, niech pan sam zobaczy, co mi przynoszą.'],
     'Podłoga jęczy pod ciężarem przesuwanej skrzyni. Rozmówca Leona odzywa się tak cicho, że słyszysz tylko nazwę stacji. Gdy w zamku obraca się klucz, cofasz się pod schody.',
     'Przez sień przechodzi mężczyzna w meloniku. Wypchane kieszenie obciągają mu palto aż do kolan.'
    ]),
    doOnce(s,'prNightGraves','Obejdę cmentarz przy dzwonnicy, zanim położę się spać.',50,[
     'Na najbliższym grobie stoi jeszcze emaliowany dzbanek z wodą. Chryzantemy trzeba było przycisnąć kamieniem, żeby ich wiatr nie zabrał.',
     'Od rowu po drugiej stronie muru ciągnie się wzdłuż mogił pas zżółkłej trawy. Wychodzi spod dzwonnicy, przecina ścieżkę i znika w sadzie pod jabłonią pełną owoców.'
    ],{face:65}),
    !f.prDrawer&&doOnce(s,'prNightDrawer',f.prLibrary?'Otworzę szufladę znalezionym kluczykiem.':'Wyjmę górne szuflady i od środka odkręcę zamek dolnej.',f.prLibrary?10:75,[
     'Na samym dnie leży pasek tapety. Od wewnętrznej strony nakreślono na nim schody dzwonnicy i podwójną kreską podkreślono godzinę.',
     '„O północy znów słyszałem Jana. Dwa razy wstałem w nocy otworzyć mu drzwi. Jutro wyjeżdżam. Jak można dwa razy jednej nocy zapomnieć, że się brata pochowało?”'
    ],{flags:['prDrawer','prMidnight'],add:['Zapiski z szuflady']}),
    !f.prPrepared&&!f.leonKnows&&doOnce(s,'prPrepared','Ułożę kazanie, póki mam dość świecy.',90,[
     'W połowie drugiej strony przestaje ci pisać stalówka. Kropla wosku spadła prosto na papier i teraz, jeśli nie chcesz stracić ostatniego akapitu, musisz go przepisać z pamięci.'
    ],{add:['Własne kazanie']})
   ],dawn-1)
  ];
 });
 const leaveTower=C('Zejdę z wieży i wrócę na plebanię.','prNight',
  'Na półpiętrze musisz się zatrzymać, żeby rozetrzeć zgrabiałe dłonie. Na dole pies Józefy obwąchuje ci nogawki i odprowadza cię do samych schodów.',{cost:10});
 S('prTower',0,60,'Czwarty dzwon',s=>D(
  'Najmniejszy dzwon masz na wyciągnięcie ręki. Kiedy słyszysz pierwszy ton, dotykasz go odruchowo. Spiż pod palcami jest zimny i zupełnie nieruchomy.',
  'Drugi głos poznajesz z drogi do wsi. Trzeci, niższy, urywa się chrapliwie po chwili. Przez szczelinę w boku Jana widać gołe ucho po wyjętym sercu.',
  'Czwarty odzywa się pod tobą. W szparach między deskami podskakuje ziarno, które gołębie naniosły tu latem.',
  noticed(s,'prBeam',[4,15])||s.flags.prNightGraves?'Po tej stronie, gdzie na dole jest cmentarz, ziarna układają się wzdłuż deski w podwójny szereg.':null
 ),s=>[
  C('Sprawdzę, którędy idzie drżenie.','prWire',
   'Przesuwasz dłoń po belce. Uczepiony spodu deski drut wpija ci się w opuszkę. Pod jego zwojami coś wciąż drży.',
   {cost:15,flags:['prVibration']},s.flags.prNightGraves||noticed(s,'prBeam',[4,15])?null:[4,15],
   'Nim zdążysz przyklęknąć, głos milknie. Pod deskami słychać już tylko skrobanie myszy. Wracasz po omacku do swojej izby.',{cost:25},'prNight'),
  leaveTower
 ]);
 S('prWire',0,60,'Pod belką','Po drugiej stronie deski widać metalowe ucho obejmy. Możesz do niego dosięgnąć, jeśli odsuniesz deskę od ściany.',s=>[
  C('Uchylę deskę i poświecę w głąb.','prNight',D(
   'Pod belką biegnie przewód w drucianym oplocie. Co łokieć przytwierdzono go do muru żelaznym hakiem. Na ostatnim wisi blaszka z trzema literami.',
   s.flags.prMechanic?'Takimi literami Rosjanin z osmaloną brodą kazał ci oznaczać skrzynki. Przez chwilę masz w ustach smak słoniny, którą dostawałeś wtedy na śniadanie.':'Ktoś przewlekł przez dziurkę w blaszce kawałek wojskowej taśmy.',
   'Przy schodach przewód schodzi prosto w dół. Zanim wrócisz do siebie, zaznaczasz sobie na mankiecie, pod którą belką go szukać.'
  ),{cost:30,flags:['prDarkWire'],self:'Wojskowy przewód biegnie z wieży w dół pod kościół.'},
  s.flags.prMechanic?null:[3,15],
  'Deska wraca z trzaskiem na miejsce. Świeca spada między belki. Jeszcze długo zaglądasz w szparę, żeby mieć pewność, że zgasła. Do siebie wracasz po ciemku.',{cost:30}),
  leaveTower
 ]);

 const withheld=f=>f.leonKnows||(!f.prClear&&(f.prNoName||f.prSuspect||f.prDeferred&&!f.prDocuments));
 S('prMorning',0,3,'Niedziela, 16 października',s=>D(
  s.flags.prClear||s.flags.prTalkPay||s.flags.prSermonReady||s.flags.prRebuff?
   'Józefa wyniosła już naczynia. Przy twoim końcu stołu zostały tylko dwie kartki z ogłoszeniami. Na górnej, tuż przy nazwisku panny młodej, rozlała się odrobina kawy.':
   'Józefa trzyma nad stołem dzbanek z kawą. Leon dawno już przykrył filiżankę dłonią, ale ona cierpliwie czeka, aż zdejmie rękę.',
  s.flags.prRemovePad?'Na stole, tam gdzie wczoraj leżała zielona podkładka, gospodyni położyła dwie deski.':null,
  s.flags.prSeal?'Ilekroć Józefa odzywa się do ciebie po imieniu, łapiesz się na tym, że czekasz, aż odpowie jej ktoś inny.':null,
  s.flags.leonKnows?[3,'Niech pan usiądzie pod chórem. Będę na plebanii zaraz po sumie.']:
  s.flags.prRebuff?'Leon chowa oba arkusze do brewiarza i zabiera go ze sobą do zakrystii.':
  s.flags.prSuspect&&!s.flags.prNoName&&!s.flags.prClear?[3,'Wczoraj mi mówiłeś, że papiery przyjdą pocztą. A ta koperta z kurii, coś ją miał w kieszeni?']:
  withheld(s.flags)?[3,'Dopóki nie wyjaśnimy sprawy z nominacją, sam zajmę się kościołem.']:
  s.flags.prSermonReady||s.flags.prTalkPay||s.flags.prClear?'Do sumy zostało jeszcze trochę czasu. Leon obiecał, że zaczeka z ogłoszeniami przy bocznym wejściu.':
  [3,'Na sumę dzwonią o dziesiątej. Ustalmy wreszcie, który z nas wejdzie na ambonę.'],
  s.flags.prSermonReady?'Na parapecie, pod brewiarzem, dosycha ostatnia strona kazania.':
  s.flags.prPrepared?'Kartka z kazaniem wystaje z kieszeni i musisz ją co chwilę odsuwać od maselniczki.':null,
  s.flags.prListenLeon?'Przez okno widzisz przy bramie mężczyznę, który wczoraj wychodził od Leona. Dziś oprócz melonika ma ze sobą puszkę z czerwoną jaskółką.':null
 ),s=>{
  const f=s.flags;
  const wait=Math.max(1,sun(11,55)-s.time),free=!withheld(f);
  function service(label,lines,flag,extra={},test){
   return C(label,'prSunday',D(...lines),{cost:wait,flags:[flag],...extra},test,D(
    'W drugiej ławce ktoś podpowiada ci następne słowo. Milkniesz, kiedy słyszysz, że z przodu kościoła już dwie osoby mówią razem z tobą.',
    'Leon podchodzi do ambony z kartką ogłoszeń. Gdy wychodzisz po nabożeństwie, widzisz, jak kobieta z drugiej ławki pokazuje sąsiadce, w którym miejscu zabrakło ci słowa.'
   ),{cost:wait,flags:['prStumbled'],relations:{Leon:-1},village:'Już przy wyjściu z kościoła każdy wiedział, co powinien był powiedzieć przyjezdny.'});
  }
  return [
   free?service('Poproszę Leona o kazanie. Sam odczytam ogłoszenia.',[
    'Leon podaje ci kartkę złożoną na czworo. Zanim zadzwonią na sumę, zdążysz przećwiczyć wszystkie nazwiska, łącznie z tym, przy którym papier przetarł się na zgięciu.',
    !f.prSleeve?'Przy odwracaniu kartki mankiet zsuwa ci się na palce. Żeby go podwinąć, musisz na chwilę przycisnąć ogłoszenia brodą.':null,
    'W kościele, gdy dochodzisz do zapowiedzi, oblubieniec podnosi się w ławce. Kobieta siedząca przy nim wciąga go z powrotem za połę palta.',
    f.prSacristy?'Przy prośbie o trzymanie wojskowego złomu z dala od kościoła z końca nawy pada znajome już pytanie, gdzie w takim razie mają go składać.':'Na samym końcu kartki jest prośba o trzymanie wojskowego złomu z dala od kościoła. Pod chórem ktoś głośno pyta, dokąd teraz mają go nosić.'
   ],'prNotices'):
   service('Zostanę z tyłu, pod chórem.',[
    f.leonKnows?'Marynarka Leona opina cię pod pachami. Żeby wstać z ławki, musisz najpierw porozpinać wszystkie guziki.':
    'Przepuszczasz przed sobą dwie kobiety w czarnych chustkach. Po chwili jedna z nich odwraca się do ciebie z otwartą książeczką, żebyś nie musiał śpiewać z pamięci.',
    'Podczas ogłoszeń Leon czyta o składce na dach i prosi, żeby nie znosić wojskowego złomu pod kościół. Pod chórem rozlega się brzęk upuszczonej na kamienie blachy.'
   ],'prChorus'),
   free&&f.prPrepared&&service('Wygłoszę własne kazanie.',[
    !f.prSleeve?'Kiedy rozkładasz kazanie na pulpicie, mankiet zasłania ci pierwszą linijkę. Podwijasz go raz i zaraz drugi.':null,
    'Zanim zaczniesz mówić, trafiasz wzrokiem na Józefę. Trzyma chustkę przy ustach, gotowa kaszlnąć.',
    'Gdy dochodzisz do tego, komu przypadło w udziale sprawić cielę na powrót syna, siedzący przy ambonie chłopak zagląda z dołu w twarz ojcu. Ledwie słychać, kiedy szepcze, że on by się za takiego brata nie wziął do roboty.',
    'Ojciec długo walczy z uśmiechem. Józefa ostatecznie wyciera chustką oczy.'
   ],'prSermon',{relations:{Józefa:1,Leon:1},self:'Pierwsze kazanie kończysz, zanim Józefa zdąży kaszlnąć.'}),
   free&&f.prLibrary&&service('Przeczytam kazanie z książki poprzednika.',[
    'Kiedy wchodzisz na ambonę, otwierasz tomik na pozaginanej stronie. Po pierwszym zdaniu starsza kobieta przy balaskach trąca sąsiadkę łokciem.',
    'Po nabożeństwie obie czekają w kruchcie. Jedna winszuje ci pamięci. Ubiegłej jesieni przy tym samym kazaniu poprzedni wikary musiał dwa razy zaglądać do książki.'
   ],'prBorrowed',{village:'Dwie gospodynie rozpoznały kazanie poprzedniego wikarego.'}),
   free&&service('Spróbuję powiedzieć kazanie bez kartki.',[
    'Na ambonie przestajesz myśleć o pierwszym zdaniu, gdy w środkowej nawie ojciec z zasypiającym dzieckiem zaczyna przepraszać wszystkich, których potrąca w drodze do drzwi.',
    'Zaczynasz od tego, że gdyby ojcu syna marnotrawnego przyszło wprowadzić go z powrotem między takich sąsiadów, pewnie by się chłopak rozmyślił w progu. Ojciec staje przy kropielnicy i zostaje tam, póki nie skończysz.'
   ],'prImprovised',{relations:{Leon:1}},[0,f.impostor&&!f.prNotes&&!f.prSigned?16:13]),
   free&&f.prOffice&&service('Poproszę z ambony o spotkanie przy nowych miedzach.',[
    'Opisujesz drogę gospodarza, któremu po zamianie pól po wodę przyjdzie chodzić przez cudze podwórze. Na ławce pod świętym Józefem czterej mężczyźni jednocześnie odwracają się do piątego.',
    'Po sumie ów piąty czeka na ciebie z miarką. Ma ochotę jeszcze dziś pokazać wszystkim, którędy prowadzi droga do jego studni.'
   ],'prBoundary',{village:'Przy studni zebrali się gospodarze z miarką i kopią nowych granic.'}),
   free&&(f.prSacristy||f.prDiscTalk||f.prWireAsk||f.prDinnerJan)&&service('Powiem z ambony, żeby zaprzestali handlu częściami maszyn.',[
    'Kiedy prosisz, żeby nikt nie posyłał dzieci pod wraki, ludzie jeszcze słuchają w ciszy. Kiedy dodajesz, że od dorosłych też nie wolno kupować tego żelastwa, ktoś przy drzwiach zaczyna się głośno dopominać, żeby go przepuścili.',
    'Przez środek nawy przeciska się mężczyzna z mosiężnym odważnikiem w dłoni. Zatrzaskuje za sobą drzwi, aż w kruchcie osypuje się wapno.'
   ],'prDenounce',{relations:{Janek:-1},village:'Kiedy z ambony padło słowo o skupie, Janek nie doczekał końca kazania.'}),
   free&&service('Wymówię się bólem gardła. Niech Leon weźmie dziś wszystko na siebie.',[
    [3,'Pani Józefo, miodu. I niech dziś nasz gość siedzi z dala od drzwi.'],
    'Przez całą sumę czujesz na karku ciepło kaflowego pieca. Józefa zabiera ci łyżeczkę dopiero wtedy, kiedy od dna słoika oddziela się ostatnia bryłka cukru.'
   ],'prAbsent'),
   ...deadline(s,[
    f.prSuspect&&!f.prNoName&&!f.prRebuff&&!f.prClear&&!f.leonKnows&&C('Przyznam, że miałem nominację w kieszeni. Spróbuję wyjaśnić zwłokę.','prMorning',D(
     ['ja','Chciałem sobie jeszcze zostawić drogę do odwrotu. Żebym mógł wrócić do Łomży i powiedzieć, że ksiądz mnie nie przyjął.'],
     'Leon odsuwa filiżankę. W miejscu, gdzie stała, zostaje na obrusie brunatne kółko.',
     [3,'A teraz? Gdybym cię dziś odesłał?'],
     ['ja','Prosiłbym, żeby mi ksiądz dał zostać.'],
     f.prDocuments?'Leon wyjmuje z brewiarza ogłoszenia i podaje ci je przez stół.':'Leon czeka, aż wyjmiesz z kieszeni nominację. W zamian wręcza ci kartkę z ogłoszeniami na sumę.'
    ),{cost:10,flags:['prClear','prDocuments'],facts:fact(s,'presentedLis','Leon')},
    f.prPrivate?null:[0,15],D(
     ['ja','Powiedzieli, że przyślą jeszcze jeden egzemplarz. Miałem nadzieję, że…'],
     [3,'Że mi oba będą potrzebne?'],
     f.prDocuments?'Leon składa nominację i chowa ją do wewnętrznej kieszeni.':'Wyjmujesz nominację z kieszeni. Leon chowa ją, nie zaglądając nawet do środka.',
     [3,'Sam dziś odprawię i sam powiem kazanie.']
    ),{cost:10,flags:['prRebuff','prDocuments'],relations:{Leon:-1}}),
    !f.leonKnows&&(!f.prSuspect||f.prNoName)&&!f.prDocuments&&doOnce(s,'prClear','Przyniosę nominację i uzupełnię wpis przy Leonie.',15,[
     f.prNoName?['ja','Antoni Lis, proszę księdza proboszcza. Przepraszam za wczoraj.']:null,
     'Leon uważnie porównuje pieczęć z drugą, na wcześniejszym liście z kurii. Podaje ci pióro i przytrzymuje księgę przy samym grzbiecie.',
     [3,'Podpisz. Odtąd nie będę cię już musiał przed Józefą nazywać „ten z góry”.']
    ],{flags:['prDocuments'],facts:fact(s,'presentedLis','Leon')}),
    free&&!f.prPrepared&&doOnce(s,'prSermonReady','Zostanę po śniadaniu przy stole i napiszę kazanie.',90,[
     'Czytasz po raz drugi o powrocie syna marnotrawnego, kiedy Józefa wnosi połowę cielęciny na obiad. Pytasz ją, ile czasu trzeba, żeby wyprawić ucztę z całego cielęcia.',
     [28,'A ile nas do roboty?'], 'Od tego pytania zaczynasz pisać.'
    ],{flags:['prPrepared'],add:['Własne kazanie']}),
    (f.prPay||f.prSigned)&&!f.prRebuff&&doOnce(s,'prTalkPay',f.prPay?'„Mówił ksiądz wczoraj, żebym wstąpił rano w sprawie pieniędzy”.':'„Mógłbym zobaczyć te rachunki, o których ksiądz wczoraj mówił?”',10,[
     'Leon pokazuje ci na parapecie słoik z miedziakami. Do każdego z małych zawiniątek przypięte jest nazwisko.',
     [3,'Tyle mam na drobne posługi. Kto się podejmie po sumie zanieść rachunki do zakrystii i przepisać je na czysto, temu przypadnie pięćdziesiąt groszy.']
    ])
   ],sum-1)
  ];
 });
 S('prSunday',0,61,'Po sumie',s=>D(
  s.flags.prStumbled?'Przepuszczasz ostatnich ludzi przez kruchtę. Na dworze jednak wciąż czeka na ciebie gromadka ciekawych.':
  'Przed kościołem ustąpić trzeba miejsca kobietom, które obsiadły schody, żeby pościągać odświętne trzewiki. Przez błoto do domu pójdą boso.',
  s.flags.prDenounce?'Spod wierzby patrzy na ciebie mężczyzna, który wyszedł w połowie kazania. Odważnik stawia na szalce tak mocno, że podrzuca drugą do góry.':
  s.flags.prVisitJan?'Janek spod wierzby woła, żebyś przyszedł zobaczyć, jak się sprawuje jego furtka. Znalazł już pod nią dwa kozły. Na środku blatu stoi mosiężna waga.':
  'Na prawo od bramy, pod wierzbą, ktoś postawił na dwóch kozłach zdjętą z zawiasów furtkę. Nad głowami dzieci widać mosiężne szalki wagi.',
  s.flags.prLater?'Franek wypatruje cię przy bramie, tak jak wczoraj zapowiedział. Kiedy spotykacie się wzrokiem, chłopiec robi ci miejsce pod murem. Stamtąd dobrze widać, kto podchodzi.':
  s.flags.prBetrayed?'Pod wierzbą stoi ten sam człowiek, za którym wczoraj zawołałeś na drodze. Gdy schyla się nad rachunkami Janka, Franek zasłania dłonią dół kartki.':
  s.flags.prInvite?'Gospodarz widocznie pamięta o waszym wieczornym spotkaniu. Pyta tylko, czy po obrządku nie będzie ci za późno.':
   s.flags.prPermission&&!s.flags.prBetrayed?'W tłumie dostrzegasz Franka obok ojca. Kiedy podchodzą inni, chłopiec chowa za plecy zeszyt i przecząco kręci głową.':null,
  'Z boku da się jeszcze przejść na drogę do wsi. Kościelny odsuwa dla ciebie skrzydło bramy.'
 ),s=>!s.flags.prLater&&!s.flags.prBetrayed?'plac':[
  C('Wyjdę na plac, nie zatrzymując się przy chłopcu.','plac','Kościelny przytrzymuje bramę, póki nie przejdziecie na drugą stronę razem z grupką kobiet niosących w rękach buty.',{cost:2}),
  s.flags.prLater&&C('Podejdę do Franka. „Jeśli tata zechce, przyjdę do was po obrządku”.','plac',D(
   'Franek zagląda ci przez ramię, czy kto za tobą nie przyszedł.',
   [5,'A mogę tacie powiedzieć, że to ksiądz sam wymyślił?'],
   ['ja','Mogę go nawet sam zapytać.'],
   [5,'To teraz, póki mama poszła po chleb.'],
   'Chłopiec wysuwa się zza muru i daje ci znak, żebyś szedł za nim.'
  ),{cost:3,flags:['prPromise','prPermission'],relations:{Franek:1},self:'Po sumie Franek prosi, żebyś sam porozmawiał z jego ojcem o nauce.'}),
  s.flags.prLater&&C('„Nie dam rady, Franiu. Nie czekajcie na mnie”.','plac',D(
   [5,'Aha.'],
   'Franek odsuwa nogą kamyk, którym podpierał bramę. Już na placu słyszysz, jak po drugiej stronie prosi kościelnego, żeby mu pożyczył ołówek.'
  ),{cost:2,flags:['prNoLesson']}),
  s.flags.prBetrayed&&C('Zaczekam na Franka z boku. „Przepraszam cię za wczoraj”.','plac',D(
   'Chłopiec przyciska zeszyt do piersi. Odwraca się dopiero wtedy, kiedy wołasz go drugi raz.',
   [5,'Wie ksiądz, co on dziś powiedział tacie? Że jak mu się krzyżyki skończą, to on mu swoich pożyczy.'],
   'Kiedy chcesz podejść do wagi, Franek zastępuje ci drogę.',
   [5,'Niech już ksiądz dzisiaj nic nie mówi.']
  ),{cost:4,flags:['prApology'],relations:{Franek:1},self:'Przepraszasz Franka. O lekcji chłopiec nie chce już rozmawiać.'})
 ]);
}

const endings={
 demo:['Koniec wersji demo','Tutaj kończy się rozdział I. W dzienniku znajdziesz obie kroniki i swoje decyzje. Możesz wrócić do Wilczych Dołów jako inna postać.'],
 hp:['Ostatni oddech','Odgłosy wsi z wolna cichną. Przez chwilę słyszysz jeszcze, jak ktoś biegnie i woła o pomoc.'],
 san:['Bez pamięci','Na pytanie, jak się nazywasz, podajesz kolejno imiona wszystkich ludzi zebranych wokół łóżka. Wreszcie ktoś przykrywa cię pierzyną i gasi lampę.']
};
const zl=n=>(n/100).toFixed(2).replace('.',',')+' zł';
function noticed(s,key,test){
 return s.hidden[key]??=RPG.checkRoll(s,test).success;
}
const minutesByTopic={
 prSettleDebt:2,
 weigh:1,egg:1,wireDone:1,twoHands:1,warnWire:1,chop:1,pull:1,farewell:1,receiver:2,sketch:2,stTurn:1,stWind:1,
 cards:10,cure:15,inquiry:10,reopen:10,partner:15,argue:15,bootTalk:5,
 miRope:20,miCourt:15,miPier:15,miInitials:30,miCream:15,miFlour:10,miLid:10,
 stConfess:20,stNames:30,stRelive:15,stSeam:10,stCapReturn:15,
 prAfterDark:30,prChest:30,prWires:60,diaryRead:15,phone:20,harness:60,
 axle:30,moved:60,meeting:30,copy:60,files:90,spied:15,shortcut:30,
 scrap:60,silt:30,sink:30,kChicks:30,kTrack:30,kTrap:30,rListen:15,pSale:30
};
const cartTopics=new Set(['earlyPay','eggJan','janFloor','jdOldLetter','inquiry','reopen','janDebt','sketch','argue','refund','partner','tell','ropeJan','lightJan','town','farewell']);
function act(s,key,label,reply,effects={},test=null,fail,failEffects={}){
 if(key&&s.flags[key])return null;
 const c=C(label,s.node,reply,effects,test,fail,failEffects);
 c.topic=key;
 c.cost=effects.cost??minutesByTopic[key?.replace(/\d+$/,'')]??5;
 c.failCost=test?failEffects.cost??c.cost:c.cost;
 if(s.time+Math.max(c.cost,c.failCost)>RPG.limit)c.locked='Nie zdążysz przed świtem.';
 const price=Math.max(-(effects.money||0),test?-(failEffects.money||0):0);
 if(price>s.money)c.locked='Brakuje '+zl(price-s.money);
 return c;
}
const places={
 plac:['Pod wierzbą',61,'Przed kościołem Józwa przybija do wierzby ogłoszenie o zebraniu. Wszedł w tym celu na kozioł i dopiero kiedy wóz odjeżdża, okazuje się, że nawet najwyższy z gospodarzy musi zadrzeć głowę, żeby odczytać drobny druk.'],
 kosciol:['Kościół',3,'Z poręczy chóru zwisa skrawek czarnej krepy. Przez szczelinę w drzwiach wieży widzisz kredowe kreski, którymi kościelny mierzy, dokąd sięga pęknięcie w belce.'],
 plebania:['Plebania',28,'Pod oknem kuchni stoją trzy jednakowe pary zabłoconych butów. Józefa powsadzała w cholewy karteczki z nazwiskami właścicieli.'],
 cmentarz:['Cmentarz',65,'Kobiety przyniosły z domu stare łyżki i wybierają nimi mech spomiędzy liter na płytach. Za murem, gdzie leżą żołnierze, ktoś powiązał dwa patyki miedzianym drutem.'],
 studnia:['Studnia',62,'Wytarta dębowa cembrowina ugina się pod ciężarem wiader. Na wodzie pływa srebrzysty kożuszek, który rozpada się w oczka, gdy tylko zanurzysz palec.'],
 toska:['U Tośki',29,'Z wnętrza chałupy dobiega kaszel dziecka. Na sznurze w sieni schną dziewczęce koszulki.'],
 rozalia:['Zagroda Rozalii',1,'Pod okapem suszą się pęki bylicy. Na progu stoi miska mleka, a na odwróconej do góry dnem balii śpi wyrośnięty, bury kocur.'],
 bolek:['Karczma Bolka',6,'Zasłony oddzielają szynk od mieszkania. Co i rusz przez szparę wysuwa się ręka, wymacuje na ladzie puste szklanki i znika. Za popielniczkę służy ciężka pokrywa z napisem w trzech językach.'],
 kuznia:['Kuźnia',64,'W drzwiach trzeba się schylić pod wiszącymi uprzężami. Na haku przy miechu wisi blaszane serce, którym Hanka zatyka dziurę w dachu, gdy zacina od rzeki.'],
 klos:['Zagroda Kłosów',30,'Na podwórzu pachnie ciepłą śrutą. Koza włożyła łeb między sztachety i wyjada z koszyka liście kapusty. Na twój widok zaczyna szarpać płotem.'],
 mleczarnia:['Stara mleczarnia',63,'Od kiedy po mleko przyjeżdża wóz, stoją tu przeważnie puste bańki. Gdy poruszyć jedną, w pozostałych długo jeszcze drży blacha.'],
 warsztat:['Warsztat Sawickiego',33,'Kołodziej równo zasypuje wiórami ścieżkę do małego domu za warsztatem. Na ganku od kilku jesieni stoi niedokończona kołyska.'],
 wyrzyk:['U Wyrzyków',16,'Pod dachem ganku schnie marchew na nasiona. Przez niskie okno widać kuchnię. Helena już dawno kazała Jankowi zdjąć znad pieca wojskową blachę, ale na razie wciąż suszy na niej grzyby.'],
 magazyn:['Stodoła mierniczych',27,'Przybite do wrót ogłoszenie zaprasza gospodarzy na wtorek przed południem. W szparze między deskami bieleją zwinięte w rulony plany.'],
 wiatrak:['Stary wiatrak',66,'Z wiatraka widać wszystkie strzechy aż po zakole Narwi. Od kilku lat ocalałe skrzydło wskazuje drogę do lasu.'],
 niemiec:['Szkielet Niemca',71,'Wojenny olbrzym stoi na skraju lasu. Przez ogołocone z pancerza żebra prześwieca niebo. Ktoś rozciągnął między nimi sznur i powiesił na nim dziecięce pończochy.'],
 olszyna:['Olszyna',75,'Pod olchami od szosy odchodzi stara droga do przeładunku torfu. Na rozjeżdżonych poboczach woda ma kolor mocnej herbaty.'],
 pastwisko:['Pod Klęcznikiem',52,'Z mgły sterczą przednie podpory Klęcznika. Kiedy gniada Pawluka przechodzi pod płytą pancerza, przez chwilę widać tylko czerwone denko czapki gospodarza. W miejscu, gdzie przygniotło małego Kuśmierczyka i dwie krowy, ktoś wetknął w ziemię świeże astry.'],
 kwoka:['Kwoka',72,'Spod blach rozprutego brzucha wystaje kilkanaście par cienkich nóżek. W świeżo rozkopanej ziemi pod nimi lśnią drobne opiłki.'],
 grobla:['Grobla na Biel',74,'Za ostatnim słupkiem droga tonie w bagnie. Po drugiej stronie mokradeł las urywa się na wysokości wielkiej białej siódemki. Z tej odległości zmieściłaby ci się pod paznokciem.'],
 przystan:['Przystań nad Narwią',73,'Rybacy wiążą łodzie do czarnej łapy Topielca. Kiedy z dna zaczynają iść bąble, ciągną za sznury i przesuwają łodzie o parę sążni w górę rzeki.']
};
for(const id of Object.keys(places)){
 chaptersById[id]=1;
 scenes[id]=s=>villageScene(s,id);
}
const far=['wiatrak','niemiec','olszyna','pastwisko','kwoka','grobla','przystan'];

// Różne wejścia do tego samego miejsca mają wspólną pamięć. Drogi i menu nie są celami.
const visitAliases={
 jdHome:'klos',jdSunday:'klos',jdChest:'skrzynia',jdBarn:'obora',jdHelena:'wyrzyk',jdPawluk:'pawluk',
 jdRose:'rozalia',jdWidow:'toska',jdCart:'rozstaje',jdField:'pastwisko',jdBolek:'bolek',jdDown:'pierze',
 jdForge:'kuznia',jdWheel:'warsztat',jdRoom:'izba',jdShop:'sklep',jdBiel:'grobla',jdPriest:'plebania',
 jdMill:'wiatrak',jdDairy:'mleczarnia',jdWhistle:'pastwisko',jdNight:'toska',jdNiemiec:'niemiec',
 prCards:'cards',prRound:'cards',prAfterCards:'cards',prCounter:'counter',prPiano:'piano',prBreakfast:'kuchnia',
 prKitchen:'plebania',prHouse:'plebania',prStudy:'prStudy',prChurchHistory:'kosciol',
 prSacristy:'zakrystia',prOffice:'kancelaria',prVisitJan:'wyrzyk',prForge:'kuznia',prSmith:'kuznia',
 prShop:'sklep',prNightGraves:'cmentarz',prGraves:'cmentarz',prHill:'pastwisko',
 prKneeler:'pastwisko',prTower:'wieza',prMorning:'kosciol',milk:'klos',miHelen:'pastwisko',
 sbBolek:'bolek',sbForge:'kuznia',sbGraves:'cmentarz',sbJan:'wyrzyk',sbParish:'plebania',
 sbForest:'las',sbHome:'domStacha',sbPier:'przystan',sbWarm:'topielec',sbTrader:'stragan',
 sbFoot:'niemiec',sbLeg:'noga',sbCool:'chlodnica',sbCabin:'kabina',sbCache:'skrytka',
 sbHull:'pancerz',sbDeck:'pomost',sbSecret:'wlaz',sbCoat:'pawluk',
 tramp:'bolek',trDoor:'bolek',trCap:'wiatrak',trCopper:'niemiec'
};
function visitKey(id){
 if(Object.hasOwn(visitAliases,id))return visitAliases[id];
 if(Object.hasOwn(places,id))return id;
}
function visitTarget(s,c){
 if(c.ok?.visit)return visitKey(c.ok.visit);
 if(s.node==='mapa')return c.ok?.travel?visitKey(c.ok.next):undefined;
 if(s.node==='prExplore'||s.node==='prNight'){
  const place=visitKey(c.topic);
  if(place)return place;
 }
 const to=c.to??c.ok?.next;
 if(to===s.node||visitKey(to)===visitKey(s.node))return;
 if(c.ok?.travel||['prSmith','jdChest','jdBarn','jdRoom','prCards','prRound','prCounter','prStudy','prKitchen','prTower','prPiano','prBreakfast'].includes(to))
  return visitKey(to);
}
const news=[
 'Po sumie Janek skupuje miedź pod wierzbą. W stodole mierniczych zbierają się gospodarze w sprawie nowych miedz.',
 'Od rana za płotem Rozalii stoi wóz ze złamanym dyszlem. Franek chce dziś wypróbować telefon u siebie w domu.',
 'Przed południem mierniczy pokazują plany w stodole. Po obiedzie Michał i Janek będą wyciągać drut w olszynie.',
 'U Wyrzyków potrzeba rąk do kopania ziemniaków. Helena zaprasza pomocników na wieczorną kolację.',
 'Wieczorem Janek wyjeżdża z domu na targ. Przedtem szuka kogoś do pomocy przy wozie.'
];
function travelCost(s,to){
 const near=[['wiatrak','niemiec'],['olszyna','grobla'],['pastwisko','kwoka','przystan']];
 if(near.some(a=>a.includes(s.origin)&&a.includes(to)))return 1;
 if(s.hero==='tramp'&&s.flags.sbRoute&&[s.origin,to].includes('przystan')&&[s.origin,to].includes('niemiec'))return 1;
 if(s.flags.survey||s.flags.shortcut&&[to,s.origin].includes('pastwisko'))return 1;
 return far.includes(to)||far.includes(s.origin)?2:1;
}
function bulletin(s){
 if(s.period===3)return s.day===20?'Zagrody Wyrzyków pilnuje już tylko pies. Rankiem kończy się rozdział.':'Jutro · '+news[s.day-15];
 const {jan,back}=villageHours(s);
 if(jan==='mleko'){
  return 'Janek pojechał z mlekiem do Łomży. Wróci około '+RPG.clock(back)+(s.day===17?' i zajedzie prosto do kuźni.':'.')+(s.day===19?' Helena czeka z wykopkami na jego powrót.':' '+news[s.day-16]);
 }
 if(s.period===2)return [
  'Pod wierzbą zostały po handlu dwie śrubki. U Bolka rozdają już karty.',
  'Za płotem u Rozalii słychać jeszcze piłowanie drewna. U Tośki dziewczynka znowu zanosi się kaszlem.',
  'W karczmie Bolek nakrył stolik za piecem dla dwóch gości. Jednym z nich jest Janek.',
  'U Wyrzyków pachnie pieczonym kartoflakiem. Zasiedli do kolacji.',
   s.time>=janLeaves?'Janek wyjechał o dziewiątej. Na trakcie od strony olszyny słychać jeszcze turkot kół.':'Janek wyruszy od Wyrzyków o dziewiątej. Pomocników zbiera pół godziny wcześniej.'
 ][s.day-16];
 if(s.day===18&&s.period===1)return s.flags.wireDone?'Przez olszynę nikt już nie prowadzi bydła. Wieczorem Janek ma się z kimś spotkać u Bolka.':'Z olszyny słychać stukot łopat. Michał i Janek trafili na gruby przewód.';
 return news[s.day-16];
}
function localHint(s,id){
 return ({
  cmentarz:'Przy furtce leży sterta wiórów. Sawicki w warsztacie dorabia tabliczki na groby, których nie ma już kto doglądać.',
  kosciol:'Proboszcz przyjmuje na plebanii. Z zakrystii idzie się tam przez ogród.',
  wiatrak:'Na północ, po drugiej stronie strugi, spomiędzy gałęzi wystają żebra Niemca. Dojdziesz tam w godzinę.',
  niemiec:'Na najniższym szczeblu drabiny ktoś zaczepił pusty worek po mące z karczmy Bolka.',
  studnia:'Ktoś zostawił na cembrowinie słoik. Po krzywo wyciętej pokrywce poznajesz wyrób Pawluka spod Klęcznika.',
  klos:'Józek naprawia zatrzask na pustej kance. Po ostatnim dojeniu poszedł po nią aż do starej mleczarni.',
  mleczarnia:'Za mleczarnią ścieżka skręca na pastwisko Pawluka.',
  warsztat:'Na drzwiach Sawicki zostawił kartkę. Po obręcze trzeba iść prosto do kuźni.',
  toska:s.day===16?'Tośka wraca z córkami dopiero w poniedziałek.':'Tośka przymyka drzwi, żeby mała mogła odpocząć.',
  olszyna:'Na drodze do grobli widać ślady kół. Do pierwszego słupka masz stąd godzinę.',
  wyrzyk:'Helena wraca do swoich zajęć. Na drzwiach stajni Janek wypisał kredą cenę owsa. Obok każdej cyfry widać nieco mniejszą, skreśloną ręką Franka.',
  magazyn:'Przez szparę w drzwiach dobiega chrapanie. Ktoś urządził sobie posłanie na sianie.'
 })[id];
}
S('mapa',1,51,'Drogi i obejścia',s=>D('Jesteś tu · '+places[s.origin][0],bulletin(s),
 s.flags.survey?'Na odpisie planu masz zaznaczone skróty. Wszędzie dojdziesz w godzinę.':'W obrębie wsi dojdziesz wszędzie w godzinę. Na wyprawę za wieś zwykle potrzebujesz dwóch godzin.'),
 s=>[go('Wrócę · '+places[s.origin][0],s.origin),...Object.entries(places).filter(([id])=>id!==s.origin).map(([id,[label]])=>{
  const c=act(s,null,label,'Docierasz na miejsce.',{travel:true,cost:60*travelCost(s,id)});
  c.ok.next=id;
  return c;
 })]);
function calendar(s,id,hours){
 const janAway=hours.jan!=='wyrzyk',f=s.flags,d=s.day,p=s.period, night=p===3, open=p<2, jan={relations:{Janek:1}};
 if(id==='plac'&&!night&&d===20)return [
  (f.order||f.spied||f.wheelTrack||f.sleeveAsk)&&s.time<=loadingEnds&&act(s,'searchParty','Poproszę Józwę, żeby zebrał ludzi na wieczór przy olszynie.',D(
   [0,f.tell?'Od Heleny już wiem. Ilu nas trzeba?': 'Dobrze, tylko których? Ci od młyna przez rów po ciemku nie przejdą.'],
   'Na piachu pod wierzbą kreślisz drogę nad wodę. Józwa rozdziela ludzi. Z młyna pójdą szosą, Hanka z parobkami zabierze łódź.',
   [0,'Trzy razy w blachę. Jak usłyszysz, to już my.']),{cost:25,flags:['alert'],relations:{Józwa:1}})
 ];
 if(id==='warsztat'&&d===20&&open)return [
  act(s,'wheelTrack','Spytam Sawickiego, czy widział dziś Wyrzyka.',D(
   'Przed warsztatem na świeżej obręczy błyszczy pasek smoły. Sawicki wyjmuje spomiędzy szprych małą trójkątną drzazgę.',
   [33,'Z samego rana był. Kazał mi obwiązać piasty szmatą. Żeby mu na pomoście nie skrzypiały.'],
   ['ja','A gdzie on ma pomost po drodze do Łomży?'],[33,'Też go o to spytałem.'],
   'Sawicki podnosi głowę. Przez otwarte wrota widać koniec drogi, tam gdzie od szosy odchodzi trakt do olszyny.'),{cost:8,self:'W olszynie można wypatrywać wozu od strony pomostu.'})
 ];
 if(id==='plac'&&hours.jan==='plac')return [
  s.hero==='milk'&&f.wladekHope&&!f.miCourt&&act(s,'miWalk','Podejdę do Władka. „No, prowadź”.',D(
   'Władek rusza tak raźno, że nim ci się uda zawiązać chustkę, jest już przy studni. Dopiero tam ogląda się za tobą.',
   ['ja','A ty ze mną idziesz czy przede mną?'],
   'Wraca po ciebie zaczerwieniony aż po uszy. Od studni do rozwidlenia dróg niesie za ciebie pustą bańkę.',
   [32,'Będę na przystani, jak już skończysz. Przy tej łódce, co dnem do góry leży.']),
   {flags:['miCourt'],relations:{Władek:1}}),
  ...jdHire(s),
  s.hero==='milk'&&act(s,'milkHaul','„Janku, nie chciałbyś dorobić przy mleku?”',D(
   [17,'A co byś dała od bańki?'],
   'Wymieniasz cenę. Janek chucha w zmarznięte dłonie i liczy po cichu, ile by zarobił do pierwszych śniegów.',
   [17,f.jdNew?'Po piętnaście groszy za dzień, do czwartku. Jakbyś dała z góry, to mogę od jutra. We wtorek do dziewiątej muszę być już na szosie, a w piątek rano musiałabyś sama.':'Jakbyś za tydzień dała z góry, to mogę od jutra. Tylko w piątek rano musiałabyś sama.'],
   'Za plecami Janka Helena energicznie kiwa głową. Kiedy się do niej odwraca, już ogląda płótno na sąsiednim straganie.'),
   {...jan,flags:['lead']}),
  s.hero==='tramp'&&(f.sbWarned||f.sbPathKnown)&&act(s,'stAskRope','„Jasiu, a daleko ty się z tym wszystkim wybierasz?”',D(
   f.sbPathKnown?[17,'Tą twoją ścieżką. Tylko mi powiedz, czy tam na zakręcie zmieści się wóz.']:[17,'Miałem cię właśnie spytać, jak wyciągnąć spod blachy coś ciężkiego.'],
   'Helena przechodzi za wozem z pękiem marchwi. Janek czeka, aż minie stragan.',
   [17,'Zajdź no wieczorem do stajni. Tutaj zaraz cała wieś będzie wiedziała.']),{cost:3}),
  s.hero==='tramp'&&(f.sbToolSale||f.sbBadTool)&&act(s,'sbCheckTool',f.sbWax?'Podejdę do Janka, zanim zacznie się na cały plac domagać zwrotu pieniędzy.':'Sprawdzę, czy Janek zrobił użytek z klucza.',f.sbWax?D('Janek podaje ci obie połówki. W miejscu pęknięcia widać wciąż odcisk jego paznokcia.',[17,'A Hanka wie, żeś tak ładnie polutował?']):f.sbBadTool?D([17,'Ładnieś mi go zalepił. Jedna nakrętka i już po robocie.'],'Janek rzuca ci pod nogi oba kawałki. Kiedy próbujesz się tłumaczyć, ostentacyjnie woła następnego klienta.'):D('Janek podaje ci klucz i wskazuje śrubę przy wadze. Razem z nim dociągasz ramię.',[17,'A mówiła Hela, żem przepłacił.']),{cost:3,relations:{Janek:f.sbWax?0:f.sbBadTool?-2:1}}),
  s.hero==='tramp'&&f.sbCheckTool&&f.sbBadTool&&act(s,'stRepay','Oddam Jankowi '+(f.sbDear?80:50)+' gr za pęknięty klucz.',D(
   'Janek liczy monety na dłoni. Jedną po drugiej, choćby i pięć osób miało czekać na swoją kolej.',
   [17,'Jak mi co jeszcze będziesz sprzedawał, Stachu, to u Hanki. Niech najpierw obejrzy.']),{money:f.sbDear?-80:-50,relations:{Janek:1},cost:3,account:'Janek'}),
  s.hero==='tramp'&&!owns(s,'Szpadel')&&act(s,'trSpade','„Jasiu, pożycz no szpadla. Wiem, gdzie leży drut”.',D(
   'Janek wyjmuje spod wozu szpadel. Gdy sięgasz po trzonek, przez chwilę przeciągacie go każdy na swoją stronę.',
   [17,'Stasiu, a z tej samej strony rowu co ostatnio?'],
   ['ja','A co?'],
   [17,'Bo z tamtej już ja kopię. We wtorek przyjdź do olszyny, to ci pokażę, dokąd moje.']),
   {add:['Szpadel'],flags:['lead'],...jan}),
  s.hero==='priest'&&(f.prPermission||f.prPromise&&!f.prGreet)&&!f.prLesson&&!f.prBetrayed&&act(s,'prWord','Poczekam, aż Helena odejdzie. Zaproponuję Jankowi lekcję.',D(
   'Janek szybko podsuwa ci pod nos garść mosiężnych nakrętek. Zza straganu wygląda Helena.',
   [17,'Niech ksiądz wybiera, która pasuje.'],
   'Gdy żona odchodzi, Janek zsypuje nakrętki do worka i nachyla się do ciebie.',
   [17,'Po obrządku będę w domu. On mówił, żeby zeszyt kupić. Może być taki w kratkę?']),
   {...jan,flags:['prLesson'],facts:[{who:[RPG.actor(s),'Janek'],fact:'lessonAgreed',source:'plac'}]}),
  s.left>=2&&act(s,'weigh','Zajrzę Jankowi przez ramię.',D(
   f.prDenounce?[17,'To może ksiądz i wagę mi zabierze? Też wojskowa.']:f.prVisitJan?[17,'Uwierzy ksiądz, że żona jeszcze nie widziała?']:null,
   'Za ladę służy Jankowi zdjęta z zawiasów furtka. Odważnik wpada w szczelinę między sztachetami już trzeci raz. Wreszcie Franek wsuwa pod wagę swój zeszyt.',
   [17,'Franuś, na chwilę. Ile ja mu mam wydać?'],
   'Chłopiec już otwiera usta, kiedy najmłodszy z całej gromady kładzie na szalce coś na kształt jajka. Zaciśnięte na nim palce ma całkiem białe.',
   'W miejscu, gdzie jajko dotyka szalki, metal sinieje. Z dłoni chłopca idzie dym.',[17,'Puść!'],
   s.hero==='tramp'?'Taki sam połysk miały odłamki, które potrafiły zapalić siano na wozie.':s.hero==='milk'?'Na rękawie poznajesz łatę, którą przyszyłaś koledze Józka.':f.prForbidden||f.prDiscTalk||f.prWireAsk?'W siniejącym metalu dostrzegasz znajomy rządek zielonych oczek.':null),jan),
   f.weigh&&!f.egg&&act(s,'egg','Nasunę na jajko pusty cebrzyk i zawołam Józwę.',D(
   'Józwa każe odgrodzić wierzbę sznurkiem. Janek zgarnia jajko do wiadra z piaskiem. Dopiero gdy Helena bierze poparzonego malca na ręce, puszcza przegub własnego syna.',
   [17,'Widzisz, czemu się boję go tam puszczać? A sam mu płacę za każdą śrubkę.']),{...jan,flags:['safeEgg'],village:'Sołtys wystawił pod wierzbą wartę, zanim dojechali saperzy.'}),
  f.weigh&&!f.egg&&act(s,'egg','Zaryzykuję. Podniosę gorące jajko przez chustkę. Mogę poparzyć dłoń.',
   'Tkanina brązowieje w palcach, ale udaje ci się zsunąć znalezisko do worka z piaskiem. Za taką rzecz Bolek zapłaci osobno.',{add:['Gorące jajko']},[3,15],
   'Przez chwilę masz wrażenie, że ściskasz kawałek lodu. Dopiero kiedy odkładasz jajko na piasek, czujesz zapach własnej skóry. Dwóch palców u ręki nie udaje ci się już do końca wyprostować.',{hp:-4,stats:{3:-2},flags:['hand'],self:'Po oparzeniu dwa palce dłoni zostały przykurczone.'}),
   s.hero==='tramp'&&f.sbGrief&&!f.weigh&&act(s,'stHedgehog','Zajmę się dziećmi, żeby nie pchały się pod wóz.',D(
    'Najmłodszy grzebie patykiem w liściach pod wierzbą. Kiedy zamierza się na zwiniętego w kłębek jeża, łapiesz go za rękaw.',
    ['ja','A ty wiesz, ile taki ma kolców?'], 'Kręci głową. Siadacie pod wierzbą liczyć. Kiedy Franek przynosi zeszyt, zaczynacie od początku. Zawsze się znajdzie taki, co widzi jeszcze jeden.',
    'Dopiero kiedy mały na pożegnanie łapie cię za palec, przypominasz sobie, skąd znasz tę zabawę.'),{cost:15,relations:{Franek:1}}),
  !f.prBetrayed&&act(s,'frCount',s.hero==='priest'&&!f.prGreet&&!f.weigh?'Zagadnę chłopca przy wadze.':'Pomogę Frankowi z rachunkami.',D(
   s.hero==='priest'&&!f.prGreet&&!f.prVisitJan?[5,'To ja miałem po księdza wyjść. Franek Wyrzyk jestem.']:null,
   'Przy kółku na kartce Franek postawił cztery kreski. Chłopak z obręczą pod pachą pokazuje mu pięć palców.',
   ['ja','A ta piąta rurka gdzie?'],
   'Franek zagląda pod wóz. Metalowa rurka, na której Janek oparł dyszel, jest jeszcze ciepła od czyjejś dłoni. Chłopiec dopisuje kreskę i wydaje z kieszeni dwa grosze.',
   RPG.knows(s,RPG.actor(s),'rooster')?'Pod rachunkiem rozpoznajesz kogutka, którego Franek pokazywał ci w drodze. Tym razem ptak ma ogon na pół strony.':'Przy trzech krzyżykach na dole strony Franek dorysowuje kogutka.',
   [5,'Tej kartki to już tacie nie dam. Wczoraj sobie w taką samą śledzia zawinął.']),{relations:{Franek:1,Janek:1},flags:['invite']}),
  act(s,'wal',f.leonAid?'„Panie Walenty, a starczy Sawickiej na drogę?”':'Podejdę do pana w meloniku. „Dla kogo ta zbiórka?”',D(
   'Mężczyzna przykłada kartkę do pnia i zapisuje nazwisko ostatniej z wdów. Kiedy wkłada ołówek do kieszeni, dostrzegasz na jego rękawie wyszytą czerwoną jaskółkę.',
   [26,f.leonAid?'Do Białegostoku już ma. Teraz zbieram, żeby miała za co wrócić. Ze szpitala odpisali, że może przyjechać.':'Dziś dla Sawickich. Pani Sawicka dostała odpowiedź ze szpitala w Białymstoku. Będzie za co pojechać, choćby i jutro.'],
   'Na puszce pod tym samym ptakiem odczytujesz nazwę Bractwa Dobrego Powrotu.'),{relations:{Walenty:1}}),
  f.wal&&act(s,'deposit','Poczekam, aż Walenty przeliczy pieniądze.',
   'Gdy ostatnia gospodyni odchodzi, Walenty wyjmuje z własnego portfela banknot i wsuwa go Jankowi w dłoń. Franek próbuje zajrzeć ojcu pod łokieć. Janek odsyła go po drugą czapkę.',{flags:['lead']})];
 if(id==='plebania'&&!night)return [
  act(s,'leonAid',f.wal||f.order||f.spied?'„Księże proboszczu, można ufać temu Walentemu?”':'Zapytam, dla kogo zbierali po sumie do puszki z jaskółką.',D(
   f.wal||f.order||f.spied?'Leon przekłada na biurku kwity pocztowe. Jeden z nich podaje ci przez stół.':
    [3,'Dla Sawickiej, na drogę do Białegostoku. Sama by grosza nie wzięła, to Walenty zbiera na bilet.'],
   f.wal||f.order||f.spied?[3,'Widzisz tę sumę? Tyle kosztował bilet dla syna organisty, żeby mógł wrócić spod Permu. Walenty sam po niego pojechał. Za swoje. Ja bym mu powierzył.']:
    'Proboszcz zdejmuje okulary. Brzegiem chustki ściera z prawego szkła ślad kciuka.',
   !f.wal&&!f.order&&!f.spied&&[3,'Miałem ogłosić z ambony, ale mnie prosiła, żebym choć nazwiska nie czytał.'])),
  f.leonAid&&RPG.knows(s,RPG.actor(s),'rooster')&&noticed(s,'receipt',[4,17])&&act(s,'prLook','„Księże proboszczu, mogę zobaczyć ten kwit z kogutkiem?”',D(
   'Leon przytrzymuje suszkę, jakby ją miał przed chwilą do czegoś przyłożyć. Wreszcie wysuwa spod niej kartkę. Przy nazwisku Jana Wyrzyka ktoś nagryzmolił ołówkiem „wypłacono pięć”.',
   ['ja',f.sleeveAsk||f.stWeight||f.order?'A te trzydzieści pięć?':'Za co mu zapłacili?'],
   [3,'Też bym chciał wiedzieć. Pan Walenty zostawił mi do rozdania całą paczkę takich kwitów. Niech no ją znajdę.'],
   'Otwiera szufladę, którą przez całą rozmowę trzymał przyciśniętą kolanem.'),
   {flags:['lead','credit']}),
  (f.deposit||f.spied||f.order)&&act(s,'prWarn','Czy Walenty zatrudnia ludzi ze wsi?',D(
   [3,'A kogo teraz wziął?'],
   'Kiedy wymieniasz nazwisko Wyrzyka, proboszcz zdejmuje okulary i zaczyna je wycierać skrajem sutanny.',
   [3,'Niech mi Janek zajdzie przed wyjazdem. Mam jeszcze jego pokwitowanie za zeszły rok. Może się tym razem upomni o resztę.']),{flags:['credit']})];
 if(id==='wyrzyk'){
  const before=s.time<janLeaves,ready=d===20&&p===2&&before;
  const trust=(s.relations.Janek||0)>=2||f.supper||f.work;
  // We wtorek wieczorem Walenty daje Jankowi szkic u Bolka. Do domu Janek wraca na noc.
  const canAsk=!night&&!janAway&&!f.order;
  const canShow=canAsk&&d>=19;
  const question=f.deposit?'Janku, za co zapłacił ci ten pan pod wierzbą?':
   f.prLook?(s.hero==='milk'?'Widziałam':'Widziałem')+' u proboszcza kwit na pięć złotych. Za co ci zapłacili?':
   f.spied?'Janku, czemu Walenty kazał ci mówić, że jedziesz po torf?':
   f.sleeveAsk?'Kto ci obiecał te czterdzieści złotych z kartki?':
   f.milkHaul?f.jdNew&&!f.jdHired?'Janku, a czemu akurat w piątek nie możesz jechać?':'A dlaczego w piątek mam sama jechać z mlekiem?':
   f.bootTalk||f.supper?f.winterJob?'Janku, skąd chciałeś wziąć na buty, zanim się z nami szewc ugodził?':f.boots?'Janku, a jak chciałeś zapłacić za buty, zanim ci się trafiła pożyczka?':'Janku, skąd weźmiesz pieniądze na buty?':
   f.stAskRope?'Jasiu, wiesz już, co masz wyciągnąć?':f.hook?'Po co ci taki wielki hak od Hanki?':'Dużo ci płacą za ten drut z olszyny?';
  const confide=D(
   f.inquiry?[17,'Dobrze już, chodź. Tylko przy Heli ani słowa.']:
   f.earlyPay||f.stWeight?[17,'Pokazał. Zaczekaj, tylko zapalę lampę.']:
   f.milkHaul&&!f.deposit&&!f.spied&&!f.prLook&&!f.sleeveAsk?[17,'Bo nie wiem, o której wrócę.']:
   f.stAskRope&&!f.deposit&&!f.spied&&!f.bootTalk&&!f.supper&&!f.prLook&&!f.sleeveAsk?[17,'Chodź, sam zobaczysz.']:f.hook&&!f.deposit&&!f.spied&&!f.bootTalk&&!f.supper&&!f.prLook&&!f.sleeveAsk?[17,'Mam coś wyciągnąć z wody. Chodź, pokażę ci.']:
   f.spied&&!f.prLook&&!f.deposit?[17,'Bo po torf to mi Hela pozwoli. A jakbym jej pokazał, po co jadę, toby konia u sąsiadów schowała.']:f.deposit||f.prLook||f.sleeveAsk?[17,'Cicho, bo Hela usłyszy.']:f.bootTalk||f.supper?[17,'Myślałem, że starczy z drutu. Gdzie tam.']:[17,'Grosze. Teraz mi się trafiło co innego.'],
   'Janek prowadzi cię do stajni. Wyjmuje z cholewy złożoną we czworo kartkę i wygładza ją na wieku skrzyni z obrokiem.'+(f.spied?' To ta, którą Walenty podał mu u Bolka.':'')+' W lewym rogu rozpoznajesz zakręt grobli, a tuż za nim przewrócony na bok kadłub Siódemki.',
   [17,'O, tego chce Walenty.'],
   'Paznokciem obwodzi długi walec z rzędem otworów. Na rysunku wystaje z samego brzucha wraku.',
   [17,'Czterdzieści złotych. Pięć mi już dał.'],
   ['ja','A po resztę dokąd?'],
   [17,'Na stary pomost za olszyną. W czwartek o dziewiątej ruszam. Przed północą mam mu to przywieźć.'],
   'Z podwórza Helena woła, żeby przyniósł drewna. Janek odkrzykuje, że już idzie, ale nawet się nie rusza.',
   [17,'Jakby cię pytała, to za owies. Dobrze?']);
  return [
   !night&&!janAway&&f.eggChild&&act(s,'eggJan','„Janku, po co ci ten złom od dzieci?”',D(
    'Janek rozprostowuje zagięty róg zeszytu. Przy trzech ostatnich kreskach postawił kropki.',
    [17,'Jak mi przyniosą tutaj, widzę, co biorą do rąk. A tak to wszystko do szkoły nosili.'],
    ['ja','I płacisz im za to?'],[17,'Za miedź. Za takie paskudztwo jak to od Antka nic.'],
    'Janek zaciera palcem ostatnią kropkę.',[17,'No dobrze. Raz mu dałem. Żeby do domu nie zabrał.']),{cost:6}),
   d>=19&&!night&&f.objection&&act(s,'stakeResult','Obejrzę z Heleną, gdzie wytyczyli granicę.',D(
    'Helena stawia na ziemi wiadro. Po obu stronach wjazdu widać świeże koleiny, a za nimi jeszcze na dobrą stopę wolnej ziemi.',
    [16,'Dwa razy kazałam mu przejechać. Raz przodem, raz tyłem. Niech pan mierniczy widzi, że to nie przez naszą niezdarność.']),{cost:5}),
   d===17&&open&&act(s,'phone','Naciągnę z Frankiem sznurek między dwiema puszkami.',D(
    'Gdy sznurek się napina, słyszysz w puszce śpiew Franka. Przy drugiej zwrotce Helena otwiera okno i prosi o inną piosenkę. Tę akurat umie już od wczoraj.',
    [5,'Za stodołą jest drut aż do lasu. Spróbujemy?']),{relations:{Franek:1}}),
   d===17&&f.phone&&!night&&act(s,'receiver','Przyłożę puszkę do drutu. Franuś, odsuń się.',
    noticed(s,'echo',[4,15])?D('Wzdłuż zardzewiałego drutu biegnie lekkie drżenie. Z głębi puszki dobiega głos mężczyzny proszącego, żeby mu podać zapałki.',
     [5,'Tato?'], hours.jan==='mleko'?'Na drodze z Łomży pusto. Kasztankę z wozem byłoby stąd widać aż po młyn.':p===2?'Janek chrapie na ławie pod oknem.':'Za płotem widać kuźnię. Janek obraca tam z Hanką olbrzymie koło.'):'Blacha dygocze przy uchu. Kiedy odrywasz ją od drutu, Franek zwija sznurek i chowa puszki pod ganek.',
    {san:-1,flags:['cable']}),
   d===19&&open&&!janAway&&act(s,'work','Pomogę przy wykopkach. Helena płaci 90 gr i daje kolację.',D(
    'Zanim kończycie drugi zagon, Janek zaczyna rzucać najdrobniejsze ziemniaki wprost do kieszeni fartucha Heleny. Przy czwartym żona obraca się tak szybko, że trafia ją w dekolt.',
    [16,'Tego sobie sam wyjmiesz. Jak mały pójdzie spać.'],
    'Janek już do końca rzędu pracuje pilnie, choć raz po raz zerka na kuchenne okno.'),{cost:120,money:90,...jan,flags:['invite']},
    [2,11,'Szpadel'],'Trzonek motyki obciera ci dłoń do krwi. Helena owija ci dłoń gałgankiem i sama wybiera resztę kartofli. Przy wypłacie liczy ci za cały zagon.',{cost:180,money:90,hp:-1,flags:['invite'],...jan}),
   d===19&&p===2&&(f.invite||trust)&&act(s,'supper','Zostanę u Wyrzyków na kolację.',D(
    'Przy stole Franek już drugi raz podsuwa ojcu pod łokieć kawałek sznurka. Za pierwszym razem Janek przycisnął go piętką chleba. Teraz chłopiec zdjął również but i siedzi z bosą nogą wyciągniętą w poprzek ławy.',
    [16,'A umyłeś ty ją chociaż?'],[5,'Rano.'],[16,'A po gnoju kto latał?'],
    'Franek znika w sieni. Po chwili słychać chlupot wody. Kiedy wraca, Janek przykłada mu sznurek do pięty, przeciąga aż po duży palec i wiąże drugi supeł.',
    [16,'Daj jeszcze trochę.'],[17,'Przecie już dałem.'],[16,'Włóż mu zimową skarpetę, to zobaczysz, ileś dał.'],
    f.boots?'Janek przesuwa supeł o pół cala, po czym ukradkiem wskazuje ci cukiernicę. Pod pokrywką bieleje brzeg banknotu.':'Janek przesuwa supeł o pół cala. Kiedy Helena wychodzi do komory, liczy jeszcze raz drobne, które wyłuskał z kieszeni. Starczyłoby na jeden but.'),{cost:25,hp:2,...jan,flags:['lead']}),
   f.supper&&d===19&&p===2&&s.left>=8&&act(s,'school','„Pani Heleno, a po co mu taki zapas w tych butach?”',D(
    'Helena sięga na kredens po kopertę. W środku, zamiast listu, ma poskładaną w czworo kartkę z cenami stancji w Łomży.',
    [16,'Żeby na przyszły rok jeszcze były dobre. Tam go przecież w chodakach nie poślę.'],
    [17,'Jeszcze nawet nie wiesz, czy go przyjmą.'],[16,'A jak przyjmą, to co mu powiem? Że matka nie pomyślała?'],
    'Franek wkłada pod stół obie nogi. Po chwili czujesz, jak czubkiem palca próbuje zmierzyć twój but.'),
    {cost:8,relations:{Helena:1}}),
   f.school&&!f.boots&&!f.declineJob&&d===19&&p===2&&s.left>=25&&act(s,'winterJob','Zaproponuję, żeby Janek odrobił buty, wożąc szewcowi drewno. Pójdę z nim się umówić.',D(
    [17,'A jak mnie przez próg nie puści? Jeszcze mu za poprzednie winien jestem.'],
    'Za płotem szewca wciąż pali się światło. Kiedy Janek zaczyna mówić o długu, stary ucisza go przez okno i pyta, czy wóz ma wysokie burty.',
    'Targują się o drugi kurs. W końcu szewc daje za niego jeszcze parę zelówek. Dopiero przy furtce Janek przypomina sobie, że miał mu zostawić miarę Franka.'),
    {cost:25,relations:{Janek:1},self:'Szewc przyjął dwie furmanki drewna w rozliczeniu za buty Franka.'}),
   f.school&&!f.boots&&!f.winterJob&&d===19&&p===2&&act(s,'declineJob','Nie będę im układać życia. Zostanę przy stole.',D(
    'Helena składa kartkę i chowa ją do koperty. Franek podsuwa ci pod stołem swój but. Od spodu ma już przybity kawałek wojskowego pasa.'),{cost:2}),
   !night&&!hours.helenaAway&&!f.boots&&!f.supper&&act(s,'bootTalk','Zapytam Helenę, co przywieźć Frankowi z targu.',D(
    [16,'Jakby ci się gdzie trafiły tanie buty, to daj znać. On już mi do szkoły w moich chodzi.'],
    'Zsuwa ze stopy chodak i obraca go ku światłu. Przez piętę prześwituje długi, cienki jak włos pasek nieba.',
    [16,'A Janek oczywiście ma jakiś sposób. Jeszcze mi nie powiedział jaki.']),{flags:['lead'],relations:{Helena:1}}),
   !night&&!janAway&&f.bolekFavour&&act(s,'janFloor','„Janku, gdzieś się tak nauczył podłogi kłaść? U Bolka ani deska nie skrzypnie”.',D(
    [17,s.hero==='tramp'?'Boś po trzeźwemu tam nie chodził.':'A pod stołem przy oknie? Spróbuj tam kiedy stanąć.'],
    'Na wszelki wypadek Janek przesuwa stopą po progu. Deska pod butem wydaje przeciągły jęk.',
    [17,'Z ojcem żeśmy przed wojną do dworu jeździli. Trzeba było panu bibliotekę wyłożyć, żeby nie słyszał, jak mu żona po książki chodzi.'],
    ['ja','A po co się miała z tym kryć?'],
    [17,'Bo on za książkami pieniądze trzymał.']),{cost:8,relations:{Janek:1}}),
   f.stAskRope&&!f.order&&!janAway&&p===2&&d<18&&act(s,'stWeight','Zajdę do stajni. „No, Jasiu, co cię tak ciągnie pod tę blachę?”',D(
    'Janek przytrzymuje drzwi za skobel, żeby nie trzasnęły. W głębi stajni klacz przestępuje z nogi na nogę.',
    [17,'Piątaka już dostałem. A jak wyciągnę, to jeszcze siedem takich.'],
    ['ja','A co masz wyciągnąć?'],
    'Janek skubie źdźbło, które przylgnęło do rękawa.',
    [17,'We wtorek mi pokaże.'],
    ['ja','Wziąłeś pieniądze w ciemno?'],
    [17,'Cicho, bo mi konia obudzisz.'],
    'Klacz od dobrej chwili ogryza ci guzik u pleców.'),{cost:5,...jan}),
   canAsk&&d<19&&f.lead&&!f.stAskRope&&act(s,'earlyPay',question,D(
    f.deposit||f.prLook?[17,'Za kurs w czwartek. Pięć złotych dał z góry, resztę dostanę, jak przywiozę.']:
    f.sleeveAsk?[17,'Pan Walenty. W czwartek mam mu coś przywieźć.']:
    f.milkHaul?[17,f.jdNew&&!f.jdHired?'W czwartek mam kurs. Jak się z koniem po nocy po bagnach zapędzę, to do rana nie wrócę.':'Bo w czwartek mam kurs. Jak się z koniem po nocy po bagnach zapędzę, to na twój udój nie wrócę.']:
    f.bootTalk||f.supper?[17,'Pan Walenty najął mnie na czwartek. Piątkę mi dał z góry.']:
    f.hook?[17,'Mam coś wyciągnąć z wody. Za samą furmankę tyle by mi nie dali.']:[17,'Z drutu ledwie na owies starcza. Ale w czwartek mam lepszą robotę.'],
    ['ja','A co będziesz wiózł?'],
    'Janek przymierza koniec rzemienia do sprzączki. Stara dziurka tak się wyrobiła, że języczek wyskakuje, ledwie Janek pociągnie.',
    [17,d===18?'Dziś wieczorem ma mi pokazać.':'We wtorek ma mi pokazać.'],
    'Podajesz mu szydło. Zanim zdążysz spytać, jak się umawiał o cenę, Janek prosi, żeby przytrzymać mu sprzączkę.'),{cost:5}),
   canShow&&(f.stAskRope||f.lead)&&act(s,'inquiry',f.earlyPay||f.stWeight?'Jasiu, pokazał ci wreszcie, po co masz jechać?':question,confide,
    {...jan,flags:['order'],add:['Szkic walca']},trust?null:[0,14],D([17,'A kto cię przysłał? Hela?'],'Odwraca się do ciebie plecami i dalej czyści uprząż.')),
   canShow&&f.inquiry&&trust&&act(s,'reopen','„Janku, powiesz mi teraz, za co ci płacą?”',confide,{flags:['order'],add:['Szkic walca']}),
   !night&&!janAway&&f.order&&!f.tell&&act(s,'janDebt','„A czemu Helena ma o tym nie wiedzieć?”',D(
    [17,'Jak tu ostatni raz brali ludzi, to mnie Hela przez sześć niedziel musiała karmić łyżką.'],
    'Janek wyciąga ręce przed siebie. Mały palec lewej dłoni drży tak mocno, że Janek w końcu przygina go kciukiem.',
    [17,'Przysięgłem jej wtedy, że więcej do żadnego nie wlezę. A teraz mi powiedz, po co ja do niego mam włazić, jak ten kawałek cały jest na wierzchu?']),
    {flags:['credit']}),
   !night&&!janAway&&f.order&&act(s,'sketch','Obejrzę szkic pod światło.',D(
    f.readForMe&&'Tuż pod dopiskiem, który przeczytał ci wikary, przez papier przebija druga, cieńsza kreska.',
    'Przez papier prześwituje starszy rysunek. Po kolana w wodzie stoi człowiek z hakiem. Od jego pasa biegnie kreska aż na brzeg, do korby, którą obraca drugi człowiek.',
    s.hero==='priest'?'Pod spodem odczytujesz „Nasłuch. Obsługa wyłącznie w dwie osoby”. Obok pieczęć polskiej jednostki i rok 1920.':
    f.jdDesk?'Podkładasz pod szkic jeden z rysunków, które znalazłaś w stole Kazika. W obu ten sam przegub. Dopiero teraz widać, co mocowano do jego drugiego końca.':s.hero==='milk'&&f.kazikTrail?'Kazik rysował takie same walce na odwrocie rachunków za koła. Teraz przypominasz sobie, jak długo przed wyjazdem szukał w stodole korby od sieczkarni.':
    s.hero==='milk'?'Na skraju rysunku widzisz drabinkę pod pomostem. Kreski urywają się na wysokości wody.':f.stachMemory?'Powoli przypominasz sobie, ile siły trzeba, żeby obrócić taką korbę choćby o ćwierć obrotu.':null,
    ['ja','A kto będzie kręcił?'],
    'Janek obraca kartkę. Żeby mu pokazać człowieka na brzegu, musisz podnieść ją do światła jeszcze raz.',
    [17,'Miałem tylko odkręcić i przynieść. Zaraz, daj no bliżej…']),{flags:['warning'],self:'Na szkicu Walentego widać dwóch ludzi. Jeden stoi daleko od wraku.'}),
   !night&&!hours.helenaAway&&!f.winterJob&&(f.bootTalk||f.supper||f.order)&&act(s,'boots','Pożyczę Wyrzykom pięć złotych na buty.',D(
    'Helena chce ci wcisnąć w ręce pół worka mąki. Kiedy odmawiasz, zapisuje dług na ostatniej stronie zeszytu Franka i chowa pieniądze do cukiernicy.',
    [16,'Do soboty. Jakby się co miało zmienić, to sama przyjdę.']),{money:-500,relations:{Helena:2,Janek:1}}),
   !night&&!janAway&&f.order&&!f.partner&&!f.retreat&&act(s,'argue','Namówię Janka, żeby oddał zaliczkę.',D(
    f.winterJob?'Przypominasz Jankowi, że za buty już się z szewcem umówiliście.':f.jdHired?'Przypominasz Jankowi, że Helena widziała, jak umawialiście się na wożenie mleka. Prędzej czy później zapyta, skąd przy takiej stawce wzięło się u niego całe pięć złotych.':f.boots?'Przypominasz mu o pieniądzach w cukiernicy.':f.sketch?'Jeszcze raz pokazujesz mu człowieka przy korbie.':f.readForMe?'Powtarzasz Jankowi słowa, które odczytał wikary. Gdy pytasz, kto z nim pójdzie, nie odpowiada.':f.cacheFound?'Opowiadasz o ubraniach ukrytych pod pomostem.':f.marshVoice?'Powtarzasz mu, co ci odpowiedziało z mgły.':f.files?'Rozkładasz na skrzyni kalkę z czerwonymi krzyżykami.':f.diaryRead?'Czytasz mu z notesu poprzednika, co słyszał w olszynie.':f.kazikTrail?'Pytasz, czy pamięta, po co poszedł tam Kazik.':null,
    'Janek długo skubie koniec sznura przy żłobie. W końcu spod obluzowanej deski wyciąga zwinięty w rurkę banknot.',
    [17,'Dobrze. Oddam mu przy przeładunku. Tylko bądź przy tym, żeby mi potem nie powiedział, że nie wziął.']),{flags:['retreat'],...jan},
    f.jdHired&&(f.jdHireWeek||f.jdDelivered)||f.winterJob||f.boots||f.warning||f.files||f.diaryRead||f.kazikTrail||f.marshVoice||f.cacheFound?null:[0,f.jdHired?13:16],D([17,'A Helenie co powiem, jak się upomni o te pięć złotych za owies?'], 'Zerka na puste miejsce pod żłobem, gdzie jeszcze przed niedzielą leżały worki z owsem.')),
   !night&&!janAway&&f.argue&&(f.boots||f.winterJob)&&!f.retreat&&!f.partner&&act(s,'refund','Na buty już macie. Możesz mu oddać te pieniądze za owies.',D([17,'Pójdziesz za świadka? Będzie czekał przy przeładunku.']),{flags:['retreat']}),
   !night&&!janAway&&f.order&&!f.retreat&&!f.partner&&act(s,'partner','Zaproponuję spółkę przy wydobyciu walca.',D(
    [17,'Pół na pół. Pojedź ze mną w czwartek wieczorem. A jak nie zdążysz, to ci zostawię szpadel pod wierzbą. Przyjdziesz rano.'],
    'Pluje w dłoń i wyciąga ją ku tobie.'),{...jan}),
   !night&&before&&!hours.helenaAway&&f.order&&act(s,'tell',f.retreat?'Powiem Helenie, gdzie Janek ma oddać zaliczkę.':'Powiem Helenie o spotkaniu przy olszynie.',D(f.retreat?[16,'Przy olszynie? A tu już mu pięciu złotych oddać nie można?']:[16,'Przecież mi dał słowo.'],
    'Helena po omacku szuka za plecami ławy. Musisz podsunąć ją bliżej, żeby nie usiadła na podłodze.',
    [16,f.searchParty?'To ja też pójdę z nimi. Gdzie ja znowu położyłam zapałki?':'Pójdę do Józwy. Jakby się Janek do nocy nie pokazał, niech od razu tam ludzi pośle.']),{flags:['alert'],relations:{Helena:2,Janek:-1}}),
   d===20&&open&&!janAway&&act(s,'harness','Pomogę przeszyć sprzączki przy chomącie.',D(
    'Janek smaruje nić woskiem i podaje ci szydło. Gdy kończysz, z całej siły ciągnie za rzemień. Kasztanka ogląda się na niego z urazą.',
    [17,'Zniosłaby i dwa takie wozy. Tylko jej tego nie mów.']),{cost:120,...jan}),
   d===20&&before&&!janAway&&!night&&owns(s,'Lina')&&act(s,'ropeJan','Przywiążę do wozu swoją linę.','Janek robi na końcu pętlę ratowniczą. W razie czego wystarczy wsunąć ramiona i mocno zacisnąć.',{remove:['Lina'],...jan}),
   d===20&&before&&!janAway&&!night&&owns(s,'Latarnia')&&act(s,'lightJan','Dam Jankowi latarnię na drogę.','Janek zawiesza ją z tyłu wozu. Na desce zostaje okrągły ślad sadzy.',{remove:['Latarnia'],...jan}),
   ready&&!f.farewell&&act(s,'town','„Heleno, a po co on o tej porze jedzie do Łomży?”',D(
    f.tell?[16,'Do jakiej Łomży? Przecież wiem już, gdzie się umówili!']:[16,'Żeby przed świtem miejsce zająć. Za kościołem mu się ostatnio przyszło ustawić, to same dewotki przychodziły.'],
    'Helena nasłuchuje, jak Janek krząta się przy wozie. Z kieszeni wyjmuje kawałek papieru po cukrze.',
    [16,'Franek mu listę zrobił, żeby nie zapomniał. Jeszcze rano myślałam, że to dla śmiechu.'],
    'Rozwija papierek. Zamiast słów widzisz dwa małe rysunki. But i flaszeczkę atramentu.'),{cost:5}),
   ready&&act(s,'farewell','Pożegnam się z Jankiem.',D(
    'Franek biegnie do wozu z miarą na buty. Janek zatrzymuje kasztankę przy furtce i czeka, aż syn przywiąże sznurek do dyszla.',
    [17,'Helenko, a nie został tam jeszcze jeden placek?'],[16,'Jak ci czego trzeba, to zaraz Helenko. Masz pod kożuchem, dwa.'],
    f.winterJob?[5,'Tato, a do szewca zaniesiesz?']:[5,'Tylko mi nie kupuj z takimi frędzlami jak w zeszłym roku.'],
    'Janek obiecuje. Nim usiądzie na koźle, sprawdza jeszcze, czy supeł dobrze trzyma.'),{relations:{Franek:1}}),
   ready&&s.time<=loadingEnds&&f.order&&act(s,'ride',f.retreat?'Pojadę z Jankiem oddać pieniądze.':'Pojadę z Jankiem do olszyny.',D(
    'Do dziewiątej pomagacie Helenie upchnąć worki pod siedzeniem. Na szosie Janek oddaje ci lejce. Przy ostatniej chałupie pokazuje palcem między drzewa.',
    'Resztę drogi jedziecie stępa. Kiedy po długim błądzeniu wśród rozlewisk trafiasz na drewniany pomost, ktoś daje wam latarnią znak.',
    [17,'Zostań przy koniu. Ja zaraz wracam.']),{cost:s.left,flags:['witness']}),
   ready&&s.time<=loadingEnds&&(f.order||f.spied||f.sleeveAsk||f.wheelTrack)&&act(s,'trailCart','Puszczę wóz przodem. Pójdę za nim, trzymając się rowu.',D(
    'Póki Janek szykuje wóz, przechodzisz przez sad na drugą stronę szosy. Po dziewiątej koła zaczynają dudnić na moście. Na zakręcie turkot cichnie.',
    f.sleeveAsk?'Poznajesz rozwidlenie z kartki Janka. Przecinasz łąkę i nad wodą jesteś przed nim.':f.harness?'Po skrzypieniu świeżo przeszytego chomąta odnajdujesz wóz w ciemności.':'Kiedy już masz zawrócić, z prawej strony słyszysz parsknięcie. Podchodzisz na czworakach aż do skraju pomostu.'),
    {cost:s.left,flags:['witness']},f.sleeveAsk||f.harness?null:[4,15],
    'Kiedy wóz znika między olchami, za rowem odzywa się znajomy głos. Idziesz za nim przez mokrą łąkę. Po godzinie wychodzisz na tyły stajni Wyrzyków. Na podwórzu Helena wciąż trzyma zapaloną lampę.',
    {cost:s.left,flags:['lostCart'],self:'W drodze za wozem słyszysz głos Janka dochodzący od strony domu.'})
  ];
 }
 return [];
}
