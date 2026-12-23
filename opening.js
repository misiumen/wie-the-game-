"use strict";

function startPrologue(id){
 const s=RPG.start(id);
 s.node='intro_'+id;
 return s;
}

S('intro_priest',0,portraits.priest,'Ostatni wieczór w Łomży',D(
 'Jutro o szóstej rano wyjeżdżasz do Wilczych Dołów. Będziesz tam wikarym. To twoja pierwsza parafia i kiedy dziś w kurii spytałeś, jak do niej trafić, kancelista musiał zawołać na pomoc woźnego.',
 'Walizka czeka na stancji. Do gospody Pod Złotym Jeleniem przyszedłeś na obiad, a że przy oknie było jeszcze dość widno, poprosiłeś gospodarza o pióro i kałamarz. W domu od tygodnia czekają na wiadomość, dokąd cię poślą.',
 'Nazwę wsi przepisałeś z nominacji. Teraz jeszcze raz rozkładasz list od matki, żeby sprawdzić, czy dobrze zrozumiałeś, co pisze o ojcu.'
),'priest');

S('intro_milk',0,portraits.milk,'Cztery kanki',D(
 'Od śmierci ojca z waszych dwóch krów żyjecie w pięcioro. Matka robi masło, ty zaś umówiłaś w Łomży piekarza, który bierze mleko od czterech gospodyń z Wilczych Dołów. Z każdej bańki zostaje ci pięć groszy. W dobry tydzień starcza na naftę i sól.',
 'Dziś w południe woźnica zabiera ostatni przed niedzielą udój. Przywiezie też pieniądze za wczoraj. Tośka już wieczorem prosiła, żebyś jej wypłaciła z góry. Leżysz jeszcze pod pierzyną i liczysz, czy po drodze starczy ci na buty dla Józka.',
 'Za ścianą matka zanosi się kaszlem. Czekasz, aż jej przejdzie. Kiedy słyszysz, jak po omacku szuka pod łóżkiem chodaków, sama spuszczasz nogi na podłogę.'
),'jdHome');

S('intro_tramp',0,portraits.tramp,'Stach Biel',D(
 'Latem najmujesz się do sianokosów, jesienią do kopania kartofli. Sypiasz u tego, u kogo akurat robisz. Kiedy w Wilczych Dołach kończy się robota, bierzesz klucz francuski i idziesz na łąki, gdzie po wojnie zostały żelazne olbrzymy. Za miedź z jednej takiej nogi da się przeżyć do pierwszych śniegów.',
 'Tej jesieni najpilniej ci do kożucha. Na wiosnę zastawiłeś go u Pawluka, a teraz stary powiada, że jeśli w sobotę do szóstej wieczorem nie przyniesiesz dwóch złotych, w niedzielę jego syn pójdzie w nim do kościoła.',
 'Wczoraj za ostatnią furę kartofli dostałeś akurat dwa złote. Pamiętasz jeszcze, jak ci gospodarz kazał przeliczyć. Później wymyśliłeś, jak uchronić te pieniądze przed przepiciem. Gdybyś sobie jeszcze mógł przypomnieć, co to był za pomysł.'
),'sbBox');

// Stach Biel · S1–S6. Identyfikatory tr* na końcu pliku obsługują rozpoczęte dawniej gry.
function sobriety(s){
 const e=s.world.events;
 return e.drunk>s.time?'pijany':e.drink>s.time?'po kieliszku':e.hangover>s.time?'kac':'trzeźwy';
}
function sbWalk(label,to,cost){
 return C(label,to,label,{cost,travel:true});
}
function sbScene(id,face,title,describe,options){
 S(id,0,face,title,s=>describe(s,s.flags),s=>{
  const until=s.day===16?RPG.at(16,12):RPG.at(s.day,23);
  const shops=['sbCoat','sbForge','sbJan','sbParish','sbTrader'];
  const closes=RPG.at(s.day,18);
  const choices=options(s,s.flags).filter(Boolean);
  for(const c of choices){
   if(c.to||c.ok.sleep)continue;
   if(c.test)c.failCost=c.fail.cost??c.ok.cost??5;
   if(shops.includes(c.ok.next)&&s.time+(c.ok.travel?c.ok.cost:0)>=closes)c.locked='Zamknięte od osiemnastej.';
   if(c.ok.next==='sbCoat'&&c.ok.travel&&s.time+c.ok.cost+4>closes)c.locked='Nie zdążysz z wykupem przed osiemnastą.';
   if(shops.includes(id)&&!c.ok.travel&&s.time+Math.max(c.ok.cost??5,c.failCost??0)>closes)
    c.locked='Nie zdążysz skończyć przed zamknięciem o osiemnastej.';
   if(s.time+Math.max(c.ok.cost??5,c.test?c.fail.cost??c.ok.cost??5:0)>until)
    c.locked=s.day===16?'Zaraz południe.':'Za późno. Trzeba poszukać noclegu.';
  }
  if(s.day<16&&!['sbBox','sbRoad','sbBed','sbFoot','sbCan'].includes(id))choices.push(go('Wrócę na drogę.','sbRoad'));
  return choices;
 });
}
function sbWait(s){
 return s.period<2&&C(s.period?'Zaczekam do wieczora.':'Zaczekam do południa.',s.node,
  s.period?'Słońce schodzi za las. Od zagród ciągnie dymem, a na twardej drodze coraz głośniej stukają kopyta krów spędzanych z pastwiska.':'Kiedy rozlega się dzwon na Anioł Pański, widzisz, jak na całej szerokości pola ludzie przystają przy koszach i zdejmują czapki.',{cost:s.left});
}
sbScene('sbBox',83,'Gdzie ja jestem?',s=>D(
 !s.log.length?'Budzi cię kapanie. Przez jakiś czas leżysz z zamkniętymi oczami, usiłując sobie przypomnieć, u kogo ostatnio widziałeś tak dziurawy dach. Dopiero kiedy kropla trafia ci prosto do ucha, podnosisz głowę i z całej siły uderzasz czołem o żelazo.':'Od twojego oddechu na spodzie wieka zebrała się woda. Wycierasz ją rękawem.',
 'Pod palcami wyczuwasz trzy puste uchwyty po kluczach, a zaraz za nimi kawałek drutu, którym sam przed dwoma laty podwiązałeś obluzowany zawias. Leżysz w skrzyni narzędziowej przy nodze Niemca. Ktoś cię zamknął od zewnątrz.',
 s.flags.sbShout&&'Za ścianą znów odezwała się sójka. Tym razem już całkiem podobnie do ciebie.',
 noticed(s,'sbLatch',[4,15])&&'Kiedy napierasz plecami na wieko, przez szczelinę widać koniec skobla. Wystarczyłoby go podważyć drutem.'
),(s,f)=>[
 C('Odkręcę zawiasy kluczem francuskim.','sbFoot','Na ostatniej nakrętce przytrzymujesz wieko kolanem. Potem już tylko trzeba przeleźć przez krawędź skrzyni i poczekać chwilę, aż żołądek przywyknie do pionu.',{cost:12,flags:['sbHinge']}),
 noticed(s,'sbLatch',[4,15])&&C('Przesunę skobel końcem drutu.','sbFoot','Gdy skobel odskakuje, z wieka zsuwa się grudka ziemi. Przez chwilę leżysz z otwartymi ustami i patrzysz wprost w gałęzie brzozy.',{cost:2,flags:['sbWireExit']}),
 act(s,'sbPocket','Przeszukam kieszenie i obmacam dno skrzyni.',D('Oprócz trzydziestu pięciu groszy znajdujesz w kieszeni dwie pestki śliwki i pętlę od guzika. Drugą połowę pętli z kawałkiem granatowego sukna wyciągasz spod pleców.','Takim suknem żona Bolka łata mu łokcie w niedzielnym kaftanie.'),{cost:10,add:['Pętelka z kaftana']}),
 !f.sbKick&&{...C('Spróbuję wybić wieko piętami.','sbFoot','Z trzaskiem puszcza spróchniała podkładka. Staczasz się ze skrzyni wprost pod brzuch Niemca.',{cost:3},[2,17],'Coś chrupnęło ci w kostce. Kiedy przestajesz kopać, żelazo jeszcze chwilę dudni.',{cost:8,hp:-1},'sbBox'),topic:'sbKick'},
 act(s,'sbShout','Zawołam, może kto kopie obok kartofle.','Przykładasz usta do szczeliny. Po trzecim wołaniu z lasku słyszysz w odpowiedzi ochrypłe „Ratunku!”. Za dobrze znasz tę sójkę.',{cost:10}),
 C('Zaczekam, aż wróci ten, kto mnie zamknął.','sbFoot',D('Wreszcie ktoś stąpa po stopniach. Gdy wieko się uchyla, nad głową widzisz Bolka w rozpiętym kaftanie.',[6,'Żyjesz? To wyłaź. Baba się o guzik dopytuje, a ja bez ciebie nie mogę go znaleźć.'],f.sbPocket?'Pokazujesz mu urwaną pętelkę. Bolek sprawdza jeszcze, czy na dnie nie ma guzika, po czym idzie przodem do karczmy.':'Podczas gdy wciągasz buty, Bolek na czworakach przeszukuje skrzynię. W końcu klnie i wraca przez kartoflisko do karczmy.'),{cost:RPG.at(14,9)-s.time,flags:['sbRescue']})
]);
sbScene('sbFoot',71,'Pod lewą nogą',s=>D(
 s.log.at(-1)?.node==='sbBox'&&(s.flags.sbRescue?'Po Bolku zostały na stopniach grudy błota. Z ostatniej wystaje kawałek granatowej nitki.':s.flags.sbHinge?'Odstawiasz wieko na bok. Zanim zejdziesz, wkręcasz nakrętki z powrotem na śruby. Ktoś się jeszcze ucieszy, że są do pary.':s.flags.sbWireExit?'Zostawiasz drut przewleczony przez szparę. Jakby cię kto jeszcze kiedy zamknął, będziesz miał za co pociągnąć.':'Na stopniu pod skrzynią leży pęknięta podkładka. Odbiła ci się w obcasie.'),
 'Nad tobą aż po wierzchołki sosen ciągnie się rząd żelaznych stopni. Kiedyś można było po nich wejść do samej kabiny. Teraz pośrodku brakuje ośmiu, bo u Pawluka zapadł się ruszt pod kuchnią.',
 s.day===15?'Wczorajsze ślady na ścieżce rozjechał wóz. Tuż przed drabiną konie musiały zejść z drogi.':s.flags.sbRescue?'Obok śladów prowadzących od karczmy widać świeżą ścieżkę przez kartofle.':s.flags.sbTracks?'Od karczmy do skrzyni wiodą dwa rzędy śladów. Z powrotem już tylko jeden.':'Na ścieżce do wsi poznajesz w błocie własny obcas z gwoździem zamiast podkówki.',
 s.flags.sbOrder&&!s.flags.sbPipeTaken&&!s.flags.sbSoldPipe&&'Po rurkę trzeba się dostać pod zbiornik, tam gdzie w październiku jeszcze kwitną pokrzywy.'
),(s,f)=>[
 !s.flags.sbRescue&&act(s,'sbTracks','Sprawdzę, kto mnie tu przyprowadził.','Drugą parę butów sam podbiłeś Bolkowi blachą z puszki. Żeby mu się lewy obcas nie ślizgał, naciąłeś na nim jodełkę. Tu, przed samymi stopniami, stał tak długo, że w odcisku zebrała się woda.',{cost:12}),
 go('Pójdę w stronę wsi.','sbRoad'),
 ...sbWreck(s,f)
]);
function sbWreck(s,f){
 return [
  act(s,'sbTools','Przeszukam boczne skrzynki na narzędzia.','Przez godzinę wybierasz z przegródek łuski orzechów. Gospodyni tego składu ma rude futro i całą drogę po drabince towarzyszy ci z głośnym fukaniem. Spod ostatniej kupki wyciągasz szczypce i krótki łom.',{cost:60,add:['Szczypce','Łom']}),
  sbWalk('Wejdę przez wyrwę do przedziału załogi.','sbCabin',15),
  sbWalk('Przecisnę się między przewodami w nodze.','sbLeg',10),
  sbWalk('Obejrzę zbiornik i miedziane rurki.','sbCool',15),
  sbWalk('Wejdę po wewnętrznej drabinie na górny pomost.','sbDeck',25),
  f.sbHatch&&sbWalk('Zejdę pod pomost do zamkniętego włazu.','sbSecret',15),
  sbWalk('Zajrzę pod osiadły w ziemi pancerz.','sbHull',10)
 ];
}
const sbDown=()=>sbWalk('Zejdę do skrzyni przy nodze Niemca.','sbFoot',10);
sbScene('sbLeg',71,'W ciasnym kolanie',(s,f)=>D(
 f.sbGear?'Po kole została w smarze wierna odbitka wszystkich dwudziestu trzech zębów.':'Wchodzisz bokiem, lewym ramieniem naprzód. W samym zgięciu nogi, na wysokości twojej głowy, kłębią się cienkie jak włos druciki. Poniżej, w smarze, tkwi koło z brązu. Hanka od lata pyta, czy jeszcze takie znajdziesz.',
 f.sbSnag||f.sbBare?'Przez rozgarnięte druty widzisz resztki drewnianych szczebli po drugiej stronie.':'Z tej strony ledwie dosięgasz palcami do zębów koła.'
),(s,f)=>[
 !f.sbBare&&!f.sbSnag&&act(s,'sbSlip','Prześlizgnę się pod wiązką. Czapkę naciągnę na uszy.','Coś przytrzymuje cię za głowę. Przykucasz, wysuwasz daszek spomiędzy przewodów i dopiero wtedy odważasz się wyprostować. Z czoła ścierasz kciukiem odrobinę oliwy.',{cost:3,flags:s.day===14&&owns(s,'Czapka z podszewką')?['sbSnag']:['sbBare']}),
 !f.sbSlip&&act(s,'sbBare','Zdejmę czapkę i rozepchnę przewody kluczem.','Po jednym grubszym kablu spływa kropla smaru. Zanim przecisnąłeś głowę, zostawiła na trzonku klucza czarną smugę.',{cost:8}),
 (f.sbSlip||f.sbBare)&&act(s,'sbGear','Wyjmę koło i oczyszczę zęby.','Najpierw podkładasz pod koło połę kapoty. Dobrze, żeś pamiętał. Kiedy wysuwasz zawleczkę, razem z kołem wypada na materiał sześć małych wałeczków. Bez nich Hanka nie dałaby ci za nie nawet grosza.',{cost:25,add:['Zębatka z wałeczkami']}),
 (f.sbSlip||f.sbBare)&&sbWalk('Wejdę po szczeblach prosto nad zbiornik.','sbCool',4),sbDown()
]);
sbScene('sbCool',71,'Chłodnica',(s,f)=>D(
 f.sbPipeTaken?'Z króćca po rurce ścieka białawy osad. Szerokim łukiem obchodzisz mokrą blachę.':'Na górnej nakrętce miedź ma jeszcze barwę miodu. Poniżej sczerniała. Na twoich oczach kropla wody spada na kolanko i znika z krótkim sykiem. Z bliska czujesz znajome mrowienie w dziąsłach.',
 f.sbPipeTaken?null:f.sbCut?'Gwint puścił z jednej strony. Teraz bez szczypiec nie utrzymasz zaworu.':!f.sbPipeTaken&&'Jeśli przy odkręcaniu obróci się cały zawór, będziesz miał wrzątek na obu rękach.'
),(s,f)=>{
 const pipe={cost:25,flags:['sbPipeTaken'],add:['Miedziana rurka']};
 return [
 !f.sbPipeTaken&&owns(s,'Szczypce')&&act(s,'sbPliers','Przytrzymam zawór szczypcami, kluczem odkręcę rurkę.','Ustawiasz szczypce tak, żeby jedno ramię oparło się o ścianę. Kiedy miedź ustępuje, stoisz już z boku. Zanim opuścisz rurkę na sznurku, studzisz ją w kałuży.',{...pipe,cost:12}),
 !f.sbPipeTaken&&!f.sbCut&&act(s,'sbPipe','Zaryzykuję. Odkręcę samym kluczem. Mogę poparzyć rękę.','Pod koniec drugiego obrotu czujesz luz. Ostatnie zwoje gwintu przechodzą lekko. Rurkę wytaczasz butem na zewnątrz i czekasz, aż ostygnie.',pipe,[3,16,'Klucz francuski'],'Zawór obraca się razem z nakrętką. Cofasz rękę za późno. Zdzierasz mokry rękaw z nadgarstka i schodzisz niżej, do zimnej wody w rynnie.',{cost:40,hp:-3,flags:['sbCut']}),
 sbDown()
 ];
});
sbScene('sbDeck',71,'Ponad sosnami',(s,f)=>D(
 'Przez wyrwę w poręczy widzisz wieś jak z bocianiego gniazda. Z tej wysokości widać nawet, że Pawluk zaorał już tyle drogi, iż wozy muszą wymijać się na gruncie jego szwagra.',
 (f.sbHatch||noticed(s,'sbGlint',[4,16]))&&'Pod kratą pomostu kółko od włazu rzuca na blachę cieniutki sierp cienia.'
),(s,f)=>[
 act(s,'sbHatch',noticed(s,'sbGlint',[4,16])?'Nachylę się nad kółkiem pod kratą.':'Obejdę pomost, szukając zejścia z drugiej strony.',D('Ze zwisającej drabinki dosięgasz zamkniętego włazu. Ktoś dawno temu odpiłował mu uchwyt, ale w szczelinę wejdzie łom. Zapamiętujesz, przy której podporze trzeba skręcić.'),{cost:s.hidden.sbGlint?5:60}),
 f.sbHatch&&sbWalk('Zejdę po drabince do włazu.','sbSecret',5),
 act(s,'sbRoute','Prześledzę dawną drogę do przeprawy.','W dole mokradło odbija niebo jak lustro. Tylko w jednym miejscu od samotnej olchy do rzeki biegnie wąski pas suchej trawy. Tamtędy dałoby się przejść z workiem bez moczenia butów.',{cost:15,self:'Z pomostu wypatrzyłeś suchą ścieżkę do przystani.'}),sbDown()
]);
sbScene('sbSecret',71,'Za włazem',(s,f)=>D(
 !f.sbOpen?'Rdza spoiła drzwi z ościeżnicą. Między blachami wystaje pasek sukna. Gdy go pociągasz, gdzieś po drugiej stronie cicho brzęczy szkło.':
 'Mężczyzna przy okrągłym okienku ma na policzku czerwoną bruzdę od zaszytego szwu poduszki. Przez dobrą chwilę czekasz, aż otworzy oczy. Dopiero gdy nachylasz się nad nim, widzisz przez dziurę pod kołnierzem białe kręgi szyi.',
 f.sbOpen&&!f.sbWatch&&'Na podłodze obok stłuczonego szkła leży zegarek. Sekundnik właśnie kończy okrążenie.'
),(s,f)=>[
 !f.sbOpen&&owns(s,'Łom')&&act(s,'sbPry','Podważę drzwi łomem.','Podkładasz klucz pod łom. Po kilku ruchach drzwi opadają na jednym zawiasie, a z wnęki wypada szklanka w metalowym koszyczku.',{cost:12,flags:['sbOpen']}),
 !f.sbOpen&&act(s,'sbForce','Spróbuję rozepchnąć drzwi ramieniem.','Przy ostatnim pchnięciu wpadasz do środka. Pod butem chrzęści szkło.',{cost:45,flags:['sbOpen']},[2,18],'Sukno zostaje ci w garści. Za mało miejsca, żeby wziąć rozbieg. Przydałby się łom.',{cost:60,hp:-1}),
 f.sbOpen&&act(s,'sbPhoto','Obejrzę list i fotografię na kolanach żołnierza.',D('Dziewczynka w białym fartuszku stoi na krześle u fotografa. Ktoś przyłożył do zdjęcia atramentowy palec i dorysował jej wąsy. List zapisano drobno po obu stronach, a na samym dole dziecko odrysowało swoją dłoń.',f.sbEvac&&'Na ostatnim wozie za rzekę jechała taka dziewczynka. Z całego obejścia pozwolili jej zabrać, co zmieści w dłoni. Przez pół drogi niosła kurze jajko.',f.sbDeserter&&'Chłopak spod stogu nosił podobne zdjęcie. Przed każdym posiłkiem opierał je o menażkę.'),{cost:6,san:-1}),
 f.sbOpen&&act(s,'sbWatch','Podniosę zegarek i sprawdzę, czy da się go nakręcić.','Pokrętło obraca się luźno w obie strony. Przykładasz kopertę do ucha. Słychać ciche, równe tykanie. Chowasz zegarek w kieszonce kamizelki.',{cost:4,add:['Zegarek żołnierza'],self:'Zabrałeś chodzący zegarek z zamkniętego przedziału.'}),sbDown()
]);
sbScene('sbHull',71,'Pod pancerzem',(s,f)=>D(
 f.sbBlack?'Wokół wgłębienia po skrzyneczce ziemia aż biała od mysich kostek.':'Kiedy klękasz, żeby zajrzeć pod płytę, spod nosa spada ci na dłoń kropla krwi. Za szparą, na wyciągnięcie kija, leży czarna skrzyneczka. Wokół niej ziemia aż biała od mysich kostek.',
 f.sbBlack&&'Na pustym miejscu została jaśniejsza plama.'
),(s,f)=>[
  !f.sbBlack&&(f.sbPress||f.sbDead)&&act(s,'sbBrace','Podklinuję płytę, zanim sięgnę pod spód.',D(
   f.sbDead?'Zanim wbijesz klin, jeszcze raz zaglądasz pod krawędź. Dobrze wiesz, że jesteś sam. Mimo to słyszysz, jak własnym głosem pytasz, czy już można.':'Gdy wojsko spędziło was do tej roboty, kazaliście sobie nawzajem pokazywać obie dłonie przed uderzeniem młota.',
   'Na drugim klinie płyta osiada. Wygarniasz pudełko trzonkiem klucza. W środku są połamane słuchawki.'),{cost:35,flags:['sbBlack'],add:['Złamane słuchawki']}),
 !f.sbBlack&&owns(s,'Łom')&&act(s,'sbHook','Przyciągnę pudełko łomem, zanim znów zacznie mi lecieć krew.','Zaczepiasz o pękniętą klamrę. W środku są słuchawki bez sznura. Nauszniki kruszą się pod palcami.',{cost:12,hp:-1,flags:['sbBlack'],add:['Złamane słuchawki']}),
 !f.sbBlack&&act(s,'sbCrawl','Wczołgam się pod płytę. Mogę stracić do 5 punktów życia.','Kiedy wyciągasz rękę z pudełkiem, nie możesz sobie przez chwilę przypomnieć, jak się wychodzi tyłem. Na trawie wypluwasz krew. Z całej zawartości pudełka do worka trafiają popękane słuchawki.',{cost:30,hp:-2,san:-1,flags:['sbBlack'],add:['Złamane słuchawki']},[3,15],'Ocknąłeś się na skraju bruzdy. Na obu łokciach masz zdartą skórę, a z ust wyciągasz długie źdźbła perzu. Obie ręce puste.',{cost:75,hp:-5,san:-2}),sbDown()
]);
sbScene('sbCabin',71,'Przedział załogi',(s,f)=>D(
 'Kiedy bywałeś tu częściej, wystarczało przeciągnąć pod sufitem sznurek i już miałeś gdzie rozwiesić mokre onuce. Został po nim jaśniejszy prążek na haku. Pod oknem, pod którym spałeś, ktoś świeżo odgiął blachę.',
 f.sbCabinSearch&&'Na małym składanym stoliku zostały rozsypane zdjęcia z zagranicznego miasta.'
),(s,f)=>[
 act(s,'sbCabinSearch','Przeszukam szafki i kieszenie płaszczy.','Z płaszcza została podszewka i garść szarych kłaków. W szafce za zdjęciami znajdujesz przykręconą na dwie maleńkie śrubki tabliczkę. Przepisujesz palcem długi rząd cyfr, po czym odkręcasz ją ostrzem scyzoryka.',{cost:60,add:['Tabliczka z numerem']}),
 sbWalk('Zajrzę do swojej skrytki za blachą.','sbCache',8),sbDown()
]);
sbScene('sbCache',71,'Na dwie pary rąk',(s,f)=>D(
 'Skrytka jest pusta. Zostały zadrapania od niedawnego dłubania i dwa puste worki zszyte ze sobą bokami. Z jednego zrobiono kieszeń na sznur, żeby go można było wybierać w marszu.',
 f.sbPaper?'Z zagięcia blachy sypie się jeszcze odrobina cukru.':'W rowku pod zamkiem bieli się zwitek papieru. Brzeg jest jeszcze suchy, choć po ścianie od rana ścieka woda.',
 f.trScrape?'Tam, gdzie było twoje nazwisko, prześwituje goła blacha.':'Kiedy wyciągasz płótno, odsłaniasz dwie wydrapane w farbie linijki. „Stach Biel”. Niżej „K. Sawicki, wrzesień 1923”.',
 !f.sbRemember&&noticed(s,'sbKnot',[4,15])&&'Na końcu sznurka rozpoznajesz swoją pętelkę. Kazik wiązał zawsze na dwa supły, bo twoje mu się rozłaziły.'
),(s,f)=>[
 act(s,'sbPaper','Wygrzebię papier z rowka i sprawdzę, co było w środku.',D(
 'Rozwijasz na kolanie kawałek torby po cukrze. Od spodu odbiły się na niej wypukłe cyfry. Pod światło potrafisz odczytać trzy ostatnie.',
 'Przykładasz papier do pustego miejsca po tabliczce. Jeden z nitów tkwi jeszcze w blasze. Drugi znajdujesz w zagięciu torby.'),{cost:7,add:['Papier z odciskiem numeru']}),
 !f.trScrape&&act(s,'trDate','Zapamiętam datę. Może Bolek ma jeszcze rachunki.','We wrześniu miało być wesele. W całej wsi tylko ty dostałeś zaproszenie zszyte nitką, bo ci się za pierwszym razem rozmokło w kieszeni.',{cost:2}),
 !f.trScrape&&(noticed(s,'sbKnot',[4,15])||f.sbStory||f.stReceipt)&&act(s,'sbRemember','Rozłożę worki tak jak dawniej i spróbuję sobie przypomnieć, kto szedł przodem.',D(
 'Kiedy przekładasz pętlę przez ramię, czujesz na plecach krótkie szarpnięcie. Tak ci Kazik dawał znać, żebyś przystanął. Wyszedłeś po niego przed świtem i teraz, pod Niemcem, on się dopiero przyznaje, że po cichu wyniósł z domu ojcowe buty.',
 [34,'Jak przemokną, stary mnie w nich do ślubu pośle.'],
 'A potem idziesz już sam, boso. U Kłosów przy furtce stoi Jadwiga z lampą. Jeszcze dziś umiałbyś pokazać, w którym miejscu przeszedłeś przez kartoflisko, żeby cię nie zobaczyła.'),{cost:12,san:-2,flags:['stachMemory'],self:'Przypomniałeś sobie, jak wyszliście z Kazikiem. W drodze powrotnej ominąłeś Jadwigę.'},[1,f.sbStory?12:15],'Do bólu wciskasz kciuk w zaciśnięty supeł. Pamiętasz tylko, że Bolek odmierzał kiedyś sznur na długość szynkwasu.',{cost:15,flags:['stAskBolek']}),
 f.stachMemory&&!f.sbOwn&&!f.sbDenyFault&&!f.sbShame&&act(s,'sbOwn','Gdybym wtedy zawołał Jadźkę, może byśmy jeszcze zdążyli.',D(
  'U Pawluka stał na podwórzu wóz. Póki byś zaprzęgał, Jadźka zdążyłaby obudzić pół wsi. Próbujesz sobie przypomnieć, czy choć raz obejrzałeś się wtedy na tę furtkę.'),{cost:3,flags:['sbShame']}),
 f.stachMemory&&!f.sbOwn&&!f.sbDenyFault&&!f.sbShame&&act(s,'sbDenyFault','Sam chciał iść. Nie wezmę na siebie tego, czego nie pamiętam.',D(
  'Żebyście nie zabłądzili, Kazik wyciął ci na kiju znaki przy każdym rozwidleniu. Nie pamiętasz, co się stało z kijem. Pamiętasz za to, jak ci się śmiał, kiedy chciałeś zawrócić przy pierwszym.'),{cost:3}),
 act(s,'trScrape','Zeskrobię swoje nazwisko z blachy.','Zbierasz na dłoń wiórki farby. Po drodze do wyjścia wcierasz je w brud na spodniach, żeby nikt nie znalazł pod ścianą świeżych okruchów.',{cost:7,flags:['sbShame']}),
 sbDown()
]);

sbScene('sbRoad',58,'Na drodze do Wilczych Dołów',(s,f)=>D(
 s.day===15&&s.period>=2?'Od młyna wraca ostatnia furmanka. Woźnica co chwila przysypia i dopiero pod samą karczmą spostrzega, że koń zjechał mu z drogi.':s.day===14?'Za ogrodami widać komin Bolka. Stamtąd najbliżej do chałupy Pawluka. Na drugim końcu wsi, gdzie gościniec opada ku Narwi, wiatr obraca na jednym gwoździu szyld z wymalowaną rybą.':'Na wozach jadą do młyna ostatnie worki żyta. Za każdym razem, kiedy koło wpada w koleinę, nad drogą wzbija się biała kurzawa.',
 s.time>=RPG.at(s.day,22)?'W szynku i przy przeprawie wciąż pali się światło.':s.debts.bolek?'Na tabliczce u Bolka masz jeszcze '+zl(s.debts.bolek)+' długu.':f.sbOrder&&!f.sbSoldPipe?'Jeśli wciąż chcesz zarobić na miedzi, Bolek czeka na rurkę.':'Bolek już cię nie trzyma za długi.',
 s.day===15&&s.period<2&&f.sbSnag&&!f.stWind&&'Ledwie wychodzisz zza osłoniętej od wiatru stodoły, ktoś przeciągle woła cię po imieniu. Na polu Pawluk z synem nakrywają słomą kopiec kartofli. Obaj stoją tyłem.',
 !f.sbCoat&&s.day<16&&(f.sbKnock?'W oknie u Pawluka nie widać już lampy.':
  s.day===15&&s.period>=2?'Pawluk zamknął wrota. Z drogi widać przez okno, jak jego syn przytrzymuje matce lampę nad stołem.':
  'Pawluk czeka na dwa złote za kożuch do szóstej w sobotę wieczorem.')
),(s,f)=>[
 s.day===15&&f.sbSnag&&stWind(s),
 sbWalk('Zajdę do Bolka.','sbBolek',10),
 sbWalk('Pójdę pod Niemca.','sbFoot',30),
 !f.sbCoat&&s.period<2&&sbWalk('Zajrzę do Pawluka w sprawie kożucha.','sbCoat',10),
 s.day===15&&s.period===2&&!f.sbCoat&&act(s,'sbKnock','Zapukam do Pawluka. „Mam te dwa złote. Zdążę jeszcze?”',D(
  'Musisz obejść całą zagrodę, bo od drogi nawet pies cię nie słyszy. Kiedy stukasz w kuchenną szybę, Pawluk podnosi głowę znad miski.',
  [35,f.sbHand?'Otwieraj, synku. Jakby nie on, jeszcze byś się z tym żurawiem szarpał.':'Pokaż no przez szybę.'],
  !f.sbHand&&'Rozkładasz na dłoni monety i czekasz, aż Pawluk przysunie lampę do szyby.',
  'Oddajesz gospodarzowi dwa złote. Chłopak przynosi ci kożuch do furtki i przez chwilę obaj trzymacie za ten sam rękaw.',
  [35,'Puść, synku.']),
  {cost:15,money:-200,add:['Kożuch'],flags:['sbCoat'],self:'W sobotę wieczorem udało ci się wykupić kożuch u Pawluka.'},f.sbHand?null:[0,14],
  D('Kiedy wreszcie udaje ci się dobudzić psa, Pawluk uchyla lufcik. Pokazujesz mu pieniądze.',
   [35,'Stachu, na co mi teraz te dwa złote?'],
   'Przez szybę widzisz, jak jego żona strzepuje z kolan dwa szerokie paski baranicy. Zanim wrócisz na drogę, pies jeszcze raz obiegnie za tobą płot.'),{cost:15}),
 ...sbTrips(s,f),sbWait(s),go('Rozejrzę się za noclegiem.','sbBed')
]);
function sbTrips(s,f){
 if(s.day!==15)return [];
 return [
  s.period<2&&sbWalk('Poszukam roboty w kuźni.','sbForge',12),
  s.period<2&&sbWalk('Sprawdzę, co Janek skupuje na podwórzu.','sbJan',15),
  sbWalk(f.sbRoute?'Zejdę suchą ścieżką na przystań.':'Zejdę nad rzekę na przystań.','sbPier',f.sbRoute?10:30),
  sbWalk('Przejdę lasem do dawnych okopów.','sbForest',f.sbWoods?15:30),
  f.sbLand&&!f.sbLeave&&sbWalk('Zobaczę, kto teraz siedzi na mojej gospodarce.','sbHome',20),
  s.period<2&&sbWalk('Zajrzę od kuchni na plebanię.','sbParish',15),
  sbWalk('Obejdę wojenne groby za cmentarzem.','sbGraves',20)
 ];
}
function sbSales(s,fair){
 const goods=[['Zębatka z wałeczkami',50,'Koło obraca się cicho na ołówku. Ostatni wałeczek kupujący chowa do kieszonki na zegarek.'],
  ['Miedziana rurka',65,'Za miedź płacą na wagę. Zanim dostajesz pieniądze, z obu końców rurki trzeba jeszcze wytrząsnąć zaschnięty osad.'],
  ['Mosiężna sprzączka',25,'Sprzączka trafia do pudełka po tytoniu. Pudełko jest już pełne takich samych.'],
  ['Silniczek',90,'Gdy obracasz ośkę, w środku cichutko szumi. Właśnie za to dostajesz dodatkowe dwadzieścia groszy.']];
 return goods.map(([item,price,text],i)=>owns(s,item)&&act(s,'sbSale'+i,'Sprzedam towar · '+item+' · '+price+' gr',text,{cost:5,money:price,remove:[item],account:fair?'Handel pod wierzbą':'Hanka'}));
}
sbScene('sbForge',64,'U Hanki',(s,f)=>D(
 s.period>=2?'Hanka zgasiła palenisko i wyprowadza cię na podwórze.':f.sbHammer?'Na pieńku stygnie naprawiona dźwignia. Z każdym obrotem korby chłopak przy palenisku ogląda się na ciebie.':'Chłopak przy miechu ciągnie za postronek obiema rękami. Kiedy puszcza, dźwignia zostaje na dole. Za każdym razem musi ją sobie podbić ramieniem.',
 s.period<2&&(f.sbHammer?[2,'Jak się utrzyma do wieczora, jutro ci stawiam.']:[2,'Podobno ty już z byle czego umiesz zrobić, żeby chodziło.'])
),(s,f)=>[
 !f.sbHammer&&act(s,'sbInspect','Obejrzę oś dźwigni i gniazdo w słupie.',D('W otworze siedzi kawałek wojskowej łuski, przetarty na samym spodzie. Wystarczy go wybić i obrócić.',[2,'Sześćdziesiąt groszy za to, żebyś mi dzieciaka spod tego drąga uwolnił.']),{cost:f.sbSmith?3:12}),
 f.sbInspect&&!f.sbHammer&&act(s,'sbHammer','Odwrócę tuleję i podłożę pod nią blaszkę. 60 gr.','Podsuwasz pod drąg kozioł. Gdy wybijasz sworzeń, chłopiec zamyka oczy i odruchowo nadstawia ramię. Potem już tylko trzyma ci lampę. Z sześćdziesięciu groszy Hanka odlicza ci dwa ostatnie jeszcze czarne od sadzy.',{cost:f.sbSmith||owns(s,'Szczypce')?30:90,money:60,relations:{Hanka:1},account:'Hanka'}),
 f.sbCut&&act(s,'sbDress','Pokażę Hance poparzony nadgarstek.',D([2,'Podnieś wyżej. Niech ci na kolana nie cieknie.'],'Hanka odwija z własnego przedramienia czysty kawałek płótna. Zanim jeszcze je widzisz, po jej minie poznajesz, że zostanie ci ślad.'),{cost:15,hp:2}),
 act(s,'sbSpare',f.sbOrderTools?'Pokażę Hance, jakiej nasadki szuka Janek.':'Zapytam o klucz do drobnych śrub.',D(f.sbSoap&&[2,'Zaraz, już daję. A jak tam u Bolka, trzyma jeszcze?'],[2,'Na półce masz dwa. Z tego po lewej nawet rdzy nie zbijaj, bo ci się rozleci. Dobry kosztuje trzydzieści.'],'Oba pasują do takich łbów, jakie spotyka się w pokrywach wojskowych skrzynek.'),{cost:2}),
 f.sbSpare&&!f.sbRust&&act(s,'sbBuy','Kupię dobry klucz za 30 gr.','Hanka pokazuje ci na nakrętce od lampy, jak osadzić klucz, żeby nie obrobić krawędzi.',{money:-30,add:['Klucz nasadowy'],cost:3}),
 f.sbSpare&&!f.sbBuy&&act(s,'sbRust','Wezmę pęknięty na złom.','Szczelina pod rdzą jest tak cienka, że gdy potrzesz ją woskiem, nikt się nie spostrzeże.',{cost:2,add:['Pęknięty klucz']}),
 ...sbSales(s,false)
]);
function sbJanTrade(s,f){
 const offer=!f.sbLent&&f.sbOrderTools&&!f.sbToolSale&&!f.sbBadTool;
 return [
 act(s,'sbOrderTools','„Za czym się tak rozglądasz, Jasiu?”',D(
 'Wyrzyk rysuje w kurzu sześciokąt. Poprawiasz mu jeden bok. Teraz dopiero przypomina łeb śruby.',
 [17,'Jak mi przyniesiesz klucz, co na taką nakrętkę wejdzie, dam pół złotego. I za porządny sznur drugie tyle.'],
 ['ja','A po co ci sznur?'],[17,'A jak mi się, Stasiu, koń położy, to go będę za ogon dźwigał?']),{cost:4}),
 offer&&act(s,'sbPrice','„Za tyle to ci mogę wypożyczyć. Na własność osiemdziesiąt”.',D(
 [17,'Osiemdziesiąt. Ale jak nie podejdzie, odniesiesz go sam.']),{cost:3,flags:['sbDear']},[0,14],'Janek zakreśla w kurzu wielką piątkę i obok zamaszyste zero. Dalej już nie ustępuje.',{cost:5}),
 offer&&owns(s,'Klucz nasadowy')&&act(s,'sbToolSale','Sprzedam sprawny klucz za '+(f.sbDear?80:50)+' gr.',D('Przykładacie nasadkę do rysunku. Zgadza się co do włosa. Janek chowa klucz do pudełka z odważnikami.',f.sbRope?[17,'No, teraz mam jedno i drugie. A Heli, jakby pytała, powiedz, żem ci tylko za sznur zapłacił.']:[17,'A liny jakbyś gdzie dobrej dopadł, pamiętaj o mnie.']),{cost:4,money:f.sbDear?80:50,remove:['Klucz nasadowy'],account:'Janek'}),
 offer&&owns(s,'Pęknięty klucz')&&act(s,'sbBadTool','Zalepię rysę woskiem. Sprzedam pęknięty klucz jako dobry.','Janek bierze klucz w dwa palce. Przez chwilę boisz się, że poczuje miękki wosk. Ale już zapina kieszeń i odlicza pieniądze.',{cost:6,money:f.sbDear?80:50,remove:['Pęknięty klucz'],account:'Janek'}),
 f.sbOrderTools&&owns(s,'Lina')&&act(s,'sbRope','Sprzedam mu linę za 50 gr.','Janek robi na końcu pętlę. Zamiast na konia zakłada ją na pniak i próbuje, czy węzeł utrzyma jego ciężar.',{cost:5,money:50,flags:['ropeJan'],remove:['Lina'],relations:{Janek:1}}),
  s.day===15&&offer&&owns(s,'Klucz nasadowy')&&act(s,'sbLend','Pożyczę mu klucz do niedzieli.',D(
    [17,'Jak mnie w domu nie zastaniesz, przyjdź pod wierzbę. Tam będę z wagą.'],'Na rękojeści robisz pilnikiem krzyżyk. Janek patrzy, aż skończysz, i dopiero wtedy wyciąga rękę.'),{cost:3,flags:['sbLent'],remove:['Klucz nasadowy'],relations:{Janek:1}}),
  s.day===16&&f.sbLent&&!f.sbReclaim&&act(s,'sbReclaim','Upomnę się o swój klucz.',D([17,'A ja już dzisiaj dwóch odesłałem, co się po niego zgłosili.'],'Paznokieć trafia w twój krzyżyk. Chowasz klucz do kieszeni.'),{cost:2,add:['Klucz nasadowy']}),
 f.sbOrderTools&&f.sbRoute&&act(s,'sbPath','Pokażę mu, którędy sucho dojdzie nad rzekę.',D(
 'Obok śruby rysujesz palcem zakole i starą olchę. Zanim zdążysz mu objaśnić, co jest co, Janek sam zaznacza krzyżykiem wejście na groblę.',[17,'A jakby tak z ciężarem na plecach?']),{cost:6,relations:{Janek:1},flags:['sbPathKnown']}),
 f.sbOrderTools&&act(s,'sbWarn','„Jak cię pod blachą przyciśnie, koń cię stamtąd nie wyciągnie”.',D('Wyrzyk rozprostowuje zagięte palce prawej dłoni. W środku ciągnie się pręga po sznurze.',f.sbRope?[17,'A jak myślisz, po com ci za ten sznur tyle dał?']:[17,'Dlatego się ciebie pytam o dobry.']),{cost:2,flags:['sbWarned']})
 ];
}
sbScene('sbJan',17,'Na podwórzu Wyrzyków',(s,f)=>D(
 f.sbToolSale?'Janek podłożył pod krótszą nogę stołu kawałek gontu. Teraz stawia na blacie wagę, a obok niej pudełko z odważnikami. Zatrzask nie domyka się nad twoim kluczem.':
 f.sbBadTool?'Za każdym razem, kiedy Janek nachyla się nad wagą, z kieszeni wystaje mu rękojeść klucza. Starasz się na nią nie patrzeć.':
 f.sbLent?'Janek owija pożyczony klucz kawałkiem szmaty. Zostawia na wierzchu koniec rękojeści z twoim krzyżykiem.':
 'Helena nakrywa deski na opał płachtą. Janek spod drugiego końca wyciąga po kolei zardzewiałe klucze i odrzuca je w trawę.',
 f.sbSacks&&!f.sbOrderTools&&[17,'A, dobrze, żeś przyszedł. Przytrzymaj mi koniec tej płachty.'],
 f.sbToolSale||f.sbBadTool||f.sbLent?(f.sbRope?'Na pniaku wciąż tkwi pętla z twojej liny.':'Obok wozu Janek rozłożył na trawie stary postronek. W dwóch miejscach zostało z niego zaledwie parę włókien.'):
 f.sbOrderTools?'W kurzu między wami wciąż widać sześciokątny obrys śruby.':'Kiedy podchodzisz, próbuje rozgiąć jeden z nich w zębach.'
),(s,f)=>[...sbJanTrade(s,f),
 act(s,'sbMotor','Rozbiorę z Jankiem rozbity wentylator. Za robotę wezmę środek.',D(
 'Janek przytrzymuje obudowę. Odkręcasz od tyłu śrubkę, której nie zauważył, i wentylator rozpada się na dwie połówki.',
 [17,'A niech cię, Stachu. Od wczoraj się z nim morduję.'],'Wkładasz do worka ciężki silniczek. Hanka za samo uzwojenie zapłaci tyle, co za dzień przy młocce.'),{cost:f.sbRail?20:70,add:['Silniczek']})
]);
sbScene('sbPier',73,'U przewoźnika',(s,f)=>D(
 f.sbFire?'Woda przykryła dojście pod pancerz. Ze szczeliny już się nie dymi.':'Gdyby nie liny od łódek, można by wziąć wystający z Narwi grzbiet Topielca za kamienną wysepkę. Z prześwitu pod płytą, tuż nad wodą, unosi się dym.',
 !f.sbFollow&&s.period<2?'Pod wierzbą siedzi obcy w okularach. Rybak wysypuje mu na stół garść śrubek. Obcy wybiera spomiędzy nich blaszany znaczek i płaci.':null,
 f.sbLoad||f.sbStole||f.sbNet?'Przewoźnik odpływa od brzegu. W ślad za nim rusza przez wodę stadko kaczek.':'Przewoźnik wskazuje ci brodą na skrzynki ukryte pod mokrym workiem. Zza zakrętu dochodzi czyjś gwizd.'
),(s,f)=>[
 s.period<2&&!f.sbFollow&&sbWalk('Zagadam do kupca pod wierzbą.','sbTrader',2),
 f.sbName&&act(s,'sbFire','Popytam rybaków o żołnierza, który pilnuje ognia.','Najstarszy z rybaków odstawia kosz. Przez chwilę przygląda ci się uważnie, po czym prowadzi do brzegu i każe pokazać, gdzie wtedy stałeś. Dopiero teraz widzisz, że spod blachy, pod którą przechodziłeś, wystaje ledwie piędź nad wodę.',{cost:8}),
 !f.sbFire&&sbWalk('Sprawdzę, kto pali pod pancerzem Topielca.','sbWarm',f.sbFord||f.sbFerry?8:20),
 !f.sbStole&&!f.sbNet&&act(s,'sbLoad','Przeniosę skrzynki do łodzi, zanim przyjdzie straż.','Na drugiej skrzynce puszcza wieko. Spod szmat wystają rzędy jednakowych flaszek z zerwanymi banderolami. Przewoźnik odlicza złotówkę i odpycha łódź.',{cost:40,money:100,account:'Przewoźnik'},[3,f.sbFord?10:14],'Na śliskiej kładce nogi rozjeżdżają ci się na boki. Z wody wyciągacie dwie skrzynki. Trzecią razem z zapłatą zabiera nurt.',{cost:60,hp:-1}),
 !f.sbLoad&&!f.sbNet&&act(s,'sbStole','Ukradnę z łodzi zwój liny.','Wykorzystujesz chwilę, kiedy przewoźnik odwraca się ku drodze. Pod fałdami kapoty mieści się cała lina.',{cost:5,add:['Lina']},[3,15],'Bosak spada ci na knykcie. Zostawiasz linę i cofasz się na brzeg.',{hp:-1,cost:8}),
 !f.sbLoad&&!f.sbStole&&act(s,'sbNet','Kupię od rybaków kawał liny za 35 gr.','Mierzycie konopną linę od pala do pala. Przy ostatnim rybak przecina ją nożem. Koniec od razu owijasz szpagatem.',{cost:5,money:-35,add:['Lina']})
]);
sbScene('sbTrader',81,'Człowiek, który kupuje śmieci',(s,f)=>D(
 'Kupiec wygładza na stole papier po cukrze. Na jednej połowie leżą blaszki z numerami. Na drugiej starannie ułożył spróchniałe książeczki, z których przy każdym podmuchu odlatują okruchy kartek.',
 f.sbList?'Zapisuje twoje nazwisko, choć jeszcze mu go nie mówiłeś.':'Zanim położysz worek na stole, podsuwa ci pod niego złożoną gazetę.'
),(s,f)=>[
 f.sbPaper&&act(s,'sbCompare','Przyłożę papier ze skrytki do blaszek kupca.',D(
  'Na trzeciej zgadzają się cyfry. Przez dziurkę po nicie widzisz zadrapanie na blasze, które zrobiłeś parę lat temu, kiedy ostrzyłeś na niej kozik.',
  [81,'Co wy tam macie?'], 'Kupiec podnosi okulary na czoło i wyciąga rękę.'),{cost:4,flags:['sbList']}),
 f.sbCompare&&!f.sbPocketPaper&&act(s,'sbTradePaper','„Ta spod lasu. Dwa złote za numer, czy nie tak?”',D(
  [81,'Za blaszkę. Blaszkę już mam.'], 'Jeszcze chwila i puściłbyś papier. Zanim zdążysz go złożyć, kupiec przyciska go do stołu srebrną złotówką.',[81,'A za to, że teraz wiem skąd, tyle.']),{cost:4,money:100,remove:['Papier z odciskiem numeru'],account:'Kupiec'}),
 f.sbCompare&&!f.sbTradePaper&&act(s,'sbPocketPaper','Schowam papier. „Mówią, że ta z Topielca”.',D(
  'Kupiec patrzy na wodę, potem na twoje suche buty. Przez chwilę masz wrażenie, że się roześmieje. W końcu stawia przy numerze mały znak zapytania.'),{cost:2}),
 act(s,'sbList','„A po czemu pan bierze miedź?”',D([81,'Nie biorę.'],['ja','To czego pan szuka?'],[81,'Jakbyście mieli takie muszle na uszy, choćby i połamane… Albo te numery na blaszkach. Byle razem z nimi było wiadomo, skąd zdjęte.']),{cost:3}),
 owns(s,'Silniczek')&&act(s,'sbNoMotor','Pokażę mu cały silnik.',D('Kupiec przesuwa po nim palcem i obraca go spodem do góry.',[81,'Odpadła?'],['ja','Co takiego?'],[81,'Tabliczka. To zabierzcie. Tylko mi papieru nie potłuśćcie.']),{cost:2}),
 ...['Złamane słuchawki','Tabliczka z numerem'].map((item,i)=>owns(s,item)&&act(s,'sbSell'+i,'Sprzedam za dwa złote · '+item,'Kupiec pyta, z którego wraku. Wskazujesz na las. Zanim zapłaci, zapisuje coś w kratkowanym zeszycie i bardzo dokładnie podkreśla ostatni wyraz.',{cost:6,money:200,remove:[item],account:'Kupiec',flags:['sbList']})),
 f.sbList&&act(s,'sbBuyer','„A kto panu za to płaci?”',D('Kupiec przytrzymuje gazetę nad otwartym zeszytem.',[81,'To już byście musieli zapytać w Łomży.'],['ja','A kogo?'],'Zamiast odpowiedzieć, sięga po sznurek i zawiązuje pakunek.'),{cost:4}),
 f.sbBuyer&&!f.sbFollow&&C('Poczekam, aż zwinie towar. Pójdę za nim.','sbRoad','Trzymasz się po drugiej stronie płotu. Kupiec mija prom i oddaje paczkę woźnicy, którego widywałeś przy stodole mierniczych. Z kieszeni woźnicy wystaje czerwona nitka haftowanej jaskółki.',{cost:65,flags:['sbFollow','sbCourier'],self:'Widziałeś, kto odebrał od kupca paczkę.'},[4,f.sbWoods||f.sbCompare?12:16],'W szybie karczmy widzisz odbicie jego okularów. On w tej samej szybie widzi ciebie. Zanim obiegasz budynek, zostaje po nim tylko strzęp gazety.',{cost:90,flags:['sbFollow']}),
 sbWalk('Wrócę na przystań.','sbPier',2)
]);
sbScene('sbWarm',82,'Ciepły człowiek',(s,f)=>D(
 'Pod pancerzem schodzisz po suchych deskach. Na końcu ktoś rozwiesił mokry mundur. Mężczyzna w wełnianej czapce podciąga go, żebyś nie musiał schylać głowy. W szczelinie pachnie gotowanym grochem.',
 f.sbWarmTalk?'Przy każdym skrzypnięciu wiosła gospodarz nadstawia ucha.':[82,'Przysuń się. Od spodu grzeje lepiej niż od ognia.']
),(s,f)=>[
 act(s,'sbSoup','Przyjmę miskę grochu.',D('Mężczyzna oddaje ci większą łyżkę. Wysysa groch prosto z menażki, podtrzymując ją od spodu gołą ręką. Kiedy próbujesz zrobić to samo, parzysz palce.',[82,'Trzeba przywyknąć.']),{cost:20,hp:2}),
 act(s,'sbWarmTalk','„Dawno tu siedzicie? Na kogo czekacie?”',D(
 [82,'Jak tylko armaty przeciągną, idziemy na zachód. Mnie zostawili, żebym w nocy ogień podtrzymał.'],
 'Na płycie pod garnkiem widzisz rząd kresek. Gdyby na każdą noc przypadała jedna, musiałbyś zacząć liczenie od czasów, kiedy jeszcze miałeś wszystkie zęby.',
 ['ja','A rok który mamy?'],[82,'Poczekajcie, na żołdzie będzie.'],'Długo szuka w kieszeniach, aż wreszcie wywraca je na lewą stronę. Na deskę wypadają trzy pestki jabłka.'),{cost:8}),
 f.sbWarmTalk&&f.sbFront&&act(s,'sbWarTalk','„A którędyście szli, jak front tu stanął?”',D(
  f.sbRiver?[82,'Widzieliście już tego, co się z rzeki podnosi? Jak on ruszy, zaraz za nim mamy iść.']:
  f.sbFord?[82,'Miał nas jeden tędy przeprowadzić. Pieniądze wziął, a teraz szukaj go po obu brzegach.']:
  f.sbAttack?[82,'My tu leżymy, a wczoraj do samego rana tłukli w waszą wieś. Jeszcze się tam pali?']:
  f.sbPress?[82,'Z szosy skręciliśmy koło tego, co mu nogę klinują. Jeden chłop rękę przy tym stracił.']:
  f.sbLoot?[82,'Przez puste obejścia. Tylko nam kazali uważać, bo ktoś w nocy po chałupach chodzi.']:
  f.sbDeserter?[82,'Przez łąki. Mnie kazali w każdym stogu widłami pomacać.']:
  [82,'Za wozem pełnym dzieci. Co jakiś czas wszystkie naraz wołały, że krowa.'],
  'Czeka, aż i ty coś powiesz. Z wody odzywa się drewniany stuk, zupełnie jak wtedy, gdy pod obciążeniem rozchodziły się deski starej przeprawy.'),{cost:6}),
 f.sbWarmTalk&&act(s,'sbName','„To jak was wołają? Spytam na przystani”.',D('Mężczyzna chce ci pokazać blaszkę przyszytą do kurtki. Zostały na niej dwa ściegi i jaśniejszy prostokąt.',[82,'Jeszcze rano była. Jakby się pytali, powiedzcie, że ten od ognia.']),{cost:4}),
 f.sbWarmTalk&&act(s,'sbFerry','Spytam, którędy przeciągali armaty.',D('Mężczyzna nabiera na palec sadzy. Rysuje ci na desce drugi brzeg, palem po palu, aż dochodzi do starej przystani.',[82,'Tu się pod nimi zawaliło. Widzicie, gdzie teraz woda najgładsza? Tam wóz na wozie stoi.']),{cost:10}),
 f.sbSoup&&act(s,'sbGift','W zamian naprawię mu obluzowane ucho menażki.','Robisz nożem nacięcie pod drut. Mężczyzna trzyma naczynie, a kiedy kończysz, dolewa ci grochu na drogę.',{cost:15,san:1}),
 !f.sbShared&&sobriety(s)!=='pijany'&&sbDrink(s,true),
 owns(s,'Lina')&&act(s,'sbSwap','Zamienię linę na jego bochenek.','Kiedy oddajesz sznur, mężczyzna przeciąga go w poprzek szczeliny. Nareszcie może rozwiesić cały mundur, a ty masz chleb na jutro.',{cost:5,remove:['Lina'],add:['Bochenek']}),
 sbWalk('Wrócę nad wodę.','sbPier',12)
]);
sbScene('sbForest',75,'Za olchami',(s,f)=>D(
 'Na stoku nad olszyną woda wymyła ze ściany okopu dwa rzędy drewnianych kołków. Między nimi wąska ścieżka ginie w malinach. W błocie widać długie odciski zajęczych łap.',
 f.sbSnare&&!f.sbHare&&'Po drugiej stronie krzaka cienki drut odcina się na tle suchych liści.'
),(s,f)=>[
 act(s,'sbSnare','Zastawię sidła na przesmyku.','Przycinasz gałązkę leszczyny tak, żeby zając musiał obiec ją od strony pętli. Za godzinę warto zajrzeć, czy drut jeszcze wisi.',{cost:f.sbPoach?10:25,effect:t=>t.world.events.snare=t.time+60}),
 s.time>=s.world.events.snare&&act(s,'sbHare','Sprawdzę sidła.','W krzakach coś szarpie gałązką. Wyciągasz zająca i po chwili niesiesz go już za tylne łapy. Za tyle mięsa Bolek da co najmniej pół złotego.',{cost:15,add:['Zając']},f.sbPoach?null:[4,14],'Ktoś odciął pętlę i zostawił ci na kołku zajęczą łapkę. Nawet nie zdążyła zesztywnieć.',{cost:20}),
 !f.sbRob&&act(s,'sbTrench','Przeszukam opuszczone stanowisko.','Pod spróchniałą deską trafiasz na skrzynkę z gwoździami. W obejmach rozpoznajesz pasek z mosiężną sprzączką. Takie Hanka bierze po ćwierć złotego.',{cost:f.sbPress?40:90,add:['Mosiężna sprzączka']}),
 sbWait(s)
]);
sbScene('sbParish',28,'Od kuchni',(s,f)=>D(f.sbPears||f.sbAte?'Józefa zbiera ze stołu brudne naczynia. Przy furtce gęsi ułożyły się już do snu.':'Józefa przytrzymuje biodrem furtkę, żeby za tobą nie wybiegły gęsi. W ogrodzie leży na boku wózek z urwanym dyszlem. Pod gruszą stoją pełne kosze.',!f.sbAte&&!f.sbPears&&[28,'Jak mi to zwieziesz do sieni, odgrzeję ci obiadu.']),(s,f)=>[
 !f.sbAte&&act(s,'sbPears','Zrobię dyszel ze starej hołobli i przewiozę kosze.','Żeby nie połamać gałęzi nad ścieżką, ostatni kawałek ciągniesz wózek na kolanach. W sieni czeka na ciebie talerz kartofli z cebulą i zawinięty w ścierkę bochenek.',{cost:f.sbFarm?50:100,hp:2,add:['Bochenek']}),
 !f.sbPears&&act(s,'sbBeg','„A jakbym najpierw zjadł, pani Józefo?”',D([28,'A potem ja bym sama zwiozła?'],'Józefa zeskrobuje z dna rondla przysmażone kartofle i daje ci zjeść na schodku.'),{cost:15,hp:1,flags:['sbAte']},[0,12],'Józefa podaje ci pusty kosz. Obiad stygnie na parapecie.',{cost:2})
]);
sbScene('sbGraves',65,'Za murem',(s,f)=>D(f.sbRob?'Wiatr podrywa strzępy starego pasa. Zostały na nich tylko jaśniejsze ślady po nitach.':f.sbRespect?'Pas nadal trzyma oba ramiona krzyża.':'Wojsko zdążyło postawić tu tylko jeden porządny krzyż. Resztę pozbijano z desek po skrzyniach. Przy najmniejszym ktoś zostawił pas z mosiężną sprzączką.',f.sbEvac&&'Na krzyżu rozpoznajesz nazwisko jednego z woźniców.'),(s,f)=>[
 !f.sbRespect&&!f.sbTrench&&act(s,'sbRob','Odetnę sprzączkę i wezmę na sprzedaż.','Pas jest tak sparciały, że wystarcza jedno pociągnięcie. Próbujesz zwinąć go jak przedtem. Zostaje ci na rękach brunatny proszek.',{cost:8,add:['Mosiężna sprzączka'],san:-1}),
 !f.sbRob&&act(s,'sbRespect','Wykorzystam pas, żeby podwiązać pęknięte ramię krzyża.','Po zaciągnięciu sprzączki ramię trzyma się prosto. Za murem ktoś zaczyna odmawiać różaniec. Pod koniec pierwszej dziesiątki łapiesz się na tym, że odpowiadasz.',{cost:25,san:1})
]);
sbScene('sbHome',10,'Pod własnym progiem',(s,f)=>D(f.sbStash?'Pod progiem została pusta blaszanka. Za firanką porusza się cień.': 'Na swoim dawnym podwórku omijasz z przyzwyczajenia dołek po słupie. Nowi ludzie zasypali go dawno temu i posiali w tym miejscu koper. Pod progiem wciąż widać nacięcie po twoim dłucie.'),(s,f)=>[
 !f.sbLeave&&act(s,'sbDoor','Zapukam do drzwi. Zobaczę, czy mnie jeszcze poznają.',D(
  'Zanim zdążysz zapukać drugi raz, gospodarz otwiera ci w samych skarpetach. Na twój widok zaczyna się cofać. Już chcesz mu powiedzieć, że nie po pieniądze przyszedłeś, kiedy słyszysz, jak woła żonę.',
  'Wychodzą oboje i prowadzą cię prosto do obory. Krowa po raz trzeci w tym tygodniu sama otworzyła sobie drzwi. Pokazujesz im, gdzie trzeba podnieść skobel, żeby nie dostała go rogiem. Na odchodnym gospodyni wciska ci pod pachę bochenek. Jeszcze ciepły.'),{cost:35,add:['Bochenek']}),
 !f.sbLeave&&act(s,'sbStash','Wyjmę spod progu to, co schowałem przed sprzedażą.','W blaszance na tytoń wciąż leży ślubna fotografia rodziców. Na spodzie pod tekturką, tak jak zostawiłeś, dwie dziesiątki i guzik od matczynego serdaka.',{cost:20,money:20,add:['Zdjęcie rodziców'],self:'Ze starego domu zabrałeś fotografię rodziców.'}),
 !f.sbStash&&!f.sbLeave&&{...C('Odejdę, zanim ktoś zapyta, czego szukam.','sbRoad','Za furtką odruchowo unosisz rękę, żeby ją domknąć. Zamek chwyta sam. Ktoś wreszcie podłożył pod zawias podkładkę.',{cost:3,san:1}),topic:'sbLeave'}
]);

sbScene('sbCoat',35,'W cudzych rękawach',s=>D('Na podwórzu u Pawluka chłopak w twoim kożuchu usiłuje nabrać wody ze studni. Za każdym razem, gdy się schyla, rękaw zsuwa mu się na dłoń. Ojciec przymierza do niego sznurek od snopowiązałki.',
  s.flags.sbHand?'Chłopak drugi raz nabiera wody jedną ręką. Drugą trzyma w kieszeni, żeby ojciec widział.':s.flags.sbFarm?'Przechodzisz za studnię i naciskasz kolanem na dolną belkę. Żuraw od razu idzie lżej. Pawluk przestaje ciąć tytoń.':'',
  s.flags.sbHand?'':s.flags.sbFarm?[35,'A widzisz, Stachu. Temu mojemu od wiosny tłumaczę, a dalej się z tym siłuje.']:[35,'Do szóstej w sobotę czekam. Potem już mu skrócę.']),(s,f)=>[
  f.sbFarm&&!f.sbHand&&act(s,'sbHand','„A jak ci naprawię żuraw, dasz mi na wykup?”',D([35,'Czterdzieści groszy. Jak nie będę musiał po tobie poprawiać.'],'Chłopak przytrzymuje belkę, a ty przekładasz sworzeń o jeden otwór. Kiedy naciągniecie pełne wiadro, Pawluk sam wyjmuje z kieszeni drobne.',[35,'Masz do ręki, bo mi jeszcze dwa razy odliczysz.']),{money:40,cost:60,account:'Pawluk'}),
 C('Oddam dwa złote i zabiorę kożuch.','sbRoad','Chłopak wyplątuje się z rękawów, a ty odruchowo przytykasz nos do kołnierza. Jeszcze pachnie tytoniem, który w kwietniu wysypał ci się za podszewkę.',{cost:4,money:-200,add:['Kożuch'],flags:['sbCoat'],self:'Wykupiłeś u Pawluka kożuch na zimę.'}),
 act(s,'sbSleeves','„Do soboty wieczór, Pawluku. Już mi tych rękawów nie przymierzaj”.',D([35,'To mi pokaż pieniądze do szóstej, bo rano chłopak w tym idzie do kościoła.'],'Pawluk odkłada nożyce. Chłopak z ulgą wyciąga ręce spod studziennego żurawia.'),{cost:2})
]);
sbScene('sbBed',66,'Gdzie dziś spać?',s=>D(
 'W wiatraku masz pod kołem siennik i trochę słomy na zmianę. Trzeba tylko pamiętać, żeby przed snem zaklinować koło. Jeden raz zapomniałeś i na wiosnę musiałeś przyszyć do kapoty cały lewy bok.',
 s.period<2?'Jeszcze widno. Jeśli teraz skończysz robotę, resztę dnia spędzisz na łataniu ubrania i zbieraniu opału.':'Od Narwi podchodzi mgła. Na trawie osiada już rosa.'
),(s,f)=>{
 const next=s.day===14?'sbRoad':'sbSunday',cost=RPG.at(s.day+1,7)-s.time;
 function bed(visit,label,text,extra={}){
  return C(label,next,D(text,visit==='bolek'?null:owns(s,'Kożuch')?'Pod kożuchem jest tak ciepło, że nawet ci skarpety obeschły.':'Nad ranem z zimna musisz podciągnąć kolana pod brodę.',
   s.day===15?'W niedzielę pod kościołem zawsze znajdzie się kupiec. Otrzepujesz spodnie i ruszasz w stronę wsi.':'Z pierwszymi furami schodzisz na drogę. W sobotę przed południem Hanka zwykle szuka kogoś do miecha.'),
   {visit,cost,sleep:true,hp:owns(s,'Kożuch')?2:0,...extra});
 }
 return [
  bed('wiatrak','Zostanę do rana w wiatraku.',s.visited.wiatrak?'Tym razem przed snem wynosisz myszy garść słomy pod ścianę. Rano na sienniku brakuje już tylko skrawka płótna.':'Zanim się położysz, podpierasz drzwi łopatą. W nocy budzi cię skrobanie. Mysz wyciąga po źdźble słomę spod twojego ucha.'),
  bed('przystan','Przenocuję pod brezentem w łodzi.',f.sbBoat?'Tym razem zawczasu wieszasz buty na kołku. Rano jeden musisz wyłowić z wody.':'Wybierasz łódź najdalej od czarnej łapy Topielca. O świcie, kiedy rybacy ciągną za cumę, do środka wlewa się woda. Zdążasz porwać buty.',{flags:['sbBoat']}),
  !s.debts.bolek&&bed('bolek','Poproszę Bolka o miejsce na zapiecku.','Bolek pozwala ci zostać, pod warunkiem że nad ranem napalisz pod kuchnią. Jeszcze po ciemku dostajesz za to dwie kromki z wczorajszą pieczenią.',{hp:2,flags:['sbBreakfast'+(s.day+1)]}),
  go('Jeszcze nie pora. Wrócę na drogę.','sbRoad')
 ];
});

sbScene('sbBolek',6,'Pięć minut cudzej dobroci',s=>D(
 s.day===14&&s.time>=RPG.at(14,18)&&s.time<RPG.at(14,18,40)&&!s.flags.sbJadLeft?'Przed oknem miga czerwona chustka Jadwigi. Słyszysz, jak o parapet uderza dno blaszanej bańki.':s.flags.sbWork?'W sieni worki z mąką zasłaniają tylne drzwi. Spod dolnego sypie się na podłogę cienka biała strużka.':s.flags.sbPaid?'Bolek suszy nad kuchnią tabliczkę, z której starł twoje nazwisko.':'Za szynkwasem, pomiędzy litrowymi flaszkami, Bolek wystawił tabliczkę z nazwiskami dłużników. Twoje napisał tak wielkimi literami, że dla pozostałych musiał dokupić drugą.',
 s.debts.bolek?'Przy twoim nazwisku stoi '+zl(s.debts.bolek)+'.':'Jesteście kwita.',
 sobriety(s)==='kac'?'Na zapach gorącego smalcu ślina napływa ci do ust. Żeby się nie porzygać, siadasz przy otwartym oknie.':sobriety(s)==='pijany'?'Wspierasz łokcie na szynkwasie, żeby nie zjechać ze stołka.':null,
 s.period===2?s.flags.sbFix?'Za przepierzeniem Bolek wyciera do sucha naprawioną chłodnicę.':'Za przepierzeniem Bolek rozłożył na stole części aparatu.':null
),(s,f)=>{
 const pay=Math.min(s.money,s.debts.bolek);
 return [
 act(s,'sbYesterday',f.sbPocket?'Pokażę mu urwaną pętelkę. „Cośmy w czwartek wyprawiali?”':f.sbTracks||f.sbRescue?'„Boluś, po coś mnie w tej skrzyni zamknął?”':'„Pamiętasz, z kimem w czwartek wyszedł?”',D(
  f.sbRescue?'Bolek wystawia zza szynkwasu nogę. Z podeszwy, którą skrobie tępym nożem, spada na podłogę grudka ziemi.':'Bolek wyciera ręce i sięga po kaftan.',
  f.sbRescue&&[6,'Przez całe kartoflisko goniłem, żebyś mi się tam nie udusił. A ty jak u Pana Boga za piecem.'],
 [6,f.sbPocket||f.sbTracks||f.sbRescue?'Sam żeś prosił, żebym cię zamknął. Jeszcze na skobel, żeby cię po nocy do karczmy nie ciągnęło.':'Ze mną. Kazałeś się zamknąć w skrzyni na skobel, żeby cię po nocy do karczmy nie ciągnęło.'],['ja','A ty, stary durniu, tyś mnie posłuchał?'],
 'Bolek naciąga na kciuk dziurkę po guziku w kaftanie, który wisi na gwoździu za szynkwasem.',
 [6,'Pierwszy raz cię puściłem. Toś wrócił i poprosiłeś jeszcze raz. Zobacz, z czym ja teraz do ludzi pójdę.']),{cost:4}),
 (f.sbYesterday||f.sbPocket||f.sbTracks)&&act(s,'sbDeposit','„A gdzie ja podziałem te dwa złote na kożuch?”',D(
 'Bolek sięga po solniczkę spod szynkwasu. Kiedy ją przechyla, ze szczypty soli na dnie wyłania się srebrny orzeł.',
 ['ja','Tobie dałem?'],[6,'A jakże. Jeszcześ nawet nie usiadł.'],['ja','To po kie licho żeśmy potem taki kawał szli?'],
 'Bolek bierze solniczkę z powrotem, przez chwilę obraca ją w palcach, po czym wysypuje ci na dłoń dwa złote.',
 [6,'A wiesz, że mi to samo przyszło do głowy? Ale już pod lasem.']),{cost:5,money:200,account:'Depozyt u Bolka',self:'Bolek przechował zapłatę za kartofle w solniczce.'}),
 s.debts.bolek>0&&act(s,'sbBill','„A to, co się wylało, też mnie liczysz?”',D([6,'A komu mam liczyć?'],['ja','Temu, kto wypił. Podłodze.'],'Bolek wychyla się za szynkwas i spogląda w dół.',[6,'To jak ją jutro przyprowadzisz do roboty, możecie dźwigać po połowie.']),{cost:2}),
 pay>0&&act(s,'sbPay'+s.debts.bolek,'Oddam mu '+zl(pay)+' za picie.',pay===s.debts.bolek?'Bolek zmazuje twoje nazwisko. Po chwili jeszcze raz przeciera deskę, bo przyzwyczaiłeś się już i potrafisz je przeczytać po samym cieniu liter.':'Bolek poprawia sumę. Zostało ci do oddania '+zl(s.debts.bolek-pay)+'.',{cost:2,money:-pay,debt:-pay,flags:pay===s.debts.bolek?['sbPaid']:[]}),
 s.day===14&&s.time<=RPG.at(14,16)&&act(s,'sbWork',s.debts.bolek?'Rozładuję wóz z mąką za osiemdziesiąt groszy. Najpierw potrącimy dług.':'Zarobię osiemdziesiąt groszy przy mące.',D(
 'Przy trzecim worku Bolek otwiera ci tylne drzwi, żebyś nie musiał obchodzić całej chałupy. W sieni jest tak ciasno, że ostatnie dwa stawiasz jeden na drugim tuż przy wyjściu.',
 s.debts.bolek?'Kiedy wracasz po zapłatę, twoja tabliczka leży już w cebrze z pomyjami.':'Bolek odlicza ci zapłatę na brzegu wozu.',
 s.debts.bolek&&s.debts.bolek<80?'Resztę dostajesz do ręki.':null,[6,f.sbFix?'No, jeszcze mi tylko izbę zamieciesz i mogę cię brać za wspólnika.':f.sbSoldPipe?'Jak już odpoczniesz, pomógłbyś mi tę rurkę zgiąć.':'Jak będziesz jeszcze czego szukał, mam robotę przy chłodnicy.']),{cost:120,debt:-s.debts.bolek,money:80-s.debts.bolek,relations:{Bolek:1},self:'Za rozładunek mąki zarobiłeś osiemdziesiąt groszy.'}),
 ...sbBar(s,f),sbWait(s)
 ];
});
function sbDrink(s,free=false){
 const state=sobriety(s), second=state==='po kieliszku', blackout=state==='pijany';
 if(blackout&&!free){
  const next=s.day===14?'sbRoad':'sbSunday';
  return C('Dopiję resztę. Urwie mi się film aż do rana.',next,D(
   'Chcesz dolać Bolkowi. Szyjka butelki stuka o brzeg kieliszka, choć przytrzymujesz ją drugą ręką.',
   'Budzisz się w pustym wozie na podwórzu. Z ust wyjmujesz źdźbło słomy. W rękawie masz też cudzą, małą jak dla dziecka, wełnianą rękawiczkę. Nie umiesz powiedzieć, skąd się wzięła.',
   s.day===15?'Kiedy dowlekasz się pod kościół, Wyrzyk z synem wyładowują już wóz.':'Od studni ruszasz w stronę drogi. Przez pół wsi pijesz wodę z pożyczonego czerpaka.'),
   {cost:RPG.at(s.day+1,9)-s.time,sleep:true,hp:-1,san:-1,flags:['sbLost'+s.day],effect:t=>t.world.events.hangover=t.time+240,self:'Z ostatnich godzin przed świtem nie pamiętasz nic.'});
 }
 return C(free?'Przyjmę poczęstunek.':second?'Wypiję drugi. Już mi się plącze język. 10 gr.':'Poproszę o kieliszek. 10 gr.',s.node,
  second?'Wstajesz po wodę. Musisz przeczekać, aż podłoga pod obiema stopami znów będzie na tej samej wysokości.':state==='kac'?'Przez chwilę walczysz z odruchem wymiotnym. Kiedy sięgasz po ogórek, ręka już ci się tak nie trzęsie.':'Czujesz, jak od kołnierza aż po uszy rozchodzi ci się ciepło. Najchętniej byś teraz z kimś pogadał.',
  {cost:5,money:free?0:-10,account:free?undefined:'Bolek',flags:free?['sbShared']:['sbDrank'],effect:t=>{
   const e=t.world.events;
   e.drink=t.time+120;
   if(second)e.drunk=t.time+180;
   e.hangover=t.time+(second?420:240);
  }});
}
function stSalesAtBolek(s){
 const f=s.flags;
 return [
 owns(s,'Zając')&&act(s,'sbMeat','Sprzedam Bolkowi zająca za 50 gr.',D([6,'Wyjdź ty z tym na podwórze. Przecież tu leśniczy siedzi.'],'Na podwórzu Bolek płaci bez targowania. Przez kuchenne okno widzisz, jak leśniczy odwraca się na stołku i pokazuje palcami, że zostanie na dwie porcje.'),{cost:4,money:50,remove:['Zając'],account:'Bolek'}),
 owns(s,'Miedziana rurka')&&act(s,'sbSoldPipe','Sprzedam Bolkowi rurkę za 80 gr.','Bolek zatyka palcem jeden koniec, nalewa wody i czeka. Wypłaca ci osiemdziesiąt groszy dopiero wtedy, kiedy go już woda zaczyna ziębić w kciuk.',{cost:5,money:80,remove:['Miedziana rurka'],account:'Bolek'}),
 f.sbSoldPipe&&act(s,'sbFix','Zwinę Bolkowi chłodnicę za 30 gr.','Nabijasz rurkę drobnym piaskiem, żeby się przy zginaniu nie spłaszczyła. Bolek obraca w rękach drewniany wałek. Zostaje wam jeszcze wysypać piasek i puścić wodę na próbę.',{cost:f.sbSmith?30:60,money:30,relations:{Bolek:1},account:'Bolek'}),
 ];
}

function sbBar(s,f){
 const visit=s.day===14&&s.time>=RPG.at(14,18)&&s.time<RPG.at(14,18,40)&&!f.sbJadLeft;
 return [
 ...stSalesAtBolek(s),
 !f.sbOrder&&!f.sbSoldPipe&&act(s,'sbJob','„Co ci się stało z chłodnicą?”',D(
 'Bolek prowadzi cię za przepierzenie. Pod zwiniętą w ślimak rurką stoi emaliowana miska. Kropla za kroplą kapie do niej woda.',
 [6,'Jakieś dwa łokcie by mi starczyło. Jeno żeby się dało zgiąć na kolanie.'],
 ['ja','A po ile cię ta woda wychodzi?'],[6,'Osiemdziesiąt groszy ci dam, byleś mnie już nie rachował.']),{cost:5}),
 f.sbJob&&!f.sbSoldPipe&&act(s,'sbOrder','„Dobrze, rozejrzę się za taką”.',D([6,'Zostawię ci starą na przymiar pod oknem.'],'Odmierzasz potrzebną długość na swoim ramieniu.'),{cost:2}),
 !f.sbBreakfast14&&s.day===14&&act(s,'sbBreakfast14','Poproszę o coś do jedzenia.','Bolek wybiera dla ciebie z garnka obie połówki ziemniaka. W jednej jest wydrążony dołek po kawałku kiełbasy. Tę zostawia sobie.',{cost:15,hp:1,effect:t=>t.world.events.hangover=t.time}),
 act(s,'sbDry'+s.day,'Odsunę kieliszek. Poproszę o wodę.',D('Bolek odwraca kieliszek dnem do góry. Kiedy wraca z kuchni, niesie pełny dzban.',[6,'Jakby cię kto pytał, powiedz, żem od rana nic nie miał.']),{cost:2}),
 sbDrink(s),
 visit&&go('Jadwiga stawia bańkę przy oknie. Podejdę.','sbCan'),
 visit&&C(f.sbWork?'Przelezę przez worki i wymknę się tyłem.':'Wyjdę tyłem, zanim Jadwiga mnie zobaczy.','sbRoad',f.sbWork?'Kiedy przekładasz drugą nogę, z górnego worka bucha ci w twarz mąka. Kichnięcie słychać na całej ulicy.':'Sześć kroków od ławy do drzwi. Znasz tę drogę nawet po ciemku. Dopiero za stodołą puszczasz trzymany w garści daszek czapki.',{cost:f.sbWork?8:2,flags:['sbJadLeft','sbAvoided']}),
 s.period===2&&go('Przysiądę się do Bolka za przepierzeniem.','sbEvening')
 ];
}
sbScene('sbCan',9,'Ucho od bańki',(s,f)=>D(
 !f.sbMend&&'Jadwiga podsuwa pod bańkę obie dłonie. Żeby przenieść ją przez próg, musiałaby oprzeć sobie mokry spód o spódnicę. Urwane ucho kołysze się na jednym nicie.',
 f.sbMend?'Pałąk znów siedzi na obu zaczepach. Jadwiga próbuje go najpierw jednym palcem.':[9,'Stachu, weźże przytrzymaj, bo mi się wszystko wyleje.']
),(s,f)=>[
 !f.sbMend&&act(s,'sbMend','Podeprę bańkę kolanem i założę zawleczkę.',D('Przez otwory przeciągasz kawałek drutu. Jadwiga przewleka przez pałąk chustkę. Naciągacie ją każde w swoją stronę, aż drut przestaje się ruszać.',[9,'Tylko mi powiedz, czy do domu doniosę.'],['ja','Jak nie doniesiesz, to jutro będę z tobą mleko nosił.']),{cost:owns(s,'Szczypce')?4:12,relations:{Jadwiga:1}}),
 f.sbMend&&C('„Dziesięć groszy mi się należy”.','sbBolek',D('Rozwiązuje róg chustki i kładzie na parapecie dwie piątki.',[9,'Za te pieniądze będziesz mi jutro obie nosił.'] ),{cost:2,money:10,flags:['sbJadLeft','sbCanPaid']}),
 C(f.sbMend?'Zaniosę jej bańkę do furtki.':'Pomogę jej przenieść bańkę przez próg.','sbBolek',D('Kiedy przekazuje ci ciężar, na chwilę wasze dłonie spotykają się pod dnem. Na serdecznym palcu Jadwigi wyczuwasz od spodu cieniutki, wytarty pierścionek. Cofasz rękę za szybko. Mleko chlapie ci na but.',[9,'Jeszcześ się nie nauczył, że najpierw trzeba postawić?']),{cost:5,flags:['sbJadLeft','sbRing'],relations:{Jadwiga:1}}),
 !f.sbMend&&C('Zawołam Bolka i odejdę.','sbRoad','Słyszysz za sobą, jak Bolek przestawia stołek pod bańkę. Dopiero na podwórzu przypomina ci się, że nie odpowiedziałeś jej nawet na powitanie.',{cost:1,flags:['sbJadLeft','sbAvoided']})
]);
const sbJobs=[
 ['sbSmith','Przypomnę mu, jak terminowałem u kowala.','Toś ty mi wtedy przybił obie podkowy na jedną stronę?', 'Pokazujesz mu na obcęgach, jak majster kazał ci przekładać rozpalone żelazo. Na drugi dzień umiałeś już utrzymać w ręku łyżkę.',3],
 ['sbRail','Opowiem o budowie kolei.','A te klucze, cośmy je potem w studni schowali, też ci tam dali?', 'Wciąż umiesz z pamięci pokazać rozstaw śrub na złączu szyn. Bolek przykłada do twoich dłoni miarkę.',1],
 ['sbFarm','„Za parobka u Pawluka więcej się nadźwigałem”.','Widziałem. Zwłaszcza jak ci kazał odnieść z powrotem, coś już do siebie zaniósł.', 'Śmiejąc się, podnosisz stół za krótszy bok. Bolek ledwie zdążył złapać miskę.',2],
 ['sbWoods','Wspomnę, jak pomagałem leśniczemu.','To jak on cię potem szukał, czemuś u mnie na strychu spał?', 'Wyjaśniasz mu wreszcie, że co innego wyśledzić jelenia, a co innego upilnować leśniczowej.',4],
 ['sbPoach','„Zastawiałem sidła, kiedy tyś jeszcze gęsi pasał”.','Z mojego drutu, pamiętam.', 'Z kawałka sznurka wiążesz pętlę. Bolek ostrożnie wsuwa w nią trzonek łyżki i za chwilę ciągnie za sobą pół stołu.',3]
];
const sbWar=[
 ['sbEvac','Opowiem, jak wywoziliśmy ludzi za rzekę.','W ostatnim wozie siedziały same dzieci. Żeby się przestały drzeć, kazałeś im liczyć mijane krowy. Do dziś potrafisz po kolei wymienić gospodarzy, którym wtedy zostały puste obory.','Mnieście na pierwszym zakręcie zgubili.'],
 ['sbPress','Pokażę mu, gdzie wojskowi kazali mi podkładać kliny pod nogę Niemca.','Ustawiasz na stole cztery kubki. Pierwszy klin wbijało się między płyty, drugi pod stopę. Zanim zdążyłeś wbić trzeci, stopa osiadła. Cofając dłoń znad kubka, odruchowo przyciskasz do piersi dwa krzywe palce.','A ja myślałem, żeś sobie te dwa palce odmroził.'],
 ['sbLoot','Przyznam się do okradania opuszczonych zagród.','Zaczynasz od mąki i kartofli. Kiedy dochodzisz do pierzyny w czerwone pasy, Bolek idzie do drzwi i sprawdza, czy dobrze zamknięte.','Moja dotąd na niej śpi.'],
 ['sbDeserter','Powiem, kogo ukrywałem w stogu.','Na jesieni przez trzy tygodnie zanosiłeś jednemu żołnierzowi jedzenie. Potem już tylko zostawiałeś pod stogiem, bo chłopak bał się pokazać nawet tobie.','A to dlatego pies pod sianem nocował.'],
 ['sbFord','„Za pokazanie brodu brali mnie na żołd”.','Z każdą armią umówiłeś się osobno. Na dolnym brodzie w jedną noc zarobiłeś na krowę. Rano trzeba było za nią dać dwa razy tyle.','Weźże ty mi kiedy pokaż, gdzie tam koń da radę przejść.'],
 ['sbAttack','Opowiem, jak przeleżałem ostrzał w piwnicy.','Przez całą noc sypała ci się na plecy ziemia. Kiedy nad ranem wygrzebałeś się na wierzch, z miejsca po kuchni widziałeś rzekę. Przedtem stało po drodze osiem chałup.','Stasiu, tylko ciszej. Moja tam miała brata.'],
 ['sbRiver','„Widziałem, jak jeden taki z Narwi wyszedł”.','Stawiasz but na ławie i przykładasz dłoń do cholewy tuż pod kolanem. Tyle było tam wody. Najpierw zobaczyłeś lufy. Dopiero potem zrozumiałeś, co zasłoniło drugi brzeg.','Ty zawsze umiałeś tak opowiedzieć, że ja potem sam nad wodę nie pójdę.']
];
const sbReplies={
 sbGrief:D('Bolek wyciera łokciem suchy blat.',['ja','Ile to nasz najmłodszy wtedy miał? Cztery?'],
  [6,'Pięć, Stasiu. Na świętego Jana skończył.'],['ja','Skąd ty pamiętasz?'],
  [6,'A kto mnie w środku nocy z łóżka wyciągnął, żebym w kumy szedł? Do rana nie mogłeś poczekać?'],
  'Śmieje się jeszcze, kiedy sięga po ścierkę. Tym razem przykłada ją do oczu.'),
 sbLand:D([6,'Ziemię to i mój ojciec przepuścił. Ale jak żeś mógł im chałupę oddać?'],
  ['ja','A ty byś ją ode mnie kupił bez łąki?'],'Bolek przez chwilę obraca sobie w palcach obrączkę.',[6,'Mogłeś spytać.']),
 sbDead:D('Pokazujesz na stole, jak płyta przygniotła chłopa do ziemi. Bolek przytrzymuje twoją rękę, zanim dłoń z hukiem spadnie na blat.',
  [6,'Widziałem, że się wtedy z jego babą mijałeś pod kościołem.'], 'Zanim puści ci rękę, zdąży jeszcze zdjąć ze stołu szklanki.'),
 sbVoices:D('Bolek odchyla zasłonę i zagląda do izby. Kiedy siada, przysuwa swój stołek bliżej twojego.',[6,'Posiedzę tu z tobą. Daj no drugą szklankę.']),
 sbTaste:D('Bolek wącha to, co zostało w butelce. Pierwszy raz widzisz, żeby przed wypiciem aż tak się skrzywił.',[6,'Jak chcesz spróbować mojego, to ci zaraz przyniosę. Tylko przy ludziach nie chwal.']),
 sbGuilt:D('Bolek odstawia butelkę pod stół. Ani razu nie spytał, o jakiej lampie mówisz.',[6,'Przyszła tu nazajutrz. Pół dnia przesiedziała na progu.'])
};
function sbTellBolek(s){
 const reason=Object.keys(sbReasons).find(key=>s.flags[key]);
 if(!reason)return null;
 const words=sbReasons[reason][1];
 const label=words.endsWith('.')?'„'+words.slice(0,-1)+'”.':'„'+words+'”';
 return act(s,'sbTellReason',label,sbReplies[reason],{cost:5,facts:[{fact:reason,source:s.node,who:['tramp','Bolek']}]});
}
function sbGuest(s){
 if(s.day!==14||s.period!==2)return;
 if(s.time<RPG.at(14,19))return s.flags.sbWork?17:null;
 if(s.time<RPG.at(14,20)&&(s.flags.sbOrder||s.flags.sbSoldPipe))return 2;
}
const sbReasons={
 sbGrief:['Odkąd spłonął dom, nie ma do kogo wracać.','Jak mi dom spalili, nie było już po kogo wracać.'],
 sbLand:['Zaczęło się od utraty gospodarki.','Wpierw poszła łąka. Potem już było wszystko jedno.'],
 sbDead:['Wciąż pamiętam człowieka, spod którego wybiłem podporę.','Pamiętasz, jak nas dwóch rozbierało tamten pancerz? Ja mu tę podporę wybiłem.'],
 sbVoices:['Po wódce na jakiś czas przestaję słyszeć głosy.','Jak mam trochę w czubie, przestają mnie wołać.'],
 sbTaste:['Lubię ten pierwszy łyk.','A bo mi smakuje, Boluś. Tobie nie?'],
 sbGuilt:['Wciąż widzę Jadwigę z lampą, kiedy wracałem bez Kazika.','Jak zamknę oczy, Jadźka wciąż stoi z tą lampą.']
};
const sbPrivate={
 sbGrief:'Przez pierwszą zimę po pożarze chodziłeś do szynku, kiedy u sąsiadów zaganiali dzieci do pacierza. O tej porze najmłodszy zawsze wyłaził z betów i prosił, żebyś zajrzał pod łóżko. Raz znalazłeś tam jeża, którego sam przyniósł.',
 sbLand:'Kiedy nowy gospodarz przyszedł po klucze, wytłumaczyłeś mu jeszcze, jak zasunąć drzwi od obory, żeby krowa nie otworzyła ich rogami. Potem u Bolka czekałeś do ciemna, żeby po drodze nie widzieć światła w swoich oknach.',
 sbDead:'Chciałeś zdążyć przed deszczem. Chłop pod płytą wołał, żebyś zaczekał, aż wyciągnie rękę. Do dziś, kiedy kto przy robocie prosi cię, żebyś się pospieszył, masz ochotę dać mu w zęby.',
 sbVoices:'Pierwszy raz zawróciłeś z samego lasu, tak wyraźnie słyszałeś, że cię wołają na kolację. Dopiero pod wsią przyszło ci do głowy, ile lat już matka nie żyje.',
 sbTaste:'Za pierwszym razem leciały ci łzy. Dziś, kiedy Bolek wyciąga korek, przełykasz ślinę, zanim jeszcze postawi przed tobą kieliszek.',
 sbGuilt:'Przez tydzień od powrotu chodziłeś do Bolka naokoło, przez cmentarz. Potem odkryłeś, że po dwóch kieliszkach możesz wracać koło Kłosów nawet wtedy, kiedy we wszystkich oknach pali się światło.'
};
const sbBack=()=>go('Wrócę do stołu.','sbEvening');
function sbMemory(s,key,label,text,extra){
 return {...C(label,'sbEvening',text,extra),topic:key};
}
sbScene('sbJobTalk',6,'Co ręce pamiętają',()=>D(
 'Bolek układa przed tobą narzędzia. Zanim ci zdąży podać obcęgi, odwracasz je w jego ręku, żeby trafił rączkami prosto w twoją dłoń.',
 [6,'A gdzieś ty się tak wyrobił?']
),(s,f)=>[...(!f.sbPast?sbJobs.map(([key,label,line,reply,i])=>sbMemory(s,key,label,D([6,line],reply),{cost:8,flags:['sbPast'],stats:{[i]:1}})):[]),sbBack()]);
sbScene('sbFrontTalk',6,'Kiedy przyszedł front',()=>D(
 'Na drodze przed szynkiem koło wozu wpada w koleinę. Od uderzenia brzęczą szyby. Bolek przytrzymuje tę za twoimi plecami, dopóki wóz nie minie domu.',
 [6,'Ojciec ją jeszcze przed wojną wstawiał. Cały dach nam wtedy zdjęło, a ta jedna szyba została.']
),(s,f)=>[...(!f.sbFront?sbWar.filter(([key])=>!f[key]).map(([key,label,line,reply])=>sbMemory(s,key,label,D(line,[6,reply]),{cost:10,flags:['sbFront']})):[]),sbBack()]);
sbScene('sbWhyTalk',10,'Pierwszy kieliszek',()=>D(
 'Pamiętasz, kiedy pierwszy raz ojciec dał ci spróbować wódki. Trudniej ci sobie przypomnieć, od kiedy zacząłeś liczyć przed snem, czy rano starczy na kieliszek.'
),(s,f)=>[...Object.entries(sbReasons).filter(([key])=>!f.sbReason&&(key!=='sbGuilt'||f.stachMemory)).map(([key,[label]])=>
 sbMemory(s,key,label,sbPrivate[key],{cost:3,flags:['sbReason','sbPrivate',...(key==='sbGuilt'?['sbShame']:[])]})),sbBack()]);
sbScene('sbEvening',6,'Na zdrowie umarłych',(s,f)=>{
 const guest=sbGuest(s);
 return D(
 f.sbFix?'Bolek przesuwa ci pod łokieć zwinięty fartuch. Z naprawionej chłodnicy nie spadła na stół ani kropla.':'Pod stołem stoi miednica. Co jakiś czas Bolek przechyla nad nią rozebraną chłodnicę, a ty odsuwasz buty, bo już raz nie trafił.',
 guest===17&&f.sbSacks?'Janek ściąga dratwę zębami. Przy piecu zostały mu jeszcze trzy worki.':
 guest===2&&f.sbSoap?'Hanka grzeje lutownicę, a Bolek ściera z dzbanka resztki mydlin.':
 guest===17?'Janek wytrząsa przy piecu worki po mące. Jeden zostawia sobie na kolanach i nawleka igłę. Przez dziurę w rogu mógłby przełożyć pięść.':
 guest===2?'Hanka przyszła po pożyczoną Bolkowi lutownicę. Nim ją zabierze, chce jeszcze sprawdzić, czemu co rano na półce pod blaszanym dzbankiem jest mokro.':
 f.sbLedger&&s.log.at(-1)?.topic==='sbLedger'?'Bolek składa na powrót gruby sznurek, którym związane były rachunki. Zostawia sobie tyle luzu, żeby móc pod spód wsunąć jeszcze jedną kartkę.':
 f.sbStory&&!f.sbToast&&s.log.at(-1)?.topic==='sbStory'&&s.hidden.sbLedgerLook?'Bolek zerka na gwoźdź przy piecu. Między suszącymi się tam szmatami widzisz kawałek sznurka i zwinięte w rulon pokwitowania.':
 f.sbToast?'Bolek nalewa sobie wody. Kieliszek, który przed chwilą miał przy ustach, wciąż jest pełny.':
 f.sbStory&&s.log.at(-1)?.topic==='sbStory'?'Za przepierzeniem chrzęszczą odsuwane stołki. Bolek czeka, aż ostatni goście przejdą przez sień.':
 f.sbStory&&!f.sbPrivate?'Bolek zdejmuje z półki po jednym zeszycie. Każdy przed otwarciem otrzepuje o kolano.':
 f.sbFib?'Bolek jeszcze raz poprawia nazwisko lekarza na skrawku papieru.':
 f.sbTellReason||f.sbSilent?'Z kuchni dobiega chlupot pomyj. Bolek wstaje, żeby przymknąć drzwi.':
 f.sbPrivate?'Z kuchni słychać, jak żona Bolka szoruje garnek. Bolek czeka, aż przestanie, i dopiero wtedy odzywa się ciszej.':
 f.sbRing&&s.day===14&&s.time<RPG.at(14,19)?'Na bucie zasycha ci biała smuga po mleku. Bolek zerka na nią, a potem na furtkę, za którą zniknęła Jadwiga.':'Za przepierzeniem ktoś upomina się o resztę. Bolek odkrzykuje, żeby sobie odliczył z miseczki przy drzwiach.',
 !guest&&f.sbPrivate&&!f.sbFib&&!f.sbSilent&&!f.sbTellReason&&[6,'Stasiu, kiedy to się z tobą tak porobiło?']
 );
},(s,f)=>{
 const guest=sbGuest(s);
 const confide=f.sbPrivate&&!f.sbFib&&!f.sbSilent&&!f.sbTellReason&&!guest;
 const until=guest&&RPG.at(14,guest===17?19:20);
 const sawBills=f.sbStory&&!guest&&(s.log.at(-1)?.topic==='sbStory'?noticed(s,'sbLedgerLook',[4,15]):s.hidden.sbLedgerLook);

 const story=f.sbRing||f.sbSong||f.trDate||f.sbRemember||f.sbAvoided||f.sbVoices||f.sbGuilt;
 return [
 guest&&s.time+3<=until&&act(s,guest===17?'sbGuestTalk':'sbHankaTalk',guest===17?'Przytrzymam Jankowi worek. „A co ty będziesz w tym woził?”':'„Haniu, jak ty w tym znajdziesz dziurę?”',guest===17?D(
 [17,'Jak mi go dobrze przytrzymasz, to mąkę. Jak puścisz, to już tylko kartofle.'],
 'Janek przewleka przez płótno podwójną dratwę. Przy ostatnim ściegu zatrzymuje igłę.',
 [17,'Ty jutro zajdź do mnie. Mam dla ciebie robotę.']):D(
 [2,'A weź ty dmuchnij z drugiej strony.'],'Hanka smaruje szew dzbanka mydlinami. Dłonią zamyka szeroki wlew, a tobie podsuwa dziobek. Dmuchasz ostrożnie, a tuż nad twoim kciukiem wyrasta bańka.',
 [2,'Widzisz? A Bolek mi drugi dzień opowiada, że mu myszy wypiły.']),{cost:3,flags:[guest===17?'sbSacks':'sbSoap']}),
 guest&&act(s,guest===17?'sbPrivacy':'sbHankaPrivacy',guest===17?'Pomogę Jankowi zaszyć worki i odprowadzę go do wozu.':'Przytrzymam dzbanek, aż Hanka skończy i pójdzie do domu.',guest===17?'Janek zabiera worki. Na progu obraca się jeszcze i palcem pokazuje ci na policzek. W lusterku nad szynkwasem widzisz, żeś cały biały.':'Hanka zanurza grot lutownicy w miednicy. Gdy przestaje syczeć, owija go w szmatę. Bolek odprowadza ją do drogi i wraca z kolacją.',{cost:until-s.time,relations:{[guest===17?'Janek':'Hanka']:1}}),
 !confide&&!f.sbMeal&&act(s,'sbMeal','Przysiądę się do Bolka, póki jeszcze zostały skwarki.',D('Bolek kraje chleb, a ty wybierasz ze skwarków co większe kawałki cebuli. Przy trzecim odsuwa miskę.',[6,'Zostawże i mnie trochę.'],['ja','Przecie ci całe mięso zostawiam.']),{cost:15,hp:1}),
 !confide&&!f.sbPast&&go('Pomogę Bolkowi przy stole. Pogadamy o tym, gdzie się uczyłem roboty.','sbJobTalk'),
 !confide&&!f.sbFront&&!guest&&go('Posłucham, co Bolek pamięta z wojny.','sbFrontTalk'),
 !confide&&!guest&&f.sbFront&&act(s,'sbBolekWar',f.sbEvac?'„I coś zrobił, jakeśmy cię na tym zakręcie zgubili?”':'„A tyś gdzie był, Boluś, jak front przeszedł przez wieś?”',D(
  [6,f.sbEvac?'Wróciłem do ojca. Trzeba było drabinę przytrzymać, żeby starą z dachu zdjąć.':'A tu. Trzymałem z ojcem drabinę, żeby starą z dachu zdjąć.'],
  ['ja','Co ona na dachu robiła?'],
  [6,'Wieszała pierzynę.'],
  'Bolek zerka w stronę kuchni i zniża głos.',
  [6,'Mówię jej, że na tę chałupę to im nawet szkoda pocisku. A ona, że jak z takiej wysokości zobaczą białe, to i do sąsiadów nie strzelą.'],
  'Za płotem ktoś bierze zamach siekierą. Obaj czekacie, aż ostrze trafi w drewno.'),{cost:6}),
 !f.sbReason&&!guest&&go('Spróbuję sobie przypomnieć, kiedy zacząłem pić na dobre.','sbWhyTalk'),
 confide&&sbTellBolek(s),
 confide&&act(s,'sbFib','Zmyślę, że lekarz zalecił mi wódkę na serce.',D(['ja','Doktor mi w Łomży powiedział, że na takie serce jak moje jeden kieliszek z rana to jak lekarstwo.'],[6,'A jak się nazywa?'],'Podajesz pierwsze nazwisko, jakie ci przychodzi do głowy. Bolek starannie zapisuje je na skrawku papieru.',[6,'Przez kogo by tu jutro do miasta posłać…']),{cost:3,facts:[{fact:'doctorStory',source:s.node,who:['tramp','Bolek']}]}),
 confide&&act(s,'sbSilent','„A ty kiedy ostatni raz odmówiłeś mi kieliszka?”',D('Bolek patrzy na swoją rękę. Powoli zdejmuje ją z kieliszka.',[6,'To mi się należało.']),{cost:2}),
 !confide&&!guest&&story&&act(s,'sbStory','„Pamiętasz, jak z Kazikiem składaliśmy się na wesele?”',D(
 [6,'Pamiętam, jak mi kazaliście rozmieniać na groszaki. Sawicki w końcu spytał, czyście obaj na odpust żebrać chodzili.'],
 'Kazikowi zależało, żeby zabrzęczało, kiedy potrząśnie butelką. Wieczorami zatykał ją kciukiem i dawał ci do posłuchania, ile już macie.',
 ['ja','I co się z tym stało?'],[6,'Zapytaj starego. Za to ja ci mogę pokazać, coś mi wtedy zostawił pod zastaw. Jak znajdę zeszyt.']),{cost:12,flags:['stAskBolek'],self:'O wspólne oszczędności możesz spytać Sawickiego, o zapiski sprzed wesela Bolka.'}),
 !confide&&!guest&&sawBills&&act(s,'sbLedger','„A te, co przy piecu wiszą? Nie z tamtego roku?”',D(
  'Bolek ściąga ze sznurka pożółkły kwit. Przez chwilę zastanawia się, którą stroną ci go podać.',
  [6,'Patrz na dole, w rogu.'], 'Pod rachunkiem ktoś narysował parę butów. Jednemu brakuje obcasa.',
  ['ja','A czyje to?'],[6,'Jak chcesz wiedzieć, coś mi przyniósł, zajdź po sumie. Poszukam ci w starych księgach.']),
  {cost:4,facts:[{fact:'shoeSlip',source:s.node,who:['Bolek','tramp']}],self:'Bolek obiecał sprawdzić w księdze rysunek butów na kwicie.'}),
 !confide&&!guest&&f.sbStory&&act(s,'sbToast','„To na zdrowie umarłych, Boluś”.',D('Bolek zatrzymuje kieliszek tuż przy wargach.',[6,'A skąd ty już wiesz, że umarł?'],'Z sieni dobiega chlupot wylewanych pomyj. Czekasz, aż żona Bolka znowu zacznie śpiewać.'),{cost:2,flags:['sbShame']}),
 !confide&&sobriety(s)==='po kieliszku'&&act(s,'sbSong','Podchwycę przyśpiewkę zza ściany.',D('Do drugiej zwrotki dochodzisz sam. Przy trzeciej nawet Bolek zaczyna ci wtórować. Z kuchni leci mokra ścierka i ląduje prosto na flaszce.',[6,'To była jej.']),{cost:6}),
 !confide&&sbDrink(s),go('Zostawię go przy robocie.','sbBolek')
 ];
});
sbScene('sbSunday',61,'Przed sumą',(s,f)=>D(
 sbInTalk(s)?null:f.sbBadTool?'Janek próbuje osadzić szalkę na wadze. Raz po raz sięga do kieszeni, jakby chciał się upewnić, że wciąż ma przy sobie twój klucz.':'Pod wierzbą stoi już wóz Wyrzyków. Janek ustawia kozły pod wagę. Z pierwszych wozów kobiety wyjmują wiązki suszonych grzybów i rozkładają je na chustach.',
 !f.sbGone&&stJadText(s)
),(s,f)=>{
 if(sbInTalk(s))return sbAnswers(s);
 return [
  ...(!f.sbGone?stJadwiga(s):[]),
  ...sbJanTrade(s,f),
  ...sbSales(s,true),
  C('Zostanę na placu, aż skończy się suma.','plac',D(
   !f.sbCoat?'Pod kościołem mija cię syn Pawluka. Rękawy twojego dawnego kożucha są już krótsze o dobrą piędź.':'Podsuwasz dłonie pod ciepłe poły kożucha i przysiadasz na dyszlu.',
   'W południe odzywa się dzwon. Wyrzyk z synem dźwigają wagę na kozły.',
   f.sbBadTool&&'Kiedy Janek dokręca ostatnią nakrętkę, klucz pęka mu w dłoni. Zeskrobuje z krawędzi wosk i zaczyna cię szukać wzrokiem w tłumie.',
   f.sbLent&&!f.sbReclaim&&'Franek dogania cię pod wierzbą. Oddaje klucz z krzyżykiem na rękojeści i biegnie z powrotem do ojca.'),
   {cost:RPG.at(16,12)-s.time,...(f.sbBadTool?{flags:['sbWax'],relations:{Janek:-2},self:'Janek znalazł wosk w szczelinie pękniętego klucza.'}:{}),add:f.sbLent&&!f.sbReclaim?['Klucz nasadowy']:[]})
 ];
});


// Antoni Lis

const billLink=s=>s.debts.kulesza>0?go('Sprawdzę rachunek za obiad.','prBill'):
 s.flags.prPaid&&go('Zerknę na pokwitowanie.','prBill');
const billNote=s=>s.debts.kulesza?'Za obiad jesteś jeszcze winien Kuleszy '+zl(s.debts.kulesza)+'.':null;
const canReturn=(s,walk=10)=>s.time+walk<RPG.at(14,23);
const counterLink=s=>!s.world.events.bills&&go('Podejdę do kontuaru.','prCounter');
function innTable(s){
 const e=s.world.events, pocket=s.letter.place==='pocket';
 if(e.innClosed)return 'Kulesza zostawił ci na stole lampę. Z sieni wpada do izby chłodne powietrze. Gospodarz otworzył drzwi na podwórze, skąd masz już tylko parę kroków do uliczki, przy której mieszkasz.';
 if(!s.log.length&&!s.innVisited)return D(
  'Matka donosi, że ojciec w niedzielę pierwszy raz od choroby doszedł o własnych siłach do kościoła. Dalej masz na pół strony, kto się za nim oglądał i co powiedziała po sumie ciotka Frania. O doktorze matka przypomniała sobie widocznie już po podpisaniu listu, bo te parę słów musiała zmieścić na brzegu kartki.',
  '„Do Wszystkich Świętych nam zaczeka”.',
  'Obracasz kartkę, żeby się upewnić, czy gdzieś w rogu nie dopisała jeszcze, ile mu się należy. Franciszek Kulesza zabiera sprzed ciebie talerz, a na suchym skrawku obrusa kładzie rachunek za obiad. Przysuwa ci lampę.',
  'Pod lampą leży twoja odpowiedź. Zdążyłeś napisać, dokąd cię posyłają, kiedy przy sąsiednim stole zrobiło się wolne miejsce. Jeden z furmanów już nawet przysunął dla ciebie krzesło.'
 );
 return D(
  e.bills?'Kulesza zgasił już lampy pod oknem. Z całej sali tylko twój stolik jest jeszcze oświetlony.':
  e.kitchenClosed?'Z kuchni przez zamknięte drzwi dochodzi szorowanie garnków.':
  e.piano?'Na piętrze znów grają walca. Szkło lampy pobrzękuje, ilekroć tancerze mijają się nad twoją głową.':
  e.sewerynOut?(s.flags.prSalt||s.flags.prOld?'Na brzegu kontuaru schnie rozłożona ścierka.':'Kulesza pochylił się nad kontuarem. Z miejsca, w którym siedzisz, widać tylko, jak mu przy szorowaniu chodzi łokieć.'):
  e.sewerynIn?'Gość w kożuchu zasłania ci prawie cały kontuar. Co chwila ogląda się na drzwi, ale z miejsca się nie rusza.':
  e.certificate&&s.certificate?.holder!=='Michalina'?'Z rogu kontuaru zwisa arkusz papieru przyciśnięty odważnikiem.':null,
  pocket?'Gdy się pochylasz, z kieszeni sutanny wysuwa się róg złożonej kartki.':s.letter.sealed||s.letter.destroyed?letterText(s):'Pod kałamarzem leży list od matki. Na twojej odpowiedzi atrament już wysechł.',
  !s.flags.prPlayed&&!e.cardsOver?'Od sąsiedniego stołu furman pokazuje ci wolne krzesło.':null
 );
}
S('priest',0,53,'Pod Złotym Jeleniem',innTable,s=>[
 go(s.letter.place==='pocket'?'Wyjmę list z kieszeni.':'Wrócę do listu.','prLetter'),
 go('Przeczytam jeszcze raz, co pisze matka.','prRead'),
 counterLink(s),
 billLink(s),
 C('Przysiądę się do furmanów. Stawiam złotówkę.','prCards',
  'Kładziesz złotówkę na spodku. Furman spod okna zdejmuje z krzesła kożuch, żebyś mógł usiąść. Ledwie siadasz, a już masz przed sobą pięć kart i na kolanach cudzy kożuch.',{money:-100,stake:100}),
 go('Sprawdzę, czy mam wszystko do wyjścia.','prExit'),
 !s.world.events.walekOut&&go(s.ride?.status==='booked'?'Wrócę do Walka w sprawie przejazdu.':'Podejdę do furmana. Chcę spytać o podwodę.','prWalek'),
 s.world.events.piano&&!s.flags.prParted&&go('Podejdę do schodów. Na górze grają.','prMusic'),
 !s.flags.prNomination&&ask(s,'prNomination','Wyjmę z kieszeni pismo z kurii.',D(
  'Kancelista złożył arkusz na cztery, akurat przez środek twojego nazwiska. Na odwrocie masz jeszcze trzy słowa, których nie było w kancelarii, kiedyś składał podpis.',
  '„Przywieź, proszę, nuty”.',
  'Poznajesz pismo księdza, który w seminarium uczył was śpiewu. Zawsze tak samo urywał ogonek przy y. Dopiero pod lampą widzisz, że dopisał też ołówkiem, komu je oddać. Księdzu Leonowi.'),{cost:3,add:['Nominacja','Nuty dla Leona']}),
 mealLink(s),paperLink(s),roundLink(s)
]);
S('prRead',0,19,'Na brzegu kartki',D(
 '„Frania mówi, że jak tak dalej pójdzie, to na odpust Tata sam pójdzie i jeszcze nas po drodze będzie poganiał”.',
 'Pod spodem matka zostawiła ci odcisk palca w atramencie. Dopiero za nim, wzdłuż zagięcia, biegnie dopisek o doktorze. Pamiętasz, jak kazał ojcu przejść od łóżka do drzwi. Zanim ojciec doszedł, matka zdążyła po drodze przysunąć mu wszystkie trzy krzesła.'
),s=>[go('Zajrzę do swojej odpowiedzi.','prLetter'),go('Odłożę list matki.','priest'),
 !s.flags.prPrevious&&C('Porównam z listem, który przyszedł przed tygodniem.','prRead',D(
  'Z poprzedniej koperty wysypują się na stół nasiona malwy. Zbierasz je na spodek, żeby wreszcie rozprostować złożony we czworo rachunek. Za dwie wizyty doktor policzył tyle, ile matka bierze za prosiaka.',
  noticed(s,'prLetterBill',[1,14])?'Na odwrocie pisze, że czekali na doktora drugi raz do nocy, ale ostatecznie przysłał tylko chłopaka z maścią. Przesuwasz palcem po datach. Drugą wizytę policzył właśnie za tamten dzień.':null
 ),{cost:3,flags:['prPrevious']})]);

function transferChoice(direction,label,text,next='prLetter'){
 return {...C(label,next,text,{cost:1}),transfer:direction};
}
function takeFromReserve(s){
 return s.letter.held>0&&transferChoice('out','Wyjmę część pieniędzy odłożonych dla rodziców.',
  'Rozwijasz pakiecik z napisem „Dom” i przekładasz pieniądze do przegródki z drobnymi.',s.node);
}
const mealLink=s=>!s.world.events.kitchenClosed&&!s.flags.prMeal&&go(s.flags.prHours?'Spytam Michalinę o śniadanie na drogę.':'Zajrzę do kuchni. Może dostanę coś na drogę.','prBreakfast');
const paperLink=s=>s.world.events.certificate&&!s.world.events.kitchenClosed&&s.certificate?.holder!=='Michalina'&&
 go(s.flags.prMichDraft?'Wrócę do świadectwa Michaliny.':'Spytam, z czym Michalina czeka przy kasie.','prMichalina');
const toTable=go('Wrócę do swojego stolika.','priest');
S('prBreakfast',0,42,'Ostatni plaster',D(
 'Michalina zeskrobuje z dna brytfanny pieprz i przypieczoną cebulę. Kiedy pytasz, czy dałoby się rano zjeść przed szóstą, zagląda przez otwarte drzwi na salę.',
 [42,'O tej porze to tu jeszcze wszyscy śpią. A jakbym księdzu teraz pieczeni ukroiła?'],
 'Spod okna odzywa się Walek.',
 [41,'A mnieś przed chwilą mówiła, że już nie ma!'],
 'Michalina kładzie mięso na kromce i czubkiem noża odmierza, gdzie by trzeba przeciąć, żeby wyszło po równo.'
),s=>{
 const meal=(topic,label,lines,money,add=[],relations={})=>({...C(label,'priest',D(...lines),{cost:3,money,add,relations,flags:['prMeal'],account:'Kuchnia'}),topic});
 return [
  meal('prRoast','Zapłacę 40 gr i wezmę całą porcję na drogę.',[
   'Michalina zawija chleb w papier, przyciska oba końce do deski i dopiero wtedy odwraca się do okna.',
   [42,'A com ci mówiła, Walek? Już nie ma.']],-40,['Pieczeń w papierze']),
  meal('prShare','„Niech pani przetnie. Ja płacę za obu.” (40 gr)',[
   'Walek zjada swoją połowę na stojąco, nad deską. Drugą Michalina już ci zawinęła.',
   [41,'A jakby komu przyszło pytać, to ja tu dzisiaj jadłem sam chleb.']],-40,['Pół porcji pieczeni'],{Walek:1}),
  meal('prLeaveMeal','„Niech ją pani da temu panu, jak jeszcze ma ochotę.”',[
   'Zanim Michalina zdąży podnieść głowę, na desce leżą cztery dziesiątki. Walek zabiera kromkę.'],0,[],{Walek:1}),
  meal('prNoMeal','Podziękuję. O śniadanie poproszę na stancji.',[
   'Wychodząc, słyszysz jeszcze, jak Michalina przez okienko w kuchennych drzwiach woła Walka.'],0)
 ];
});
function certificateNote(s){
 const a=s.certificate;
 if(!a)return null;
 if(a.holder==='Michalina')return 'Michalina złożyła świadectwo na czworo i schowała je za stanik. '+(!a.paid?'Zostawiła jeszcze otwartą książkę rachunkową na stronie ze swoim nazwiskiem.':a.paid<300?'Na odwrocie zapisała sobie ołówkiem, że dostała dwa pięćdziesiąt.':'Kiedy sięga po płaszcz, w kieszeni fartucha brzęczą trzy złotówki.');
 return a.kind?'Pod odważnikiem przy kasie leży podpisane świadectwo. Michalina zostawiła je tam, gdzie Kulesza położył pióro.':'Kulesza przycisnął niedokończone świadectwo odważnikiem.';
}
S('prMichalina',0,42,'Świadectwo',s=>!s.flags.prMichDraft?D(
 'Kulesza odwraca papier w twoją stronę. Na środku arkusza wykaligrafował „Świadectwo”. Drugie słowo skreślił tak gruntownie, że przez dziurkę w papierze prześwituje lakier kontuaru.',
 [39,'Nie napisałby ksiądz paru słów o Michasi? Od poniedziałku idzie na służbę do rejenta.'],
 [42,'Jak mu przyniosę świadectwo.']):D(certificateNote(s),
 s.flags.prMichDraft&&!s.flags.prLedger&&!s.flags.prPrivateDraft&&s.hidden.prStill?'Dostrzegasz w lustrze, że od chwili, gdy Kulesza wspomniał o wypłacie, Michalina wciąż trzyma nad półką ten sam talerz.':null,
 s.world.events.kitchenClosed?'Michalina zdjęła fartuch i wyszła na podwórze.':null
),s=>{
 const f=s.flags,a=s.certificate;
 if(s.world.events.kitchenClosed||a?.holder==='Michalina')return [toTable];
 const speaks=f.prRoast||f.prShare;
 if(!f.prMichDraft)return [ask(s,'prMichDraft','„A co mam napisać, panie Franciszku?”',D(
  [39,'Że dwa lata. Że uczciwa i czysta. Zresztą sam ksiądz wie, ile razy ksiądz u mnie jadał.'],
  'Wygładzasz arkusz i prosisz Michalinę, żeby ci podała nazwisko. Kulesza czyta przez twoje ramię.',
  [39,'I jeszcze niech ksiądz dopisze, żem jej wszystko wypłacił.'],
  speaks?'Michalina przestaje zdejmować talerze z półki.':null,
  speaks?[42,'To ja poczekam.']:null,speaks?[39,'Na co?']:null,speaks?[42,'Aż pan wypłaci.']:null
 ),{cost:4,effect:t=>{t.certificate={paid:0,kind:null,signed:null,holder:'kontuar'}}}),toTable];
 const options=[];
 function option(id,label,cost,lines,extra={}){
  if(!f[id])options.push(ask(s,id,label,D(...lines),{cost,...extra}));
 }
 if((speaks||noticed(s,'prStill',[4,15]))&&!a.paid)option('prPrivateDraft','Poczekam, aż gospodarz odejdzie. „Ile pani jeszcze ma dostać?”',3,[
  [42,'Trzy złote za ostatni tydzień. Pytałam wczoraj, czy mi da na trzewiki. Kazał czekać, aż się policzy z tymi talerzami.'],
  'Michalina unosi obcas. Między podeszwą a cholewką widać skrawek gazety.']);
 option('prLedger','„A ile pan wypłacił? Pokaże pan książkę?”',5,[
  'Przy nazwisku Michaliny stoją trzy złote. Kulesza przysuwa książkę bliżej lampy. Poniżej, ledwie widoczny pod kleksem, dopisał ołówkiem złotówkę za dwa talerze.',
  [42,'Jeden stłukłam. Ten drugi już był pęknięty.'],
  [39,'A coś ty mi wtedy mówiła? Że oba.'],
  [42,'Że oba wyrzuciłam.']]);
 if(f.prLedger&&!a.paid){
  const pay=paid=>({effect:t=>{t.certificate.paid=paid}});
  option('prPayFull','„Wypłaci pan trzy złote, a ja dopiszę, żeście kwita.”',4,[
   'Kulesza długo przewraca kartki w książce. Na koniec wyjmuje z szuflady trzy złote i odlicza Michalinie na rękę.',
   [39,'Przyjmijże choć na odchodnym jedną radę. Jak ci co u rejenta pęknie, to mu schowaj na dowód.']],{...pay(300),relations:{Michalina:1}});
  option('prSplit','„A gdyby potrącić tylko za jeden? Zgoda, pani Michasiu?”',3,[
   'Michalina wyciąga rękę. Gdy Kulesza kładzie na niej dwie złotówki, dalej czeka. Gospodarz dokłada pięćdziesiąt groszy.',
   [42,'No. Teraz zgoda.']],pay(250));
  option('prCover','Dołożę złotówkę za oba talerze, jeśli gospodarz da resztę.',3,[
   'Przysuwasz do niej swoją złotówkę. Kulesza wyłuskuje z kasy dwie następne. Michalina wszystkie trzy chowa do kieszeni.',
   [42,'Niech ksiądz jeszcze napisze, że umiem się obchodzić z porcelaną.']],{...pay(300),money:-100,account:'Michalina',relations:{Michalina:1}});
  option('prPressure','„Mam w niedzielę z ambony spytać, ile tu kosztuje talerz?”',2,[
   'Kulesza podnosi głowę. Dwaj goście przy kontuarze już przestali jeść. Kładzie przed Michaliną trzy złote, po czym zamyka kasę na klucz.',
   [39,'Na księdza miejscu najpierw bym spytał, gdzie teraz będę jadał.']],{...pay(300),relations:{Kulesza:-2}});
 }
 option('prFee','„Za pisanie wezmę od pana dwadzieścia groszy.”',2,[
  'Kulesza wylicza należność samymi groszami. Kiedy jeden spada za ladę, obaj schylacie się po niego równocześnie.'],{money:20,account:'Kulesza',relations:{Kulesza:-1}});
 const write=(kind,accept)=>({effect:t=>Object.assign(t.certificate,{kind,signed:'Kulesza',holder:accept?'Michalina':'kontuar'})});
 option('prService',a.kind?'Przepiszę świadectwo bez zdania o wypłacie.':'Poświadczę tylko, jak długo i jak pracowała.',5,[
  'Zostawiasz pod tekstem miejsce na podpis. Kulesza stawia wielkie F, a resztę nazwiska mieści w pętelce. Michalina czyta od początku do końca, zanim złoży papier.',
  [42,'A jakby rejent przysłał tu kogo, to pan mu to samo powie?'],[39,'Jak mi da dojść do słowa.']],write('service',true));
 option('prReceipt',a.paid?'Dopiszę, że oboje uznają rachunek za zamknięty.':'Dopiszę, jak prosił, że wypłacił wszystko.',4,[
  'Kulesza jeszcze na mokrym podpisie kładzie bibułę i podaje świadectwo Michalinie.',
  a.paid?'Przytrzymujesz jej drzwi, żeby z papierem w ręce mogła przejść do kuchni.':'Michalina przyciska palcem ostatni wiersz i przesuwa kartkę z powrotem do ciebie.',
  !a.paid?[42,'Niech ksiądz to skreśli.']:null],write('receipt',!!a.paid));
 options.push(toTable);
 return options;
});

S('prLetter',0,19,'List do domu',letterPage,letterChoices);

S('prCards',0,54,'Pod stołem',s=>D(
 'Po pierwszym rozdaniu masz przed sobą swoją złotówkę i trzy dziesiątki wygranej. Za drugim masz na ręku trzy tuzy, a żaden z furmanów nie chce dołożyć do puli nawet miedziaka.',
 noticed(s,'prSignal',[4,17])?'W szkle kredensu widzisz odbicie młodego człowieka za twoimi plecami. Wyciąga do góry trzy palce. Furman naprzeciwko patrzy ponad twoim ramieniem i ledwie dostrzegalnie kiwa głową.':'Z tyłu ktoś zawadza ci łokciem o ramię. Gorąca herbata ścieka z brzegu stołu na spodnie.'
),s=>[
 C('Zabiorę, co moje. Dosyć mi kart na dziś.','prAfterCards','Furman przytrzymuje palcem ostatnią dziesiątkę. Kiedy wyciągasz dłoń, z westchnieniem dokłada ją do pozostałych. Chowasz do kieszeni złotówkę i trzydzieści groszy wygranej.',{money:130,stake:-100}),
 C('Zaryzykuję jeszcze jedno rozdanie.','prAfterCards','Tym razem furmani dokładają jeden przez drugiego. Gdy odkrywasz karty, ten pod oknem pokazuje ci cztery niżniki i zgarnia wszystko, razem z twoją złotówką.',{money:0,stake:-100,flags:['prLost']}),
 noticed(s,'prSignal',[4,17])&&C('Przy następnym rozdaniu podsunę chłopakowi do wglądu same blotki.','prKostek',
  'Przytrzymujesz dwa króle pod kciukiem. Chłopak zagląda ci przez ramię i przecząco kręci głową. Dopiero gdy kładziesz króle na stole, furman zrywa się z ławy. Chłopak umyka na zaplecze, a ty zgarniasz wygraną.',
  {money:300,stake:-100,flags:['prKings']},[3,14],
  'Król czerwienny wyślizguje ci się z palców. Nim zdążysz się odezwać, furman przygarnia pieniądze, a drugi uprzejmie odsuwa od stołu twoje krzesło.',{money:0,stake:-100,flags:['prLost']},'prAfterCards')
]);

S('prAfterCards',0,54,'Przy furmanach',s=>D(
 s.world.events.cardsOver?'Furmani zbierają się do drogi. Jeden z nich wynosi na rękach śpiącego chłopca.':s.flags.prWatched?'Furman tasuje karty pod stołem, tak nisko, że aż musi rozchylić kolana.':'Miejsce po tobie zajmuje człowiek, który dotąd stał za plecami rozdającego.',
 s.letter.place==='table'?'Z tej strony sali dobrze widzisz swój stolik. Spod kałamarza wystaje list od matki.':'Przez sukno sutanny czujesz pod palcami złożony list.'
),s=>[
 go('Wrócę do swojego stolika.','priest'),
 go('Wrócę do pisania listu.','prLetter'),
 billLink(s),
 !s.flags.prWatched&&!s.world.events.cardsOver&&C('Zostanę chwilę, popatrzę na grę.','prAfterCards','Przez całe rozdanie patrzysz na ręce furmana. Dopiero kiedy karty wracają do talii, spostrzegasz, że jego sąsiad przez cały czas patrzył na twoje.',{cost:5,flags:['prWatched']}),
 go('Zbiorę się do wyjścia.','prExit'),roundLink(s)
]);

const roundLink=s=>!s.world.events.cardsOver&&!s.flags.prReported&&go(s.flags.prPlayed?'Wrócę do gry. Sprawdzę, ile jeszcze stawiają.':'Popatrzę, jak grają, bez stawiania pieniędzy.','prRound');
S('prRound',0,44,'Miejsce za plecami',s=>D(
 s.world.events.cardsOver||s.flags.prReported?'Na stole został pusty spodek. Kostek zbiera z podłogi rozsypane karty.':
 'Przy kredensie stoi mężczyzna, któremu co chwila ktoś każe ustąpić miejsca. Ilekroć się przesunie, po chwili jest z powrotem za plecami tego, kto ma najwięcej pieniędzy. Od stołu wołają na niego Kostek.',
 s.flags.prWatch&&s.hidden.prPips?'Kiedy furman bierze kartę, sąsiad odchyla swoją tak daleko, że widać czerwiennego tuza.':null,
 s.flags.prWatch&&s.hidden.prCount?'Po dwóch okrążeniach potrafisz już przewidzieć, kiedy rozdający spasuje. Za każdym razem, gdy ma lichą kartę, najpierw podbija o pół złotego.':null,
 s.flags.prWatch&&s.hidden.prNerves?'Kostek wciąż zerka na chłopca, który przysypia przy ojcu. Gdy mały ziewa, Kostek trąca go butem pod ławą.':null,
 s.flags.prWatch&&s.hidden.prSignal?'W lustrze widzisz, jak Kostek za plecami gracza pokazuje rozdającemu na palcach, ile tamten ma figur.':null
),s=>{
 const f=s.flags,h=s.hidden,bank=400-s.cardNet,options=[toTable,go('Wrócę do listu.','prLetter')];
 if(s.world.events.cardsOver||f.prReported)return options;
 if(!f.prWatch)options.push(ask(s,'prWatch','Przyjrzę się graczom przez dwa rozdania.',D(
  'Przysiadasz na oparciu ławy. Kostek chwyta cię za łokieć, żebyś nie strącił mu szklanki. Za chwilę przestawia ją razem z tobą.'),{cost:8}));
 else{
  noticed(s,'prPips',[4,13]);noticed(s,'prCount',[1,15]);noticed(s,'prNerves',[0,16]);noticed(s,'prSignal',[4,17]);
  if(h.prSignal)options.push(ask(s,'prWarnCards','Szepnę graczowi, żeby spojrzał w lustro.',D(
   'Furman długo studiuje własne odbicie. Wreszcie przesuwa krzesło tak, że przyciska Kostka do kredensu.',[44,'Panie, tu szkło!']),{cost:2,flags:['prReported']}));
  options.push(ask(s,'prAccuse',s.cardNet<0?'Oskarżę Kostka o oszustwo i zażądam zwrotu przegranej.':'Powiem głośno, że Kostek oszukuje.',D(
   h.prSignal?'Wskazujesz na lustro. Zanim Kostek zdąży opuścić rękę, furman łapie go za nadgarstek. Na stole leżą trzy króle, a Kostek wciąż pokazuje trzy palce.':'Kostek zaczyna się tłumaczyć, zanim jeszcze powiesz, co zauważyłeś. Rozdający przeklina pod nosem i zwija grę.',
   s.cardNet<0?'Rozdający odlicza ci tyle, ile zostawiłeś przy stole.':null),
   {cost:4,flags:['prReported'],money:Math.max(0,-s.cardNet),round:true},h.prSignal?null:[0,16],
   D([44,'Niech ksiądz powie, komu zaglądałem.'],'Wszyscy odkładają karty. Nikt się nie przyznaje, że widział cokolwiek.'),{cost:4,flags:['prReported'],relations:{Kulesza:-1}}));
 }
 if(f.prPlayed&&bank>0&&s.log.filter(l=>l.round).length<3){
  function bet(id,label,n,test,win,lose){
   if(f[id]||n>bank||n<=0)return;
   options.push(ask(s,id,label+' Stawka '+zl(n)+'.',D(win,'Zgarniasz ze spodka swoje pieniądze i drugie tyle.'),{cost:10,round:true,money:n},test,D(lose,'Zostawiasz na spodku '+zl(n)+'.'),{cost:10,round:true,money:-n}));
  }
  bet('prBet','Zagram ostrożnie.',30,[1,12],'Czekasz na parę, aż wszyscy inni spasują. Zostaje ci tylko Kostek z waletem.','Kostek dokłada drugiego króla.');
  bet('prRaise','Podbiję.',100,[0,15],'Rozdający odkłada karty koszulkami do góry.','Rozdający wyrównuje. Twoje dwa tuzy to za mało.');
  if(h.prNerves)bet('prBluffCards','Postraszę ich, że ojciec zaraz zabierze małego.',50,[0,11],'Kostek w pośpiechu podsuwa ci pulę.','Ojciec wzrusza ramionami i pokazuje trzy damy.');
  if(h.prCount||h.prPips)bet('prRecall','Wykorzystam to, co udało mi się zapamiętać.',50,[1,10],'Rozdający dokłada pół złotego. Zamiast spasować, pokazujesz mu swoją parę. On ma same blotki.','Zanim zdążysz się wycofać, sąsiad kładzie na stole trzy tuzy.');
  bet('prCheat','Zostawię sobie króla w rękawie.',80,[3,16],'Kiedy dokładasz króla do pary, Kostek przestaje żuć zapałkę.','Kostek przydeptuje kartę, która spadła ci na podłogę.');
  if(h.prSignal)bet('prCollude','Dam Kostkowi znak, żeby tym razem pokazywał karty mnie.',100,[0,16],'W lustrze widzisz jeden palec. Dokładasz do puli złotówkę, a twój przeciwnik pasuje.','Kostek pokazuje dwa palce. Gdy odsłaniasz karty, okazuje się, że przeciwnik ma cztery króle.');
  if(s.money<=bank)bet('prAll','Postawię wszystko, co mam przy sobie.',s.money,[0,17],'W ciszy słyszysz, jak za oknem koń rwie owies z worka. Rozdający pierwszy spuszcza wzrok.','Furman ma o jedno oczko więcej. Kostek pomaga mu liczyć pieniądze.');
 }
 return options.map(c=>c.ok?.round?{...c,roundTime:s.time}:c);
});

const rideNote=r=>'Walek Drozd · Nowogród, przy studni przed stacją, do '+RPG.clock(cartLeaves)+'. Cena '+zl(r.price)+', wpłacono '+zl(r.paid)+', do zapłaty '+zl(r.price-r.paid)+'.';
const fare=s=>s.flags.prDiscount?100:150;
S('prWalek',0,41,'Przy oknie',s=>{
 const f=s.flags,r=s.ride;
 if(s.world.events.walekOut)return 'Koń uderzył kopytem w dyszel. Walek porwał z ławy kożuch i wybiegł na podwórze. Przez okno widzisz, jak we dwóch z parobkiem próbują wyprząc spłoszone zwierzę.';
 if(r?.status==='cancelled')return 'Walek przekreślił twoje nazwisko. W wolnym miejscu na odwrocie kwitu zapisuje teraz, ile worków może jeszcze zabrać z Nowogrodu.';
 if(r)return D(r.paid===r.price?'Walek podkreślił dwa razy słowo „zapłacono”.':'Pod twoim nazwiskiem Walek zostawił na kwitku miejsce na dopisanie pozostałej kwoty.',rideNote(r),r.paid?'Jeśli dziś do 21:30 odwołasz przejazd, dostaniesz z powrotem całą wpłatę. Jutro za niewykorzystane miejsce Walek zatrzyma z niej do 50 gr. Resztę odda przy młynie.':'Zapłacisz przy młynie, jeśli pojedziesz. Do 21:30 możesz uprzedzić Walka, że zmieniasz plany.');
 if(!f.prFare&&(f.prStakes||f.prWatchWalek)&&!s.world.events.cardsOver)return 'Gracze już zbierają karty do nowego rozdania. Furman przy oknie odsuwa swoją piątkę na bok, żeby cię lepiej słyszeć.';
 if(!f.prFare)return D(
  s.world.events.cardsOver?'Odkąd schowali karty, na stole pod oknem przybyło miejsca. Furman w rudych wąsach rozłożył na nim plik kwitów i przycisnął je szklanką.':
  f.prPlayed||f.prRoads?'Furman w rudych wąsach przesuwa się na ławie, żebyś mógł usiąść obok niego.':
  'Pod oknem dwaj furmani spierają się, czy wolno zaglądać w karty człowiekowi, który wyszedł za potrzebą. Właściciel kart wraca w samą porę, żeby usłyszeć, jak obaj zgodnie zapewniają, że nikomu by to nawet przez myśl nie przeszło.',
  !s.world.events.cardsOver&&!f.prPlayed&&!f.prRoads?[41,'Siada ksiądz?']:null);
 return D(f.prPapers?'Walek chowa poprawiony rachunek pod podszewkę kapelusza.':
  'Na kwicie przewozowym, tuż nad dużą plamą po herbacie, czytasz nazwisko furmana. Walek Drozd ma jutro dostarczyć żyto do młyna w Wilczych Dołach.',
  !f.prDiscount&&s.hidden.prSums?'Walek po raz trzeci dodaje ołówkiem liczby na marginesie. Za każdym razem liczy i te dwa worki, przy których ktoś dopisał drobnym pismem „zwrócono”.':null,
  'Za miejsce obok siebie chce '+zl(fare(s))+'. Będzie czekał przy studni przed stacją w Nowogrodzie do '+RPG.clock(cartLeaves)+'. Dziś do wpół do dziesiątej możesz odwołać kurs i odebrać całą wpłatę. Jutro, jeśli nie pojedziesz, z wpłaty zatrzyma najwyżej 50 gr. Resztę odda przy młynie.');
},s=>{
 const f=s.flags,r=s.ride,price=r?.price??fare(s),paid=r?.paid??0;
 const options=[],back=go('Wrócę do swojego stolika.','priest');
 if(s.world.events.walekOut)return [back];
 function talk(topic,label,cost,lines,extra={},test,fail){
  if(f[topic])return;
  const effect={cost,account:'Walek',facts:[{who:['priest','Walek'],fact:topic,source:'prWalek'}]};
  const c=ask(s,topic,label,D(...lines),{...effect,...extra},test,fail&&D(...fail),effect);
  if(s.time+cost>walekLeaves)c.locked='Walek musi iść do koni o 21:30.';
  options.push(c);
 }
 if(!f.prFare)talk('prFare','„Zabrałby mnie pan jutro z Nowogrodu do Wilczych Dołów?”',5,[
  [41,'A czym się ksiądz do Nowogrodu dostanie?'],['ja','Poranną kolejką z Łomży.'],
  [41,'To dobrze. Nim ksiądz wsiądzie, ja już z żytem będę za miastem. Do młyna księdza podrzucę za półtora złotego.'],
  'Na odwrocie kwitu furman rysuje ci, którędy wyjść ze stacji prosto na studnię.',
  [41,'Tu stanę. Dziesięć po siódmej muszę ruszyć, bo mi w młynie kolejka przepadnie. A rzeczy ksiądz ma dużo?']]);
 if(f.prFare&&!r)talk('prLuggage','„Jedną walizkę. Zmieści się?”',1,[
  [41,'Między workami. Tylko niech ją ksiądz sznurkiem przewiąże.'],
  ['ja','A po co? Ma przecież dwa zamki.'],
  [41,'Tego lata wiozłem rejenta. Też miała dwa. Ostatnią koszulę tośmy z tarniny zdejmowali.']]);
 if(!s.world.events.cardsOver&&!f.prPlayed){
  talk('prStakes','„A po ile panowie gracie?”',1,[[41,'Po złotówce. Tylko niech ksiądz dobrze pilnuje kart, jakby przyszło wyjść na chwilę.']]);
  talk('prWatchWalek','Odwrócę krzesło i popatrzę na grę.',5,['Przez całe rozdanie rudy furman siedzi z kartami przy samej piersi. Dopiero gdy zbiera pieniądze, widzisz, że pod stołem sąsiad próbuje nogą przysunąć sobie spodek.']);
 }
 talk('prRoads',f.prFare?'„A gdybym poszedł ze stacji piechotą, jak trafię?”':'„Jak ze stacji w Nowogrodzie trafić na plebanię w Wilczych Dołach?”',3,[
  [41,'Przy studni w prawo, a za ostatnim domem na gościniec. Jak ksiądz będzie widział te dwie wielkie lufy nad lasem, to już można o plebanię pytać.'],
  ['ja','Daleko to?'],[41,'Jak ksiądz będzie niósł walizkę, to ze dwie godziny. Ja w godzinę objadę.']]);
 if(f.prFare&&!r&&!f.prDiscount){
  talk('prHaggle','„A za złotówkę? Przecież i tak pan tam jedzie.”',5,[
   [41,'Toteż za konia księdzu nie liczę.'], 'Walek podsuwa ci kwit i przykłada ołówek do papieru.',
   [41,'No, niech już będzie złotówka. Jak zapisać?']],{flags:['prDiscount']},[0,14],[
   [41,'Ja jadę do młyna. Żeby księdza spod stacji zabrać, trzeba mi przez całe miasto kołować. Półtora.']]);
  if(noticed(s,'prSums',[4,14]))talk('prPapers','„Pan tu dwa worki policzył, a przecież je zwrócili. Mogę zerknąć?”',20,[
   [41,'A niech ksiądz zobaczy. Z młyna mi już raz taki kwit odesłali.'],
   'Walek przynosi z wozu drugi plik papierów. Odnajdujesz pokwitowanie zwrotu i przepisujesz mu cały rachunek, zanim zdąży pomieszać kartki po raz drugi.',
   [41,'Teraz mi się zgadza. Wie ksiądz co? Za tę fatygę policzę księdzu za drogę tylko złotówkę.']],{flags:['prDiscount'],relations:{Walek:1}});
  talk('prRank','„Tyle pan bierze od własnego księdza? Proboszcz się zdziwi.”',2,[
   'Walek uważnie składa kwit wzdłuż zagięcia.',[41,'To niech się ksiądz proboszcz nie dziwi. Złotówkę. Tylko proszę jutro być na czas.']],{flags:['prDiscount'],relations:{Walek:-1}});
 }
 function book(topic,label,amount,line){
  talk(topic,label,1,[r?'Walek dopisuje wpłatę na obu połówkach kwitu.':
   'Podajesz nazwisko. Walek zapisuje je dwa razy, przedziera kartkę wzdłuż złożenia i oddaje ci połowę z rysunkiem studni.',[41,line]],
   {money:-amount,add:['Kwit Walka'],ride:{price,paid:paid+amount,status:'booked'}});
 }
 if(f.prFare&&!r){
  book('prAdvance','Zostawię 50 gr zaliczki. Resztę zapłacę we wsi.',50,'Tylko niech ksiądz nie idzie na rynek. Tam druga studnia.');
  book('prCredit','Umówię się na przejazd z zapłatą we wsi.',0,'Dobrze. Przy młynie się policzymy.');
 }
 if(f.prFare&&(!r||r.status==='booked')&&paid<price)
  book('prPrepay',paid?'Dopłacę '+zl(price-paid)+' do zaliczki.':'Zapłacę z góry '+zl(price)+'.',price-paid,'Kwit niech ksiądz ma przy sobie. Rano człowiek nie każdego po ciemku pozna.');
 if(r?.status==='booked')talk('prCancel','Odwołam przejazd.'+(paid?' Odbiorę '+zl(paid)+'.':''),1,[
  [41,'Dobrze, że ksiądz mówi. Jeszcze mi się dwa worki na przód zmieszczą.'],
  paid?'Walek odlicza ci '+zl(paid)+' i zabiera obie połowy kwitu.':'Oddajesz mu swoją połowę kwitu.'],{money:paid,remove:['Kwit Walka'],ride:{price,paid:0,status:'cancelled'}});
 return [...options,back];
});

const lastAtCounter=s=>s.log.length>s.counterStart?s.log.at(-1).topic:null;
function counterText(s){
 const e=s.world.events,f=s.flags,last=lastAtCounter(s);
 const firstLook=!last||last==='prHours';
 if(e.bills)return 'Kulesza zabiera spod kasy plik rachunków i rusza między stoły. Przy kontuarze zostajesz sam.';
 if(!e.sewerynIn)return D(
  f.prHours?'Kulesza podkłada złożoną w czworo gazetę pod krótszą nogę stołka. Siada ostrożnie, po czym całym ciężarem przechyla się raz w lewo, raz w prawo.':
  'Kulesza podsuwa ci wczorajszą gazetę, otwartą na ostatniej stronie. Za czasów seminarium przychodziłeś tu po wykładach, żeby zobaczyć, czy kto nie szuka korepetytora. Gospodarz do dziś zakreśla dla ciebie ogłoszenia.',
  f.prPaid?'Na wystającym z kieszeni kwitku widać jeszcze świeży podpis gospodarza.':null
 );
 if(!e.sewerynOut&&(f.prDiscDeal||f.prWrap))return f.prDiscDeal?'Seweryn schował pieniądze pod podszewkę czapki. Kiedy zabierasz z kontuaru paczkę, w drewnie zostaje ciemne kółko.':'Seweryn włożył pakunek do kieszeni. Przy każdym kroku ciężar uderza go w kolano.';
 if(!e.sewerynOut)return D(
  f.prRefused?'Seweryn odsunął się o pół kroku. W szybie kredensu widzisz, że wciąż nadstawia ucha.':
  f.prListen?'Z mokrego końca sznurka kapie na podłogę herbata. Seweryn trzyma paczkę z daleka od kożucha.':
  f.prSource||f.prMark?'Seweryn nawija sznurek na dwa palce. Kulesza czeka, aż wreszcie zawiąże paczkę.':
  'Kulesza próbuje przewiązać sznurkiem paczkę, którą rozpakował przed nim mężczyzna w kolejarskiej czapce. Ilekroć ma już przeciągnąć jeden koniec pod drugim, tamten wsuwa między nie palec.',
  firstLook?'Między rozchylonymi brzegami gazety widać metalowy krążek wielkości spodka. Na obwodzie ma dwa rzędy drobnych otworków.':null,
  firstLook&&s.hidden.prSmudge&&!f.prMark?'Na kciuku, którym gospodarz przytrzymywał gazetę, została czarna smuga. Kulesza pociera ją rogiem fartucha. Skóra wokół już poczerwieniała, a smuga ani trochę nie zbladła.':null
 );
 if(last==='prSteps')return 'Ktoś od drzwi woła o piwo. Tym razem Kulesza słyszy dopiero za drugim razem.';
 if(last==='prPain')return 'Kulesza obraca szklankę w ścierce. Z góry dobiega szuranie krzeseł i na chwilę obaj podnosicie głowy.';
 if(last==='prOld')return 'Kulesza nasłuchuje przez chwilę, ale przy sąsiednim stole nikt nie przerwał rozmowy.';
 if(last==='prHand'&&!e.piano)return 'Kulesza zawija kciuk w chustkę. Miseczkę z solą przesuwa na drugi koniec kontuaru.';
 if(!e.piano&&!f.prSalt&&!f.prOld)return 'Na kontuarze zostało kilka strzępów mokrej gazety. Kulesza zeskrobuje je grzbietem noża, po czym nabiera z miseczki garść soli i wciera ją w drewno.';
 if(!e.piano)return 'Gospodarz spłukuje ręce nad wiadrem. Na dnie miseczki zostało ledwie parę ziaren soli.';
 return e.kitchenClosed?'Michalina zaniosła już do kuchni ostatnie talerze. Kulesza przesypuje drobne z kasy do parcianego woreczka.':
  'Przy kontuarze zrobiło się luźniej, odkąd na piętrze zaczęli grać. Kulesza zbiera z blatu puste szklanki.';
}

S('prCounter',0,39,'Przy kontuarze',counterText,s=>{
 const e=s.world.events,f=s.flags,live=e.sewerynIn&&!e.sewerynOut;
 const knows=fact=>RPG.knows(s,'priest',fact);
 const observe=fact=>RPG.remember(s,{fact,who:['priest'],source:s.node});
 if(live){
  observe('disc');
  if(noticed(s,'prSmudge',[4,15]))observe('smudge');
 }
 if(e.sewerynOut&&!e.piano)observe('salt');
 const choices=[];
 function talk(topic,label,cost,fact,...lines){
  if(f[topic])return;
  const who=live?['priest','Kulesza','Seweryn']:['priest','Kulesza'];
  const facts=[{who,fact,source:s.node}],end=s.time+cost;
  if(topic==='prOld')facts.push({who,fact:'firstDisc',source:s.node});
  const delayDeparture=live&&end>=sellerLeaves;
  if(delayDeparture){
   lines.push('Seweryn dopiero teraz zaciąga węzeł na paczce. Zanim wyjdzie, poprawia jeszcze czapkę przed lustrem w sieni.');
   facts.push({who:['priest'],fact:'sewerynOut',source:s.node});
  }else if(!e.sewerynIn&&end>=sellerArrives){
   lines.push('Nim zdążysz odpowiedzieć, tuż obok twojego łokcia ląduje ciężkie zawiniątko. Człowiek w kożuchu pochyla się nad ladą.',[40,'No, Franciszek. Zgadnij, co ci mam.']);
   facts.push({who:['priest'],fact:'sewerynIn',source:s.node});
  }
  choices.push(ask(s,topic,label,D(...lines),{cost,facts,delayDeparture}));
 }
 if(!e.bills){
  if(!live&&!e.kitchenClosed)talk('prHours','„Panie Franciszku, o której pan jutro otwiera?”',2,'innHours',
   [39,'O siódmej. A na którą księdzu trzeba?'],
   ['ja','O szóstej mam kolejkę. Myślałem, że jeszcze u pana zjem przed drogą.'],
   [39,'A widzi ksiądz. Tylem się naprosił, żeby choć raz ksiądz przyszedł na czas, póki zupa gorąca. A teraz mi się ksiądz o godzinę za wcześnie wybiera.']);
  if(live&&!f.prDiscDeal&&!f.prWrap){
   talk('prListen','Przysłucham się, o co się targują.',1,'firstDisc',
    [40,'Franciszek, dajże mi powiedzieć, ile ja za to chcę.'],
    [39,'A choćbyś mi jeszcze dołożył.'],
    [40,'Tyś mnie sam prosił, żebym ci drugi taki przywiózł!'],
    'Kulesza puszcza sznurek. Jeden koniec wpada do szklanki z niedopitą herbatą.');
   talk('prSource','„A skąd pan to ma?”',5,'discOrigin',
    [40,'Spod nasypu, za moją budką.'],
    [39,'Za czyją?'],
    [40,'Dwadzieścia trzy lata żem na tym przejeździe wysiedział. Jak cię tam ze dwa razy deszcz złapał, toś wiedział, do kogo zapukać.'],
    'Seweryn odwraca krążek. W otworkach od spodu tkwią jeszcze źdźbła zeschłej trawy.',
    ['ja','To z tej machiny, co leży przy torach?'],
    [40,'A widzi ksiądz, z okna wagonu wygląda, że leży. Niech ksiądz kiedy zejdzie na dół. Pod brzuchem jej można przejść w kapeluszu.']);
   talk('prRefused','„Panie Franciszku, czemu pan tego nie chce?”',2,'counterRefusal',
    [39,'A księdzu co, też się spodobało?'],
    'Seweryn przysuwa ci gazetę razem z całą zawartością. Kulesza kładzie na niej dłoń.',
    [39,'Seweryn, ty księdza w to nie mieszaj.'],
    'Gdy próbujesz powtórzyć pytanie, gospodarz zerka na gościa i ledwie dostrzegalnie kręci głową.');
   talk('prInspect','Poproszę, żeby pokazał mi spód krążka.',2,'discFace',
    'Seweryn podważa brzeg nożem. Od spodu w każdym otworku tkwi zielona kropla szkła. Tylko jedna z nich, tuż przy wyszczerbieniu, rzuca na gazetę cień w stronę lampy.',
    [40,'Do papierów jak znalazł. Dwa złote i ksiądz bierze.']);
   if(f.prInspect){
    for(const buy of [true,false]){
     const topic=buy?'prDiscDeal':'prWrap',delayDeparture=s.time+2>=sellerLeaves;
     choices.push(ask(s,topic,buy?'Zapłacę dwa złote. Niech mi pan to zawinie.':'Pomogę zawinąć krążek i oddam go sprzedawcy.',D(
      'Kulesza podsuwa wam drugą gazetę. Na pierwszej spod warstwy druku przebijają już dwa rzędy czarnych kropek.',
      buy?'Wyjmujesz dwa złote. Żeby ci wydać paczkę, Seweryn każe ci najpierw rozłożyć chustkę.':'Przytrzymujesz koniec sznurka, a Seweryn zaciska na nim węzeł i chowa paczkę do kieszeni.',
      delayDeparture?'Kiedy zegar wybija trzy kwadranse, Seweryn wychodzi, a Kulesza sięga po sól.':null
     ),{cost:2,delayDeparture,money:buy?-200:0,account:'Seweryn',add:buy?['Krążek Seweryna']:[],
      facts:[{who:['priest','Seweryn','Kulesza'],fact:topic,source:s.node}]}));
    }
   }
  }
  if(live&&knows('smudge')&&!f.prDiscDeal&&!f.prWrap)talk('prMark','„Panie Franciszku, co pan ma na kciuku?”',1,'askedSmudge',
   [39,'Atrament.'],
   'Kulesza chowa rękę do kieszeni. Seweryn ogląda własne palce, po czym starannie wyciera je o poły kożucha.',
   [40,'Ja tam mam czyste.']);
  if(e.sewerynOut){
   if(knows('smudge'))talk('prHand',f.prMark?'„Ten atrament na kciuku to z gazety czy z krążka?”':'„Udało się panu zmyć tę czarną kreskę z kciuka?”',2,'stainedThumb',
    [39,f.prMark?'A co miałem przy nim powiedzieć?':'Gdzie tam. Niech ksiądz popatrzy.'],
    'Kulesza wystawia kciuk pod światło. Dopiero z bliska widzisz, że czarna kreska biegnie dalej, pod paznokciem.',
    [39,'Ostatnim razem cały paznokieć mi zlazł.']);
   if(knows('salt')||knows('sewerynOut'))talk('prSalt',e.piano||f.prOld?'„Po co pan wcześniej tarł ladę solą?”':'„A po co panu ta sól?”',2,'firstDisc',
    [39,e.piano||f.prOld?'A nie pobrudził się ksiądz wtedy?':'Niech ksiądz lepiej zdejmie łokieć. Tu jeszcze nie wytarłem.'],
    'Gospodarz przygląda się twojemu rękawowi, jakby szukał na nim plamy.',
    !knows('firstDisc')?[39,knows('disc')?'Miałem już jeden taki krążek. Przycisnąłem nim rachunki na biurku.':
     'Znajomy kolejarz przyniósł mi dzisiaj taki metalowy krążek do przyciskania papierów. Już mi kiedyś jeden dał.']:null,
    [39,'Po pierwszym krążku do dziś mam na biurku czarne kółko. Żona powiada, że trzeba było od razu potrzeć solą. No to trę.']);
   if(knows('disc')||knows('firstDisc')||knows('sewerynIn'))talk('prOld',
    knows('firstDisc')?(f.prRefused?'„Teraz już jesteśmy sami. Co pan zrobił z pierwszym krążkiem?”':'„A co pan zrobił z tym pierwszym krążkiem?”'):
    f.prRefused?'„Teraz już jesteśmy sami. Czemu pan nie chciał tego krążka?”':'„Czego chciał od pana ten w kożuchu?”',3,'discRiver',
    !knows('firstDisc')?[39,knows('disc')?'Miałem już jeden taki krążek. A ilem się namęczył, żeby się go pozbyć!':
     'Chciał mi sprzedać taki metalowy krążek do przyciskania papierów. Raz już mnie na to namówił.']:null,
    !knows('firstDisc')?['ja','Co pan z nim zrobił?']:null,
    f.prRefused?'Kulesza wychyla się zza kontuaru, żeby zajrzeć do sieni. Dopiero gdy chowa głowę z powrotem, pochyla się ku tobie.':
    'Kulesza przez chwilę obraca w palcach ołówek. Kiedy już masz odejść, odzywa się tak cicho, że musisz się nachylić.',
    [39,'Do Narwi wrzuciłem. Z mostu.']);
   if(f.prOld)talk('prPain','„Po co pan aż nad rzekę nosił ten krążek?”',3,'headaches',
    [39,'Bo ze śmietnika mi go dzieci przyniosły z powrotem.'],
    'Na to wspomnienie Kulesza się uśmiecha.',
    [39,'Jeszcze im musiałem dać po cukierku za uczciwość.'],
    ['ja','A czym panu tak zawinił?'],
    [39,'Od Wielkanocy dzień w dzień głowa mnie bolała. Jakbym miał tu gwóźdź wbity, za okiem. Żona mi kazała to paskudztwo z domu wynieść.'],
    ['ja','I pomogło?'],
    [39,'Mnie tak.']);
   if(f.prPain)talk('prSteps',lastAtCounter(s)==='prPain'?'„A żonie?”':'„Mówił pan, że bez krążka panu się poprawiło. A jak się czuje żona?”',2,'footsteps',
    [39,'Dalej po nocach nie śpi. Budzi mnie i każe słuchać, jak tam na górze ktoś chodzi.'],
    e.piano?'Nad wami ktoś z całej siły przytupuje do taktu. Kulesza czeka, aż przebrzmią oklaski.':
    'Gospodarz wskazuje ołówkiem sufit nad kredensem.',
    [39,'Ja wiem, co ksiądz powie. Ale w poniedziałek sam zamykałem salę. We wtorek rano klucz jeszcze miałem w spodniach.'],
    ['ja','A pan słyszał?'],
    [39,'Nim mnie dobudzi, to już cicho.']);
  }
 }
 return [...choices,billLink(s),go('Wrócę do stolika.','priest'),go('Zbiorę się do wyjścia.','prExit'),!live&&mealLink(s),!live&&paperLink(s)];
});

S('prBill',0,8,'Rachunek za obiad',s=>D(
 s.debts.kulesza?
  'Za obiad Kulesza policzył ci '+zl(s.debts.kulesza)+'. Herbatę dopisał osobno, ale potem ją skreślił. Widać przypomniał sobie, że choć dwa razy o nią prosiłeś, nikt ci jej nie przyniósł.':
  'Pod sumą widnieje „Zapłacono”. Gospodarz podpisał się tak szeroko, że ostatnie dwie litery nazwiska zawinął pod spód.',
 s.debts.kulesza>s.money?(s.money?'Do pełnej sumy brakuje ci '+zl(s.debts.kulesza-s.money)+'. ':
  'W przegródce na drobne nie masz już ani grosza. ')+letterBalance(s):null,
 s.world.events.innClosed?'Kulesza trzyma już w ręku klucz od sieni.':null
),s=>[
 s.debts.kulesza>0&&C('Zapłacę Kuleszy '+zl(s.debts.kulesza)+'.','prBill',
  s.flags.prKey?'Kulesza chowa pieniądze do kasy. Zanim podpisze ci kwitek, obraca w twoją stronę zeszyt, żebyś sam widział, jak skreśla należność.':
  'Kulesza zgarnia drobne z twojej dłoni. Kiedy przychodzi do pokwitowania, musisz mu przytrzymać papier, bo na wilgotnym blacie skręca się w trąbkę.',
  {cost:1,money:-s.debts.kulesza,debt:-s.debts.kulesza,creditor:'kulesza',flags:['prPaid']}),
 s.debts.kulesza>s.money&&takeFromReserve(s),
 counterLink(s),
 !s.world.events.innClosed&&go('Wrócę do stolika.','priest'),
 !s.world.events.innClosed&&go('Wrócę do pisania listu.','prLetter'),
 go('Zbiorę się do wyjścia.','prExit')
]);

function leaveForRoom(s,take){
 const debt=s.debts.kulesza,table=s.letter.place==='table';
 const label=(table?(take?'Zabiorę list':'Zostawię list na stole')+' i pójdę na stancję.':'Pójdę na stancję.')+
  (debt?' Za obiad zostanę winien.':'');
 return C(label,'prRoom',D(
  debt&&!s.flags.prKey?'Kulesza otwiera zeszyt na literze L. Obok twojego nazwiska dopisuje ołówkiem „Wilcze Doły”.':null,
  s.flags.prKey?(s.world.events.innClosed?'Za stajnią skręcasz w swoją uliczkę. Po ciemku musisz wymacać dziurkę od klucza.':'Wracasz przez rynek. Tym razem sam otwierasz sobie furtkę.'):
  s.time>=RPG.at(14,21)?'Na stancji musisz dwa razy zastukać w okno. Bronisława podaje ci klucz przez lufcik.':
  'Kiedy dochodzisz do bramy, Bronisława akurat ściąga z parapetu pierzynę. Przytrzymujesz jej okno, a ona wolną ręką podaje ci klucz.'
 ),{place:take?'pocket':'table',cost:10,flags:['prKey']});
}
S('prExit',0,53,'Przed wyjściem',s=>D(
 certificateNote(s),
 s.letter.destroyed||s.letter.sealed?letterText(s):s.letter.place==='table'?'Zanim sięgniesz po płaszcz, spoglądasz na dwie kartki pod kałamarzem.':'Obie kartki masz już w kieszeni sutanny.',
 letterBalance(s),
 billNote(s),
 s.letter.place==='table'?(canReturn(s,20)?
  'Kulesza zamyka o jedenastej. Ze stancji masz tu dziesięć minut drogi.':
  'Jeśli zostawisz tu list, nie zdążysz już po niego wrócić przed odjazdem kolejki.'):null,
 'W wewnętrznej kieszeni płaszcza masz kupiony rano bilet do Nowogrodu. Kolejka odchodzi o szóstej.',
 s.world.events.innClosed?'Od ulicy drzwi są już zamknięte. Kulesza wskazuje ci przejście przez podwórze.':'Przez szyby w drzwiach widać po drugiej stronie rynku oświetlone okno kuchni Bronisławy.'
),s=>[
 leaveForRoom(s,true),
 billLink(s),
 s.letter.place==='table'&&leaveForRoom(s,false),
 s.time<RPG.at(15,1)&&C('Poproszę o nocleg na ławie przy piecu za 40 gr. Rano wrócę po walizkę.','prLodging',D(
  [39,'A kto mnie rano obudzi, żebym ja księdza obudził?'],
  'Kulesza zbiera drobne z twojej dłoni i pokazuje na okienko nad zlewem.',
  [39,'Piekarz tam o piątej zastuka. Niech mu ksiądz tylko nie otwiera, bo on mi tu jeszcze pół piekarni rozładuje.'],
  s.letter.place==='table'?'Zabierasz ze stołu korespondencję i chowasz ją w płaszczu.':null),{money:-40,cost:5,place:'pocket',flags:['prLodged'],account:'Nocleg'}),
 !s.world.events.innClosed&&go('Jeszcze zostanę w gospodzie.','priest')
]);
S('prLodging',0,39,'Ława przy piecu',s=>D(
 'Żeby się zmieścić na ławie, musisz przełożyć nogi przez poręcz. Próbujesz podłożyć pod głowę zwinięty płaszcz, ale wtedy jedno kolano opiera się o gorące kafle.',
 s.world.events.piano&&!s.world.events.partyOver?'Pod sufitem kołysze się lampa. Na piętrze wciąż tańczą.':null
),s=>[
 C('Położę się. Piekarz obudzi mnie o piątej.','prRoom',D(
  'Budzi cię nie pukanie, tylko zapach. Piekarz wciska ci przez okienko ciepłą bułkę i daje ręką znać, żebyś otworzył. Kiedy pokazujesz mu przez szybę rygiel, ze śmiechem zabiera kosz.',
  'Wychodzisz przez podwórze. Na stancji Bronisława już odsuwa zasuwę.'),{cost:RPG.at(15,5,10)-s.time,sleep:true,flags:['prBaker'],add:['Bułka']}),
 C('Przeczekam noc przy piecu.','prRoom','Kiedy piekarz puka w szybę, ręce masz ciepłe, ale głowa ciąży ci jak po całej butelce. Przez podwórze wracasz na stancję.',{cost:RPG.at(15,5,10)-s.time,flags:['prAwake']})
]);
S('prRoom',0,8,'Na stancji',s=>D(
 'Pod drzwiami stoi spakowana walizka. Na poduszce Bronisława położyła twój budzik. O szóstej odchodzi kolejka do Nowogrodu.',
 s.letter.place==='table'?'Korespondencja została pod kałamarzem w gospodzie.':'Zanim odwiesisz sutannę, zaglądasz do listu.\n\n'+letterText(s),
 !s.flags.prSleeve&&s.time<RPG.at(14,22,30)?'Bronisława odgryza nitkę i pokazuje ci na własnym nadgarstku, ile jeszcze trzeba podwinąć rękaw sutanny.':null,
 letterBalance(s),billNote(s),
 (s.debts.kulesza||s.letter.place==='table')&&!canReturn(s)?'Do gospody już nie zdążysz. Kulesza o jedenastej zamyka drzwi od rynku.':null
),s=>[
 s.time>=RPG.at(15,5)?C('Wezmę walizkę i zajrzę do gospodyni.','prInn','Bronisława właśnie zamyka koszyk. Robi ci miejsce na ławie.',{cost:1}):
 C('Nastawię budzik na kwadrans po piątej i położę się spać.','prInn','Ze snu wyrywa cię łomotanie w ścianę. Dopiero po chwili słyszysz też własny budzik.',{cost:sceneTime.prInn-s.time,sleep:true}),
 s.letter.place==='pocket'&&go('Usiądę jeszcze nad listem.','prLetter'),
 s.letter.place==='table'&&s.time<sceneTime.prInn&&takeFromReserve(s),
 canReturn(s)&&C(s.letter.place==='table'?'Wrócę do gospody po list.':'Wrócę do gospody.','priest',
  'Zamykasz pokój na klucz i ruszasz na przełaj przez rynek. Kiedy otwierasz drzwi gospody, Kulesza podnosi głowę znad kontuaru.',{cost:10,flags:['prKey']}),
 s.time<RPG.at(15,5)&&C('Będę czuwać do rana.','prInn','Nad ranem słyszysz, jak gospodyni w kuchni roznieca ogień. Wstajesz z fotela, żeby rozprostować nogi.',{cost:sceneTime.prInn-s.time,flags:['prAwake']}),
 !s.flags.prSleeve&&s.time<RPG.at(14,22,30)&&ask(s,'prSleeve','Podam Bronisławie rękę do przymiarki.',D(
  'Ledwo gospodyni bierze mankiet między palce, cofa dłoń. Z fałdy czarnego sukna wystaje łepek szpilki.',
  [43,'A ja po tamtej przymiarce na kolanach całą podłogę przeszłam.'],
  'Kiedy oddaje ci sutannę, przezornie wygładzasz dłonią także drugi rękaw.'),{cost:15,relations:{Bronisława:1}}),
 !s.flags.prLodged&&s.time<RPG.at(15,4)&&C('Zaryzykuję. Położę się bez nastawiania budzika.','prInn','Otwierasz oczy, kiedy Bronisława zdejmuje z parapetu ostygłą herbatę. Przez otwarte okno słyszysz gwizd kolejki.',{cost:RPG.at(15,6,5)-s.time,sleep:true,flags:['prOverslept']})
]);

S('prKostek',0,44,'Za kuchennymi drzwiami',D(
 'Zaplecze pachnie mokrym drewnem i obierkami. Młody człowiek spod kredensu stoi przy pompie. Jedną ręką naciska żerdź, drugą trzyma pod strumieniem chustkę. Kiedy przykłada ją do wargi, woda ścieka mu za kołnierz.',
 [44,'Niech ksiądz chociaż drzwi przymknie.']
),s=>[
 C('Oddam mu wygrane dwa złote.','priest',D(
  'Chłopak ogląda monetę, zanim schowa ją pod język. Z izby ktoś woła Kostka. Kiedy odpowiada, pieniądz wypada mu wprost do cebrzyka.',
  [44,'A niech to. Niech ksiądz przytrzyma, bo mi się rękaw zamoczy.']),{money:-200,account:'Kostek'}),
 C('Wrócę do sali z pieniędzmi.','priest','Przymykasz za sobą drzwi. Zanim siądziesz pod lampą, furmani zdążyli już zmienić temat.',{cost:1}),
 !s.flags.prSignals&&ask(s,'prSignals','„Co ci za to obiecali?”',D(
  [44,'Skreślić sześć złotych. A teraz jeszcze mam oddać za księdza.'],
  'Wyjmuje spod czapki kartonik. Po jednej stronie jest reklama mydła, po drugiej nazwisko „Konstanty” i siedem kresek. Ósmą ktoś postawił w poprzek.'),{cost:3}),
 s.flags.prSignals&&C('Zawołam Kuleszę. Niech usłyszy, jak tu grają.','priest',D(
  'Kulesza słucha do końca. Nim jeszcze zdążysz pokazać mu kartonik, gospodarz każe Kostkowi przynieść z sieni wszystkie talie.',
  [39,'A ja sobie wczoraj dałem wmówić, że to od herbaty te znaki.']),{cost:5,flags:['prReported'],relations:{Kulesza:1}})
]);

// Zachowane dla rozpoczętych zapisów sprzed przeniesienia spotkania na piętro.
S('prBackRoom',0,77,'Za kuchnią',s=>D(
 'W bramie wybucha awantura. Zanim gospodarz rozdzieli furmanów, przechodzisz przez sień na zaplecze. Chłopak, który zaglądał ci w karty, siedzi na schodku z mokrą ścierką przy ustach.',
 'Odchyla wargę. Na przednim zębie ma krew.',
 [77,'Niech ksiądz choć za ząb odda.']
),s=>[
 C('Oddam mu wygraną. „Daj no, pokaż, który”.','priest',D(
  'Ząb, jak się okazuje, cały. Zanim wrócisz do sali, chłopak prosi, żebyś przytrzymał mu lusterko. Kiedy próbuje się w nim uśmiechnąć, warga znów pęka.'
 ),{money:-200,account:'Chłopak za kuchnią'}),
 C('„To cię na drugi raz oduczy”. Wrócę do stolika.','priest',
  'Chłopak wyżyma ścierkę nad pomyjami. Kiedy zamykasz za sobą drzwi, słyszysz jeszcze, jak woła kucharkę, żeby mu przyniosła zimnej wody.'),
 buyDrink(s,0),
 s.debts.kulesza>0&&buyDrink(s,s.debts.kulesza)
]);

function buyDrink(s,bill){
 const take=s.letter.place==='table'?'Zabiorę list ze stolika. ':'';
 const order=bill?'Zapłacę za obiad i pół kwarty.':'Kupię pół kwarty.'+(s.debts.kulesza?' Za obiad zostanę winien.':'');
 return C(take+order+' „A ciebie skąd wzięli do tej roboty?” · '+zl(60+bill),'prDebt',D(
  bill?'Kulesza wciska ci do ręki pokwitowanie, a butelkę podaje przez okienko wprost do kuchni.':null,
  [77,'Sami przyszli. Przyjechałem dziś rano i głupi położyłem bilet przy pieniądzach.'],
  'Wyciąga z kieszeni bilet do Warszawy. Na odwrocie, w dwóch kolumnach, czyjąś ręką zapisane są jego przegrane.',
  [77,'Mieli mi za to patrzenie w karty darować sześć złotych. Teraz jeszcze chcą, żebym im oddał, co ksiądz wygrał.'],
  ['ja','A jakbym ja przegrał?'],
  [77,'To miałem księdzu zaproponować, żeby ksiądz jeszcze pograł.']
 ),{money:-60-bill,place:'pocket',account:'Szynk',debt:-bill,creditor:'kulesza',cost:bill?11:10,flags:bill?['prPaid']:[]});
}

S('prDebt',0,77,'Na kredyt',D(
 'Dajesz mu potrzymać butelkę, a sam zaglądasz za firankę. Jeden z furmanów, ten w baranicy, owinął lejcami kołek przy bramie i zapala fajkę. Znasz go. Wczoraj woził twoje kufry z seminarium na stancję.',
 [77,'Przecież księdza nie uderzy. Niech ksiądz idzie.'],
 'Próbuje odgryźć kawałek chleba. Po pierwszym kęsie daje za wygraną i moczy skórkę w twojej szklance.'
),[
 C('Załatwię mu nocleg u swojej gospodyni. Wyjdziemy przez sad.','prRoom',
  'Przez płot musisz go podsadzić. Po drugiej stronie podaje ci rękę. Na noc prosisz dla niego o siennik przy piecu.',{self:'Chłopakowi z gospody znalazłeś nocleg. O świcie ruszył dalej.'}),
 C('Pójdę do furmana. Powiem, że jego dłużnik jest u mnie na służbie.','prLastRound',D(
  'Furman długo poprawia fajkę w zębach. Wreszcie pyta, czy gdyby za tydzień podjechał na plebanię, mógłby odebrać należność z pierwszej pensji parobka. Dajesz mu na to słowo.',
  'W kuchni twój nowy parobek rozlał już wódkę do dwóch szklanek po herbacie.',
  [77,'Wacław Radecki. A przydałby się księdzu taki, co na organach gra?'],
  ['ja','Zależy, jak gra.'],
  [77,'W seminarium graliśmy we dwóch. Kolega ciągnął miechy, a ja się modliłem, żeby nie przestał w połowie.'],
  'Z ulicy dobiega stukot oddalających się kół. Dopiero teraz Wacław wypija swoją wódkę.'
 ),{flags:['prSurety']},[0,16],D(
  'Furman prosi, żebyś w takim razie odliczył mu z góry za tydzień. Kiedy wracasz do kuchni po chłopaka, zastajesz otwarte okno i butelkę na parapecie.'
 ),{},'priest')
]);

S('prLastRound',0,77,'Ostatnia kolejka',D(
 'Na spodku pod butelką rozeszła się mokra plama. Wacław zsuwa spodek na bok, żeby nie zamoczyć biletu. Wacław gra lewą ręką na kredensie. Za każdym razem, kiedy dochodzi do refrenu, kucharka zza drzwi podejmuje melodię.',
 [77,'A ksiądz co by robił, jakby mu jutro kazali zdjąć sutannę?']
),[
 C('„Wreszcie bym się w niedzielę wyspał”. Odprowadzę go na stancję.','prRoom',D(
  'Radecki parska śmiechem i zaraz krzywi się z bólu. Kiedy przed stancją żegnacie się na schodach, bierze od ciebie adres plebanii. Obiecuje przysłać pieniądze dla furmana z pierwszej wypłaty.'
 ),{self:'Poręczyłeś za karciany dług. Za tydzień furman ma przyjechać po pieniądze.'}),
 C('Przyznam, że na samą myśl o niedzieli ściska mnie w żołądku.','prOffer',D(
  ['ja','Wiesz, co ja robię, jak mi się kto przy spowiedzi rozpłacze?'],
  'Radecki odsuwa szklankę.',
  ['ja','Patrzę na zegarek. Sama mi ręka idzie do kieszeni. A on tam klęczy, biedak, i przeprasza, że mi tyle czasu zajął.'],
  [77,'I od dawna tak?'],
  ['ja','Od pierwszego.']
 ))
]);

const partyEnd=RPG.at(15,1);
const downstairs=s=>go(s.world.events.innClosed?'Zejdę na dół po płaszcz.':'Wrócę do swojego stolika.',s.world.events.innClosed?'prExit':'priest');
S('prMusic',0,55,'Pod schodami',s=>D(
 'Kiedy otwierają się drzwi na półpiętrze, na ścianę sieni pada prostokąt światła. Dziewczyna z tacą schodzi bokiem, stopień po stopniu, przyciskając biodrem poręcz. Z góry dolatuje brzęk sztućców i czyjś śmiech.',
 s.flags.prEnterParty&&!s.flags.prInside?'Drzwi znowu zamknięte. Na haczyku wisi kartka „Przyjęcie prywatne”.':
 s.flags.prInside?'Ktoś zostawił ci otwarte drzwi. Od schodów widać klawiaturę pianina.':
 s.flags.prListenTune&&s.hidden.prTune?'Przy trzecim powtórzeniu sam już dopowiadasz pod nosem słowa, za które cała wasza ławka klęczała w refektarzu. Tego nie ma w nutach.':
 s.hidden.prEar?'Pianista za każdym nawrotem walca wciska w melodię cztery fałszywe nuty. Goście dalej tańczą. Za trzecim razem masz już pewność, że robi to umyślnie.':
 'Na piętrze ktoś próbuje śpiewać przez nos. Pianista podnosi tonację tak wysoko, że po dwóch taktach solista oddaje mu głos.'
),s=>{
 const f=s.flags;
 if(s.world.events.partyOver)return [downstairs(s)];
 const hear=noticed(s,'prEar',[4,15]);
 const tune=hear&&f.prListenTune&&noticed(s,'prTune',[1,15]);
 return [
  !f.prListenTune&&ask(s,'prListenTune','Przystanę i posłucham do końca tańca.',D(
   'Opierasz się o poręcz. Kiedy muzyka cichnie, słychać jeszcze, jak ktoś szura obcasami po podłodze. Zanim ucichną oklaski, pianista zaczyna od początku.'),{cost:4}),
  tune&&!f.prEnterParty&&ask(s,'prEnterParty','Poproszę, żeby mnie wpuścili na chwilę do pianisty.',D(
   'Kolejarz przy drzwiach usiłuje znaleźć twoje nazwisko na liście gości. Kiedy pianista przestaje grać, korzystasz z ciszy.',
   ['ja','Niech pan spyta grajka, czy pamięta, kto mu ciągnął miechy.'],
   'Wraca po chwili i bez słowa robi ci przejście.'),{cost:5,flags:['prInside']},[0,14],D(
   'Kolejarz zagradza przejście łokciem. Za jego plecami widać stół z prezentami.',
   ['ja','Tylko dwa słowa.'],
   'Kręci głową i zamyka drzwi. Po chwili słyszysz zgrzyt zasuwki.'),{cost:3}),
  f.prInside&&!f.prMeet&&C('Podejdę do pianina, gdy skończą tańczyć.','prPiano',D(
   'Pianista ma na mankiecie plamkę atramentu. Zanim się do niego odezwiesz, poprawia ją ołówkiem, dorysowując dwa uszy i długi ogon. Takie same myszy znajdowałeś na marginesach pożyczonych nut.',
   ['ja','Wacek?'],
   'Naciska pedał tak mocno, że ostatni akord wisi jeszcze w powietrzu, kiedy Wacław Radecki wstaje od pianina.',
   [77,'Antek! Tyś jednak wytrzymał do końca.']),{cost:5,flags:['prMeet']}),
  f.prMeet&&go('Wrócę do Wacka.','prPiano'),
  downstairs(s)
 ];
});

S('prPiano',0,77,'Przerwa na kolację',s=>D(
 s.world.events.partyOver?'Ostatnie pary schodzą po płaszcze. Wacław zatrzaskuje pokrywę pianina.':
 s.flags.prDoubt?'Wacław zsunął się ze stołka na podłogę. Siedzicie teraz obaj za pianinem, a po drugiej stronie pudła ktoś bez powodzenia próbuje wystukać jednym palcem mazurka.':
 s.flags.prMemory?'Z sali kelner przynosi talerz śledzi i dwa widelce. Wacław oddaje mu jeden. Chwilę później ze śmiechem woła go z powrotem.':
 s.flags.prWarsaw||s.flags.prSoldier||s.flags.prPosting?'Wacław odruchowo wygładza na kolanie zagięty róg biletu.':
 'Goście zasiedli do kolacji. Za pudłem pianina ledwie starcza miejsca na stołek, a Wacław już stawia obok drugie krzesło. Zdejmuje z niego wytarte palto. Spomiędzy fałd wypada bilet kolejowy.',
 !s.flags.prMemory&&!s.flags.prWarsaw&&!s.flags.prSoldier&&!s.flags.prPosting&&!s.world.events.partyOver?[77,'Daj no, niech ci się przyjrzę. Wiesz, że ja cię pierwszy raz w tym widzę?']:null
),s=>{
 const f=s.flags,choices=[];
 function chat(id,label,cost,...lines){
  if(!f[id]&&s.time+cost<=partyEnd)choices.push(ask(s,id,label,D(...lines),{cost,facts:[{fact:id,source:s.node,who:['priest','Wacław']}]}));
 }
 chat('prMemory','„A pamiętasz, jak nam rektor kazał grać na własne imieniny?”',8,
  [77,'Jeszcze mi wtedy obiecałeś, że będziesz ciągnął do ostatniej zwrotki.'],
  ['ja','Bo myślałem, że są trzy.'],
  [77,'A ja na czwartej tak się nogami zaparłem o pedały, że mi oba buty spadły. A tu cisza.'],
  'Radecki zdejmuje pod stołem trzewik. W podeszwie ma dziurę akurat na duży palec.',
  [77,'Patrz, jeszcze te same.']);
 chat('prWarsaw','„Dokąd jedziesz?”',5,
  [77,'Do Warszawy. Matka mi u swojego brata znalazła robotę. Mam skóry liczyć.'],
  ['ja','A ty umiesz?'],[77,'Do dwunastu. Potem już muszę drugą ręką grać.']);
 chat('prSoldier','„Coś ty robił po wojnie? Pisałem do ciebie do pułku.”',6,
  [77,'Odesłali?'],['ja','Z czarną obwódką.'],
  'Wacław przestaje skubać skórkę od chleba.',
  [77,'A do matki też posłali. Przyjeżdżam, chcę z ganku zawołać, żeby psa przytrzymała, a tam moje zdjęcie w oknie i świeczka.']);
 chat('prPosting','„Jutro mam być w Wilczych Dołach. Pierwsza parafia.”',4,
  [77,'Sam będziesz mieszkał?'],['ja','Z proboszczem.'],
  [77,'Ale pokój będziesz miał własny?'],
  'Kiedy potakujesz, Wacław ogląda się na salę, gdzie przy wieszaku leżą zwinięte w rulon dwa sienniki.');
 if(f.prMemory)chat('prGlass','Przyjmę poczęstunek. Wypijemy za tamte imieniny.',15,
  'Wacław nalewa wam po kieliszku z karafki, którą dostał razem z kolacją. Do drugiego już sam go namawiasz. Kiedy odstawiasz szkło na podłogę, spostrzegasz, że usiłujesz utrafić w sęk między deskami.',
  [77,'Zawsześ tak robił. I zawsze ci się ręka trzęsła dopiero przy drugim.']);
 if(f.prMemory)chat('prDoubt','„Wiesz, czego mi żal? Że jutro muszę jechać na parafię.”',10,
  [77,'A dokąd byś chciał?'],['ja','Zostać tutaj. Uczyć się dalej. A jakbym nie mógł, to choć raz pojechać gdzieś, gdzie mnie nikt nie zna.'],
  'Wacław długo grzebie widelcem w resztkach śledzia.',
  [77,'Ja bym tam pojechał.'],['ja','Do Wilczych Dołów?'],[77,'A choćby i do psiej dupy, byle mi tam dali śniadanie.']);
 if(f.prMemory&&f.prGlass&&f.prDoubt&&s.time+15<=partyEnd)choices.push(C('„To się zamieńmy. Mnie daj bilet, a sobie weź sutannę.”','prOffer',D(
  'Śmiejecie się jeszcze, kiedy Wacław sięga po palto. Myślisz, że chce wracać do gości, a on tymczasem wyciąga z kieszeni złożoną na czworo kartkę.',
  [77,f.prWarsaw?'Do ilu umiesz liczyć, Antek?':'Ty byś naprawdę pojechał za mnie do Warszawy?']),{cost:15,flags:['prSwap']}));
 choices.push(C('Pożegnam się z Wackiem.','prExit',D(
  'Na schodach dogania cię jeszcze raz, w samych skarpetkach. Ściska cię tak mocno, że trzeszczy w szwach podszewka sutanny.',
  [77,'Jakby ci tam organisty brakowało, Antek, to napisz do matki. Ona wie, gdzie mnie szukać.']),{cost:3,flags:['prParted']}));
 if(!s.world.events.innClosed)choices.push(downstairs(s));
 return choices;
});

S('prOffer',0,77,'Dwie drogi',s=>D(
 'Wacław kładzie na stołku bilet do Warszawy. Kiedy sięgasz po niego, przytrzymuje ci rękę.',
 [77,'Antek, ty się śmiejesz. A ja bym jutro wsiadł.'],
 ['ja','A w poniedziałek? Co ty zrobisz, jak ci każą do chorego jechać?'],
 'Z sali wołają o polkę. Wacław obraca się na stołku i jedną ręką wystukuje pierwsze takty. Ktoś poznaje melodię i zaczyna śpiewać.',
 [77,'Mój wuj nie widział mnie od szóstego roku życia. Powiesz, żeś od matki, i w poniedziałek rano już będziesz miał robotę w składzie.'],
 ['ja','Wacek, ja cię pytam o chorego.'],
 'Zanim odpowie, goście zdążyli prześpiewać całą zwrotkę.',
 [77,'Ja wiem, o co pytasz.'],
 billNote(s)
),s=>[
 C('Oddam mu bilet. „Graj, bo ci się goście rozejdą.”','prExit',D(
  'Wacław ustępuje ci miejsca przy przejściu. Przy drzwiach odwracasz się jeszcze, pewien, że zawoła cię po imieniu. Gra już obiema rękami. Schodzisz po płaszcz.'
 ),{cost:3,flags:['prParted']}),
 C('„Spotkajmy się za kwadrans szósta przy kasie. Rano zdecydujemy.” Zabiorę swoje rzeczy i wrócę spać na stancję.'+(s.debts.kulesza?' Za obiad zostanę winien.':''),'prDeal',D(
  'Na odwrocie biletu zapisujesz godzinę. Wacław po raz pierwszy tego wieczoru prosi cię, żebyś mu coś podpisał. Kiedy się wahasz, sam stawia pod godziną swoje inicjały.',
  [77,'Tak na wszelki wypadek. Żeby mi się rano nie zdawało, że to wszystko sam wymyśliłem.'],
  s.letter.place==='table'?'Na dole zabierasz listy spod kałamarza. Kulesza wypuszcza cię przez podwórze.':'Na dole bierzesz płaszcz i wychodzisz przez podwórze.',
  'Na stancji nastawiasz budzik na piątą. Zasypiasz na przykrytym kapą łóżku. Nad ranem, nim Bronisława zdąży rozpalić w kuchni, znosisz walizkę po schodach i ruszasz na dworzec.'
 ),{cost:20,place:'pocket',flags:['prParted']})
]);

S('prDeal',0,20,'Przy kasie',D(
 'Na dworcu w Łomży mijacie się dwa razy, zanim któryś z was odważy się przystanąć. Obaj jesteście już trzeźwi.',
 'Przy kasie Antoni kładzie na parapecie list do proboszcza i bilet do Nowogrodu. Wacław dokłada swój bilet do Warszawy. Kasjerka odsuwa szybkę, patrzy na dwóch młodych ludzi wpatrzonych w bilety i z powrotem ją zasuwa.',
 'Z peronu dobiega gwizdek.'
),[
 C('Antoni zgarnie z parapetu swoje papiery i pojedzie na parafię.','prCarriage',D(
  'Choć Wacław stoi tuż obok ciebie, dopiero z okna wagonu zdobywasz się na to, żeby spojrzeć mu w oczy. Zdejmuje czapkę i kłania ci się tak, jak się człowiek kłania obcemu księdzu.'
 ),{cost:15,self:'Wsiadłeś z własną nominacją. Radecki pojechał do Warszawy.'}),
 C('Pojadę do Wilczych Dołów jako Wacław. Przedstawię się nazwiskiem księdza.','prGoodbye',D(
  'W dworcowej umywalni Antoni pomaga ci zapiąć sutannę. Oddaje ci portmonetkę z pieniędzmi na drogę. Listy i to, co odłożył dla rodziców, zabiera ze sobą. Z głębokiej kieszeni sutanny wyjmuje jeszcze fotografię matki.',
  [8,'Tę sobie zabiorę, Wacku.']
 ),{cost:10,flags:['impostor'],stats:{0:-1,1:-2,2:2,3:2,4:-1},self:'Nazywasz się Wacław Radecki. W sobotę w Łomży przyjąłeś nazwisko Antoniego Lisa.'})
]);

S('prGoodbye',0,8,'Przed odjazdem',s=>D(
 s.ride?.status==='booked'?[8,'A to pokaż Drozdowi. Czeka przy studni w Nowogrodzie. Powiedz, żeś ode mnie.']:null,
 s.ride?.status==='booked'?'Antoni podaje ci połówkę kwitu. '+rideNote(s.ride):null,
 'Przy warszawskim wagonie Antoni oddaje ci brewiarz. Wczoraj pytałeś, czy w Wilczych Dołach ktokolwiek zna go z widzenia. Przypomniał sobie jednego człowieka.',
 [8,'Może go tam już nie ma. Tyle lat…']
),[
 C('„Czekaj, Antoni. Kogo mam się wystrzegać?”','prCarriage',D(
  [8,'Jeden woźnica. W seminarium żeśmy razem psocili. Jakby co, przypomnij mu, jak rektorowi psa zaprzągł do sanek. Pirat się wabił. Ślepy na jedno oko.'],
  'Antoni wsiada do wagonu. Gdy pociąg rusza, Antoni jeszcze raz wychyla się z okna. Krzyczy, że Pirat był ślepy na lewe oko. Z końca peronu musisz mu krzyknąć, że już pamiętasz.'
 ),{cost:5,flags:['seminaryDetail']}),
 C('„Wsiadaj, bo ci odjedzie”.','prCarriage',D(
  'Antoni chce jeszcze o coś zapytać, ale konduktor już zamyka drzwi. Zanim pociąg ruszy, podajesz mu przez okno adres wuja. Gdy wagon mija zwrotnicę, Antoni wciąż jeszcze przyciska kartkę do szyby, żebyś sprawdził numer domu.'
 ),{cost:5})
]);

S('prInn',0,43,'Przed wyjazdem',s=>D(
 s.flags.prHome?'Przy okienku pocztowym urzędnik namawia cię na przekaz. Po raz pierwszy w życiu wpisujesz swoje nazwisko w miejscu, w którym dotąd widniało matczyne.':
 s.flags.prPlain?'Na wrzuconym do skrzynki liście zabrakło nowego adresu. Dopiero teraz sobie o tym przypominasz.':
 s.letter.place==='legacy'?null:D(s.letter.place==='table'?'List od matki i twoja odpowiedź zostały pod Złotym Jeleniem.':letterText(s),letterBalance(s)).text,
 billNote(s),
 s.ride?.status==='booked'?rideNote(s.ride):null,
 'W sieni gospodyni próbuje przytroczyć do twojej walizki płócienny węzełek. Co go zaciśnie, ze środka wymyka się długi koniec czerwonej wełny.',
 'Wczoraj, kiedy jej powiedziałeś, dokąd cię posyłają, pierwszy raz od pół roku usiadła przy tobie do herbaty. Z Wilczych Dołów wyszła za mąż. Została tam młodsza siostra.'
),s=>[
 C('Wezmę paczkę. „Do kogo zanieść, pani gospodyni?”','prStation',
  D([43,'Do Tośki, tej po kolejarzu. Dla małej są pończochy, dla starszej rękawiczki.'], 'Bronisława obiecuje, że na Boże Narodzenie przyjedzie sama, jeśli jej tylko dasz znać, czy siostra jeszcze się na nią gniewa.'),{cost:12,flags:['prVisit'],add:['Paczka dla Tośki'],self:'Masz zanieść Tośce wełniane pończochy i rękawiczki od siostry z Łomży.'}),
 C('„Proszę mi wybaczyć, już teraz ledwo to wszystko niosę”.','prStation',
  'Gospodyni waży twój bagaż w dłoni. Jeszcze na schodach słyszysz, jak odwija paczkę. Przed świętami nada ją pocztą.',{cost:12}),
 s.letter.place==='pocket'&&s.time<RPG.at(15,5,45)&&go('Zanim wyjdę, zajrzę jeszcze do listu.','prLetter'),
 !['pocket','legacy'].includes(s.letter.place)&&s.time<RPG.at(15,5,45)&&takeFromReserve(s),
 ...giveMail(s),
 !s.flags.prBroniaSister&&ask(s,'prBroniaSister','„A czemu pani sama do siostry nie pojedzie?”',D(
  'Bronisława przytrzymuje motek łokciem. Wełna wije się między wami po podłodze.',
  [43,'Kiedyśmy matkę chowały, ona poszła za trumną sama. Miejsce po drugiej stronie zostawiła dla męża. Mnie kazała iść z sąsiadkami.'],
  'Zwijasz nić, podając jej z powrotem motek.',[43,'To ja teraz poczekam, aż mnie zaprosi.']),{cost:5}),
 C('„Mogę jej coś od pani powiedzieć. Paczki już nie zmieszczę.”','prStation',D(
  [43,'Powiedz jej ksiądz, że jak chce, to niech na święta przyjeżdża. Nawet jak się jeszcze gniewa.']),{cost:12,flags:['prMessage']}),
 {...C('„Za trzydzieści groszy zaniosę pod same drzwi.”','prStation',D(
  'Gospodyni wypruwa trzy dziesiątki z węzełka na końcu chustki i kładzie ci je na dłoni.',
  [43,'Tośka po kolejarzu. Niech jej ksiądz powie, że już zapłacone. Ona drugi raz da.']),{money:30,cost:12,account:'Bronisława',add:['Paczka dla Tośki'],flags:['prVisit'],relations:{Bronisława:-1}}),topic:'prParcelPay'},
 !s.flags.prSnack&&ask(s,'prSnack',owns(s,'Pieczeń w papierze')?'Pokażę, że mam już pieczeń. Wezmę też chleb.':'Poproszę o kromkę chleba na drogę.',D(
  'Gospodyni składa dwie pajdy masłem do środka. Zanim owinie je ścierką, wciska jeszcze między nie pół kiszonego ogórka.'),{cost:2,add:['Chleb z ogórkiem']}),
 owns(s,'Pieczeń w papierze')&&C('Zostawię gospodyni pieczeń.','prInn',D([43,'Niech ksiądz tylko Tośce nie mówi, że głodny ode mnie wyjechał.']),{cost:1,remove:['Pieczeń w papierze']})
]);


const trainTime=RPG.at(15,6);
S('prStation',0,20,'Łomża. Przed kasą',s=>D(
 s.time<trainTime?'Od stancji do dworca idziesz skrajem chodnika, bo sklepikarze wystawili już kosze z jabłkami. Za drzwiami poczekalni pachnie węglem. Na końcu toru parowóz sapie pod wieżą wodną.':
 'Z końca peronu widzisz już tylko smużkę dymu. Kasjerka przewraca tabliczkę z godziną odjazdu i opuszcza szybkę.',
 s.time<trainTime?'Masz bilet na szóstą. Skrzynka na listy wisi przy wyjściu na peron.':'Do następnego odjazdu o dziewiątej trzeba wymienić bilet. Na piechotę do Nowogrodu dojdziesz po południu.',
 s.letter.place==='sent'?letterText(s):null,
 reserved(s)&&s.time>=trainTime?'Nie zdążysz do Walka. Rozliczenie według kwitu będzie możliwe przy młynie we wsi.':null
),s=>{
 const early=s.time<trainTime;
 const next=RPG.at(15,9);
 const over=s.letter.place==='pocket'&&s.letter.sealed;
 const depart=(label,text,effects)=>C(label,'prCarriage',text,{cost:(early?trainTime:next)-s.time,...effects});
 return [
  early&&depart('Wsiądę do kolejki na szóstą.',D(
   'Wkładasz bilet za tasiemkę kapelusza, żeby po raz trzeci nie przeszukiwać wszystkich kieszeni. Konduktor pomaga ci wcisnąć walizkę na półkę. Kiedy ruszacie, z siatki nad twoją głową sypie się siano.')),
  !early&&depart('Dopłacę 60 gr do późniejszego kursu. Pojadę o dziewiątej.',D(
   [49,'No, na ten to już chyba ksiądz zdąży.'], 'Kasjerka kasuje stary bilet. Zanim otworzą drzwi wagonu, zdążysz przeczytać wszystkie ogłoszenia w poczekalni, razem z tym o poszukiwaniu właściciela zgubionej gęsi.'),{money:-60,flags:['prLate'],account:'Kolejka'}),
  !early&&depart('Pomogę załadować skrzynki w zamian za przejazd o dziewiątej.',D(
   'Pierwszą skrzynkę zanosisz do złego wagonu. Przy drugiej kolejarz ołówkiem rysuje ci na dłoni wielkie A. Gdy kończysz, nie wiesz już, czy bardziej bolą cię plecy, czy ramiona.',
   [49,'Konduktor już wie. Niech ksiądz pokaże rękę.']),{hp:-1,flags:['prLate','prWork']}),
  !early&&C('Spróbuję pojechać na starym bilecie.', 'prCarriage',
   'Stajesz w tłumie przy drzwiach. Konduktor podnosi bilet pod światło, po czym bez słowa oddaje go podziurkowanym końcem do góry.',{cost:next-s.time,flags:['prLate','prBluff']},[0,15],
   'Konduktor zatrzymuje cię na stopniu i pokazuje godzinę na bilecie. Zanim zejdziesz, cała kolejka na peronie wie już, dokąd idziesz piechotą. Do Nowogrodu docierasz w południe.',{cost:RPG.at(15,12)-s.time,flags:['prLate','prAlone','prCaught']},'prPlatform'),
  !early&&C('Pójdę traktem do Nowogrodu.','prPlatform','Przez pierwszą milę dotrzymujesz kroku handlarzom idącym na targ. Potem już tylko liczysz słupy telegraficzne. Gdy stawiasz wreszcie walizkę przy studni na placu, zegar na stacji wybija południe.',{cost:RPG.at(15,12)-s.time,flags:['prLate','prAlone']}),
  !s.flags.prPaper&&s.time+5<next&&ask(s,'prPaper','Kupię za 10 gr gazetę i zajrzę do wiadomości miejscowych.'+(early&&s.time+5>=trainTime?' Przegapię odjazd.':''),D(
   'W rubryce, w której szukasz zwykle wyników egzaminów, jest dziś sprostowanie. Właściciele łąk po pracach wojskowych mają stawić się z dowodem własności. Zeszłej jesieni wystarczyło przyprowadzić dwóch świadków.'),{money:-10,account:'Kiosk',cost:5,add:['Gazeta z Łomży']}),
  s.time+1<next&&(over&&s.time===trainTime-1?{...dropMail(s)[0],label:'Wrzucę list. Nie zdążę na szóstą.'}:dropMail(s)[0]),
  s.time+1<next&&s.letter.held>0&&takeFromReserve(s),
  early&&s.time+1<trainTime&&!s.flags.prClock&&ask(s,'prClock','Zapytam kasjerkę o poranną kolejkę.',D(
   [49,'Pierwszy tor, za studnią proszę w prawo. A to na kapeluszu, proszę księdza, to panu się bardzo przyda?'],
   'Na rondzie kapelusza masz od wczoraj cenę wypisaną kredą. Ścierasz ją rękawem.'),{cost:1})
 ];
});

const carriageEnd=s=>RPG.at(15,s.flags.prLate?10:7);
S('prCarriage',0,56,'Za Łomżą',s=>D(
 !s.flags.prWindow&&!s.flags.prChicken&&!s.flags.prMother&&!s.flags.prCase&&!s.flags.prVeteran?
 'Przy pierwszym szarpnięciu z kosza pod ławką odzywa się kogut. Naprzeciwko ciebie kobieta z dzieckiem na ręku zamyka oczy. Chyba już wie, co będzie dalej. Mały nabiera powietrza i drze się, aż furkocze papier w pękniętej szybie.':
 'Koła pod podłogą odmierzają raz po raz te same trzy uderzenia. Na zakrętach przez szparę przy oknie wciska się do środka dym.',
 !s.flags.prWindow?'Za oknem, na skraju zaoranego pola, kilku ludzi po kolana w błocie pcha wóz. Jeden odszedł od nich daleko w stronę zagajnika. Ciągnie za sobą linę.':null,
 !s.flags.prCase?'Pan w meloniku trzyma między kolanami podłużną skrzynkę. Przy drzwiach siedzi mężczyzna oparty o kulę.':null,
 s.hidden.prSeam?'Na ramionach płaszcza podróżnego ze skrzynką widzisz równoległe rzędy dziurek po odprutych naramiennikach.':null,
 s.hidden.prScratch?'Z wnętrza skrzynki dobiega skrobanie. Za każdym razem, gdy pasażer zmienia chwyt, odgłos przesuwa się pod drugą ściankę.':null,
 s.hidden.prVeteranLook?'Kiedy na szybie kładzie się cień wraku, mężczyzna o kuli zasłania okno złożoną gazetą. Trzyma ją do góry nogami.':null
),s=>{
 const f=s.flags,left=carriageEnd(s)-s.time;
 const choices=[],late=f.prLate;
 if(!f.prCase){noticed(s,'prSeam',[4,13]);noticed(s,'prScratch',[4,18])}
 if(f.prWindow)noticed(s,'prVeteranLook',[0,16]);
 function chat(id,label,cost,...lines){
  if(!f[id]&&left>cost)choices.push(ask(s,id,label,D(...lines),{cost}));
 }
 function finish(label,rest=false){
  return C(label,late?'prPlatform':'prTrain',D(
   rest?'Budzisz się z odciśniętym na policzku guzikiem płaszcza. Sąsiad przytrzymuje twoją walizkę, żeby nie spadła.':
   'Za ostatnimi zabudowaniami kolejka zwalnia. Podróżni już wstają, chociaż za szybą z wolna przesuwają się jeszcze stosy podkładów i zardzewiały kocioł.',
   late?'Gdy wreszcie wysiadasz, peron jest pusty. Przechodzisz przez poczekalnię na plac przed stacją.':'Konduktor cofa się pod półkę, żeby pomóc ci z walizką.'
  ),{cost:left,hp:rest?1:0,flags:[...(late?['prAlone']:[]),...(rest?['prNap']:[])]});
 }
 choices.push(finish('Poczekam na swoim miejscu do Nowogrodu.'));
 chat('prWindow','Przesiądę się pod okno. Chcę zobaczyć, dokąd niosą linę.',5,
  'Zagajnik kończy się tak nagle, jakby kto odsunął zasłonę. Człowiek z liną wdrapuje się na jeden z palców stalowej stopy. Przewleka koniec przez ucho przy kostce i rzuca go w dół. Zanim zdążysz odszukać wzrokiem drugą nogę, dach wagonu zasłania ci resztę maszyny.',
  'Zanim zagajnik zasłoni drogę, widzisz jeszcze, jak koła wyłażą z błota. Ludzie klaszczą, a jeden wciąż siedzi okrakiem na żelaznym paluchu i próbuje rozwiązać węzeł.');
 chat('prChicken','„Daleko pan z tym kogutem jedzie?”',5,
  [45,'Ja do Nowogrodu. On, jak tak dalej pójdzie, do najbliższego rosołu.'],
  'Handlarz przykrywa kosz marynarką. Z drugiego końca wagonu odpowiada mu następny kogut.');
 chat('prMother','„Przytrzymam pani koszyk. Może łatwiej będzie go ukołysać.”',6,
  [46,'Tylko za oba ucha, bo jedno puszcza.'],
  'Kobieta daje ci do potrzymania koszyk, a potem jeszcze płaszcz i parasolkę. Mały posapuje przez sen, kiedy wreszcie udaje ci się wysunąć brewiarz spod mokrego końca parasolki.');
 chat('prCase','„Ciężka? Pomóc panu włożyć na półkę?”',4,
  [48,'Nie wolno przechylać.'],
  'Podróżny dociska wieko kciukiem. Spod parcianej taśmy wystaje mosiężny języczek z otworkiem na plombę.');
 if(s.hidden.prSeam)chat('prArmy','„W którym pułku pan służył?”',3,[48,'Płaszcz kupiłem na targu.'],'Zakłada szalik, choć szyba nad wami jest już całkiem zaparowana.');
 if(s.hidden.prScratch)chat('prNoise','„Słyszy pan? Coś się tam drapie.”',3,[48,'A od kiedy ksiądz to słyszy?'],'Przysuwa skrzynkę do twojej ławki. Sam odsuwa się, ile może.');
 if(f.prCase&&noticed(s,'prBox',[1,15]))chat('prForbidden','Przypomnę sobie, gdzie widziałem takie zamknięcie.',4,
  'Na rysunku w korytarzu szkoły. Do każdej klasy przyszedł wtedy żołnierz i kazał pokazać palcem, w którym miejscu kończy się bezpieczna droga, jeśli na poboczu leży taka skrzynka. Za dobrą odpowiedź dzieci dostawały po jabłku.');
 if(s.hidden.prVeteranLook)chat('prScolded','„Zasunąć panu zasłonkę?”',5,
  [47,'Niech ksiądz tu zostanie, od okna.'], 'Przysuwasz się do szyby. Dopiero gdy wagon mija nogę machiny, weteran wypuszcza z dłoni brzeg gazety.',
  [47,'Mogę na to patrzeć cały dzień. Tylko jak pociąg rusza, to mi się zdaje, że ona idzie.']);
 else chat('prVeteran','Przesunę kosz, żeby sąsiad mógł wyciągnąć nogę.',3,[47,'Dziękuję. Tylko niech ksiądz uważa na palce.'], 'Spod wiklinowego wieka wysuwa się dziób i trafia dokładnie w miejsce, w którym przed chwilą miałeś kciuk.');
 if(f.impostor)chat('prName','Otworzę walizkę Antoniego i przejrzę papiery z kurii.',8,
  'Na kopercie czytasz imię Leona i adres plebanii. Z listu wypada zdjęcie rodziny na tle wiatraka. Z tyłu czyjaś ręka wpisała imiona wszystkich dzieci, od lewej do prawej. Na końcu małym pismem dopisano imię psa.');
 if(f.impostor)chat('prPrivate','Zajrzę pod wykrochmaloną koszulę w walizce.',5,
  'Spod kołnierzyka wysuwa się koperta zaadresowana do rektora. Na papierze jest data sprzed pół roku. List urywa się po słowach „proszę mi dać jeszcze tydzień do namysłu”.');
 if(left>=15)choices.push(finish('Prześpię resztę drogi.',true));
 return choices;
});

const reserved=s=>s.ride?.status==='booked';
const cartTime=s=>cartLeaves+(s.flags.prWait?10:0);
const yardTime=RPG.at(15,7,12);
const refund=r=>Math.max(0,(r?.paid||0)-50);
function station(s,topic,label,next,cost,lines,extra={},witnesses=[]){
 return {...C(label,next,D(...lines),{cost,...extra,
  facts:[{who:[RPG.actor(s),...witnesses],fact:topic,source:s.node}]}),topic};
}

S('prTrain',0,20,'Dworzec w Nowogrodzie',s=>D(
 s.flags.prSender?'Chłopiec stoi nadal z czapką w ręku. Zerkając to na ciebie, to na stopnie ostatniego wagonu, czeka, aż mu wreszcie odpowiesz.':
 s.flags.prGreet?'Chłopiec ściąga czapkę i prostuje się, jakby miał zaraz coś wyrecytować.':
 'Jeszcze w Łomży konduktor zarzekał się, że walizka wejdzie na półkę. Teraz, w Nowogrodzie, musi ci pomagać przy wyciąganiu jej z powrotem. Kiedy wreszcie puszcza rączkę, obaj macie na dłoniach po czerwonej prędze.',
 !s.flags.prGreet?'Pod oknem poczekalni siedzi chłopiec w przydługim palcie. Na widok sutanny zrywa się z ławki, ale między was wpycha się baba z koszem drobiu. Zanim chłopiec zdąży ją wyminąć, masz już przed sobą otwarte drzwi na plac.':null,
 s.flags.prGreet&&!s.flags.prSender?[5,'Szczęść Boże. Czy to ksiądz Antoni Lis?']:null,
 reserved(s)?'Z kieszeni wystaje ci róg kwitu. Przy rysunku studni masz zapisane „dziesięć po siódmej”.':null
),s=>!s.flags.prGreet?[
 station(s,'prGreet','Zaczekam, aż chłopiec podejdzie.','prTrain',1,[
  'Stawiasz walizkę pod ścianą. Chłopiec przeciska się ostrożnie za koszem, trzymając oburącz poły palta.']),
 station(s,'prPass',reserved(s)?'Minę chłopca i pójdę prosto do studni, gdzie czeka Walek.':'Wyjdę na plac, zanim chłopiec do mnie podejdzie.','prPlatform',1,[
  'Przechodzisz przez poczekalnię za ostatnimi podróżnymi. Na placu trzeba przystanąć, żeby przepuścić dorożkę.'],{flags:['prAlone']})
]:[
 station(s,'prIdentify','„Szczęść Boże. Tak, to ja.”','prPlatform',1,[
  s.flags.prSender?[5,'To dobrze, bo tata mówił, żebym się bez księdza w domu nie pokazywał.']:[5,'Franek Wyrzyk jestem. Tata kazał mi księdza zaprowadzić na plebanię.'],
  'Chłopiec wyciąga rękę po walizkę, ale w tej chwili za twoimi plecami szczękają bufory. Franek staje na palcach, żeby zajrzeć ci przez ramię.',
  [5,'A bardzo się księdzu spieszy?']],{},['Franek']),
 !s.flags.prSender&&station(s,'prSender','„A kto cię przysłał?”','prTrain',1,[
  [5,'Tata. Jan Wyrzyk. Obiecał proboszczowi, że po księdza wyjdzie, ale nam się krowa cieli. To ja przyszedłem.'],
  ['ja','A ty jak masz na imię?'],[5,'Franek.']],{},['Franek']),
 station(s,'prAlone','„Dziękuję ci, poradzę sobie sam.”','prPlatform',1,[
  [5,'To ja jeszcze zaczekam.'], 'Chłopiec z powrotem siada na ławce pod ścianą. Z walizką w ręku wychodzisz przez poczekalnię na plac.'],{},['Franek'])
]);

function platform(s){
 const f=s.flags,book=reserved(s),early=s.time<cartTime(s);
 return D(
  !f.prAlone&&!f.prWagons&&!f.prWait&&!f.prSpot?'Kolejarz z długim drągiem na ramieniu idzie wzdłuż składu. Franek przygląda mu się z takim przejęciem, że nie zauważa nawet, jak pasek od palta zsuwa mu się pod but.':null,
  f.prWagons&&!f.prGone?'Franek wypatruje jeszcze czerwonej chorągiewki, z którą kolejarz zniknął za zakrętem.':null,
  f.prGone?'Z zakrętu droga schodzi po piachu ku rzece. Zawracasz do drogowskazu.':
  !early?(book?'Z progu poczekalni widać studnię. Na cembrowinie została garstka obroku. Wozu już nie ma.':'Przed stacją zostały tylko dwie dorożki. Obie właśnie zabierają pasażerów.'):
  book||f.prSpot?(f.prWait?(f.prWagons?'Kiedy wracacie, Walek jest już na koźle. Zostało wam osiem minut.':'Walek siada na cembrowinie. Obiecał zostać do '+RPG.clock(cartTime(s))+'.'):
   'Przy studni przed stacją Walek podciąga lejce. Na workach z żytem położył w poprzek deskę do siedzenia. Rusza o '+RPG.clock(cartTime(s))+'.'):
  'Przez drzwi poczekalni widać przy studni wóz z żytem. Woźnica poprawia postronki. Z przodu, tuż przy koźle, zostało trochę miejsca.',
  book?(s.ride.paid?(early?'Jeśli pójdziesz pieszo, Walek zatrzyma 50 gr.':'Z wpłaty Walek zatrzymał 50 gr.')+(refund(s.ride)?' Przy młynie możesz odebrać '+zl(refund(s.ride))+'.':''):'Za niewykorzystane miejsce nic nie zapłacisz.'):null,
  f.prSpot&&early?'Za przejazd do młyna zapłacisz na miejscu 1,50 zł.':null);
}
S('prPlatform',0,57,'Przy studni',platform,s=>{
 const f=s.flags,book=reserved(s),boy=!f.prAlone,early=s.time<cartTime(s),ready=book||f.prSpot;
 const r=book?s.ride:{price:150,paid:0},others=boy?['Franek']:[];
 const foot=station(s,'prWalk',(book&&early?'Zrezygnuję z wozu. ':'')+(boy?'Pójdę z Frankiem gościńcem.':'Pójdę sam gościńcem.'),boy?'prDesk':'prGate',120,[
  book&&early?['ja','Niech pan jedzie, panie Drozd. Pójdę piechotą.']:null,
  book&&early?[41,refund(r)?'Po resztę niech ksiądz zajdzie do młyna. Będę przy wadze.':'To już nie czekam. Z Panem Bogiem.']:null,
  boy?'Franek chce nieść walizkę sam, ale przy pierwszej kałuży omal nie wciąga jej do wody. Bierzecie więc po jednym końcu rączki.':'Za studnią skręcasz w prawo. Nim miniesz ostatnie zabudowania Nowogrodu, musisz już przełożyć walizkę do drugiej ręki.',
  'Przez pierwszą godzinę gościniec trzyma się rzeki. Potem na dobre '+(boy?'grzęźniecie':'grzęźniesz')+' w piachu.'+
  ' Dopiero z ostatniego wzniesienia widać nad lasem dwie olbrzymie lufy. Jedna załamała się pod własnym ciężarem i wisi nad dachami chałup.',
  'U wjazdu do wsi leży przewrócona blaszana tablica. W Łomży na takich samych widywałeś trupią czaszkę i ostrzeżenie przed zbieraniem żelastwa po wojsku. Na tej ktoś węglem obliczył, ile korcy owsa należy się Pawlukowi.'
 ],{face:52,...(book?{ride:{...r,status:'missed'},remove:refund(r)?[]:['Kwit Walka']}: {})},book&&early?[...others,'Walek']:others);
 function board(together){
  return station(s,together?'prBoard':'prBoardSolo',together?'„Wskakuj, Franiu. Pojedziemy razem.”':'Pojadę z Walkiem bez chłopca.','prSettle',60,[
   boy&&!together?['ja','Dziękuję ci, Franiu. Mam już podwodę.']:null,
   boy&&!together?'Chłopiec żegna się i zawraca na peron.':null,
   book?(f.impostor?'Podajesz furmanowi kwit od Antoniego. Walek mierzy cię wzrokiem, ale kiedy składa obie połówki i widzi, że brzegi pasują, przesuwa się na koźle.':'Walek przykłada twój kwit do swojego. Poszarpane brzegi pasują co do ząbka.'):null,
   together?'Franek włazi na wóz po kole. Gdy podajesz mu walizkę, wystawia do ciebie obie ręce, a Walek w ostatniej chwili łapie go za pasek od palta.':
   'Podajesz Walkowi walizkę i gramolisz się na kozioł. Furman upycha ją między workami, żeby na wybojach nie obijała ci kolan.',
   'Przez dobrą połowę drogi siedzisz bokiem, bo z deski wystaje gwóźdź. Dopiero gdy za lasem ukazują się dwie lufy sterczące nad dachami, Walek zauważa, jak się wiercisz. Sięga pod siedzenie po młotek. Z trzonka zwisa pętla z zielonego przewodu, takiego jak te, które po wojnie kazano dzieciom omijać z daleka.',
   [41,'Trzeba było od razu mówić, że kłuje.'],
   'Walek unosi młotek, a koń, jakby tylko na to czekał, sam skręca na podwórze młyna.'
  ],{ride:{...r,status:'riding'}},['Walek',...(together?others:[])]);
 }
 return [foot,
  boy&&!f.prCurious&&!f.prWagons&&s.time<yardTime-1&&station(s,'prCurious','„A na co chciałbyś zaczekać?”','prPlatform',1,[
   [5,'Zaraz będą wagony rozpinać. Jak tu byłem z tatą, to mi akurat kazał iść po bułki.']],{},others),
  early&&!ready&&station(s,'prSpot','Zapytam woźnicę, czy zabierze mnie do Wilczych Dołów.','prPlatform',2,[
   'Na burcie wozu, spod świeżej warstwy wapna, przebijają czarne litery „Walek Drozd”.',
   [41,'Do samego młyna. Półtora złotego, na miejscu.'+(boy?' Chłopaka mogę wziąć za darmo.':'')],
   'Woźnica wskazuje batem dworcowy zegar.',[41,'Dziesięć po siódmej ruszam.']],{},['Walek',...others]),
  early&&ready&&boy&&!f.prWagons&&!f.prWait&&station(s,'prWait','„Panie Drozd, zaczeka pan jeszcze dziesięć minut?”','prPlatform',1,[
   [41,s.relations.Walek>0?'Po tym, jak mnie ksiądz wczoraj od rachunków wybawił? Poczekam.':s.relations.Walek<0?'A to znowu mam się bać proboszcza? Niech będzie, dziesięć minut.':'A co, młody jeszcze parowozu nie obejrzał? Dobrze, poczekam.'],
   'Umawiacie się na dwadzieścia po siódmej.'],{},['Walek',...others]),
  boy&&!f.prWagons&&s.time<yardTime&&station(s,'prWagons','Zostanę z Frankiem przy wagonach do 07:12.'+(early&&!f.prWait?' Wóz odjedzie.':''),'prPlatform',yardTime-s.time,[
   'Stajecie przy wyjściu z poczekalni. Ledwo kolejarz unosi drągiem ciężki hak, a dwa ostatnie wagony już się od was odsuwają. Franek idzie za nimi, z początku powoli, potem coraz prędzej, aż dochodzi do końca peronu.',
   [5,'O, teraz!'],
   'Z budki na końcu wagonu wychyla się człowiek z chorągiewką. Franek zdejmuje czapkę i macha mu, dopóki tamten nie odmacha.'],{relations:{Franek:1}},others),
  early&&ready&&boy&&board(true),early&&ready&&board(false),
  go('Sprawdzę, którędy jeszcze można dojść do wsi.','prPaths'),
  !early&&book&&!f.prGone&&station(s,'prGone','Sprawdzę, czy Walek nie czeka z drugiej strony stacji.','prPlatform',3,[
   f.prLate?'Woźnica ostatniej dorożki słyszał rano, jak Drozd wołał spod studni o wikarego. Od tego czasu zdążył już dwa razy objechać rynek.':
   'Za budynkiem trafiasz na świeże ślady kół. Jeszcze widać na zakręcie plecy furmana w kożuchu, ale zanim zdążysz dobiec do drogi, wóz znika za domami.'])
 ];
});

S('prPaths',0,58,'Przy drogowskazie',s=>D(
 'Obok drogi na Łomżę odchodzi wąska ścieżka wzdłuż pastwisk. Nad rzeką, na pagórku, sterczą żelazne krzyże. Trzecią drogę, tę przez olszynę, widać dopiero, gdy wiatr rozgarnia trzciny. W koleinach woda jest ruda jak rdza.',
 !s.flags.prAlone?[5,'Tam pod Klęcznikiem to mama mi samemu nie pozwala.']:null,
 reserved(s)&&s.ride.paid?'Za niewykorzystane miejsce stracisz 50 gr. Po ewentualną nadpłatę trzeba zajść do młyna.':null
),s=>{
 const boy=!s.flags.prAlone,book=reserved(s),r=s.ride;
 function route(topic,label,cost,lines){
  return station(s,topic,label,topic==='prWreck'?'prKneeler':boy?'prDesk':'prGate',cost,[
   book&&s.time<cartTime(s)?'Dajesz znać Walkowi, że nie pojedziesz. Furman składa kwit i zacina konia.':null,
   ...lines
  ],{face:topic==='prWreck'?52:topic==='prGraves'?65:58,
   ...(book?{ride:{...r,status:'missed'},remove:refund(r)?[]:['Kwit Walka']}: {})},[...(boy?['Franek']:[]),...(book&&s.time<cartTime(s)?['Walek']:[])]);
 }
 return [go('Wrócę do studni.','prPlatform'),
  route('prFields','Pójdę miedzą przez pastwiska.',60,[
   'Na pierwszym pastwisku narzucasz pętlę z drutu z powrotem na słupek, tak jak pokazał ci gospodarz. Na drugim nie musisz już otwierać zagrody. Krowy, zbite ciasno przy oborze, zostawiły przy samej miedzy szeroki pas nietkniętej trawy.',
   'Po drugiej stronie rowu na sztachetach wiszą wyprane dziecięce koszule. Z każdej kapie jeszcze woda. Dopiero za płotem dostrzegasz w trawie wielką, na wpół zagrzebaną stalową dłoń.']),
  route('prGraves','Obejdę łąki przez cmentarz wojenny.',120,[
   'Małe żelazne krzyże kończą się tuż przy drodze. Z jednego zmywasz chustką błoto, bo wydaje ci się, że rozpoznajesz nazwisko. Jan Jankowski. Dwa kroki dalej ten sam napis, tylko rocznik inny. Na trzecim już nawet rocznik się zgadza.',
   boy?[5,'Grabarz mówił, że po wojnie z całej parafii przywozili mu te blaszki w worku.']:null,
   'U dołu ostatniej blaszki znajdujesz pod rdzą dwa otwory po nitach. Do krzyża ktoś przywiązał ją niedawno sznurkiem.']),
  route('prWreck','Wejdę na skrót pod Klęcznikiem. Zostanę na ścieżce.',60,[
   'Po godzinie marszu olszyna przerzedza się i jesteś prawie we wsi. Pod nogą maszyny ktoś ustawił kapliczkę. Przed figurą Matki Boskiej dwa słoiki z astrami, a w każdym zamiast wody pełno much.',
   'Od górnej krawędzi pancerza zwisa przewód. Kończy się tuż przy ścieżce, na wysokości twojej twarzy. Skóra na rękach zaczyna cię swędzieć.'])
 ];
});
S('prKneeler',0,52,'Pod Klęcznikiem','Do drogi zostało ci kilka kroków. Końcówka przewodu obraca się powoli, choć liście pod nogami nawet nie drgną.',s=>{
 const dest=s.flags.prAlone?'prGate':'prDesk';
 return [C('Ominę przewód i zejdę na drogę.',dest,'Kiedy wychodzisz na słońce, swędzenie na rękach powoli ustępuje.',{cost:1}),
  C('Mimo swędzenia podejdę bliżej. Obejrzę końcówkę.',dest,D(
   'Na mosiężnym zacisku widzisz wybite polskie litery i datę 1920. Pamiętasz, że o tej porze wrak stał tu już od kilku lat. Zapamiętujesz numer, zanim zejdzie ci z oczu podwójny obraz.'
  ),{cost:15,san:-1,flags:['prClamp']},[4,14],
  'Zanim zdążysz odczytać drobne litery, w gardle zbiera ci się ślina. Przychodzisz do siebie w rowie. Nad językiem masz pęcherz jak po wrzątku.',{cost:30,hp:-1,san:-1})];
});
S('prSettle',0,41,'Przy młynie',s=>D(
 'Na podwórzu stoją już trzy wozy. Zanim Walek zdąży podjechać do wagi, młynarz kredą wypisuje mu na burcie czwórkę.',
 s.flags.prBoard?'Franek zeskakuje na ziemię. Pochylony nad kołem czeka, aż Walek poda mu walizkę.':null,
 s.ride.price===s.ride.paid?[41,'Myśmy się już wczoraj policzyli. Niech ksiądz tylko zabierze swoje rzeczy.']:
 [41,s.ride.paid?'Pięćdziesiąt już mam. Reszta będzie '+zl(s.ride.price-s.ride.paid)+'.':'Za drogę należy się '+zl(s.ride.price)+'.']
),s=>{
 const r=s.ride,due=r.price-r.paid;
 return [
  station(s,'prPayRide',due?'Zapłacę Walkowi '+zl(due)+'.':'Podziękuję za drogę i zabiorę walizkę.','prGate',1,[
   due?'Odliczasz pieniądze. Walek chowa je do skórzanej sakiewki, którą nosi na szyi pod koszulą.':'Podajesz mu rękę. Ma na dłoni biały ślad po kredzie.',
   [41,'Przez podwórze będzie bliżej. Ta furtka przy gruszy.']
  ],{money:-due,account:'Walek',ride:{...r,paid:r.price,status:'done'},remove:['Kwit Walka']},['Walek']),
  due>0&&s.letter.held>0&&!s.flags.impostor&&takeFromReserve(s),
  due>0&&station(s,'prOweRide','„Nie zapłacę dziś. Może pan po pieniądze przyjść na plebanię?”','prGate',2,[
   'Walek ogląda się na wozy przed sobą, potem na młynarza, który zdążył już zniknąć w sieni.',
   [41,'Przecież teraz księdza do Nowogrodu nie odwiozę. Niech ksiądz zostawi u gospodyni. Odbiorę, jak będę z mąką.']
  ],{debt:due,creditor:'walek',ride:{...r,status:'done'},relations:{Walek:-1},remove:['Kwit Walka'],self:'Walek upomni się na plebanii o '+zl(due)+' za podwodę.'},['Walek'])
 ];
});

S('prDesk',0,5,'Za ostatnim zakrętem',s=>!s.flags.prListenBoy?D(
 'Franek siada na skraju rowu, żeby wysypać piasek z buta. Przepuszczacie dwie kobiety z koszami. Kiedy cichną ich głosy, chłopiec przesuwa się, robiąc ci miejsce.',
 [5,'Proszę księdza, a ksiądz będzie u nas uczył?']
):D(
 [5,'Czytać. Mama mi pokazuje, ale jak już po obrządku siądziemy, to ja zasypiam.'],
 'Na drodze do młyna pojawia się wóz. Franek odprowadza go wzrokiem i dopiero gdy wóz skręca na podwórze, pyta ciszej.',
 [5,'A jakbym z tatą przyszedł, to on też by mógł zostać? On by chciał umieć się podpisać. Tylko niech ksiądz nikomu nie mówi.']
),s=>!s.flags.prListenBoy?[
 station(s,'prListenBoy','Przysiądę obok. „A czego byś się chciał nauczyć?”','prDesk',1,[
  'Franek przez chwilę sznuruje but. Kiedy wreszcie się odzywa, głowę nadal trzyma przy kolanie.'],{},['Franek']),
 station(s,'prSkipBoy','„Najpierw muszę pomówić z proboszczem. Chodźmy już.”','prGate',1,[
  'Franek naciąga but i otrzepuje spodnie z piasku. Resztę drogi idzie przodem.'],{},['Franek'])
]:[
 C('„Masz moje słowo. Jeśli tata zechce, porozmawiam z nim na osobności.”','prGate',D(
  [5,'To ja mu dziś powiem. Tylko niech ksiądz zaczeka, aż mama odejdzie, dobrze?'],
  'Kiedy kiwasz głową, Franek z ulgą wypuszcza powietrze. Przez cały ten czas trzymał cię za rękaw.'
 ),{flags:['prPromise','prPermission'],relations:{Franek:1},self:'Obiecujesz Frankowi dyskrecję. Zgodę na naukę musi wyrazić sam Janek.'}),
 C('„A czemu miałbym o tym nikomu nie mówić?”','prGate',D(
  [5,'Bo się ostatnio w gminie śmiali. Tata trzy krzyżyki postawił, a ja mu na tym ostatnim kogutka dorysowałem.'],
  'Franek kreśli czubkiem buta krzyżyk na piasku. Z jednej strony dodaje dziób, z drugiej trzy długie pióra.',
  [5,'Żeby było wiadomo, który nasz. A oni zaraz, że tata nawet kurę podpisuje lepiej niż siebie.']
 ),{flags:['prFather'],relations:{Franek:1}}),
 C('„Dziś ci niczego nie obiecam, Franiu.”','prGate',D(
  [5,'To ja jutro po sumie jeszcze księdza złapię.'],'Franek rusza pierwszy i przytrzymuje ci gałęzie rozrośniętego żywopłotu.'
 ),{flags:['prLater']}),
 C('„Nie podejmę się tego. Spróbujcie u nauczyciela.”','prGate',D(
  [5,'U niego już byłem.'],'Franek czubkiem buta zasypuje dołek w piachu. Resztę drogi idzie o dwa kroki przed tobą.'
 ),{flags:['prNoLesson']}),
 C('„Nie powiem nikomu. Nawet twojemu tacie.”','prWordGiven',D(
  'Franek zerka na wystający ci z kieszeni grzbiet brewiarza.',
  [5,'A mógłby ksiądz jeszcze na tę książkę przysiąc?']),{flags:['prPromise'],cost:1}),
 C('Zawołam za przechodniem. „A wielu tu jeszcze takich, co się podpisać nie umieją jak Wyrzyk?”','prGate',
  'Człowiek na drodze staje i patrzy najpierw na ciebie, potem na chłopca. Franek schodzi z drogi. Do furtki plebanii idziesz już sam.',{cost:1,flags:['prBetrayed','prAlone'],relations:{Franek:-3},facts:[{who:[RPG.actor(s),'Franek','Przechodzień'],fact:'prBetrayed',source:'prDesk'}]})
]);
S('prWordGiven',0,5,'Dane słowo','Franek trzyma palec na wytartym grzbiecie brewiarza. Czeka.',[
 C('„Przysięgam.”','prGate','Kładziesz dłoń na okładce. Franek kiwa głową i zaraz pyta, czy do kuchni na plebanii można wejść od ogrodu, żeby go nikt nie widział.',{cost:1,flags:['prOath'],relations:{Franek:1}}),
 C('„Dałem ci słowo, Franiu. Książkę zostawmy w spokoju.”','prGate',D([5,'No dobrze. Tylko jak tata spyta, to ja pierwszy o niczym nie mówiłem.']),{cost:1}),
 C('„Nie będę przysięgał. Mogę spytać ojca, kiedy będzie sam?”','prGate',D([5,'Jak pójdzie po wodę. Do studni sam chodzi.']),{cost:2,flags:['prPermission']})
]);

function atGate(s){
 const f=s.flags,over=s.ride?.status==='missed'?refund(s.ride):0;
 return D(
  f.prRefund?'Z młyna wracasz tą samą ścieżką. Tym razem wiesz już, że żeby otworzyć furtkę, trzeba ją trochę unieść.':
  f.prBoardSolo||f.prAlone?'Po drugiej stronie młynarskiego podwórza widzisz nad żywopłotem krzyż. Przy furtce do ogrodu wisi tabliczka z godzinami przyjęć księdza proboszcza.':
  f.prBoard&&!f.prListenBoy?'Od młyna do furtki plebanii jest ledwie kilkadziesiąt kroków. Franek już dwa razy zaczynał od „proszę księdza” i za każdym razem milkł, gdy któryś z furmanów oglądał się za wami.':
  'Przed furtką plebanii Franek pokazuje ci okno kuchni. Za szybą schylona nad stolnicą kobieta zgarnia mąkę łokciem, bo obie ręce ma po nadgarstki w cieście.',
  over?'Z drogi widzisz przy młynie wóz Walka. Masz jeszcze kwit. Po potrąceniu 50 gr za wolne miejsce należy ci się '+zl(over)+'.':null);
}
S('prGate',0,50,'Pod gruszą',atGate,s=>{
 const f=s.flags,r=s.ride,over=r?.status==='missed'?refund(r):0;
 const withBoy=!f.prAlone&&!f.prBoardSolo&&!f.prRefund;
 return [
  C(over?'Zostawię nadpłatę Walkowi i wejdę na plebanię.':'Wejdę na plebanię.','prKitchen',D(
   withBoy?[5,'Niech ksiądz idzie od kuchni. Od frontu pies nie puści.']:null,
   withBoy?'Żegnasz się z Frankiem. Nim zdążysz postawić walizkę na progu kuchni, chłopiec jest już po drugiej stronie drogi.':'Z kuchni dobiega stukot wałka. Stawiasz walizkę na progu i pukasz.'
  ),{cost:2,...(over?{flags:['prForgo'],remove:['Kwit Walka']}: {})}),
  over>0&&station(s,'prRefund','Wrócę do młyna po '+zl(over)+'.','prGate',10,[
   withBoy?'Żegnasz się z Frankiem przy furtce. Idziesz za turkotem kół na młynarskie podwórze.':'Na młynarskim podwórzu odnajdujesz wóz z żytem.',
   [41,'Jużem myślał, że będę musiał księdza po wsi szukać.'],
   'Walek bierze od ciebie kwit. Pięćdziesiąt groszy zatrzymuje za miejsce, a pozostałe '+zl(over)+' wylicza ci na dłoni.'
  ],{money:over,account:'Walek',ride:{...r,paid:50},remove:['Kwit Walka']},['Walek']),
  f.prBoard&&!f.prListenBoy&&
   station(s,'prListenBoy','Odejdę z chłopcem za żywopłot. „Chciałeś mnie o coś spytać, Franiu?”','prDesk',1,[
    'Franek spogląda przez ramię. Stąd już nie widać młyna.',
    [5,'A ksiądz będzie u nas uczył?'],['ja','A czego byś się chciał nauczyć?']],{},['Franek'])
 ];
});

defineParish();

// J1–J7. Stare identyfikatory milk i mi* pozostają dla rozpoczętych zapisów.
const jdAt=RPG.at;
const jdFarms=[['jdHelena','Helena','czerwona tasiemka'],['jdPawluk','Pawluk','nacięcie na uchu'],['jdRose','Rozalia','niebieski sznurek'],['jdWidow','Tośka','biała szmatka']];
const jdFact=(s,fact,...people)=>[{fact,source:s.node,who:['milk',...people]}];
const jdFound=f=>f.kazikClue||f.jdMark||f.jdFileSeen;
const jdCount=f=>jdFarms.filter(([id])=>f[id+'Can']).length;
const jdWalk=(label,to,cost)=>C(label,to,label,{cost,travel:true});
function jdScene(id,face,title,describe,options){
 S(id,0,face,title,s=>describe(s,s.flags),s=>{
  if(s.time>=jdClose(id,s)||s.day===16&&['jdNight','jdWhistle','jdDairy'].includes(id))return [go('Wrócę na drogę.','jdRoad')];
  const list=options(s,s.flags).filter(Boolean);
  const end=s.time<jdAt(15,6)?jdAt(14,23):s.time<jdAt(16,6)?jdAt(16,6):jdAt(16,12);
  for(const c of list){
   if(c.to||c.ok.sleep)continue;
   if(c.test)c.failCost=c.fail.cost??c.ok.cost??c.cost??5;
   const until=s.time+Math.max(c.ok.cost??c.cost??5,c.failCost??0);
   if(until>jdClose(id,s))c.locked='Nie zdążysz przed zamknięciem.';
   if(until>end)c.locked=end===jdAt(14,23)?'Pora wracać na noc.':end===jdAt(16,6)?'Nie zdążysz przed świtem.':'Zaraz południe.';
   if(c.ok.travel&&until>=jdClose(c.ok.next,s))c.locked='Nie zdążysz przed zamknięciem.';
  }
  if(!['jdRoad','jdBed','jdSunday'].includes(id))list.push(go('Wrócę na drogę.','jdRoad'));
  return list;
 });
}
function jdClose(id,s){
 const day=Math.max(14,s.day);
 if(id==='jdCart')return jdAt(14,12,30);
 if(['jdForge','jdWheel','jdShop','jdPriest','jdRoom','jdBiel'].includes(id))return jdAt(day,18);
 if(id==='jdBolek')return jdAt(14,18,40);
 if(['jdDown','jdFirst','jdLast','jdAfter'].includes(id))return jdAt(14,22,30);
 if(id==='jdSuit')return jdAt(15,23);
 return Infinity;
}
function jdRoute(s,f){
 const fri=s.time<jdAt(15,6),sun=s.day===16,night=s.time>=jdAt(15,23)&&!sun;
 const day=Math.max(14,s.day),now=s.time;
 const early=fri&&now<jdAt(14,12),open=now>=jdAt(day,7)&&now<jdAt(day,18);
 const next=[jdAt(14,6),jdAt(14,7),jdAt(14,10),jdAt(14,12),jdAt(14,17,50),jdAt(14,18,30),jdAt(14,19),jdAt(14,23),jdAt(15,7),jdAt(15,12),jdAt(15,18),jdAt(15,23),jdAt(16,6),jdAt(16,10)].find(t=>t>now);
 return [
  sun?go('Wrócę przed sumą.','jdSunday'):jdWalk('Zajrzę do domu.','jdHome',5),
  !night&&jdWalk(early&&!f.jdHelenaCan?'Odbiorę mleko od Heleny.':'Zajdę do Wyrzyków.','jdHelena',10),
  !night&&jdWalk('Pójdę do Pawluków.','jdPawluk',12),
  !night&&jdWalk('Odwiedzę Rozalię.','jdRose',8),
  !sun&&!night&&jdWalk('Zajrzę do Tośki.','jdWidow',10),
  fri&&now>=jdAt(14,10)&&now<jdAt(14,12,30)&&jdWalk('Podejdę na rozstaje do woźnicy.','jdCart',10),
  open&&jdWalk('Zajdę do kuźni.','jdForge',12),
  open&&jdWalk('Pójdę do warsztatu Sawickich.','jdWheel',15),
  !night&&jdWalk('Pójdę na pastwisko pod Klęcznikiem.','jdField',f.jdLocal?12:25),
  fri&&now>=jdAt(14,17,50)&&now<jdAt(14,18,40)&&!f.jdBolekLeft&&jdWalk('Zaniosę Bolkowi śmietanę.','jdBolek',10),
  fri&&now>=jdAt(14,18,30)&&now<jdAt(14,22,30)&&jdWalk('Zajdę do Heleny na darcie pierza.','jdDown',10),
  ...jdExtra(s,f,open,night),
  next&&!(fri&&now>=jdAt(14,23))&&C('Zaczekam do '+RPG.clock(next)+'.',next===jdAt(16,6)?'jdSunday':'jdRoad',
   next===jdAt(14,10)?'Za młynem turkoce wóz. Nim dojedzie pod gruszę, zdążysz jeszcze wytrzeć ręce w fartuch.':night?'Przy pierwszym pianiu do domu wraca kot. Na twoim posłaniu zdążył się już zwinąć najmłodszy brat.':'Siadasz na przyzbie z koszykiem cerowania. Kiedy wstajesz, musisz chwilę postać w miejscu, żeby rozprostować kolana.',{cost:next-now}),
  !sun&&go(now<jdAt(day,19)?'Spędzę resztę dnia w domu.':'Wrócę do domu na noc.','jdBed')
 ];
}
jdScene('jdRoad',51,'Między zagrodami',(s,f)=>D(
 s.day===16?'Zza sadu widać ludzi idących już do kościoła. Pod płotem stoi pusty wóz Wyrzyków.':
 s.time<jdAt(14,12,30)?'Woźnica z Łomży ma być pod gruszą od dziesiątej do wpół do pierwszej. Odebrane bańki · '+jdCount(f)+' z 4.':
 s.day===14?(s.time>=jdAt(14,22,30)?'U Wyrzyków pogasili lampy. Ostatnie kobiety wracają z miskami pod pachą.':
  (f.jdFeathers?'Z podwórza Wyrzyków jeszcze słychać śmiechy.':'Helena prosiła, żeby na wieczór przynieść własną miskę do pierza.')+(!f.jdCreamSale&&s.time<jdAt(14,18,40)?' O szóstej Bolek czeka na śmietanę.':'')):
 s.period===3?'Na drodze od rzeki kładzie się mgła. W domu Tośki świeci się jeszcze małe boczne okno.':f.jdCarrier?'Masz już transport na poniedziałek. Pod kuźnią ktoś właśnie zaprzęga konia.':s.time<jdAt(15,18)?'O szóstej wieczorem zamkną sklep i kuźnię. Do poniedziałku musisz jeszcze znaleźć kogoś, kto zabierze mleko do miasta.':'Pod kuźnią zgasła lampa. W domu matka szykuje kolację.',
 !f.jdReturn&&!f.jdResell&&s.time>=jdAt(14,12,30)&&'Na gwoździu przy furtce wisi kwit odmowy. Woźnica zostawił u was wszystkie cztery wczorajsze bańki.',
 f.jdFileSeen&&!f.miSawClasp&&'W kuźni Hanka trzymała dawniej pod ladą całe pudełko używanych narzędzi.'
),jdRoute);
jdScene('jdBed',85,'Łóżko pod oknem',(s,f)=>D(
 s.time<jdAt(14,12,30)&&!f.jdReturn?'Jeżeli zostaniesz w domu, Janina odbierze od woźnicy wczorajsze bańki. O zapłatę nie będzie się z nim spierała.':
 s.time<jdAt(Math.max(14,s.day),19)?'Przy kuchni czeka na ciebie cebrzyk z namoczonym praniem. Na dolnej żerdzi za piecem wiszą jeszcze mokre pończochy dzieci.':
 s.day===15&&s.time>jdAt(16,2)?'Do szóstej zostało mniej niż cztery godziny. Rano będziesz niewyspana.':'Matka podkłada drewniak pod drzwi, żeby ich po nocy wiatr nie otwierał.',
 s.day===15&&!f.jdCarrier&&'Na poniedziałek wciąż nie masz umówionego wozu.',
 s.time<jdAt(14,23)&&jdCount(f)>0&&!f.jdLoad&&!f.jdSold&&'Do rana piątkowy udój skwaśnieje. W kuchni możesz jeszcze zrobić z niego ser.',
 s.day===15&&f.jdCall&&!f.jdWatch&&s.time<jdAt(15,23)&&'Tośka liczy na twoją pomoc w nocy.'
),(s,f)=>{
 const fri=s.time<jdAt(15,6);
 const daytime=s.time<jdAt(fri?14:15,19);
 return [C((daytime?'Zostanę przy gospodarstwie. Wyjdę o szóstej ':'Prześpię się do szóstej ')+(fri?'w sobotę.':'w niedzielę.'),fri?'jdRoad':'jdSunday',D(
  daytime&&'Zanim ostatnia koszula zawiśnie na żerdzi, w kuchni trzeba zapalić lampę. Matka stawia ci pod nosem miskę kartofli i sama kończy cerowanie.',
  fri&&!f.jdReturn&&'Na wieczór w sieni stoją cztery pełne bańki. Matka bez słowa podaje ci kwit odmowy.',
  fri?'Budzisz się, bo Józek próbuje po cichu wysunąć spod twojego łóżka skrzynkę z gwoździami. Wczoraj obiecał matce, że naprawi wózek.':'Kiedy otwierasz oczy, matka klęczy przed kufrem. Po całej izbie pachnie suszoną miętą, którą przekłada odświętne ubrania.'),
  {cost:jdAt(fri?15:16,6)-s.time,sleep:true}),go('Jeszcze nie teraz.','jdRoad')];
});
function jdBootFix(s,f){
 if(!f.jdBootCheck||f.jdBootBought||!owns(s,'Skrawek skóry'))return null;
 return act(s,'jdBootFix','Podszyję Józkowi podeszwę kawałkiem skóry.',D(
  'Józek klęczy na ławie i obiema rękami trzyma ci but na kolanie. Ilekroć przeciągasz dratwę przez skórę, podskakuje mu broda.',
  [31,'A jak mi noga urośnie?'],
  ['ja','To będą na najmłodszego.'],
  'Kiedy przeciągasz ostatni ścieg, Józek podsuwa ci pod rękę nożyczki. Sam obcina nitkę i od razu ciągnie za supeł, ile ma siły.'),
  {cost:45,remove:['Skrawek skóry'],flags:['jdBootFixed'],relations:{Józek:1}});
}
function jdOffcut(s,f){
 return f.jdBootCheck&&!f.jdBootBought&&!f.jdBootFixed&&!owns(s,'Skrawek skóry')&&act(s,'jdOffcut','Pomogę Hance przy uprzęży w zamian za skrawek skóry na but Józka.',D(
  'Na natłuszczenie dwóch uprzęży schodzi ci pół puszki łoju. Kiedy rozwieszasz ostatnie lejce, Hanka wyszukuje w ścinkach kawał juchtu i przykłada do niego twój sznurek.',
  [2,'A na drugi but nie chcesz?'],['ja','Drugi jeszcze trzyma.'],
  'Hanka składa skórę na pół i dopiero wtedy przykłada nóż.'),{cost:30,add:['Skrawek skóry']});
}
function jdHomeOptions(s,f){
 return [
  go('Zajrzę do skrzyni z wyprawą.','jdChest'),go('Pójdę do obory.','jdBarn'),
  s.time<jdAt(14,10)&&act(s,'jdFire','Rozpalę pod kuchnią, żeby mama mogła jeszcze poleżeć.',D('Wyciągasz spod łóżka wiązkę suchych szczap. Matka spod kołdry dyktuje ci, którą masz włożyć pierwszą.',[30,'Tę grubą zostaw. Jakbym chciała dom ogrzać, tobym sama wstała.']),{cost:12,relations:{Janina:1}}),
  s.time<jdAt(14,10)&&act(s,'trustedJozek','„Józiu, pomożesz mi dziś przy mleku? Dam ci osiem groszy”.',D([31,'Z góry.'],'Jeszcze przed chwilą nie szło go dobudzić. Teraz siedzi na łóżku i liczy pieniądze na gołym kolanie.',[31,'Kartkę od furmana też wziąć?'],['ja','Weź. I nie składaj na pieczątce.']),{cost:5,money:-8,add:['Pokwitowanie za czwartek'],relations:{Józek:2}}),
  s.time<jdAt(14,9)&&act(s,'jdBreakfast','Nakarmię dzieci przed szkołą.',D('Józek dłubie w kaszy tak długo, aż na dnie miski ukazuje się niebieski kogut. Młodsze siedzą już w czapkach i czekają, czy w ich miskach też się jakiś trafi.'),{cost:f.jdFire?15:25,relations:{Janina:1,Józek:1}}),
  act(s,'jdWinter','Wezmę z puszki dwa złote odłożone na opał.',D('Na dnie zostają trzy guziki i karteczka z ceną fury drewna. Matka odwraca ją i podaje ci ołówek.',[30,'Napisz, ile wzięłaś. Żebym potem po kątach nie szukała.']),{cost:2,money:200,account:'Opał',self:'Z pieniędzy na opał wzięłaś dwa złote.'}),
  f.jdWinter&&act(s,'jdWinterBack','Odłożę z powrotem dwa złote na drewno.','Matka przelicza pieniądze i rozdziera karteczkę na cztery równe części.',{cost:2,money:-200,account:'Opał',self:'Oddałaś pieniądze na opał.'}),
  (f.jdFileSeen||f.jdMark)&&act(s,'jdMother','Powiem mamie o trzech karbach.',D('Matka ociera ręce o spódnicę. Gdy opowiadasz o nacięciach, zagląda ci do koszyka.',[30,'Widziałaś, żeby sam je robił?'],['ja',f.jdFileSeen?'Na pilniku. Pamiętam nawet, jak sobie przy tym palec rozciął.':'Na jego pilniku były takie same. Tylko ten przecinak… nie, tego przy nim nie widziałam.'],[30,'To idź do jego matki. Tylko, Jadźka, nie zaczynaj tak jak ze mną. Myślałam, żeś go widziała.']),{cost:10,facts:jdFact(s,'marks','Janina'),relations:{Janina:1}}),
  (s.period!==3||s.time<jdAt(14,6))&&act(s,'jdBootCheck','Obejrzę, co Józek nawpychał do buta.',D(
   'Z lewego buta wyciągasz złożoną we czworo kartkę. Po jednej stronie Józek wypisał rząd równiutkich ósemek. Po drugiej, akurat pod dużym palcem, woda rozmyła atrament.',
   [31,'Tylko mi jej nie podrzyj.'],
   'Przez dziurę w podeszwie widzisz własny fartuch. Bierzesz z parapetu sznurek i wiążesz na nim dwa supełki, jeden przy pięcie, drugi przy palcach brata.',
   [31,'Jeszcze kawałek, Jadźka. Na onucę.']),
   {cost:3}),
  f.jdBootCheck&&!f.jdBootBought&&!f.jdBootFixed&&!owns(s,'Skrawek skóry')&&act(s,'jdBootWait','Najpierw policzę, ile zostanie po wypłatach za mleko.',D(
   'Zaznaczasz paznokciem w zeszycie, gdzie kończą się cudze pieniądze. Józek przez chwilę zagląda ci przez ramię, po czym bez słowa składa kartkę i wsuwa ją do buta.'),{cost:2}),
  s.period!==3&&jdBootFix(s,f),
  ...jdAtHome(s,f)
 ];
}
jdScene('jdHome',85,'Pod kuchnią',(s,f)=>D(
 s.time===jdAt(14,4,45)?'Po ciemku wsuwasz stopę w chodak i trafiasz piętą na coś twardego. Wytrząsasz na podłogę trzy orzechy. Kiedy ostatni toczy się pod łóżko Józka, spod pierzyny wysuwa się ręka.':'Z sieni ciągnie zapachem jabłek. Na ławie leży otwarty zeszyt z rachunkami.',
 s.time<jdAt(14,10)&&[30,'Helena kazała ci zajść z rana. A jak będziesz koło kuźni, to upomnij się u Władka o moją pokrywkę.'],
 s.time<jdAt(14,12,30)&&(f.jdReturn?'Czwartkowy rachunek masz już zamknięty.':'Pod gruszą między dziesiątą a wpół do pierwszej możesz upomnieć się o zapłatę za wczoraj.')+(f.jdLoad?' Dzisiejszy udój jest już na wozie.':f.jdBroken?' Piątkowe mleko musisz sprzedać we wsi.':' Do wpół do pierwszej woźnica przyjmuje też dzisiejszy udój.'),
 f.jdBootCheck&&!f.jdBootFixed&&!f.jdBootBought&&(owns(s,'Skrawek skóry')?'Na skórze, którą przyniosłaś, matka położyła szydło i szpulkę dratwy.':'Sznurek z miarą Józkowej stopy masz w kieszeni. '+(s.time>=jdAt(15,18)?'Kupiec zwinął już kram. Po skórę na łatę możesz jeszcze zajść jutro do Hanki.':'Na kramie przy studni bywają używane buty. Po skórę na łatę możesz też zajść do kuźni.')),
 f.jdBootBought&&'Józek postawił swoje stare buty obok łóżka najmłodszego.',
 f.jdWinter&&!f.jdWinterBack&&'Pod puszką na opał wystaje róg twojej kartki.'
),jdHomeOptions);
jdScene('jdChest',19,'Niedoszyty rękaw',(s,f)=>D(
 f.jdShirt?'Na dnie zostało jeszcze pięć łokci płótna. Złożenia widać nawet pod światło.':
 'Szukasz płótna na koszulę dla Józka. Pierwszy pod rękę wpada ci kołnierzyk z wyhaftowanym K. Rękaw, którego nie zdążyłaś wszyć, matka przypięła szpilką, żeby się nie zapodział.',
 !f.jdShirt&&'Przed czterema laty, kiedy Kazik poszedł po części do wraku, do waszego ślubu brakowało trzech tygodni. Przez pierwszą zimę co sobotę prałaś tę koszulę, żeby nie pożółkła.'
),(s,f)=>[
 !f.jdShirt&&act(s,'miCut','Skroję z niej koszulę dla Józka.','Zbierasz na ramionach, podwijasz mankiety. Najdłużej schodzi ci przy odpruwaniu litery. Żaden ścieg nie chciał ci wtedy wyjść tak równo jak tamto K.',{cost:60,flags:['jdShirt'],stats:{3:1},relations:{Józek:1}}),
 !f.jdShirt&&act(s,'jdSew','Doszyję rękaw.','Kiedy kończysz, z przyzwyczajenia wbijasz igłę w lewy mankiet. Kazik zawsze się o to złościł.',{cost:45,flags:['jdShirt'],add:['Koszula ślubna']}),
 !f.jdShirt&&act(s,'jdBundle','Zawinę koszulę, żeby zanieść ją Sawickim.','Przekładasz rękaw papierem i związujesz pakunek tasiemką.',{cost:4,flags:['jdShirt'],add:['Koszula ślubna']}),
 !f.jdShirt&&act(s,'jdFold','Schowam ją na dnie.','Pod prześcieradłami znajdzie ją tylko matka. Ona wie, co tam leży.',{cost:2,flags:['jdShirt']}),
 go('Wrócę do izby.','jdHome')
]);
jdScene('jdBarn',31,'Pod kreską',(s,f)=>D(
 !f.jdTin&&'W nocy mleko z własnego udoju stało w starej mleczarni. Józek przyniósł je w tej samej wgniecionej kance, w której je tam zaniosłaś.',
 f.jdTin?'Po kance został na ławie wilgotny krążek.':f.jdBlame?[31,'To sobie sama noś.']:f.miCream?'Pod kreską, którą wydrapałaś na cynie, mieści się jeszcze cała szerokość palca.':[31,'Poczekaj, nie przelewaj. Pamiętasz, dokąd wczoraj było?'],
 f.miCream&&!f.miHand&&s.hidden.miPrint&&'W świetle z otwartych wrót widać na pokrywce pięć tłustych smug. Zbiegają się tak blisko siebie, że wszystkie zakrywasz jednym palcem.'
),(s,f)=>[
 !f.jdBlame&&!f.jdTin&&act(s,'miCream','Przemierzę mleko z Józkiem.',D('Po ostatniej pełnej kwarcie Józek sięga po następny kubek. Z dna zlewa się ledwie parę kropel.',[31,'A stała na gazecie. Patrz, suchutka.'],'Zeszłej zimy brat tak długo sypał mąkę pod progiem, aż po śladach doszedł, którędy kuna włazi do kurnika. Teraz przynosi ci garść w chustce.'),{cost:15,add:['Wgnieciona kanka','Mąka w chustce'],flags:['dentedCan'],relations:{Józek:1}}),
 !f.miCream&&!f.jdTin&&act(s,'jdBlame','„Józek, ileś wypił? Tylko mi nie łżyj”.',D('Brat wyjmuje z kieszeni klucz do mleczarni, kładzie go pod progiem i przydeptuje obcasem.',[31,'Teraz to już będziesz wiedziała, że nie ja.']),{cost:2,relations:{Józek:-2}}),
 !f.miCream&&act(s,'jdTin','Oddam wgniecioną kankę na cynę za 45 gr.','Pawluk daje ci za nią czterdzieści pięć groszy. Ma z czego wykroić łatę na rynnę.',{cost:15,money:45,account:'Pawluk'}),
 f.miCream&&noticed(s,'miPrint',[4,15])&&act(s,'miHand','Obrysuję tłusty ślad na pokrywce.','Obwodzisz smugi na pergaminie. Po odwróceniu kartki widzisz pięć paluszków i kawałek dłoni wielkości twojego paznokcia.',{cost:5,add:['Odcisk na pergaminie']}),
 go('Wrócę do kuchni.','jdHome')
]);
function jdOwed(f,id){
 if(f[id+'Paid']||id==='jdWidow'&&f.jdAdvance)return 0;
 return 40;
}
function jdBills(s,f){
 return jdFarms.map(([id,name])=>{
  const amount=jdOwed(f,id);
  if(!amount)return null;
  return act(s,id+'Paid','Odliczę za czwartek 40 gr · '+name+'.',
   'Przy nazwisku w zeszycie stawiasz krzyżyk dopiero wtedy, kiedy pieniądze przejdą z ręki do ręki.',{cost:10,money:-amount,relations:{[name]:1},account:name});
 });
}
function jdCollect(s,id){
 const [,name,mark]=jdFarms.find(a=>a[0]===id);
 return s.time<jdAt(14,12)&&!(id==='jdRose'&&s.flags.jdBlameRose)&&!s.flags.jdLoad&&act(s,id+'Can','Zabiorę poranny udój.',
  'W zeszycie przy wpisie „'+name+'” dopisujesz znak bańki. Tym razem to '+mark+'. Wózek osiada trochę niżej na osi.',{cost:s.flags.trustedJozek?10:15});
}
jdScene('jdHelena',16,'Za oborą Wyrzyków',(s,f)=>D(
 f.jdSafe?'Łaciata je siano przy studni. Helena przywiązała ją tak krótko, że ledwie może opędzić się ogonem.':
 'Helena szoruje piaskiem wnętrze bańki. Na widok twojego wózka odlewa ostatnią wodę do koryta. Nawet prosięta odwracają od niej ryje.',
 f.jdSource&&!f.jdCow&&'Masz w koszyku czerwoną tasiemkę z bańki, w której znalazłaś rdzawy osad.'
),(s,f)=>[
 jdCollect(s,s.node),
 act(s,'jdCow',f.jdSource?'„Helka, to twoja bańka. Gdzieś wczoraj pasła?”':'„A Łaciata dalej wam przez płot łazi?”',D(
  f.jdSource?[16,'Na łące za rowem, tam gdzie zawsze. A potem mi zginęła.']:[16,'Teraz to już i przez płot nie musi. Franuś jej wczoraj zostawił otwartą furtkę.'],
  'Helena wyciera ręce o zapaskę i podchodzi do futryny. Wysoko nad głową zaznacza paznokciem kreskę w drewnie.',
  [16,'Wiesz, gdzie ją znalazłam? Pod Klęcznikiem. Piła z takiej dziury w żelazie, o, tu by mi wypadła.'],
  'Wspinasz się na palce, żeby przyłożyć brodę do kreski. Brakuje ci jeszcze dobrej piędzi.'),{cost:6,flags:['jdPasture']}),
 f.jdCow&&!f.jdSafe&&s.time<jdAt(15,18)&&jdWalk('Pójdę z Heleną pod Klęcznik.','jdField',20),
 s.day===15&&act(s,'jdJan','Zapytam Janka, co Kazik sprzedawał przed naszym ślubem.',D(
 'Janek odkłada miarkę i zagląda do izby. Franek podnosi głowę znad talerza.',
 [17,'Synku, skocz do matki po drugą łyżkę.'],[5,'Ale ja mam.'],[17,'Ja nie mam.'],
 'Kiedy drzwi się zamykają, Janek wyciąga spod ławy niewielką obręcz z trzema żelaznymi zębami.',
 [17,'Tego nie chciał sprzedać za żadne pieniądze. Kazał mi drugą taką u Hanki zamówić.']),{cost:10,flags:['kazikClue'],relations:{Janek:1}}),
 s.time>=jdAt(14,12,30)&&jdBills(s,f)[0]
]);
jdScene('jdPawluk',35,'Przy studni Pawluków',(s,f)=>D(
 'Na desce do prania stoi dzbanek z wodą. Pawluk zasłania go fartuchem. Przez płótno widać, jak woda ciemną plamą podchodzi mu pod sam brzuch.',
 f.jdCaught&&[35,'Pojutrze oddam, com ci wody dolał. W mleku, ma się rozumieć.']
),(s,f)=>[
 jdCollect(s,s.node),
 !f.jdHush&&act(s,'jdCaught','Porównam śmietankę w bańce z tą w garnku.',D('Z garnka zbierasz pełną łyżkę kożucha. Z bańki, choćbyś się jak starała, wychodzi niecałe pół.',[35,'A ty byś dwie krowy za jedną wykarmiła?'],'Pawluk wylewa resztę do świńskiego koryta. Przynosi drugą bańkę i czeka, aż spróbujesz.'),{cost:15,relations:{Pawluk:-1}}),
 !f.jdCaught&&act(s,'jdHush','„Daj dwadzieścia groszy i nic nie widziałam”.',D('Pawluk zdejmuje z gwoździa kapelusz i wyławia monetę zza potnika.',[35,'A jak piekarz pozna, to drugie dwadzieścia jemu?']),{cost:3,money:20,account:'Pawluk'}),
 s.time>=jdAt(14,12,30)&&jdBills(s,f)[1],
 s.day>=15&&jdDeal(s,'jdJoint','Umówię wspólny wóz z Pawlukiem. Mój udział to 5 gr dziennie.',D([35,'Wy dajecie owies, ja kobyłę. W razie czego pamiętaj, że to twoja matka ze mną gadała. Moja się jeszcze za karty gniewa.']),f.jdCaught?null:[0,12])
]);
jdScene('jdRose',1,'Pod progiem',(s,f)=>D(
 'Rozalia cedzi mleko przez płótno. Kiedy wykręca ostatnie krople, na dnie garnka wciąż prześwituje polewa.',
 f.jdBlameRose?'Rozalia na twój widok odstawia mleko za drzwi. Zostaje na progu z wyciągniętą ręką.':f.jdSnake?'W szparze pod belką coś zaszeleściło. Rozalia podstawia pod próg spodek.':'Łyżkę z każdej miski odkłada na ukruszony spodeczek.'
),(s,f)=>[
 jdCollect(s,s.node),
 !f.jdBlameRose&&act(s,'jdSnake','„Komu tak odejmujecie po łyżce?”',D([1,'A komuś ty u babki pod schodkiem mleko nosiła?'],['ja','Wężowi. Ale ja go ani razu nie widziałam.'],[1,'Za to on ciebie widział. Jak się wyniesie, zobaczysz, ile ci myszy w zimie zjedzą.']),{cost:5}),
 !f.jdBlameRose&&act(s,'jdHerbs','Poproszę o coś na kaszel matki.',D('Rozalia odrywa od powały pęczek suszonych kwiatów. Na odchodnym prosi, żebyś zajrzała też do Tośki.',[1,'Już drugą noc mała przez sen rączkami odgania.']),{cost:8,add:['Suszony kwiat lipy'],flags:['jdCall']}),
 !f.jdBlameRose&&f.jdWhistled&&act(s,'jdAskWind','„Słyszeliście kiedy, żeby pod kolanem kto gwizdał?”',D('Rozalia przestaje skubać miętę.',[1,'A odpowiedziałaś?'],f.jdAnswered?['ja','Raz.']:[1,'Ja tam na wszelki wypadek ust nawet do pacierza nie otwieram.']),{cost:5}),
 s.time>=jdAt(14,12,30)&&jdBills(s,f)[2]
]);
jdScene('jdWidow',29,'Na palcach',(s,f)=>D(
 'Tośka otwiera ci boso. Zanim pozwoli wjechać wózkiem na podwórze, sama przytrzymuje psu pysk.',
 !f.jdAdvance&&!f.jdWidowPaid&&[29,'Miałabyś dla mnie te czterdzieści groszy? Zanim aptekarz do miasta wróci.'],
 f.jdAdvance&&'Na oknie obok łyżeczki stoi już buteleczka z karteczką od aptekarza.'
),(s,f)=>[
 jdCollect(s,s.node),
 !f.jdWidowPaid&&act(s,'jdAdvance','Wypłacę Tośce 40 gr za czwartek z własnej kieszeni.',D('Tośka bierze pieniądze w garść. Dopiero teraz widzisz, że drugą ręką przez cały czas kołysała dziecko w zapasce.',[29,'Jakbyś w sobotę na noc mogła zajść… Jak mała zaczyna się dusić, to ja nie wiem, co robić.']),{cost:4,money:-40,account:'Tośka',flags:['jdCall'],relations:{Tośka:2}}),
 act(s,'jdPromise',s.day===15?'„Co jej jest? Przyjść dziś na noc?”':'„Co jej jest? Przyjść jutro na noc?”',D([29,'Jak się kładzie, to prosi, żeby jej nie pozwolić zasnąć. A mnie się oczy same zamykają.']),{cost:5,flags:['jdCall']})
]);
function jdCartOptions(s,f){
 if(s.time>=jdAt(14,12,30))return [];
 const n=jdCount(f);
 const paid=(money,extra={})=>({money,account:'Woźnica',cost:10,flags:['jdReturn'],...extra});
 const grab={add:['Pilnik Kazika'],flags:['kazikClue','jdFileDone']};
 return [
  !f.jdReturn&&act(s,'jdSource','Spróbuję z każdej wczorajszej bańki osobno.',D('W trzech mleko już lekko podeszło śmietanką. Z czwartej wyławiasz rdzawą grudkę. Kiedy rozcierasz ją między palcami, na skórze zostaje zapach miedzi.',f.jdHelenaCan?'Wystarczy porównać obie czerwone tasiemki. To bańka Heleny.':'Rozwiązujesz czerwoną tasiemkę. Pod spodem zostało jeszcze wydrapane gwoździem W, które Franek postawił na obu bańkach matki.'),{cost:f.jdHelenaCan?5:15}),
  !f.jdReturn&&owns(s,'Pokwitowanie za czwartek')&&act(s,'jdPaper','Pokażę mu kwit bez zastrzeżeń. Za cztery bańki należy się 1,80 zł.',D('Przykładasz palec do pieczątki. Woźnica odwraca kartkę, sprawdza jeszcze raz i woła do Józka.',[37,'Tyś ją tak gładko przechował?'],[31,'Zawsze noszę w czapce.'],[37,'A ja, durny, portfel kupiłem.']),paid(180,{cost:3,remove:['Pokwitowanie za czwartek']})),
  !f.jdReturn&&act(s,'jdBargain','„Dobre mleko mieliście odebrać. Za trzy bańki proszę 1,35 zł”.',D([37,'A niech tam. Ale tę z czerwoną wstążką następnym razem sama wypijesz.'],'Wsypuje ci drobne do fartucha. Choćbyś oddała gospodyniom cały zarobek, do wczorajszego udoju musisz jeszcze dołożyć dwadzieścia pięć groszy.'),paid(135),f.jdSource?null:[0,12],D([37,'Piekarz mnie nie zapłacił. Mam ci z własnego dać?'],'Woźnica zatrzaskuje portfel. Zdejmuje wszystkie cztery bańki z wozu.'),paid(0,{flags:['jdReturn','miLost']})),
  !f.jdReturn&&act(s,'jdThreat','„To chodźmy do sołtysa. Przy nim powiesz, kiedyś ostatnio szorował beczki”.',D('Woźnica ze złością wylicza całą należność. Potem zrzuca z kozła powróz, którym przywiązywał twoje bańki.',[37,'Od poniedziałku szukaj sobie innego.']),paid(180,{flags:['jdReturn','jdBroken'],relations:{Woźnica:-2}})),
  !f.jdReturn&&act(s,'jdBlameRose','Obwinię Rozalię. Niech jej potrąci za jedną bańkę.',D('Woźnica oddaje ci pieniądze za trzy. Zanim zdążysz schować je do kieszeni, widzisz za wozem Rozalię. Przyszła odebrać pocztę.',[1,'Daj mi teraz mój grosz i więcej po mleko nie przychodź.']),paid(135,{flags:['jdReturn','jdBroken'],relations:{Rozalia:-3},village:'Rozalia wykreśliła Kłosów z dostaw.'})),
  !f.jdReturn&&act(s,'jdRefuse','Odbiorę wczorajsze mleko bez zapłaty. Zerwę umowę.','Woźnica przekreśla rachunek. Przynajmniej do wieczora masz czas, żeby sprzedać dobre mleko we wsi.',paid(0,{flags:['jdReturn','miLost','jdBroken']})),
  n>0&&!f.jdBroken&&!f.jdSold&&act(s,'jdLoad','Załaduję dzisiejsze bańki ('+n+'). Odbiorę '+zl(n*45-(f.jdHush&&f.jdPawlukCan?45:0))+'.',
   f.jdHush&&f.jdPawlukCan?'Piekarz przysłał miarkę do sprawdzania mleka. Przy bańce Pawluka woźnica pokazuje ci, jak głęboko tonie. Odlicza o jedną stawkę mniej.':'Woźnica płaci za dzisiejszy udój przy załadunku. Prosi cię, żebyś jutro zawczasu dała znać, czy ma zajechać w poniedziałek.',
   {cost:f.trustedJozek?10:20,money:n*45-(f.jdHush&&f.jdPawlukCan?45:0),account:'Piątkowy odbiór'}),
  act(s,'jdFileSeen','Przyjrzę się, czym woźnica piłuje sprzączkę.',D('Kiedy przekłada pilnik do drugiej ręki, odsłania trzy karby. Ostatni jest głębszy. Właśnie na nim Kazikowi omsknął się nóż. Trzymałaś mu wtedy palec nad miednicą, żeby nie nakapał na świąteczne spodnie.',
   f.trustedJozek?[31,'Jadźka? Mam już puszczać?']:'Woźnica przesuwa opuszkiem po spiłowanym brzegu i dmucha, żeby strącić opiłki.'),{cost:1}),
  f.jdFileSeen&&!f.jdFileDone&&act(s,'jdFileAsk','„Skąd pan ma ten pilnik?”',D([37,'A co, kradziony?'],'Dopiero teraz podnosi głowę. Przez chwilę patrzy ci w twarz, po czym odwraca pilnik trzonkiem do góry.',[37,'Od tej waszej kowalki. Kupiłem, jak mi się oś złamała. A czemu pytasz?']),{cost:2,flags:['kazikClue']}),
  f.jdFileAsk&&act(s,'jdFileWhen','„Którego to było roku?”',D([37,'A czekaj. Starsza mi się wtedy rodziła. We wrześniu skończyła trzy.']),{cost:2}),
  f.jdFileAsk&&!f.jdFileDone&&act(s,'jdBorrow','Powiem mu, czyj to był pilnik. Poproszę do niedzieli.',D('Słucha, przeciągając bez końca rzemień przez palce.',[37,'Weź. W niedzielę u was przed sumą odbiorę.']),{cost:5,...grab,flags:[...grab.flags,'jdLoan']}),
  f.jdFileAsk&&!f.jdFileDone&&act(s,'jdBuyFile','Odkupię go za osiem groszy.','Masz tak zgrabiałe palce, że woźnica sam musi rozwiązać węzełek na chustce.',{cost:3,money:-8,...grab}),
  f.jdFileSeen&&!f.jdFileDone&&act(s,'jdSteal','Spróbuję schować pilnik do rękawa.','Podajesz woźnicy uzdę. Zanim się obejrzy, pilnik leży już na dnie koszyka.',{cost:1,...grab},[3,15],D([37,'A ty gdzie z tym?'],'Wyrywa ci pilnik i chowa go pod siedzeniem.'),{cost:2,flags:['jdFileDone','jdBroken'],relations:{Woźnica:-2}}),
  f.trustedJozek&&!f.jdReturn&&act(s,'jdDelegate','Niech Józek odbierze za mnie 1,80 zł. W tym czasie przypilnuję konia.',D('Klacz ciągnie cię ku trawie. Za wozem Józek po raz trzeci liczy drobne.',[37,'Chłopcze, jak u mnie było sto osiemdziesiąt, to u ciebie też będzie.'],[31,'U mnie jest sto dziewięćdziesiąt.'],'Woźnica zaraz znajduje czas, żeby przeliczyć sam. Oddaje ci równo złoty osiemdziesiąt.'),paid(180,{cost:8,remove:['Pokwitowanie za czwartek'],relations:{Józek:1}})),
  jdFound(f)&&jdWalk('Zostawię wózek pod gruszą i pobiegnę do Hanki.','jdForge',10)
 ];
}
jdScene('jdCart',58,'Przy pękniętej sprzączce',(s,f)=>D(
 s.time>=jdAt(14,12,30)?'Pod gruszą zostały dwa mokre ślady po kołach.':f.jdReturn?'Woźnica ma jeszcze odebrać pocztę. O wpół do pierwszej ruszy, choćby deszcz lał jak z cebra.':'Woźnica zsuwa na brzeg wozu cztery wczorajsze bańki. Klacz raz po raz kładzie uszy, kiedy po sprzączce uzdy zgrzyta pilnik.',
 !f.jdReturn&&s.time<jdAt(14,12,30)&&[37,'Piekarz za wczorajsze nie płaci. Masz, spróbuj. Ja już całą drogę mam w gębie, jakbym miedziaka ssał.'],
 s.time<jdAt(14,12,30)&&f.jdFileSeen&&!f.jdFileDone&&'Woźnica odłożył pilnik na koźle. Z miejsca, w którym stoisz, możesz dosięgnąć rękojeści.'
),jdCartOptions);

jdScene('jdField',52,'Tam, gdzie trawa jeszcze zielona',(s,f)=>D(
 'Na drodze do pastwiska mijasz rząd dziecięcych koszul rozwieszonych między dwoma słupkami wojskowego płotu. Wysoko nad praniem, w szerokiej szczelinie pod kolanem Klęcznika, jaskółki pobudowały sobie gniazda.',
 f.jdSafe?'Przy płocie został już tylko odcisk racic w błocie.':'Na trawie osiadł szron. Helena mocuje się z furtką. Przy samej rurze, tam gdzie Łaciata wsadza łeb w otwór po wyrwanej płycie, kępy sięgają ci po kolana.',
 f.jdWater&&'Od wodopoju ciągnie się wzdłuż ogrodzenia ścieżka. Po paru krokach wszystkie racice skręcają w lewo. Prosto przez trawę idzie jeden ślad po ciężkim bucie.'
),(s,f)=>[
 act(s,'jdWater','Sprawdzę, skąd krowa pije.',D('Woda w zagłębieniu pancerza jest ciepła. Przy dnie pod palcem rozsypuje się rdzawy osad. Na drugim końcu zbiornika, między łodygami, leżą brzuchem do góry dwa szpaki.',f.jdSource&&'Wycierasz palce o fartuch. Zostały takie same smugi jak po płukaniu bańki Heleny.'),{cost:10}),
 !f.jdSafe&&act(s,'jdLure','Wyprowadzę Łaciatą, podtykając jej garść koniczyny.','Zwierzę podąża za dłonią, póki nie dochodzicie do jasnej smugi w trawie. Musisz obejść ją szerokim łukiem. Przy furtce Helena przejmuje od ciebie postronek.',{cost:f.jdCow?10:25,flags:['jdSafe','miSaved'],relations:{Helena:2},village:'Helena przepędziła Łaciatą nad rzekę.'}),
 !f.jdSafe&&act(s,'jdPull','Chwycę za postronek i odciągnę ją od wody.','Krowa cofa się tak gwałtownie, że obie siadacie z Heleną w mokrej trawie.',{cost:4,flags:['jdSafe','miSaved'],relations:{Helena:1}},[2,12],D([16,'Puść!'],'Sznur obdziera ci skórę z dłoni. Nim Helena zdoła złapać krowę, Łaciata zdążyła przejść przez kapustę Pawluka.'),{cost:20,hp:-1,flags:['jdSafe','jdDamage'],relations:{Pawluk:-1}}),
 f.jdWater&&act(s,'jdTrack','Obejdę jasną smugę i poszukam drugiego końca ścieżki.',D('Za słupkiem znajdujesz skórzany futerał z wąskim przecinakiem. Skóra w środku jest sucha, choć padało całą środę.',noticed(s,'jdCarves',[4,15])&&'Obracasz trzonek ku słońcu. Na wytartej stronie, tuż przy skuwce, dostrzegasz trzy karby. Ostatni aż do żelaza.'),{cost:20,flags:s.hidden.jdCarves?['jdMark']:[]}),
 f.jdTrack&&!f.jdLeft&&act(s,'jdTake','Schowam przecinak na dnie koszyka.','Czubek wystaje przez wiklinę. Owijasz go chustką, póki nikt nie patrzy.',{cost:2,add:['Przecinak z pastwiska']}),
 f.jdTrack&&!f.jdTake&&act(s,'jdLeft','Zostawię narzędzie tam, gdzie leżało.','Nakrywasz futerał liściem łopianu. Pod wieczór może tu ktoś po niego wrócić.',{cost:1}),
 f.jdTrack&&!f.jdSafe&&!f.jdLeft&&act(s,'jdShow','Zawołam Helenę. „Poznajesz?”',D('Helena wyciera kciukiem skuwkę.',[16,'Sawicki tak nacina. Stary. Jak mi dorabiał dyszel, też trzy wyciął.']),{cost:5,flags:['jdMark'],facts:jdFact(s,'chisel','Helena')}),
 f.jdLeft&&s.day>=15&&act(s,'jdGone','Sprawdzę pod łopianem.','Liść leży odwrócony ogonkiem do płotu. Po futerale została sucha plama.',{cost:6,flags:['kazikClue']})
]);
jdScene('jdBolek',6,'Przy oknie',(s,f)=>D(
 f.jdCreamSale?'Pusta bańka już nie ciąży. Bolek znika w kuchni ze śmietaną.':f.jdSelf?'Chustka wrzyna ci się w dłoń. Za mąką nie ma już nikogo.':f.jdMend?'Pałąk trzyma się na kawałku drutu. Ostrożnie podnosisz bańkę.':
 'Kiedy stawiasz śmietanę na parapecie, ucho bańki zostaje ci w ręku. Chcesz podtrzymać mokry spód kolanem, ale w progu stoją już dwa worki mąki. Za nimi poznajesz czapkę Stacha.'
),(s,f)=>[
 !f.jdCreamSale&&!f.jdSelf&&act(s,'jdMend','„Stachu, weźże przytrzymaj, bo mi się wszystko wyleje”.',D('Stach podpiera bańkę kolanem, ty przewlekasz chustkę przez pałąk. Razem naciągacie drut.', ['ja','Tylko mi powiedz, czy do domu doniosę.'],[10,'Jak nie doniesiesz, to jutro będę z tobą mleko nosił.']),{cost:8,relations:{Stach:1}}),
 !f.jdCreamSale&&!f.jdMend&&act(s,'jdSelf','Owinę ucho chustką. Nie będę go wołać.','Gdy odstawiasz bańkę, za workami rozlega się potężne kichnięcie i trzaskają tylne drzwi.',{cost:5}),
 f.jdMend&&(f.jdFileSeen||f.jdMark)&&act(s,'jdAskStach','„Stachu, kto jeszcze znaczył narzędzia tak jak Kazik?”',D('Stach przeciąga kciukiem po urwanym nicie, aż zaczyna mu z palca kapać krew.',[10,'A spytaj u kołodzieja. Ja tam tylko po drut chodziłem.']),{cost:3,facts:jdFact(s,'marks','Stach')}),
 act(s,'jdCreamSale','Oddam Bolkowi śmietanę za 25 gr.','Bolek zlewa śmietanę do miski i wkłada ci pieniądze w suchą dłoń. Pustą bańkę możesz już nieść pod pachą.',{cost:4,money:25,account:'Bolek',flags:['jdBolekLeft']})
]);
const jdMemories=[
 ['jdFirst','Jak to z nami było',[
  ['jdGears','Przy maszynce do strzyżenia owiec.','Kiedy pierwszy raz pozwolił ci złożyć przekładnię, zostały ci dwie śrubki. Kazik rozebrał maszynkę jeszcze raz. Jemu zostały trzy.'],
  ['jdHay','Przy sianie, kiedyśmy się założyli o ostatnią kopę.','Wjechałaś na samą górę z widłami, bo Kazik za nic nie chciał uwierzyć, że sama ułożysz jeszcze jedną warstwę.',2],
  ['jdLocal','Nad rzeką, na naszej ścieżce.','Nad wodą gwizdał dwa razy krótko, raz długo. Kiedy ojciec nauczył się odpowiadać, musieliście zmienić ścieżkę.'],
  ['jdDress','Przyszedł, żebym mu opatrzyła rękę.','Żebyś mu mogła zawiązać bandaż, przytrzymywał koniec zębami. A tyś go właśnie wtedy spytała, czy cię odprowadzi.'],
  ['jdThief','Przyłapałam go na kradzieży.','Widzisz jeszcze te dwa jabłka pod koszulą. Trzecie oddał z własnej woli, kiedy obiecałaś nie wołać ojca.',4]
 ]],
 ['jdLast','Ostatni wieczór',[
  ['jdQuarrel','Pokłóciliśmy się o pieniądze.','Na stole zostały dwie kupki monet. Rano matka przesunęła je razem i spytała, czy można już nakryć do śniadania.'],
  ['jdUrged','To ja go namówiłam, żeby poszedł.','Obiecywali tyle, ile za pół roku roboty. Jeszcze mu wsunęłaś pod gazetę pajdę z serem, żeby nie musiał wracać na obiad.'],
  ['jdVow','Obiecał mi, że już nie pójdzie po złom.','Trzymał cię za nadgarstek, gdy ci to mówił. Do rana został na nim ślad smaru.'],
  ['jdOther','Myślałam, że chodzi do innej.','Wyprałaś mu koszulę w zimnej wodzie, a obcego zapachu i tak nie dało się wywabić. Jeszcze dziś poznałabyś te perfumy.'],
  ['jdTown','Chciał, żebyśmy wyjechali. Odmówiłam.','Miał już nawet adres stancji. Zasłonił palcem cenę, żebyś najpierw zobaczyła, że są dwa okna.'],
  ['jdKnew','Wiedziałam, w którą stronę poszedł.','Na mące rozsypanej po stolnicy wykreślił drogę na Biel. Kiedy przyszli po niego ludzie, matka właśnie wałkowała ciasto.']
 ]],
 ['jdAfter','Pierwsza zima bez niego',[
  ['jdPaths','Sama chodziłam po wrakach.','Zanim spadł śnieg, znałaś już każdą suchą kępę między groblą a olszyną.'],
  ['jdRite','Poszłam do Rozalii.','Przyniosłaś jej jego grzebień. Nauczyła cię wiązać węzły na czerwonej nitce.'],
  ['jdLetters','Pisałam do wojska.','Odpowiedź przyszła po Wielkanocy. Na kopercie dopisano ołówkiem, żeby drugi raz w tej sprawie nie pisać.'],
  ['jdAccused','Winiłam Stacha.','Wylałaś mu pod nogi całe wiadro pomyj. Stach zdjął czapkę i stał tak długo, aż musiałaś go ominąć.'],
  ['jdSoldTools','Sprzedałam jego narzędzia.','Za dwa dłuta i hebel kupiłaś naftę na całą zimę. Rachunek jest jeszcze w zeszycie.'],
  ['jdSuitor','Przez jakiś czas przychodził do mnie inny.','Przestał, kiedy przy matce zawołałaś go imieniem Kazika. Od tamtej pory, gdy mijacie się pod kościołem, pierwszy zdejmuje czapkę.']
 ]]
];
for(const [id,title,choices] of jdMemories){
 jdScene(id,9,title,()=>D('Ręce same skubią pióra. Póki kobiety spierają się, która z nich co widziała, możesz wrócić myślą do tamtych dni.'),
 (s,f)=>[...choices.map(([key,label,reply,stat])=>!f[id]&&act(s,key,label,reply,{cost:3,flags:[id],stats:stat==null?{}:{[stat]:1},
  add:key==='jdLetters'?['Odpowiedź z wojska']:key==='jdRite'?['Czerwona nić']:[],relations:key==='jdAccused'?{Stach:-1}:{}})),
  go('Wrócę do rozmowy przy stole.','jdDown')]);
}
jdScene('jdDown',86,'Darcie pierza',(s,f)=>D(
 f.jdFeathers?'Helena przesuwa w twoją stronę miskę. Z kuchni co chwila dobiega chlupot. Franek od godziny myje tę samą łyżkę, żeby być w zasięgu głosu.':
 'Helena usadziła Franka przy piecu i kazała mu pilnować kota. Kiedy wchodzisz, kot siedzi na ławie, a Franek spod stołu wyciąga jedno po drugim pióra, które przykleiły się do ogona.',
 f.jdWladTalk&&!f.jdQuiet&&'Rozalia czeka, aż sama zechcesz coś dodać.'
),(s,f)=>[
 act(s,'jdFeathers','Przysiądę się do Heleny. Pomogę jej z pierzyną.',D('Przez pierwszą godzinę dowiadujesz się, za ile Pawluk sprzedał prosięta i ile z tego przyznał się żonie. Obie sumy podaje ci Rozalia. W połowie drugiej miski rozmowa schodzi na to, komu będą potrzebne pierzyny.',[16,'Jadźka, a Władek jeszcze do was zachodzi?'],['ja','Do nas?'],[1,'Jakby do twojej matki przychodził, to by tak długo na progu nie stał.']),{cost:60,relations:{Helena:1}}),
 f.jdFeathers&&act(s,'jdWladTalk','„Matka mu dała pokrywkę do wyklepania. To jak ma oddać? Przez okno?”',D([16,'Mojej jeszcze nie oddał, a jeszczem mu przed żniwami zaniosła.'],[1,'Helka, a masz ty w domu pannę na wydaniu?'],'Helena celuje w nią garścią puchu. Dostało się głównie tobie.','Rozalia wyciąga ci z włosów piórko.',[1,'A pamiętasz, jak tamten pierwszy raz przyszedł?'],[16,'Z matką był.'],[1,'A gdzie tam. Matka dopiero na zapowiedzi przyjechała.']),{cost:5}),
 ...jdMemories.map(([id,title])=>f.jdWladTalk&&!f[id]&&go('Przypomnę sobie · '+title.toLowerCase()+'.',id)),
 f.jdLast&&!f.jdQuiet&&!f.jdLie&&act(s,'jdTell','Powiem im, co było ostatniego wieczoru.',D(['ja',jdMemories[1][2].find(([key])=>f[key])[1]],'Helena wysyła Franka po drwa. Kiedy chłopiec zamyka drzwi, przesiada się na twoją stronę ławy.',[16,f.jdUrged?'Jadźka, a skądeś ty mogła wiedzieć?':f.jdOther?'I przez te cztery lata ani jedna się o niego nie spytała?':f.jdTown?'A mnie mówił, że już wam nawet izbę znalazł.':f.jdKnew?'To dlategoś nas od razu na groblę gnała?':f.jdVow?'A mnie tego samego dnia prosił, żebym pożyczyła mu sznura.':'A ja jeszcze rano przyszłam do ciebie po te głupie trzy grosze za jaja.']),{cost:15,facts:jdFact(s,'lastEvening','Helena','Rozalia','Franek'),relations:{Helena:1}}),
 f.jdWladTalk&&!f.jdTell&&!f.jdQuiet&&act(s,'jdLie','Skłamię, że Kazik wyjechał do pracy w Warszawie.',D('Helena odrywa oczy od miski.',[16,'A jego matka wie?'],[1,'Helka, zostaw. Sama jej powie, jak będzie chciała.']),{cost:5,facts:jdFact(s,'warsawRumour','Helena','Rozalia')}),
 f.jdWladTalk&&!f.jdQuiet&&act(s,'jdWish','„Żeby tak choć raz jeszcze usłyszeć, jak do mnie mówi”.',D('Nikt ci nie odpowiada. Gdy wychodzisz po powietrze, na schodku przysiada obok ciebie Tośka.',[29,'We wtorek po ciemku zbieramy się u mnie na modlitwę. Jakbyś chciała, to przyjdź. Tylnymi drzwiami.'],'Wsuwa ci w rękę obrazek. Pod spodem ktoś odbił na czerwono jaskółkę.'),{cost:10,add:['Obrazek z jaskółką'],facts:jdFact(s,'wish','Tośka')}),
 f.jdWladTalk&&act(s,'jdQuiet','Zajmę się pierzem. Nie chcę o tym mówić.','Rozalia strąca ci z kolan puch, podaje nową garść piór i wraca do prosiąt Pawluka.',{cost:10}),
 f.jdFeathers&&!f.jdFeeling&&act(s,'jdWaitLove','Przyznam przed sobą, że jeszcze czekam.','W oknie nad miską widzisz swoje odbicie. W ciemności za szybą wypatrujesz drugiej twarzy.',{cost:2,flags:['jdFeeling']}),
 f.jdFeathers&&!f.jdFeeling&&act(s,'jdAngry','Wciąż mam mu za złe, że poszedł.','Łamiesz w palcach stosinę. Po czterech latach dalej kłócisz się z nim o to samo.',{cost:2,flags:['jdFeeling']}),
 f.jdFeathers&&!f.jdFeeling&&act(s,'jdMourn','Pozwolę sobie pomyśleć, że nie wróci.','Odsuwasz miskę. Pierwszy raz od dawna, myśląc o przyszłym lecie, liczysz, ile będzie roboty na dwie pary rąk.',{cost:2,flags:['jdFeeling']})
]);
function jdAtHome(s,f){
 return [
  s.time>=jdAt(14,12,30)&&go('Otworzę zeszyt z rozliczeniami.','jdBook'),
  s.time>=jdAt(14,12,30)&&s.day===14&&(!f.jdReturn||f.miLost)&&act(s,'jdResell','Rozniosę trzy dobre bańki z wczoraj po wsi za 90 gr.','Z każdej bańki sprzedajesz po trochu na zsiadłe. Tę, w której na dnie został rdzawy proszek, odstawiasz do mycia. Czerwoną tasiemkę Heleny zachowujesz.',{money:90,cost:120,flags:['jdSource'],account:'Gospodynie'}),
  s.time>=jdAt(14,12,30)&&s.day===14&&!f.jdLoad&&jdCount(f)>0&&act(s,'jdSold','Przerobię na ser dzisiejszy udój. Za każdą bańkę dostanę 35 gr.','Janina przynosi płótno do odciśnięcia sera. Kiedy wieszasz ostatni rożek, pod oknem stoją już kupcy od młyna.',{cost:100,money:35*jdCount(f),account:'Młyn'}),
  f.jdLie&&s.day>=15&&act(s,'jdRumour','„Mamo, skąd wiesz o Warszawie?”',D([30,'Pawlukowa przyszła. Radzi, żeby z nim Józka na termin posłać.'], 'Matka pokazuje ci na stole zawiniątko z dwiema koszulami chłopca.'),{cost:5,relations:{Janina:-1}}),
  s.time>=jdAt(15,6)&&go('Ustalę, kto w poniedziałek zabierze mleko.','jdTransport')
 ];
}
function jdBalance(f,id){
 return jdOwed(f,id)+(f[id+'Can']&&!f[id+'Fri']?40:0);
}
function jdLedger(f){
 return jdFarms.map(([id,n])=>n+' · '+jdBalance(f,id)+' gr').join('   ');
}
jdScene('jdBook',19,'W zeszycie',(s,f)=>D(
 'Każdej zagrodzie obiecałaś po czterdzieści groszy za bańkę. Zaznaczasz osobno czwartkowe należności i to, co zabrałaś w piątek. Na kartce zostało do wypłaty razem:',
 jdLedger(f),!f.jdLoad&&!f.jdSold&&jdCount(f)>0&&'Za piątkowy udój nikt jeszcze nie zapłacił.'
),(s,f)=>[
 ...jdBills(s,f),...jdFarms.map(([id,n])=>f[id+'Can']&&act(s,id+'Fri','Odniosę za piątek 40 gr · '+n+'.','Po powrocie do domu wykreślasz kolejną należność z piątkowej kolumny.',{cost:15,money:-40,account:n,relations:{[n]:1}})),
 go('Zamknę zeszyt.',s.day===16?'jdSunday':'jdHome')
]);
function jdExtra(s,f,open,night){
 return [
  open&&jdWalk('Pójdę po zakupy.','jdShop',10),
  s.day===15&&open&&jdWalk('Zobaczę, dokąd da się dojść groblą na Biel.','jdBiel',f.jdPaths?25:60),
  s.day===15&&s.time>=jdAt(15,13)&&open&&jdWalk('Zapytam na plebanii o nowego wikarego.','jdPriest',15),
  s.day===15&&!night&&jdWalk('Poszukam Stacha w wiatraku.','jdMill',25),
  s.day===15&&jdWalk('Zajrzę do starej mleczarni.','jdDairy',10),
  s.day===15&&s.time>=jdAt(15,18)&&!night&&!f.jdSuitChoice&&jdWalk('Wrócę do domu na kolację. Władek miał przynieść pokrywkę.','jdSuit',5),
  night&&f.jdCall&&jdWalk('Zmienię Tośkę przy małej.','jdNight',10),
  night&&jdWalk('Pójdę pod Klęcznik po ciemku.','jdWhistle',f.jdLocal?12:25)
 ];
}
jdScene('jdSunday',85,'Przed sumą',(s,f)=>D(
 'Matka wygładza na stole wyprasowaną chustkę. Przez okno widzisz, jak pod gruszą woźnica poprawia popręg. Przed południem odjedzie.',
 'Należności za oba dni. '+jdLedger(f),
 f.jdCarrier?'Masz już umówiony transport na poniedziałek.':'Jeśli nikt nie zabierze jutro mleka, gospodynie zaczną szukać innego odbiorcy.',
 f.jdLoan&&!f.jdGiveBack&&'Przy każdym ruchu pilnik stuka o dno koszyka. Umówiłaś się, że dziś go oddasz.'
),(s,f)=>[
 s.time<=jdAt(16,11,50)&&jdFarms.some(([key])=>jdBalance(f,key))&&go('Sprawdzę, ile jeszcze muszę wypłacić.','jdBook'),
 s.time<=jdAt(16,11,58)&&(!f.jdCarrier||f.jdLoan&&!f.jdGiveBack)&&go(f.jdCarrier?'Odniosę woźnicy pożyczony pilnik.':'Podejdę do woźnicy i ustalę warunki transportu.','jdTransport'),
 s.time<=jdAt(16,11,52)&&go('Mam jeszcze czas. Wrócę na drogę.','jdRoad'),
 C(s.time<jdAt(16,11)?'Dokończę obrządek i pójdę na sumę. Na targ wyjdę w południe.':'Pójdę pod kościół. Zostanę do końca sumy.','plac',D(
 s.time<jdAt(16,11)&&'Zanim ostatnia wyparzona bańka obeschnie na płocie, od kościoła dolatuje pierwsze bicie dzwonu. Matka czeka już przy furtce.',
 'Wylewający się z kościoła tłum przyciska was z Heleną do płotu. Helena bierze cię pod rękę.',
 f.jdCarrier?[16,'Mój znów pod wierzbą stoi. Jakby ci kiedy wozu zabrakło, to go pytaj.']:[16,'A jakby ci mój woził to mleko?'],
 ['ja','A twój wie, że go najmujesz?'],[16,'Nie. I niech mu która powie, że ode mnie zaczęłaś, to się wyprę.'],
 f.wladekHope&&'Władek dopiero gdy matka odwraca głowę, macha ci czapką zza wozu.'),{cost:jdAt(16,12)-s.time,visit:'kosciol'})
]);

jdScene('jdForge',2,'U kowala',(s,f)=>D(
 f.jdRepair?'W nowym nicie lśni jeszcze ślad po młotku.':'Pod ścianą kuźni stoi rząd baniek z urwanymi uchami. Władek każdą podpisał kredą. Na waszej pokrywce jest imię matki.',
 f.miSawClasp?'Hanka zgarnia z kowadła resztki skóry.':'Hanka wysypuje na fartuch zawartość szuflady. Wybiera gwoździe, przy których ocalały łebki.'
),(s,f)=>[
 ...personal(s,'kuznia').filter(c=>c?.topic==='miFile'),
 jdOffcut(s,f),
 act(s,'jdRepair','Poproszę o nowy nit do bańki za 10 gr.',D(f.jdMend&&[32,'Drut ci jeszcze potrzyma. Do pierwszego dołka.'],'Władek podsuwa ci pod nogi pieniek. Siadasz i trzymasz bańkę, aż zaklepie nit od środka.'),{cost:15,money:-10,account:'Władek'}),
 (jdFound(f)||f.jdTake)&&act(s,'jdWlad','„Władziu, a ty po czym poznasz robotę Kazika?”',D([32,'Daj lewą rękę.'],'Wsuwa ci w dłoń swój przecinak. Żeby położyć kciuk w zagłębieniu na trzonku, musisz obrócić ostrze do siebie.',[32,'A u niego by ci od razu pasowało. Pamiętasz, jak się we dwóch przy stole zawsze łokciami trącaliśmy?']),{cost:5,facts:jdFact(s,'marks','Władek')}),
 f.jdTake&&f.jdWlad&&act(s,'jdGrip','Sprawdzę, jak mi leży w lewej ręce przecinak z pastwiska.','Wcięcie wypada dokładnie pod kciukiem. Kiedy próbujesz odłożyć przecinak, Władek prosi, żebyś pokazała go jeszcze staremu Sawickiemu.',{cost:2,flags:['jdMark']})
]);
jdScene('jdWheel',87,'U Sawickich',(s,f)=>D(
 f.jdIntruder&&!f.jdAccess?'Od uderzenia gontu na progu została jasna szczerba. Sawicka, kiedy cię widzi, zdejmuje z gwoździa klucz i chowa go za pazuchę.':
 s.visited.izba?'Pod ławą jest już czysto. Z pieca w kuchni ciągnie zapachem palonego jałowca. Stary przyłożył ucho do piasty i stuka młotkiem po szprychach.':f.jdRacuchy||f.miGift?'Sawicki odstawia miotłę i bierze się za koło. Od pierwszego uderzenia młotka na półce brzęczą szklanki.':'Z progu warsztatu sypią się na podwórze długie, jasne wióry. Sawicki wygania je miotłą spod ławy, żona zbiera do zapaski na podpałkę.',
 f.jdSecret?'Z dołu widać, że tuż pod oknem zsunął się jeden gont. Sawiccy wciąż są zajęci w warsztacie.':f.jdFatherKey&&f.jdAccess?'Ojciec Kazika czeka przy schodach.':f.jdAccess?'Sawicka zostawiła ci klucz w drzwiach na górę.':f.jdIntruder?'Z kuchni dobiega skwierczenie tłuszczu. Sawicka odwraca się do ciebie plecami i wraca do patelni.':f.jdRacuchy?[84,'Jeszcze ci dołożyć?']:[84,'Jadłaś co? Zostało mi parę racuchów.']
),(s,f)=>[
 !f.jdIntruder&&act(s,'jdRacuchy',f.jdAccess?'„A te racuchy, coście mi dawali, jeszcze są?”':'Usiądę z nią na progu. „A wy ze mną nie zjecie?”',D('Wybiera najmniejszy, odrywa spieczony brzeg i kładzie ci na talerzu. Zawsze tak robiła, odkąd raz się przyznałaś, że te brzegi wolisz od środka.',f.jdLie?[84,'Mnie też mogłaś powiedzieć o tej Warszawie. Czy ja muszę od Pawlukowej słuchać, co z moim dzieckiem?']:[84,'Władkowa matka pytała, czy ci jeszcze co z wyprawy szyję. A jej co do tego?']),{cost:15,relations:{Sawicka:1}}),
 !(f.jdIntruder&&!f.jdAccess)&&owns(s,'Koszula ślubna')&&act(s,'miGift','„Uszyłam dla Kaźka. Może by ojciec nosił?”',D('Stary przymierza kołnierz pod brodą. Żona zdejmuje mu okulary, żeby tasiemka nie zaczepiła o zausznik.',f.jdBundle?[84,'Rękaw mu sama wszyję.']:[33,'Na święta będzie jak znalazł.']),{cost:8,remove:['Koszula ślubna'],relations:{Sawicka:1,Sawicki:1}}),
 !(f.jdIntruder&&!f.jdAccess)&&f.jdTrack&&act(s,'jdFather',f.jdMark?'„Panie Sawicki, ileście takich przecinaków zrobili? Z trzema karbami?”':'„Panie Sawicki, a przecinaki do blachy też u was robili?”',D([33,'Młody robił. Ja mu tylko po trzy karby nacinałem, żeby było wiadomo, skąd brał.'],'Miotłą wskazuje ci sufit nad warsztatem.',[33,'Zajrzyj, może tam który został.']),{cost:5,flags:['jdMark']}),
 !f.jdIntruder&&act(s,'jdKey','„Mogłabym wziąć z góry swoje poszewki?”',D('Sawicka zdejmuje klucz ze sznurka przy pasku. Na schodach przystaje.',[84,'Tylko mi, dziecko, nie ściel łóżka. Jak on wstał, tak leży.']),{cost:5,flags:['jdAccess']},f.miGift||f.jdRacuchy&&!f.jdLie?null:[0,14],D([84,'Ja ci zniosę. Kiedy indziej.'],'Palcami szuka pod fartuchem klucza. Sawicki odwraca się do okna.'),{cost:3}),
 f.jdKey&&!f.jdAccess&&!f.jdIntruder&&act(s,'jdFatherKey','Poproszę Sawickiego, żeby poszedł ze mną.',D([33,'A jak mi potem całą noc przepłacze, to też tu ze mną posiedzisz?'],'Czeka, aż skiniesz głową. Idzie pierwszy.'),{cost:15,flags:['jdAccess']},f.miGift||f.jdFather?null:[0,15],'Odkłada miotłę i zamyka drzwi warsztatu.',{cost:4}),
 !f.jdAccess&&!f.jdIntruder&&{topic:'jdIntruder',...C('Spróbuję wejść przez okno z dachu szopy.','jdRoom',D('Kiedy opierasz kolano na parapecie, pod oknem słychać kroki. Czekasz, aż przejdą, i zsuwasz się na podłogę.'),{cost:25,flags:['jdAccess','jdSecret']},[3,16,'Lina'],D('Spod stopy wylatuje gont. Sawicka czeka już na dole.',[84,'A ja się tyle czasu cieszyłam, że chociaż ty do mnie zachodzisz.']),{cost:20,relations:{Sawicka:-3}},'jdWheel')},
 f.jdSecret?jdWalk('Wespnę się po dachu z powrotem do izby Kazika.','jdRoom',10):f.jdAccess&&go('Zajrzę do izby Kazika.','jdRoom')
]);
jdScene('jdRoom',88,'Po jego stronie stołu',(s,f)=>D(
 'Na szerokim łóżku pierzyna jest odrzucona pod ścianę. Kiedyś, gdy pokazywał ci, ile tu będziecie mieli miejsca, oboje położyliście się w butach. Ty od okna, żebyś rano mogła wstać do krów, nie budząc Kazika.',
 f.jdDesk?'Między deskami blatu bieli się kant złożonej kartki.':'Pod oknem stoi stół. Jedną nogę Kazik podparł kawałkiem elementarza.'
),(s,f)=>[
 act(s,'miWardrobe','Otworzę kufer z wyprawą.',D('Pięć poszewek nosi już twoje niedoszłe inicjały. Na szóstej, gdzie miało być S, została plamka rdzy po igle. Pod płótnem leży zwijak na narzędzia. Po pilniku z trzema karbami został rudy ślad.',owns(s,'Pilnik Kazika')&&'Ząbki pilnika od woźnicy wchodzą w odciski na skórze.'),{cost:12}),
 act(s,'jdPresent','Odwinę z papieru zawiniątko na mojej połowie łóżka.',D('W drewnianym grzebieniu brakuje jeszcze kilku zębów. Na grzbiecie Kazik zdążył wyciąć obie wasze jaskółki. Z papieru sypią ci się na kolana drobne strużyny.'),{cost:4,add:['Niedokończony grzebień']}),
 act(s,'jdTwin','Przejrzę narzędzia w skrzynce pod stołem.',D('Na dnie leży przecinak z trzema nacięciami. Trzecie sięga żelaza.',f.jdTake?'Kładziesz oba obok siebie. Nawet wytarcie pod kciukiem wypada w tym samym miejscu.':f.jdMark?'Taki sam widziałaś na pastwisku.':f.jdTrack?'Ten z pastwiska był podobnej długości. Nie przyjrzałaś się wtedy trzonkowi.':'Odciskasz karby na kawałku papieru.'),{cost:20,add:['Odcisk trzech karbów']}),
 act(s,'jdDesk','Przeszukam stół i przejrzę papiery w szufladach.',D('Musisz wyjąć obie szuflady, żeby dostać się do papierów za nimi. Na odwrocie rysunków przegubu ktoś zapisywał wagę złomu i otrzymane sumy. Na trzech dowodach nadania powtarza się ten sam adres na warszawskiej Pradze.',f.jdGears&&'Na ostatnim szkicu rozpoznajesz przekładnię z waszej maszynki do strzyżenia. Tu jest wielkości koła od wozu.'),{cost:f.jdGears?60:95,add:['Rysunki Kazika','Adres odbiorcy w Warszawie']}),
 f.jdDesk&&act(s,'jdNote','Wyciągnę kartkę spomiędzy desek.','Na skrawku papieru ktoś równym, szkolnym pismem zapisał prośbę do Kazika. „Za ten pierwszy kurs weź sobie, a ja za drugi. Tylko matce powiedz, że do młyna”. Pod spodem, przy trzech krzyżykach, widnieje kogutek Janka Wyrzyka. Atrament rozlał się po dacie, ale rok jeszcze widać. Cztery lata temu.',{cost:4,add:['Stary list Janka']}),
 go(f.jdSecret?'Zejdę po dachu szopy na podwórze.':'Zejdę do warsztatu.','jdWheel')
]);
jdScene('jdShop',62,'Kram przy studni',()=>D('Kupiec spuścił już jedną połę budy. Pod drugą, między szpulkami nici a tytoniem, leżą resztki towaru z ostatniego jarmarku.'),(s,f)=>[
 f.jdBootCheck&&!f.jdOffcut&&!f.jdLeather&&!f.jdBootFixed&&act(s,'jdBootBuy','Kupię Józkowi używane trzewiki za 1,20 zł.',D(
  'Z trzech par, które kupiec wyciąga spod ławy, tylko jedna ma obie podeszwy całe. Rozciągasz na jednej sznurek. Za ostatnim węzłem zostaje jeszcze na szerokość palca.',
  'Pakujesz trzewiki do koszyka. Jeden ma urwane sznurowadło, więc zanim zapłacisz, wyciągasz z kupca jeszcze dwa do pary.'),{cost:8,money:-120,account:'Kram',flags:['jdBootBought']}),
 f.jdBootCheck&&!f.jdBootBought&&!f.jdBootFixed&&!f.jdOffcut&&act(s,'jdLeather','Kupię skrawek skóry na podeszwę za 15 gr.','Odwijasz róg skóry, żeby sprawdzić, czy nie pęka na zgięciu. Kupiec dorzuca ci na drogę kawałek nawoskowanej dratwy.',{cost:4,money:-15,account:'Kram',add:['Skrawek skóry']}),
 !owns(s,'Lina')&&act(s,'jdLine','Kupię za 60 gr konopną linę.','Kupiec pozwala ci samej odmierzyć powróz. Kiedy zwijasz go na łokciu, w środku zostaje ci dość miejsca na koszyk.',{cost:5,money:-60,add:['Lina'],account:'Kram'}),
 !owns(s,'Latarnia')&&act(s,'jdLamp','Wezmę latarnię z naftą za 70 gr.','Kupiec zapala knot i każe ci dmuchać przez szparę pod szkiełkiem. Płomień ani drgnie.',{cost:5,money:-70,add:['Latarnia'],account:'Kram'}),
 !f.jdCarrier&&act(s,'jdNews','Wypytam czekające w kolejce kobiety, kto teraz jeździ do Łomży.','Pawlukowa sprowadza z miasta sól. W poniedziałek jej brat jedzie tam z pustym wozem. Przez niedzielę zastaniesz go pod gruszą.',{cost:8})
]);
jdScene('jdBiel',74,'Koniec grobli',(s,f)=>D(
 'Na starym trakcie, przed samym zakrętem, kończą się ślady kół. Dalej po obu stronach grobli leżą w rowie martwe szpaki. Jednego zauważasz dopiero wtedy, kiedy trącasz go noskiem buta.',
 f.jdCross&&'Przy każdym przełknięciu śliny boli cię aż za uchem.'
),(s,f)=>[
 act(s,'jdBank','Obejdę rozlewisko od strony olch.','Przy ostatniej olsze wisi kawałek uprzęży. Pod spodem zauważasz ślady wąskich kół, które schodzą z traktu prosto w sitowie.',{cost:f.jdPaths?20:55,flags:['jdDetour']}),
 act(s,'jdCross','Zaryzykuję przejście przez wyrwę w grobli.',D('Po drugiej stronie widzisz resztki wojskowego pomostu. Na świeżo wymienionej desce wóz zostawił dwa mokre pasy. W drodze powrotnej krew z nosa kapie ci na bluzkę.'),{cost:35,hp:-1,flags:['jdBridge']},owns(s,'Lina')&&f.jdDetour?null:[3,f.jdDetour?12:16,'Lina'],'Ziemia osuwa się pod tobą. Wyciągasz nogę z mułu dopiero za trzecim razem. Kiedy wracasz pod olchy, masz pełne usta krwi.',{cost:60,hp:-2,san:-1})
]);
jdScene('jdPriest',28,'Pod kuchennym oknem',()=>D('Józefa wyjmuje ze skrzynki butelki po śmietanie. Z piętra dochodzi odgłos przesuwania łóżka.'),(s,f)=>[
 act(s,'jdClerk','„Pani Józefo, przyjechał już ten nowy?”',D([28,'A co, i ty już z metryką?'],['ja','Chciałam się poradzić w sprawie listu.'],[28,'To zajdź po sumie. Dziś tu każdy z jedną sprawą i każdy na chwileczkę.']),{cost:4}),
 (f.jdLetters||f.jdDesk)&&act(s,'jdPost','Pokażę Józefie adres na papierach.',D('Józefa odczytuje na głos nazwę ulicy i woła przez okno, żeby przynieśli jej okulary.',[28,'Tam teraz skład jest. Mój szwagier przed wojną do nich skóry woził.'],'Na opakowaniu po mydle zapisuje ci nazwisko właściciela.'),{cost:10,add:['Nazwisko ze składu']})
]);
jdScene('jdMill',10,'Pod skrzydłem wiatraka',(s,f)=>D(
 f.miRope?'Stach przyciąga do siebie kolana i patrzy między deskami w dół na rzekę.':f.miStach?'Sprzączka grzeje ci się w zaciśniętej dłoni.':'Stach siedzi na schodkach. Zdziera zębami izolację z kawałka drutu.',
 f.jdMend&&!f.jdWire&&[10,'No i co, doniosłaś?'],
 f.jdAccused&&!f.jdSorry&&'Ostatnim razem, kiedy stanęłaś przed nim tak blisko, miałaś w rękach wiadro pomyj. Na progu wciąż widać białawy zaciek.'
),(s,f)=>[
 f.jdAccused&&act(s,'jdSorry','„Wtedy z tym wiadrem… Przepraszam cię, Stachu”.',D([10,'A już myślałem, żeś drugi raz przyszła.'],'Przesuwa się na schodku, zostawiając ci miejsce obok siebie.'),{cost:5,relations:{Stach:1}}),
 f.jdMend&&act(s,'jdWire','„Doniosłam. A tyś wczoraj co taki blady był?”',D([10,'Myślałem, że będziesz o niego pytać.'],'Odkłada drut. Na wardze ma drobną rankę.'),{cost:3}),
 f.jdTake&&act(s,'jdChisel','Pokażę Stachowi przecinak.',D([10,'Schowaj to, jeszcze się skaleczysz.'],'Odwraca się do ciebie plecami. Na jego pięcie, nad cholewką, ciągnie się wąski pas białej blizny.'),{cost:3}),
 ...personal(s,'wiatrak')
]);
jdScene('jdSuit',32,'Pokrywka Janiny',(s,f)=>D(
 f.jdSuitChoice?'Pokrywka leży na stole. Matka zdążyła już sprawdzić, czy pasuje.':
 'Odkąd matka Władka przyszła do was ze swatami, pierwszy raz udało mu się zastać cię samą. Czeka przy kuchni z pokrywką na kolanach. Janina posłała dzieci po drewno. W sieni słyszysz, jak Józek tłumaczy najmłodszemu, że po jednym polanie dłużej zejdzie.',
 !f.jdSuitChoice&&[32,f.jdGrip?'Wiesz, z tym przecinakiem to mogłem się pomylić. Przyszedłem ci powiedzieć.':'Przymierzyłbym, czy dobrze siadła, ale twoja matka gdzieś poszła z bańką.'],
 !f.jdSuitChoice&&!f.jdGrip&&'Z miejsca, w którym stoisz, oboje doskonale widzicie bańkę.',
 !f.jdSuitChoice&&f.jdWaitLove&&'Od wczoraj masz w uszach, jak Rozalia mówi o Kaziku „tamten”.',
 !f.jdSuitChoice&&f.jdAngry&&'Władek skubie brzeg czapki. Kaźkowi też nigdy nie umiałaś powiedzieć, żeby przestał, bo spruje.',
 !f.jdSuitChoice&&f.jdMourn&&'Odsuwasz krzesło od ściany. Od czterech lat, ilekroć Władek tu przychodził, rozmawialiście na stojąco.'
),(s,f)=>{
 if(f.jdSuitChoice)return [go('Zajrzę do kuchni.','jdHome')];
 const answer=(key,label,text,extra={})=>act(s,key,label,text,{cost:6,...extra,flags:['jdSuitChoice',...(extra.flags||[])]});
 return [
  answer('wladekHope','„Władziu, a jutro po sumie przeszedłbyś się ze mną?”',D('Władek stawia pokrywkę kantem na stole. Upada z takim hałasem, że za drzwiami słychać cieniutki pisk.',[32,'A możemy bez nich?']),{relations:{Władek:2}}),
  answer('miNoSuit','„Powiedz matce, żeby już do nas z tym nie przychodziła”.',D([32,'Powiem.'],'Wstaje, po czym siada z powrotem.',[32,'A ty mi daj jeszcze chwilę. Nie chcę, żeby zaraz po mnie poznała.'])),
  answer('jdLater','„Daj mi do zimy, dobrze?”',D([32,'Dobrze. Mogę czasem zajść?'],'Przesuwa pokrywkę do ciebie. Po wewnętrznej stronie wybił maleńki listek.')),
  answer('jdUse','Wezmę go za rękę i poproszę, żeby jutro za darmo zwiózł nam opał.',D('Kiedy próbujesz zabrać rękę, przytrzymuje ją jeszcze przez chwilę.',[32,'Tylko mi rano otwórz, bo pies.']),{flags:['miNoSuit'],self:'Władek obiecał przywieźć opał przed sumą.'}),
  answer('jdSearch','„Poszedłbyś ze mną szukać Kaźka?”',D([32,'I po to mnie tak trzymasz do nocy?'],'Dopiero z sieni odzywa się jeszcze raz.',[32,'Po sumie przynieś do kuźni, co po nim masz. Zobaczymy, którędy iść.']),{flags:['miNoSuit']}),
  answer('jdWaiting','„Wciąż nasłuchuję, czy to nie on idzie”.',D('Władek patrzy na drzwi, za którymi Józek ucisza resztę dzieci.',[32,'A ja zawsze, jak idę do was, to sobie po drodze układam, co ci powiem. I zawsze gadam o tych bańkach.']),{flags:['miNoSuit']})
 ];
});

jdScene('jdNight',67,'U wezgłowia',(s,f)=>D(
 f.jdWatch?'Na szybie od środka osiadła para. Mała rysuje w niej palcem kółka.':
 'Tośka śpi na stołku z czołem opartym o poręcz łóżka. Jej córka leży z otwartymi oczami. Kiedy skrzypi pod tobą deska, przykłada palec do ust i pokazuje na matkę.',
 !f.zPresent&&!f.zAway&&noticed(s,'zCollar',[4,15])&&'Pod koszulką przy każdym wdechu przesuwa się coś zielonego. Dziewczynka próbuje odciągnąć to od skóry.'
),(s,f)=>[
 act(s,'jdWatch','Usiądę obok. Niech Tośka jeszcze pośpi.',f.zAway?'Dziewczynka zasypia z twoją ręką pod policzkiem. Raz tylko drgnęła przez sen, kiedy na podwórzu zaszczekał pies.':D('Przez pierwszą godzinę mała liczy ci guziki. Wreszcie zasypia z palcem w dziurce po ostatnim. Nagle szarpie cię za rękaw. Usta ma otwarte, ale nie możesz dosłyszeć oddechu.',[29,'Daj ją!'],'Tośka porywa dziecko na ręce i wybiega na ganek. Zanim doganiasz je z pierzyną, w ciemności rozlega się płacz.'),{cost:85,flags:['zQuestion'],relations:{Tośka:2}}),
 !f.zAway&&noticed(s,'zCollar',[4,15])&&act(s,'zPresent','„Pokażesz mi, co cię tam tak uwiera?”',D('Mała ostrożnie wyciąga sznurek paciorków. Takie same zielone szkiełka zbierałyście za dziecka pod kolanem Klęcznika. Kiedy chcesz dotknąć jednego, zaraz nakrywa go dłonią.'),{cost:4,flags:['zQuestion']}),
 f.zPresent&&act(s,'zExchange','Poproszę Tośkę, żeby zdjęła małej paciorki na noc.',D('Tośka w zamian daje małej własne korale. Pod zielonymi szkiełkami skóra jest czerwona, jakby ktoś przycisnął do niej gorącą łyżkę.',[29,'To ja jej jutro nowe z jarzębiny zrobię.']),{cost:8,flags:['zAway'],relations:{Tośka:1}}),
 f.jdRite&&act(s,'zKnot','Zawiążę pod siennikiem dziewięć węzełków, jak uczyła Rozalia.','Mała pomaga ci liczyć. Przy ostatnim węźle podsuwa ci stopę, żebyś jej też zawiązała na palcu.',{cost:12,flags:['zQuestion','zThread'],remove:['Czerwona nić']})
]);
jdScene('jdWhistle',52,'Za drutem',(s,f)=>D(
 'Po ciemku do samego płotu prowadzi cię zapach zdeptanej mięty. Po tamtej stronie wysoko nad łąką przez dziurę w pancerzu prześwituje skrawek nieba.',
 !f.jdLocal?'Wiatr huczy w otwartej rurze. Kiedy cichnie, od wsi znów słychać ujadanie psów.':f.jdWhistled?'Pod twoimi butami chrzęści szron. Na pastwisku jest już cicho.':
 'Od rzeki ktoś gwiżdże dwa razy krótko i raz długo. Zanim się spostrzegłaś, złożyłaś usta do odpowiedzi. Dawniej na ten znak wymykałaś się do Kazika.'
),(s,f)=>!f.jdLocal||f.jdWhistled?[]:[
 act(s,'jdAnswered','Odgwiżdżę mu, jak wtedy.','Zanim zdążysz nabrać powietrza na ostatnią nutę, ktoś kończy za ciebie. Tuż przy uchu czujesz na moment ciepło. Gdy się odwracasz, czepiasz się chustką o drut.',{cost:5,san:-1,flags:['jdWhistled']}),
 act(s,'jdFollowWind','Podejdę od strony rzeki.',D('Przy brzegu mokra trawa kładzie się pod czyimś ciężarem. Idziesz tuż za śladem, aż woda wlewa ci się do buta. Dalej na rzece rozchodzą się kręgi.'),{cost:35,flags:['jdWhistled','jdReeds']},owns(s,'Latarnia')?null:[4,16],'Na zakręcie potykasz się o korzeń i tracisz z oczu ścieżkę. Do płotu wracasz na czworakach.',{cost:60,hp:-1,flags:['jdWhistled']}),
 act(s,'jdHide','Przykucnę pod płotem i poczekam.','Pierwszy kur pieje od strony młyna. Dopiero wtedy gwizd powtarza się, nuta w nutę, razem z twoim krótkim, urwanym śmiechem.',{cost:70,flags:['jdWhistled']}),
 C('Pobiegnę po Józka.','jdRoad',D('Wracacie razem, Józek jeszcze w nocnej koszuli, w twoim kożuchu. Przed płotem łapie cię za rękę.',[31,'Tyś tu przed chwilą była czy tam ze mną?']),{cost:45,flags:['jdWitness','jdWhistled'],facts:jdFact(s,'whistle','Józek')}),
 C('Ucieknę do domu.','jdHome','Kiedy zasuwasz za sobą skobel, z pięści wypada ci garść trawy z korzeniami.',{cost:12,flags:['jdFled','jdWhistled']})
]);
function jdGuest(s){
 const f=s.flags,night=s.period===3;
 if(!f.miCream||f.jdBlameRose||!owns(s,'Wgnieciona kanka'))return [];
 if(f.miPact){
  const first=s.log.find(e=>e.topic==='miCup');
  return [night&&first&&s.day>first.day&&act(s,'jdHonour','Naleję na spodek, jak się umawialiśmy.',D('Kiedy nad ranem wracasz po naczynie, w wyszczerbionym brzegu tkwi starannie docięta łatka z cyny. Zapasowała co do włosa.'),{cost:5,relations:{Józek:1},self:'Odkąd wystawiasz spodek, w bańce nie brakuje ani kropli.'})];
 }
 if(!f.miFlour)return [
  !night&&f.miHand&&(f.jdSnake||f.wBowl)&&act(s,'miFlour','Podstawię pod oknem kankę i oprószę deski mąką.',D('Na spodku po babce zostawiasz łyżkę śmietany. Potem na palcach wycofujesz się do progu. Józek nauczył cię, jak zatrzasnąć drzwi bez szarpania, żeby mąka nie spadła między deski.'),{cost:12,remove:['Mąka w chustce']})
 ];
 if(!night)return [];
 if(!f.miLid){
  const tracks=noticed(s,'bareFeet',[4,17]);
  return [tracks?act(s,'miLid','Ominę skrzypiące deski i podkradnę się pod okno.',D(
   'Nad brzegiem kanki pojawia się mosiężny naparstek. Zaraz pod nim dwoje oczu. Chudy człowieczek podciąga się na rękach tak długich, że pięty jeszcze przez chwilę moczy w mleku. Rękaw płaszcza ma pozszywany z kawałków wojskowego sukna.',
   'Zauważa cię, kiedy już siedzi okrakiem na uchu. Spogląda na spodek i z oburzeniem odsuwa go bosą stopą.',
   [38,'Tyleś mi dała? A do jutra to ja mam co, spodek lizać?']),{cost:65,flags:['miGuest']},[3,16],
   'Pod piętą trzeszczy deska. Coś uderza w pokrywkę od środka. Nim dobiegasz pod okno, w bańce kołysze się już tylko mleko.',{cost:75}):
   act(s,'miLid','Poczekam przy drzwiach, aż złodziej się pokaże.','Budzisz się z odciśniętą na policzku klamką. Na spodku zostało tyle śmietany, ile byś paznokciem zebrała.',{cost:95})];
 }
 if(!f.miGuest)return [];
 return [
  act(s,'jdGrandma','„A ile byś chciał?”',D([38,'Tyle, co twoja babka dawała.'],'Rozkłada ręce na całą szerokość bańki. Kiedy podnosisz brwi, powolutku zsuwa dłonie, aż zostaje między nimi miejsca na spodek.'),{cost:3}),
  (jdFound(f)||f.jdDesk||f.miSawClasp)&&act(s,'jdAskGuest','„Pamiętasz tego, co mi kiedyś nosił bańki?”',D('Zdejmuje naparstek. Ma pod nim tyle siwych włosów, że aż dziw, jak je tam upchnął.',[38,'A już mu wolno wracać?'],'Nim zdążysz zapytać, kto mu zabronił, zaczyna wylizywać rękaw.'),{cost:4}),
  act(s,'miCup','„Co noc cały spodek. Ale do bańki mi nie właź”.',D([38,'Po sam brzeżek. Ja tu rano przyjdę z łyżką i sprawdzę.'],'Trzy razy spluwa w garść, zanim odważy się uścisnąć ci palec. Później oburącz wytacza spod szafy srebrną złotówkę. Po śladzie gwoździa na skrzydle orła poznajesz tę, której babka szukała do samej śmierci.'),{cost:8,flags:['miPact','chochlikAlly'],money:100,account:'Mleczarnia',self:'Obiecałaś co noc zostawiać w mleczarni spodek mleka.'}),
  act(s,'jdCatch','Spróbuję go nakryć chustką.','Pod chustką coś się rzuca. Kiedy luzujesz chwyt, żeby go nie udusić, wymyka się przez dziurkę po szpilce. Zostaje ci naparstek.',{cost:5,flags:['miPact'],add:['Mosiężny naparstek']},[3,17],'Wylatuje przez szparę pod oknem. Tobie zostaje szorowanie podłogi.',{cost:40,flags:['miPact']}),
  act(s,'jdNest','Pójdę cicho za nim, jak już się napije.','Pod obluzowaną deską znajdujesz łóżeczko z pudełka po zapałkach. W środku ktoś położył na sianie pierwszy mleczny ząb Józka.',{cost:40,flags:['miPact'],add:['Ząb Józka']}),
  act(s,'jdLeaveMilk','Doleję po brzegi i wyjdę bez słowa.','Kiedy za sobą zamykasz drzwi, z tamtej strony ktoś podsuwa ci pod próg ślicznie obrany orzech.',{cost:2,flags:['miPact'],add:['Orzech bez łupiny']}),
  act(s,'miPact','Wygonię go miotłą.','Z progu wygraża ci pięścią. Nim znika w trawie, poprawia jeszcze przekrzywiony naparstek.',{cost:3,self:'Od nocy, kiedy przegoniłaś małego złodzieja, mleko już nie ginie.'})
 ];
}
function jdMilkRoom(s){
 const f=s.flags;
 if(f.miPact)return f.chochlikAlly?'Pod oknem czeka starannie wylizany spodek.':'W miejscu po bańce na deskach został jasny krąg.';
 if(f.miGuest)return s.period===3?'Na brzegu kanki huśta się para bosych pięt.':'Naparstka nigdzie nie widać. Na noc trzeba będzie tu wrócić.';
 if(f.miLid)return 'Od okna aż do progu mąka jest rozmazana.';
 if(f.miFlour)return s.period===3?'Przy oknie coś cichutko stuka o blachę.':'Na białej podłodze mucha zapisała krętą drogę od drzwi do okna.';
 return 'Babka stawiała tu bańki na kamiennej podłodze, gdzie nawet w lipcu trzymał się chłód. Tylko pod oknem położyła kilka desek, żeby miała na czym klęknąć przy szorowaniu.';
}
jdScene('jdDairy',63,'Pod oknem mleczarni',s=>D(jdMilkRoom(s),
 s.period===3&&s.flags.miFlour&&!s.flags.miLid&&noticed(s,'bareFeet',[4,17])&&'Na mące odcisnęły się bose stopy. Przykładasz pergamin do deski. Od pięty do palców jest akurat tyle, ile zajmuje na nim maleńka dłoń.'),jdGuest);

function jdDeal(s,key,label,reply,test=null){
 if(s.flags.jdCarrier)return null;
 return act(s,key+'Offer',label,reply,{cost:8,flags:['jdCarrier',key,...(key==='jdNewCart'&&s.flags.jdNews?['jdDiscount']:[])]},test,'Pawluk zamyka stajnię. Mówi, że wóz już pełny, choć widzisz przez szparę, że stoi na nim jeden worek.',{cost:5});
}
function jdCarrierName(f){
 return f.jdHired?'Janek Wyrzyk':f.jdJoint?'wspólny wóz z Pawlukiem':f.jdOld?'woźnica spod gruszy':f.jdNewCart?'brat Pawlukowej':f.jdOwn?'własna furmanka':'brak umowy';
}
jdScene('jdTransport',58,'Kto pojedzie do miasta',(s,f)=>D(
 s.day===16?'Pod gruszą stoją dwa wozy. Woźnica z Łomży wziął brata Pawlukowej za klienta i właśnie mu tłumaczy, ile zedrze z niego konkurencja.':'Na odwrocie kwitu sprawdzasz rachunek. W niedzielę pod gruszą zastaniesz woźnicę i brata Pawlukowej. Z samym Pawlukiem możesz dogadać się już dziś.',
 'Po wypłacie dla gospodyń zostaje ci po pięć groszy od bańki. '+(f.jdBlameRose?'Bez Rozalii to piętnaście groszy dziennie.':'Za cztery bańki uzbiera się dwadzieścia groszy dziennie.'),
 f.jdBroken&&'Woźnica z Łomży skreślił was z listy.',
 'Od poniedziałku · '+jdCarrierName(f)+'.'
),(s,f)=>[
 s.day===16&&f.jdLoan&&owns(s,'Pilnik Kazika')&&act(s,'jdGiveBack','Oddam pożyczony pilnik.',D('Woźnica sprawdza rękojeść i wsuwa pilnik za cholewkę.',[37,'No, a żona się ze mną założyła, że już po nim.']),{cost:2,remove:['Pilnik Kazika'],relations:{Woźnica:1}}),
 s.day===16&&!f.jdBroken&&jdDeal(s,'jdOld','Zostanę przy woźnicy z Łomży. Bierze 10 gr od kursu.',D([37,'Przed południem muszę już być za mostem. Każ małemu czekać z bańkami u was.'])),
 s.day===16&&jdDeal(s,'jdNewCart','Umówię się z bratem Pawlukowej. Weźmie '+(f.jdNews?8:12)+' gr od kursu.',f.jdNews?'Przypominasz mu, że i tak jedzie po sól. Zgadza się na osiem groszy i zapisuje adres piekarza.':'Na wszelki wypadek każesz mu powtórzyć adres piekarza. Zgadza się nawet numer domu.'),
 !f.jdCarrier&&jdWalk('Pójdę zapytać Pawluka o wspólny transport.','jdPawluk',12),
 !f.jdCarrier&&act(s,'jdOwnOffer','Sprawdzę, czy mogę pożyczyć furmankę od sąsiada.','Sąsiad pozwoli ci zabrać wóz z koniem, jeśli przy okazji przywieziesz mu z miasta otręby. Na drogę w obie strony i rozładunek musisz liczyć trzy godziny.',{cost:10}),
 !f.jdCarrier&&f.jdOwnOffer&&act(s,'jdOwn','Zgadzam się. Będę sama jeździć do miasta.','Ustalasz z sąsiadem, gdzie zostawi ci uprząż. Żeby zdążyć przed południem, musisz wyjechać najpóźniej o dziewiątej.',{cost:3,flags:['jdCarrier']}),
 go('Wrócę do domu.',s.day===16?'jdSunday':'jdHome')
]);
function jdHire(s){
 const f=s.flags;
 if(!f.jdNew||!f.milkHaul||f.jdHireDone)return [];
 if(f.jdCarrier)return [act(s,'jdKeep','„Mam już transport. Najwyżej się do ciebie zgłoszę, jak mi wóz nawali”.',D([17,'Tylko mnie dzień wcześniej uprzedź. Żebym konia nie dał komu innemu.']),{flags:['jdHireDone']})];
 const job={flags:['jdHired','jdHireDone','jdCarrier'],relations:{Janek:1},cost:5,account:'Janek',facts:jdFact(s,'milkWork','Janek','Helena')};
 return [
  act(s,'jdHireWeek','Dam Jankowi z góry 60 gr za cztery kursy do czwartku.',D('Janek dwukrotnie przelicza pieniądze, po czym usiłuje ci oddać piętnaście groszy.',[17,'W piątek nie pojadę.'],['ja','To policz jeszcze raz. Od poniedziałku.'],'Zagina po kolei palce. Przy czwartym Helena zaczyna się śmiać.'),{...job,money:-60}),
  act(s,'jdHireDaily','„Osiemnaście od kursu. Płatne przy odbiorze. Zgoda?”',D([17,'Zgoda. Tylko mi nie każ co rano za tobą po wsi jeździć.'],['ja','Przed południem u mnie.']),job,[0,13],D([17,'Muszę dziś kupić owies. Jak masz z góry, to pojadę.'])),
  act(s,'jdDecline','„Za tyle mi się nie opłaci, Janku”.',D([17,'Mnie też nie, a widzisz, stoję i proszę.'],'Kłania się niezgrabnie i odchodzi w stronę koni.'),{flags:['jdHireDone']})
 ];
}
function jdLoading(f,d){
 const minutes=f.jdOwn?180:f.jdRepair?10:20;
 return {minutes,latest:jdAt(d,f.jdHired&&d===18?9:12)-minutes};
}
function jdChapter(s,id,janAway){
 const f=s.flags,d=s.day,night=s.period===3;
 if(id==='kuznia'&&s.period<2)return [jdOffcut(s,f)];
 if(id==='klos'){
  const pay=f.jdHireWeek||f.jdOwn?0:f.jdHired?18:f.jdOld?10:f.jdJoint?5:f.jdDiscount?8:12;
  const profit=(f.jdBlameRose?15:20)-pay,{minutes,latest}=jdLoading(f,d);
  const run=f.jdCarrier&&d>=17&&d<=20&&s.period===0&&s.time<=latest;
  return [
   !night&&jdBootFix(s,f),
   ...jdBills(s,f),...jdFarms.map(([key,name])=>f[key+'Can']&&act(s,key+'Fri','Zapłacę za piątek · '+name+' · 40 gr.','Odnosisz pieniądze i skreślasz należność w zeszycie.',{cost:15,money:-40,account:name,relations:{[name]:1}})),
   run&&act(s,'jdRun'+d,(f.jdOwn?'Zawiozę mleko do miasta':'Przekażę mleko na wóz')+' · '+jdCarrierName(f)+' · '+(profit<0?'dopłacę ':'zostanie mi ')+zl(Math.abs(profit))+'.',
    D(f.jdOwn?'Od piekarza jedziesz do młyna po obiecane otręby. W drodze powrotnej kobyła staje przed każdym szynkiem. Pod czwartym wystarczy już, że z daleka zawołasz „Dzisiaj nie!”.':f.jdHired?'Janek owija pałąki słomą. Na wybojach za młynem słychać jeszcze turkot kół, ale blacha już nie dzwoni.':'Józek biegnie kawałek za wozem. Kiedy ostatnia bańka znika za zakrętem, odwraca się i pokazuje ci uniesiony kciuk.',
    f.jdHired&&'Drogę do Łomży i z powrotem Janek zwykle pokonuje w trzy godziny. We wsi powinien być około '+RPG.clock(s.time+minutes+milkTrip)+'.',
    'Po rozliczeniu dzisiejszego udoju '+(profit<0?'dokładasz ':'odkładasz ')+zl(Math.abs(profit))+'.'),{cost:minutes,money:profit,account:'Mleko · '+d+' X',flags:['jdDelivered']}),
   !f.jdCarrier&&d>=17&&d<=20&&s.period===0&&s.time<=jdAt(d,10)&&act(s,'jdCurd'+d,'Zrobię twaróg na sprzedaż. Zostanie mi 8 gr.','Ser sprzedajesz kawałkami. Ostatni bierze sąsiadka w zamian za garść cebuli. Po wypłacie dla gospodyń w kieszeni dzwoni osiem groszy.',{cost:120,money:8,account:'Twaróg'}),
   f.jdWhistled&&!night&&act(s,'jdAskBrother',f.jdWitness?'„Józiu, kto cię wtedy wołał?”':'„Józiu, słyszałeś w nocy gwizdanie?”',D(f.jdWitness?[31,'Ty. Z drugiej strony płotu. Ażem cię za rękę złapał.']:[31,'A to nie ty?'],'Brat nagle nabiera ochoty do pracy. Z takim zapałem czyści bańkę, że szczotką rozpryskuje wodę po ścianach.')),
   f.jdUse&&!night&&act(s,'jdWood','Sprawdzę, ile Władek przywiózł drewna.',D('Szczapy leżą pod okapem ułożone równiutko co do jednej. Na pieńku znalazłaś rękawicę.',[30,'Zanieś mu sama. Ja mu przecież niczego nie obiecywałam.']),{cost:5,add:['Rękawica Władka']})
  ];
 }
 if(id==='wyrzyk'&&!janAway&&!night&&f.jdNote)return [act(s,'jdOldLetter','„Janku, dokąd żeście wtedy jeździli z Kaźkiem?”',D('Podajesz mu fragment listu. Janek przygładza na kolanie zagięty róg.',[17,'Do składu za stacją. Z powrotem brałem mąkę, żeby się zgadzało, jakby matka pytała.']),{cost:8,facts:jdFact(s,'oldHaul','Janek')})];
 if(id==='toska'&&d===18&&night&&f.jdWish)return [
  act(s,'jdTuesday','Obejdę dom i zapukam od tyłu. Pokażę obrazek z jaskółką.',D('W sieni stoi kilkanaście par butów. Tośka zasłania dłonią płomień świecy.',[29,'Jak usłyszysz jego głos, to ty się pierwsza nie odzywaj.'],'Za ścianą ktoś głośno nabiera powietrza. Pozostałe oddechy milkną.'),{cost:6}),
  f.jdTuesday&&act(s,'jdPrayer','Zdejmę buty i wejdę między modlących się.','Na podłodze pomiędzy ludźmi leży blaszana tuba. Gdy pochylasz nad nią ucho, wyraźnie słyszysz skrzypienie waszej furtki. Potem głos matki woła cię na kolację. Od czterech lat, odkąd wyrwaliście stary słupek, furtka zamyka się bezgłośnie.',{cost:55,san:-1,self:'W domu Tośki słyszałaś przez blachę głos matki.'})
 ];
 if(id==='kuznia'&&!night)return [
  f.jdSearch&&(f.jdTrack||f.jdDesk||f.miSawClasp||f.jdFileSeen||f.miWardrobe)&&act(s,'jdWladTrail','„Władziu, pamiętasz, cośmy u mnie mówili? Pokażę ci, gdzie szukałam”.',D('Władek prosi Hankę, żeby przypilnowała ognia. Idziecie aż do starej grobli. Pomiędzy wierzbami pokazuje ci ścieżkę, którą jeszcze za wojny ściągali z ojcem połamane resory.'),{cost:f.jdDetour?60:120,flags:['survey'],relations:{Władek:1}}),
  owns(s,'Rękawica Władka')&&act(s,'jdGlove','Oddam Władkowi rękawicę i podziękuję za opał.',D([32,'Wiedziałem, że jak zostawię, to jeszcze przyjdziesz.'],'Przyjmuje rękawicę, nie patrząc ci w oczy.'),{remove:['Rękawica Władka'],relations:{Władek:-1}})
 ];
 if(id==='warsztat'&&!night&&(f.jdKey||f.jdIntruder)&&!f.jdAccess&&!f.miWardrobe)return [act(s,'jdReconcile','Poproszę Sawicką, żeby sama przyniosła mi poszewki.',D([84,'Usiądź tu. Zaraz ci zniosę.'],'Podaje ci tobołek z pięcioma gotowymi poszewkami. Na szóstej, tej z rdzawym śladem po igle, ktoś wypruł obie litery.'),{cost:15,flags:['miSheets'],add:['Poszewki bez ostatniego monogramu']})];
 return [];
}
function jdRecap(f,n,self){
 const debt=jdFarms.reduce((total,[key])=>total+jdBalance(f,key),0);
 if(debt)self.push('Za mleko z czwartku i piątku pozostało ci do wypłaty '+zl(debt)+'. Rozliczysz je w domu.');
 if(!n){
  if(f.jdBootCheck&&!f.jdBootBought&&!f.jdBootFixed)self.push(f.jdOffcut||f.jdLeather?'Skóra na łatę czeka w domu.':'U Hanki w kuźni możesz odpracować skórę na łatę do buta Józka.');
  self.push('Od poniedziałku · '+jdCarrierName(f)+'. '+(f.jdCarrier?f.jdOwn?'Z domu musisz wyjechać najpóźniej o dziewiątej.':'Przed południem przygotuj w domu bańki do odbioru.':'Na targu możesz jeszcze nająć Janka. Bez wozu zostanie ci robienie twarogu.'));
  if(f.jdLoan&&!f.jdGiveBack)self.push('Woźnica w niedzielę odjechał bez pożyczonego pilnika.');
 }else{
  const runs=[17,18,19,20].filter(d=>f['jdRun'+d]).length;
  if(f.jdCarrier)self.push('Przewóz mleka · '+jdCarrierName(f)+'. Rozliczone kursy · '+runs+' z 4.'+(f.jdHireWeek&&runs<4?' Janek dostał z góry za wszystkie cztery.':''));
  else self.push('Bez transportu ominęły cię cztery dostawy do Łomży. Dni sprzedaży twarogu · '+[17,18,19,20].filter(d=>f['jdCurd'+d]).length+'.');
 }
}

// Jadwiga Kłos
S('milk',0,30,'Białe płótno',D(
 'Matka przytrzymuje ci drabinę, kiedy wchodzisz na strych. Chce, żebyś odmierzyła płótna na dwie koszule dla Józka. Dopiero kiedy odchylasz wieko skrzyni, przypominasz sobie, ile tego płótna kupiłyście z matką na wyprawę.',
 'W koszuli Kazika wciąż tkwią szpilki. Na ostatniej przymiarce ukłuł się w szyję i zaraz stanęła na kołnierzu kropla krwi. Pamiętasz, jak mu tłumaczyłaś, że przez te trzy niedziele do ślubu zdążysz to sprać choćby i dziesięć razy.',
 'Drabina odzywa się pod stopą matki. Zatrzymuje się o szczebel za nisko, żeby zajrzeć do środka.',
 [30,'A mole się nie dobrały?'],
 'Odwracasz kołnierzyk. Plamka jest wciąż na swoim miejscu. Nazajutrz po przymiarce Kazik pojechał szukać miedzi we wrakach. Przez pierwszą zimę co wieczór stawiałaś w oknie lampę, żeby po ciemku trafił z łąk do domu. Drugiej zimy matka zaczęła ci wyliczać, ile u was idzie nafty. We wrześniu minęły cztery lata, odkąd go ostatni raz widziałaś.'
),[
 C('Złożę koszulę i schowam ją pod prześcieradłami','miBench',D(
  'Wygładzasz paznokciem fałdkę na kołnierzyku. Kładziesz koszulę na spodzie i przykrywasz ją dwiema warstwami płótna.',
  ['ja','Daj mi potem trochę lawendy.']
 ),{flags:['miWaiting'],stats:{4:1},self:'Ślubna koszula Kazika nadal leży w twojej skrzyni.'}),
 C('Rozpruję koszulę. Józkowi starczy na długo.','miBench',D(
  'Podajesz matce koszulę. Podtrzymuje ją na wyciągniętych rękach, jakbyś za chwilę miała ją odebrać.',
  ['ja','Na ramionach mu zbiorę, a mankiety podwinę. Ty mi tylko odpruj kołnierz.'],
  'Kiedy schodzisz, matka siedzi już z nożyczkami pod oknem. Żaden ścieg nie chciał ci przed czterema laty wyjść tak równo jak tamto K.'
 ),{flags:['miCut'],stats:{3:1},self:'Z koszuli, w której Kazik miał stanąć do ślubu, uszyjesz koszulę bratu.'}),
 C('Zaniosę ją ojcu Kazika. Może będzie chciał ją mieć.','miBench',D(
  'Kołodziej długo obraca w rękach zawiniątko. Nie pyta, co jest w środku. Przy furtce prosi tylko, żebyś nie miała mu za złe, gdybyś którego dnia zobaczyła go w niej w kościele.',
  ['ja','Spróbujcie jeszcze dziś. Jak będzie ciasna pod szyją, to wam guzik przesunę.']
 ),{flags:['miGift'],relations:{Sawicki:2},stats:{0:1},self:'Kołodziej dostał od ciebie koszulę, którą szyłaś dla jego syna.'})
]);

S('miBench',0,31,'Zatrzaśnięta pokrywa',D(
 'Po wieczornym udoju Józek oddaje ci klucz od komórki. Od miesiąca sam mierzy mleko i zapisuje, ile która gospodyni przyniosła. Płacisz mu po dwa grosze od pełnej bańki. Dziś na ławie stoi osiem groszy w czterech równych stosikach.',
 'Kiedy podnosisz pokrywę, w ostatniej kance brakuje dobrej kwarty. Przechylasz kankę ku lampie. Wysoko na pobielonej ściance ciągnie się obrączka ze śmietanki.',
 [31,'No co? Przecie tyle było, jakem zamykał.']
),s=>[
 C('Wypłacę mu, co obiecałam. Razem poszukamy dziury. 8 gr','miCan',D(
  'Józek chowa pieniądze. Zaraz potem kuca przy bańce i wyciąga spod niej równo złożoną gazetę.',
  [31,'Już wczoraj podłożyłem. Zobacz, suchutka.'],
  ['ja','To czemuś mi wczoraj nie powiedział, że też brakuje?'],
  [31,'Bo wczoraj żem sam wypił. Ale tylko kubek, Jadźka, przysięgam.']
 ),{money:-8,flags:['trustedJozek'],relations:{Józek:2}}),
 C('Zanim zapłacę, poproszę, żeby mi pokazał, jak odmierzał','miCan',D(
  'Przelewacie mleko garnuszkiem. Chłopak ani razu nie myli się w rachunku, chociaż przy dwunastym garnuszku podstawiasz mu dla próby drugi, z ułamanym uchem i odrobinę mniejszy.',
  ['ja','Dobrze, Józiu. Masz swoje osiem.']
 ),{money:-8,flags:['trustedJozek'],relations:{Józek:1}},[1,12],D(
  'Za drugim razem każdemu wychodzi inna liczba. Kiedy matka z sieni pyta, ilu was tam trzeba do policzenia czternastu garnuszków, oboje zgodnie odpowiadacie, żeby sobie sama policzyła. Płacisz Józkowi za wszystkie bańki.'
 ),{money:-8,flags:['trustedJozek']}),
 C('„Komuś oddał moją kwartę?” Zapłacę tylko za trzy bańki. 6 gr','miCan',D(
  'Józek zmiata ze stołu sześć groszy i kładzie przed tobą klucz.',
  [31,'To sobie jutro sama dźwigaj.']
 ),{money:-6,relations:{Józek:-2},flags:['miBlamed']})
]);

S('miCan',0,9,'Ślad na cynie',s=>D(
 'Z ostatnią kanką siadasz na progu. U jej nasady, tam gdzie od trzech lat jest wgniecenie po kopnięciu kobyły, w świetle lampy pobłyskuje świeża rysa. Przesuwasz po niej mokrym palcem. Cyna trzyma.',
 noticed(s,'miPrint',[4,15])?'Gdy stawiasz lampę na ziemi, na boku bańki widać jeszcze pięć tłustych smug. Przykładasz do nich opuszkę małego palca. Przykrywa wszystkie pięć.':'Od strony rzeki zaciąga mgłą. Rano ciężko będzie trafić na czas na rozstaje.'
),s=>[
 C('Zachowam wgniecioną kankę i oznaczę poziom mleka','miCart','Wydrapujesz igłą kreskę tuż nad mlekiem. Zanim kładziecie się z matką spać, zaglądasz jeszcze do komórki. Ani kropli nie ubyło.',{flags:['dentedCan'],add:['Wgnieciona kanka'],self:'W domu zostaje oznaczona kanka. Przy następnym udoju warto do niej zajrzeć.'}),
 noticed(s,'miPrint',[4,15])&&C('Przyłożę do śladów kawałek pergaminu. Kankę zostawię w domu.','miCart','W świetle lampy obrysowujesz tłuste ślady. Kiedy przymykasz jedno oko, na papierze wyraźnie widać malutką lewą dłoń z odstawionym kciukiem.',{flags:['dentedCan','miHand'],add:['Wgnieciona kanka','Odcisk na pergaminie'],self:'Na ściance kanki, z której ginie mleko, ktoś zostawił ślad drobnej dłoni.'}),
 C('Oddam ją handlarzowi na cynę. Dostanę 45 gr.','miCart','Jeszcze przed snem przelewasz resztę mleka do garnków. Rano przy studni oddajesz wgniecioną bańkę handlarzowi, który od wczoraj objeżdża wieś w poszukiwaniu starych naczyń.',{money:45,self:'Za wgniecioną kankę dostajesz czterdzieści pięć groszy.'})
]);

S('miCart',0,37,'Sobota przed świtem',s=>D(
 s.flags.trustedJozek?'Józek pcha wózek od tyłu. Kiedy po raz trzeci grzęźniecie w piachu przy rozstajach, zaczyna udawać, że to ty jesteś kobyłą. Udaje mu się nawet zagwizdać przez zęby, nim go dosięgasz mokrą końcówką chustki.':'Rano sama ciągniesz wózek na rozstaje. Pod górę koła zapadają się w piach po osie. Dwa razy oglądasz się przez ramię, czy aby brat nie zmiękł. Za drugim razem tracisz przy tym drewniak.',
 'Na koźle czeka już woźnica z miasta. Ma rękawy naciągnięte na dłonie i nos tak czerwony, jakby go kto za koniec trzymał przez całą drogę z Łomży. Zamiast zeskoczyć i pomóc ci przy załadunku, nogą przesuwa na skraj wozu wczorajsze bańki.',
 [37,'Piekarz za wczorajsze nie płaci. Masz, spróbuj. Ja już całą drogę mam w gębie, jakbym miedziaka ssał.'],
 'Zdejmujesz pokrywę z najbliższej bańki i nabierasz odrobinę mleka w zagłębienie dłoni. Na języku zostaje ci smak miedzi.'
),s=>[
 C('Dam mu spróbować z każdej osobno i sprzedam dzisiejszy udój','miFile',D(
  'Przy pierwszej bańce, tej, z której sama już piłaś, woźnica wychyla się za burtę, żeby splunąć. Przy drugiej i trzeciej dopija mleko do dna kubka. Wypłaca ci należność za dwie dobre i przyjmuje dzisiejsze mleko na próbę. Zostajesz z jedną pełną bańką. Na uchu ma zawiązany czerwony gałganek Heleny Wyrzykowej.',
  [37,'A jutro mi tę z gałgankiem postaw osobno. Sam mu ją pod nos podetknę.']
 ),{money:90,flags:['miSold'],self:'Za dwie bańki odebrałaś dziewięćdziesiąt groszy.'},[0,12],D(
  'Woźnica bierze od ciebie kubek, wącha i wylewa zawartość do rowu. Sięgasz po następną bańkę, ale on już zwija lejce.',
  [37,'A kto mi za drugą drogę zapłaci? Ty?'],
  'Odmawia zapłaty. Dopiero gdy odstawiasz ostatnią z baniek na ziemię, zauważasz przy jej uchwycie czerwony gałganek Heleny Wyrzykowej.'
 ),{flags:['miLost']}),
 C('Dźwignę wszystkie z powrotem. Sprzedam dobre mleko sąsiadom.','miFile',D(
  'Zanim woźnica zdąży zejść z kozła, na jego wozie zostały już tylko ślady po mokrych dnach. Stoisz z ostatnią bańką w obu rękach, kiedy spod pokrywy chlapie ci na usta. Na uchwycie tej, z której piłaś, poznajesz czerwony gałganek Heleny.',
  [37,'Jakbyś kiedy szukała roboty, to mój szwagier nosi worki na kolei. A bardzo by już chciał przestać.']
 ),{flags:['miResell'],stats:{2:1}}),
 s.flags.trustedJozek&&C('Poproszę Józka o wczorajszy wykaz z pieczątką odbioru','miFile',D(
  'Brat ma go w czapce, starannie rozprostowany pod podszewką. Wodzisz palcem po rubryce, w której woźnica sam zaznaczył, że towar odebrał bez zastrzeżeń. Pieniądze wypłaca co do grosza. Mleko i tak ci zostawia.',
  'Teraz możesz spokojnie spróbować z każdej bańki. Metaliczny posmak ma tylko to od Wyrzyków.'
 ),{money:135,flags:['miSold'],relations:{Józek:1},self:'Z pomocą Józka odzyskałaś od woźnicy pełną zapłatę.'})
]);

S('miFile',0,37,'Trzy karby',D(
 'Woźnica schodzi wreszcie z kozła. Pękł języczek sprzączki przy uzdzie. Zanim woźnica przewlecze rzemień przez drugą, musi spiłować z niej zadzior. Z kieszeni wyjmuje wąski pilnik. Gdy zakłada go za ucho, rozpoznajesz trzy karby na rączce. Tyle razy prosiłaś Kazika, żeby przestał nosić za uchem to ostre paskudztwo.'
),[
 C('„Skąd pan ma ten pilnik?”','miHelen',D(
  [37,'A z kuźni. Już z parę lat będzie, jakem kupił od tej, co tam sama kuje.'],
  ['ja','Odsprzedacie?'],
  'Chcesz wyjąć pieniądze, ale dłonie tak ci drżą, że nie możesz rozwiązać węzełka na chustce. Woźnica wkłada ci pilnik w rękę. Na twoje pytanie, ile się należy, macha tylko ręką.'
 ),{flags:['kazikClue'],add:['Pilnik Kazika'],self:'Woźnica kupił w kuźni pilnik Kazika. Daje ci go za darmo.'}),
 C('Zapytam tylko, gdzie można taki kupić','miHelen',D(
  [37,'Tu u was, u Hanki. Jak brałem, to pod oknem miała całą skrzynkę.'],
  'Zanim pozbiera lejce, zdążysz jeszcze raz dobrze przyjrzeć się rączce. Z najgłębszego nacięcia wykruszył się kawałek drewna.'
 ),{flags:['kazikClue'],self:'Hanka sprzedała woźnicy narzędzie z trzema karbami Kazika.'}),
 C('Pozwolę mu odjechać. Tyle pilników człowiek w życiu widział.','miHelen','Na pierwszym zakręcie woźnica unosi rękę na pożegnanie. Odpowiadasz mu tym samym, choć ręce masz zajęte i kosztuje cię to dobre pół kwarty mleka.')
]);

S('miHelen',0,16,'Pod Klęcznikiem',s=>D(
 s.flags.miResell?'Po dwóch godzinach chodzenia od domu do domu masz lżejszy wózek i siedemdziesiąt groszy w kieszeni. Z ostatnią bańką jedziesz prosto do Heleny.':'Z mlekiem od Wyrzyków jedziesz prosto do Heleny. Ledwie zamoczyła w nim palec, już woła syna, żeby przypilnował zupy.',
 'Na pastwisku Helena wskazuje ci grzbiet łaciatej krowy, która weszła po brzuch w zieloną trawę pod żelaznym kolanem Klęcznika. W maju pod tą samą blachą chowałyście się z dziewczynami przed gradem. Teraz z góry sypie się rudy proszek. Łaciata wylizuje go spomiędzy źdźbeł.',
 [16,'Od kiedy nam mierniczy tę łąkę wyznaczył, to by tu i nocowała. Chodźże, głupia!'],
 'Krowa wyrywa jej postronek. Za twoimi plecami odzywa się cichy zgrzyt. W trawie, tuż przy bucie Heleny, podskakują kuleczki rdzy.'
),s=>[
 C('Wyciągnę Helenę spod blachy','miSuit',D(
  'Łapiesz ją wpół i razem walicie się do rowu. W miejscu, w którym stałyście, grzęźnie w darni gruby na palec płat rdzy. Krowa odskakuje dopiero wtedy, kiedy Helena zaczyna na nią wrzeszczeć.',
  'Obie długo siedzicie na brzegu rowu, usiłując wytrzepać rzęsę ze spódnic. Wreszcie Helena zaczyna się śmiać.',
  [16,'Ty mnie, Jadźka, będziesz musiała jeszcze przed Jankiem ratować. Jam w jego niedzielnych butach.']
 ),{relations:{Helena:2},flags:['miSaved'],money:s.flags.miResell?70:0,village:'Helena przepędziła łaciatą na łąkę nad rzeką.'},[2,11],D(
  'Helena pada na ciebie. Coś twardego obija ci ramię. Kiedy wstajecie, z rękawa sypią się okruchy rdzy. Krowę odnajdujecie dopiero pod wieczór, u półotwartej bramy do obejścia Wyrzyków.'
 ),{hp:-1,relations:{Helena:1},money:s.flags.miResell?70:0,village:'Helena zapowiedziała Frankowi, że odtąd ma paść krowę nad rzeką.'}),
 C('„Helka, uciekaj!”','miSuit',D(
  'Odskakujecie obie. Płat rdzy, wielki jak stolnica, rozbija się o ziemię. Na ten huk łaciata rusza przez pole Pawluka, wlokąc za sobą zerwany z płotu drąg.',
  [16,'No, już idzie.'],
  'Zanim zawrócicie krowę, Pawluk zdąży policzyć stratowane główki kapusty. Przychodzi do was z wyciągniętą ręką. Helena oddaje mu pieniądze, które dostała wczoraj za szycie.'
 ),{money:s.flags.miResell?70:0,village:'Kapusta Pawluka ucierpiała przy spędzaniu krowy spod Klęcznika.'})
]);

S('miSuit',0,32,'Miejsce przy stole',s=>D(
 'Wieczorem w twoim miejscu przy stole siedzi Władek z kuźni. Na twój widok wstaje tak prędko, że wylewa sobie herbatę na spodnie. Matka już jest przy nim ze ścierką. Oboje wyglądają przy tym tak nieszczęśliwie, że darujesz sobie pytanie, od kiedy to matka wyciąga dla sąsiadów filiżanki po babce.',
 s.flags.kazikClue?'Od rana myślisz o tym, co woźnica mówił o kuźni.':'Na ławie Władek położył nowy orczyk do wózka. Ze zdziwieniem poznajesz na drewnie wycięte nożem własne inicjały.',
 [32,'Jadźka, a wolno mi jutro odprowadzić cię z kościoła?']
),s=>[
 C('„Wolno. Tylko przyjdź sam, bez swatów”.','miSunday',D(
  'Władek zerka na matkę.',
  ['ja','I mojej po drodze nie zabieraj.'],
  'Matka uderza ścierką o stół. Okruchy z kolacji lądują Władkowi na mokrych spodniach. Oboje wytrzymujecie jeszcze chwilę, zanim wybuchniecie śmiechem.'
 ),{flags:['wladekHope'],relations:{Władek:1},self:'Zgodziłaś się na spacer z Władkiem po sumie.'}),
 C('„Władziu, lubię cię. Tylko ty sobie ze mnie żony nie rób”.','miSunday',D(
  [32,'Mnieś to już, Jadźka, powiedziała. Powiedz swojej matce.'],
  'Zabiera czapkę z kołka i wychodzi. Przy stole zwalnia się twoje miejsce. Matka do końca wieczoru znajduje sobie robotę w drugiej izbie.'
 ),{flags:['miNoSuit'],self:'Dałaś Władkowi do zrozumienia, że nie chcesz jego zalotów.'}),
 C('Odłożę odpowiedź. Najpierw chcę porozmawiać z matką.','miSunday',D(
  'Dopiero po jego wyjściu udaje ci się przyprzeć matkę do muru.',
  [30,'A wiesz, czego ja się boję? Że jak mnie zabraknie, to ty jeszcze będziesz przychodzić do tej pustej chałupy i wołać od progu, żeś wróciła.'],
  'Słyszysz, jak w komorze Józek odkłada coś ciężkiego. On też słuchał.'
 ),{flags:['miUnsure'],relations:{Janina:1}})
]);

S('miSunday',0,16,'Niedziela, 16 października',s=>D(
 'Po sumie Helena bierze cię pod rękę. Na jej mankiecie widać jeszcze pomarańczowe kropki po wczorajszej wyprawie.',
 [16,'A jakby ci mój woził to mleko?'],
 ['ja','A twój wie, że będzie woził?'],
 [16,'Nie. I niech mu która powie, że ode mnie zaczęłaś, to się wyprę. O, tam pod wierzbą stoi.'],
 s.flags.wladekHope?'Władek czeka po drugiej stronie placu. Kiedy podnosisz rękę na powitanie, zdejmuje czapkę i macha nią nad głową.':'Na stopniach kościoła matka zagaduje którąś z gospodyń. Możesz jeszcze wymknąć się na plac, zanim obie cię zauważą.'
),'plac');

// Stach Biel
S('tramp',0,6,'Pięć minut cudzej dobroci',D(
 'Bolek wypisuje na łupkowej tabliczce osiemdziesiąt groszy i wiesza ją nad twoją głową. Kiedy drugi z kolei klient pyta, czy to za cały wieczór, przenosisz się z ławy pod ścianą na pień przy piecu.',
 ['ja','Tyleś mi wczoraj nalał?'],
 [6,'Tyle ci postawiłem. Żeś połowę rozlał, to już nie moja wina.'],
 'Na stole przed tobą leży pięć monet. Starczy na chleb, kawałek słoniny i przy dobrych wiatrach jeszcze na cebulę. Bolek przysuwa ci garnuszek gorącej polewki. Daje ci spokojnie wyjeść z dna wszystkie skwarki.',
 [6,'Pamiętasz tę miedzianą rurkę, coś mi na wiosnę przyniósł? Druga by mi się zdała do chłodnicy. Za taką skreśliłbym ci wszystko.']
),[
 C('„Taką ci jutro przyniosę. Tylko zdejmij tę tabliczkę”.','trDoor',D(
  'Bolek odwraca tabliczkę do ściany. Na drugiej stronie poznajesz tę samą kwotę wypisaną znacznie większymi cyframi.',
  [6,'Nic nie gadaj. To moja. Wiedziała, że mnie uprosisz.']
 ),{flags:['trDeal'],relations:{Bolek:1}}),
 C('„Policz, ile ci się należy za to, com wypił. Podłodze też zapisujesz?”','trDoor',D(
  'Bolek patrzy na miejsce, w którym wczoraj wywróciłeś flaszkę. Szparę między deskami zatkał już złożoną gazetą.',
  [6,'A wiesz, że mi do piwnicy nakapało akurat w otwartą beczkę? Jak sprzedam tę kapustę, to ci potrącę. Na razie przynieś mi tę miedź, to będziem kwita.']
 ),{stats:{0:1},flags:['trDeal']}),
 C('Zarobię na spłatę przy wyładunku mąki','trDoor',D(
  'Przez dwie godziny nosisz worki z podwórza do sieni. Bolek płaci ci od ręki i w twojej obecności ściera z tabliczki ostatnią ósemkę.',
  [6,'A rurkę jak przyniesiesz, to ci za nią gotówką zapłacę.']
 ),{flags:['trSettled'],debt:-80,self:'Workami mąki odrabiasz u Bolka całe osiemdziesiąt groszy.'},[2,12],D(
  'Pierwszy worek niesiesz ze śpiewem, przy drugim stajesz, żeby odetchnąć. Przy trzecim spod worka ratuje cię Bolek.',
  [6,'A wiesz ty, co mi przyjdzie dać za pogrzeb, jak mi się tu udusisz? Masz za te dwa, a jutro mi lepiej tej rurki poszukaj.']
 ),{hp:-1,money:20})
]);

S('trDoor',0,9,'Pod oknem',D(
 'W oknie karczmy miga wzorzysta chustka. Zanim jeszcze widzisz twarz dziewczyny, twoja ręka sama ściąga czapkę z kołka. Od stołu do tylnych drzwi masz sześć kroków. Wiesz, bo zwykle udaje ci się nimi wyjść, nim Jadwiga Kłos zdąży wejść od ulicy.',
 'Tym razem Bolek zagrodził przejście workami. Kiedy się odwracasz, dziewczyna stoi już w progu.',
 [9,'A, jesteście. Ja do was.'],
 'Ustawia na ławie bańkę z oberwanym uchem. Z dna powoli sączy się cienka biała nitka.',
 [9,'Długo by wam zeszło z tym uchem?']
),[
 C('Obejrzę bańkę. Może jeszcze umiem się na coś przydać.','trNight',D(
  'Wyjmujesz z kieszeni kawałek miękkiego drutu. Wiążesz ruchome ucho, a potem przechylasz bańkę i wciskasz w szczelinę przy dnie drzazgę. Dziewczyna wyciąga pieniądze.',
  [9,'Dobrze, żeście jeszcze tej dziury dopatrzyli. Ja już całą drogę klęłam, co mi tak kapie do buta.'],
  'Mimo woli unosisz głowę. Jadwiga się uśmiecha. Przez krótką chwilę pamiętasz, jak to było, kiedy jeszcze przychodziła do ciebie z każdą taką głupotą.'
 ),{relations:{Jadwiga:1},money:10,flags:['trHelp'],stats:{3:1}}),
 C('„Idź z tym do Władka, on młodszy”.','trNight',D(
  [9,'A wyście dawniej też młodsi byli.'],
  'Chwyta bańkę oburącz. Przez chwilę patrzy ci prosto w oczy. Tym razem to ty spuszczasz wzrok.',
  [6,'Podaj, Jadźka. Zaniosę ci przynajmniej do kuźni.']
 ),{relations:{Jadwiga:-1},flags:['trAvoid']}),
 C('Spróbuję zapytać, czy jeszcze czeka na Kazika','trNight',D(
  ['ja','Jadźka, a ty jeszcze czasem…'],
  'Przypomina ci się naraz, jak stałeś z nią pod furtką kołodzieja i jak nad płotem podawałeś jej narzeczonemu kiść winogron. Kazik śmiał się, że już za trzy tygodnie będzie mógł po nie przychodzić wprost do jej ogrodu.',
  [9,'Co, panie Stachu?'],
  'Mleko cieknie z ławy na podłogę. Podstawiasz pod strużkę garnuszek. Zanim uporasz się z uchem bańki i zatkasz dziurę w dnie, Jadwiga trzy razy pyta, ile będzie winna. Za każdym razem kręcisz głową.'
 ),{flags:['trGrapes'],san:-1,stats:{4:1}})
]);

S('trNight',0,6,'Na drogę',D(
 'Po zamknięciu karczmy Bolek wychodzi na podwórze z resztką wódki w butelce. Znad rzeki ciągnie już chłód. Jeszcze przed chwilą z kuchni dochodziło pobrzękiwanie baniek. Odkąd za Jadwigą zamknęła się furtka, próbujesz zapiąć guzik przy mankiecie. Bolek czeka, aż przestanie ci się trząść ręka.',
 [6,'Masz. Tyle się na dnie zostało, że mi wstyd komukolwiek nalać.']
),[
 C('Wypiję. Choć raz do rana się wyśpię.','trBank','Zanim dojdziesz nad rzekę, butelka jest pusta. Zostawiasz ją do góry dnem nad blaszanym kubkiem. Rano na dnie kubka będzie jeszcze na zwilżenie języka.',{flags:['trDrink'],san:1,hp:-1}),
 C('Oddam mu flaszkę. Rano przyda mi się pewna ręka.','trBank',D(
  ['ja','A idźże z tym. Wczorajś mi już narobił dobroci.'],
  'Bolek chowa butelkę, po czym bez słowa rozdziela między was dwa gorące kartofle, które trzymał po kieszeniach dla ogrzania rąk.'
 ),{flags:['sober'],san:-1,self:'Odmówiłeś Bolkowi. Pierwszą noc od dawna spędzasz na trzeźwo.'})
]);

S('trBank',0,70,'Nocleg nad Narwią',s=>D(
 'W sobotę budzi cię woda ściekająca za kołnierz. Leżysz jeszcze chwilę, licząc na to, że rybak przyjdzie wybrać deszczówkę z łodzi i przy tej sposobności poda ci rękę. Jeszcze we wrześniu sypiałeś pod łodzią, ale od kiedy przykuł ją z obu stron do pala, nie masz jak jej obrócić.',
 s.flags.sober?'Nie spałeś dobrze. Śniło ci się, że czekasz na drugim brzegu, a w łodzi, którą masz po siebie przypłynąć, śpisz ty sam.':'W kubku nazbierało się przez noc tyle deszczu, że nie warto nawet sprawdzać, czy czuć w nim jeszcze wódkę.',
 'Za lasem widać nagie żebra Niemca. Gdyby nadłożyć trochę drogi, można by zajść do wiatraka. Przed żniwami zostawiłeś tam zimowe rzeczy. Zimno dobiera ci się już do uszu.'
),[
 C('Zajrzę do wiatraka po starą czapkę','trCap','Spod łopaty wciśniętej w drzwi wystaje wiecheć słomy. Jesteś pewien, że zostawiłeś łopatę na górze, pod kołem. Gdy wchodzisz, z płaszcza na sienniku unosi się czyjeś ciepło.'),
 C('Nie będę nadkładał drogi. Pójdę wprost do wraku.','trCopper','Przez całą drogę pod las po kolei zasłaniasz uszy dłońmi. Za ostatnią kępą jałowca znajdujesz szczypce, które latem zgubiłeś w zbożu. Rdza chwyciła tylko na końcach.',{add:['Szczypce'],flags:['trPliers']})
]);

S('trCap',0,10,'Lokator',s=>D(
 'W środku nikt się nie odzywa, choć dajesz znać o sobie z całego gardła. Na belce wisi jeszcze twoja czapka. Wyciągasz ją z pajęczyn i przezornie odwracasz podszewką do góry. W środku pełno owsianych plew. Ktoś w niej chyba nosił obrok.',
 noticed(s,'trPin',[4,17])?'Wzdłuż szwu nitka rozeszła się na długość paznokcia. Kiedy wygładzasz sukno, o skórę zaczepia ci coś ostrego. Pod światło widać tylko srebrny punkcik.':'Z dachu zsuwa się mokra gałąź. Na ten szelest aż się oglądasz.'
),s=>[
 C('Wytrzepię czapkę o kolano i włożę','trCopper','Wylatują z niej dwie łuski owsa i skrawek gazety. Kiedy naciągasz sukno na uszy, coś łaskocze cię w skroń. Poprawiasz czapkę i schodzisz na dół.',{flags:['oldCap'],add:['Czapka z podszewką']}),
 noticed(s,'trPin',[4,17])&&C('Zawinę czapkę w chustkę. Przypatrzę się temu w lepszym świetle.','trCopper','Zawiązujesz rogi chustki i ostrożnie wsuwasz pakunek za pazuchę. Zanim zajdziesz pod las, będziesz tego żałował. Już ci grabieją uszy.',{flags:['oldCap','trPin'],add:['Czapka z podszewką'],self:'W szwie starej czapki coś utkwiło. Poczułeś pod palcem ostry koniec.'}),
 C('Zostawię czapkę temu, kto tu śpi. Zabiorę sam kożuch.','trCopper','W kieszeni kożucha znajdujesz pięć groszy i pół cebuli zawiniętej w kawałek gazety. Cebulę zostawiasz lokatorowi.',{money:5,add:['Kożuch']})
]);

S('trCopper',0,71,'Pod blachą',s=>D(
 'Na Niemca wspinasz się od strony lasu, po stopniach, które sam sobie przed laty wyciąłeś w zbutwiałej okładzinie. Nim słońce wyjdzie zza drzew, masz już na worku pół sprzęgła, sprężynę i zębatkę, w której mysz zdążyła uwić gniazdo z kawałków żołnierskiej bluzy.',
 'Pod osłoną przegubu wypatrujesz rurkę w sam raz dla Bolka. Najpierw stukasz w pancerz kluczem, żeby wypłoszyć żmije, potem wsuwasz rękę po łokieć. Aż miło zagrzać palce na ciepłej miedzi.',
 'Kiedy wysuwasz dłoń, na opuszkach zostały ci białe pęcherze. Próbujesz zwinąć pięść. Wciąż nic nie czujesz.'
),s=>[
 C('Wykręcę rurkę. Spróbuję złapać kluczem za sam zawór.','trMark','Nakrętka puszcza razem z gwintem. Przez szmatę wsuwasz rurkę w uszy worka i wieszasz tak, żeby po drodze nie dotykała ci pleców.',{flags:['trTube'],hp:-1},[3,13,'Klucz francuski'],'Klucz ześlizguje się z nakrętki. Zanim opanujesz drżenie rąk, zahaczasz rękawem o krawędź blachy. Kiedy już zaciskasz chustkę na rozcięciu, zaczynają cię boleć również palce.',{hp:-3,flags:['trCut']}),
 s.flags.trPliers&&C('Złapię rurkę szczypcami, a kluczem odkręcę oba mocowania','trMark','Przy ostatnim obrocie z rurki zaczyna się sączyć coś gęstego jak śmietana. Odsuwasz but w samą porę. Czekasz, aż wycieknie wszystko, i przez szmatę wkładasz miedź do worka.',{flags:['trTube'],hp:-1}),
 C('Zostawię miedź. Zaniosę zębatkę do Hanki.','trMark','Mysie gniazdo ostrożnie wyjmujesz na dłoń. Pod nim leżą cztery różowe kluski. Przekładasz je do pustej puszki po smarze i dorzucasz na wierzch strzęp flaneli z mankietu.',{flags:['trGear'],hp:-1})
]);

S('trMark',0,10,'Dwa nazwiska',s=>D(
 'Schodząc, zaczepiasz workiem o sterczącą ze ściany śrubę. Kiedy stajesz na wsporniku, żeby go odczepić, masz tuż przed oczami wyryte w farbie „Stach Biel”. Nad twoim nazwiskiem, pomiędzy starymi śladami po pociskach, ktoś wydrapał „K. Sawicki, wrzesień 1923”.',
 s.flags.sober||noticed(s,'trKnot',[4,16])?'Na wsporniku została pętelka ze szpagatu, którym dawniej wiązałeś nogawki. Pamiętasz, że Kazik nie potrafił tak zawiązać, żeby pociągnięcie za jeden koniec rozluźniło oba supły.':'Wiatr szarpie za płótno worka. Dłużej już na jednej nodze nie ustoisz.'
),s=>[
 (s.flags.sober||noticed(s,'trKnot',[4,16]))&&C('Rozwiążę sznurek. Spróbuję przypomnieć sobie tamten dzień.','trTrade',D(
  'Szpagat ustępuje pod palcami. Widzisz znowu, jak Kazik przytrzymuje ci but na pierwszym szczeblu, żebyś dosięgnął do drabinki. Jeszcze go prosisz, żeby podał worek. A potem już jest ciemno i idziesz sam, boso, szosą do Wilczych Dołów.',
  'Przy pierwszej chałupie stoi Jadwiga z lampą. Widzisz, jak osłania knot od wiatru, gdy schodzisz w pole. Tamtej nocy pierwszy raz obszedłeś całą wieś od stodoły, żeby dostać się do Bolka tylnymi drzwiami.'
 ),{flags:['stachMemory'],san:-2,self:'Wiesz, że w dniu zaginięcia Kazika poszliście razem do wraków. Pamiętasz, jak w drodze powrotnej ominąłeś Jadwigę.'},[1,s.flags.trGrapes?10:14],'Rozplątujesz sznurek raz i drugi. Za trzecim razem schodzi ci skóra z opuszki. Zanim na dobre poczujesz ból, stoisz już na dole z zaciśniętą pięścią.',{flags:['trKnots'],san:-1}),
 C('Zapamiętam datę. Może Bolek coś wie.','trTrade','Powtarzasz sobie pod nosem miesiąc i rok. W tamtym roku po raz ostatni zaproszono cię na wesele.',{flags:['trDate'],self:'Na ścianie wraku widniały obok siebie dwa nazwiska. Twoje i Kazika Sawickiego.'}),
 C('Zetrę swoje nazwisko kluczem','trTrade','Za trzecim pociągnięciem już nie można przeczytać, kto tu był z Sawickim. Sypiące się z blachy okruchy farby długo potem znajdujesz za kołnierzem.',{flags:['trScrape'],san:-1,self:'Na ścianie Niemca pod nazwiskiem Kazika został świeży ślad klucza.'})
]);

S('trTrade',0,6,'Sobotni rachunek',s=>D(
 s.flags.trTube?'Do wieczora miedź zdążyła wystygnąć. Bolek odmierza rurkę od łokcia po czubek środkowego palca. Potem ogląda twoją rękę i zdejmuje z półki słoiczek maści.':!s.flags.trGear?'Wracasz z pustym workiem. Bolek spogląda na twoją obwiązaną rękę i przesuwa miskę krupniku na drugą stronę stołu, żebyś mógł jeść lewą.':'Hanka kupuje zębatkę za pół złotego. Jeszcze w progu każe ci pokazać dłoń. Wychodzisz z kuźni z ręką obwiązaną czystym płótnem. W karczmie Bolek stawia przed tobą miskę krupniku i bierze się do oglądania opatrunku.',
 [6,'A co ty będziesz robił, Stasiu, jak ci kiedy i druga ręka tak spuchnie?'],
 s.flags.stachMemory?'W ciemnej szybie za jego plecami odbija się lampa naftowa. Przenosisz się na drugą stronę stołu.':'Z ulicy dolatują ostatnie stuknięcia młotka Hanki.'
),s=>[
 s.flags.trTube&&s.debts.bolek>0&&C('Rozliczę się miedzią. Nie chcę już wisieć na ścianie.','trSunday',D(
  'Bolek zanurza róg fartucha w wodzie. Przypominasz mu, żeby wytarł tabliczkę po obu stronach.',
  [6,'A mojej jak ja potem dowiodę, żeś zapłacił? Trzeba będzie jej tę rurkę do łóżka zanieść.']
 ),{debt:-80,relations:{Bolek:1},self:'Miedziana rurka pokryła twój dług u Bolka.'}),
 s.flags.trTube&&C(s.debts.bolek?'Poproszę o gotówkę. Dług oddam później.':'Sprzedam rurkę za osiemdziesiąt groszy','trSunday','Bolek wylicza należność z drobnych, które trzyma na spodku pod kasą. Kiedy znika w kuchni, liczysz jeszcze raz. Znowu o grosz za dużo. Zostawiasz mu grosz pod miską.',{money:80,flags:s.debts.bolek?['bolekDebt']:[],self:s.debts.bolek?'Masz gotówkę, ale u Bolka nadal wisisz na osiemdziesiąt groszy.':'Tym razem zarabiasz na miedzi pełne osiemdziesiąt groszy.'}),
 !s.flags.trTube&&!s.flags.trGear&&C('Poproszę o nocleg na zapiecku.','trSunday','Bolek odkłada dla ciebie poduszkę. Przed snem jeszcze raz zmieniasz opatrunek.'),
 s.flags.trGear&&C('Schowam pół złotego od Hanki na czarną godzinę','trSunday',s.debts.bolek?'Bolek nie upomina się o pieniądze. Kiedy jednak idziesz do wyjścia, kątem oka widzisz, jak poprawia kredą wyblakłe cyfry.':'Bolek pożycza ci na noc czystą szmatę do zmiany opatrunku. W progu przypomina, że w niedzielę Wyrzyk będzie pod wierzbą skupował złom.',{money:50,flags:s.debts.bolek?['bolekDebt']:[],self:s.debts.bolek?'Bolkowi wciąż należysz się osiemdziesiąt groszy. W kieszeni przybyło ci pół złotego.':'Z kuźni przynosisz pół złotego za zębatkę.'}),
 s.flags.trGear&&s.debts.bolek>0&&C('Dołożę trzydzieści groszy do zarobku i spłacę Bolka','trSunday','Wykładasz na stół wszystko, co przyniosłeś od Hanki, a z podszewki marynarki wysupłujesz brakujące trzydzieści groszy. Bolek ściera twoje nazwisko z tabliczki.',{money:-30,debt:-80,self:'Zarobek z kuźni i trzydzieści groszy z twoich zapasów wystarczyły na spłatę długu.'})
]);

S('trSunday',0,10,'Niedziela, 16 października',s=>D(
 s.flags.oldCap?(s.flags.trPin?'Przed kościołem rozwijasz chustkę. Przymrozek szczypie w uszy, więc mimo obaw wkładasz czapkę. W tej samej chwili słyszysz, jak ktoś tuż za tobą woła cię po imieniu. Oglądasz się. Za tobą stoi tylko koń sołtysa i pracowicie obgryza szczebel przy wozie.':'Rano przed kościołem wiatr strąca ci czapkę z głowy. Łapiesz ją pod ławką i naciągasz na uszy. Przez moment wydaje ci się, że ktoś za tobą zawołał cię po imieniu. Oglądasz się. Za tobą stoi tylko koń sołtysa i pracowicie obgryza szczebel przy wozie.'):'Pod kościół zachodzisz, kiedy kończy się suma. Póki jedni pamiętają jeszcze kazanie, a drudzy są już po pierwszym kieliszku, najlepiej się z ludźmi handluje.',
 'Pod wierzbą Wyrzyk ustawia wagę. Wiesz, gdzie pod ziemią leży jeszcze z pół wiorsty drutu, byle ci Janek pożyczył szpadla.',
 s.flags.stachMemory?'Tuż obok wagi stoi Jadwiga Kłos. Z tej odległości już cię poznała.':'Dzwony ucichły. Z kościoła wysypują się ostatni maruderzy.'
),'plac');
