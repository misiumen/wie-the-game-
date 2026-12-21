S('army1',4,7,'Lekcje odwołane','27 października, jeszcze przed południem, kapitan Wrona zajmuje szkołę na kwaterę. Kiedy wnosisz za nim skrzynkę z jądrem, Franek siedzi pod wieszakiem i sznuruje but.\n\n— Pan kapitan mówi, że jak znajdą tatę, to nas puszczą z powrotem do szkoły. Ja tam mogę i do wiosny w domu siedzieć, byle go prędko znaleźli.','army2');

S('army2',4,11,'Próba łączności','Saperzy dociągają do okna parę drutów z pola. Ledwie Wrona przykręca zaciski, a z aparatu odzywa się szeregowy przy drzwiach. Głos opowiada, gdzie chłopak schował żołd, zanim go puścili na przepustkę.\n\n— No, gdzie? — pyta go kapitan.\n\nChłopak obraca w ręku gołą końcówkę. Patrzy błagalnie po kolegach.',s=>[
 C('Odepnę zacisk','army3','Przy drugiej śrubie podważasz blaszkę. Przewód wyskakuje i zwija się pod ławką.',{flags:['armyOff'],relations:{Wrona:-1}},[3,12,'Klucz francuski'],'Rozcinasz palec na blaszce. Nim sanitariusz przynosi bandaż, aparat zdążył wyrecytować adres dziewczyny szeregowego.',{hp:-1,flags:['armyGirl']}),
 C('Zapiszę, co mówi aparat','army3','Na odwrocie tabliczki z planem lekcji notujesz adres dziewczyny i sumę żołdu. Kapitan pozwala ci zostać przy stole.',{flags:['armyGirl','armyDesk'],relations:{Wrona:1}}),
 s.hero==='milk'&&C('Podsunę mu drewniany stołek','army3','Każesz oprzeć drut o nogę stołka, tak jak u siebie kładziesz gorącą obręcz z kotła. Chłopak wreszcie rozprostowuje palce.',{flags:['armyOff']})
]);

S('army3',4,5,'Depozyt',s=>s.flags.armyGirl
 ? 'Franek zagląda z korytarza.\n\n— Pieniądze są za mapą, widziałem. A ta panna z Piątnicy, co pan o nią pytał, to ta ze zdjęcia?\n\nSzeregowy przewraca fotografię na drugą stronę, gdzie stoi wykaligrafowane „Mojemu Felciowi”. Jeszcze rano pokazywał ją w kuchni każdemu, kto przyszedł po kawę. Teraz pyta, czy ktoś zna tę pannę.'
 : 'Franek wyjmuje zza mapy rulonik banknotów. Szeregowy daje mu dwa grosze i prosi, żeby o tym skarbcu nie mówił kapralowi.\n\n— Przysięgam ci, mały, przecież ja nawet nie pamiętam, żebym pieniądze wziął. Jak mnie tak jeszcze raz pan kapitan podłączy, to mi do domu drogę będziesz pokazywał.','army4');

S('army4',4,7,'Rozkaz dzienny','Przy kolacji Wrona przysuwa ci lampę, żeby pokazać swój rozkaz. Podkreślił ołówkiem słowa „ustalić nazwiska załogi siódemki”. O Wyrzyku ani słowa.\n\n— Jutro mam tu dostać z Łomży akta kompanii. Póki czekam, puszczę ludzi wzdłuż starego kabla. Jak ci zależy na tym twoim handlarzu, to się przydaj.',[
 C('Przejmę akta na stacji','armyFiles1','Wrona wypisuje ci przepustkę. Masz odebrać przesyłkę, nim kolejka ruszy dalej.',{flags:['armyFiles'],self:'Podejmujesz się przewozu tajnej dokumentacji.',village:'Saperzy kopią na gruntach gospodarzy bez miejscowego nadzoru.'}),
 C('Poprowadzę saperów','armyDig1','Józwa obiecuje o świcie zaprzęgnąć konia. W zamian masz dopilnować, by wojsko trzymało się z dala od oziminy.',{flags:['armyDig'],self:'Przyjmujesz odpowiedzialność za szkody w polu.',village:'Sołtys uzgadnia z wojskiem trasę wykopów przez wspólną łąkę.'})
]);

S('armyFiles1',4,20,'Bagaż służbowy','28 października na przystanku wąskotorówki czeka na ciebie żandarm. Strzeże przesyłki, na której z braku lepszego miejsca usiadła baba z koszem jaj. Gdy żandarm odczytuje na głos zakaz siadania na bagażu wojskowym, kobieta pyta, czy władze przewidziały osobny przepis na wstawanie z wysokości jednej piędzi.\n\nPomagasz jej wstać. Na skrzynce leży zerwana plomba.','armyFiles2');

S('armyFiles2',4,19,'Protokół szkody','Żandarm każe ci potwierdzić, że plomba pękła pod ciężarem pasażerki. W szparze między deskami widzisz brzeg koperty z pieczątką kompanii nasłuchowej. Jeżeli podpiszesz protokół, dostaniesz otwartą skrzynkę do rąk.',[
 C('Zażądam sprawdzenia zawartości','armyFiles3','Żandarm ustępuje i czyta ci spis. W rubryce „depozyty rodzinne” brakuje dokładnie jednej pozycji.',{flags:['armyList']},[0,11],'Po kwadransie targów żandarm sam otwiera wieko. Spis zabiera, żeby już było po sprawie.',{relations:{Wrona:-1}}),
 C('Wezmę skrzynkę na własną odpowiedzialność','armyFiles3','Żandarm wpisuje na kwicie twoje dane. Zanim puści uchwyt, przypomina ci jeszcze, ile lat dają za naruszenie tajemnicy wojskowej.',{flags:['armyLiable'],san:-1})
]);

S('armyFiles3',4,19,'Paczka po kapralu',s=>(s.flags.armyList
 ? 'Za brakującą pozycją w spisie odnajdujesz urwany sznurek i etykietę.'
 : 'Na wyściółce wieka pod twoimi palcami szeleści etykieta po wyrwanej paczce.')+' „Kapral Wiktor, obsługa linii polowej. Wydać ojcu, telegrafiście”. Przyklejony do płótna arkusik przebitki zachował tekst ostatniej depeszy.\n\n„Woda przybiera. Dzwonić na dolny aparat. Ojca do drutu nie dopuszczać”.','armyFiles4');

S('armyFiles4',4,20,'Pasażer na gapę','Baba z koszem dogania cię przy rogatkach. Widziała, jak z wagonu pocztowego wyskoczył człowiek z blizną na policzku. Pod kapturem miał zatknięty ołówek. „Mój też pisał za uchem, póki z tym pieroństwem spać nie poszedł. Operowali go w Łomży”.\n\nPokazuje ci ślad po ciężkich butach na nasypie.',s=>[
 C('Pójdę za śladem','army9','Trop dochodzi do dróżki na Biel. Pod tarniną znajdujesz skrawek wojskowego płótna, a w nim guzik z munduru kaprala.',{flags:['armyButton']},[4,11],'Wypatrując śladów, ześlizgujesz się po żwirze. Kiedy wracasz na szosę z obdrapanym kolanem, ślady giną pod kołami furmanek.',{hp:-1}),
 C('Poproszę o pokazanie rozcięć','army9','Kobieta wyciąga z kieszeni oba końce sznurka. Na każdym włókna są stopione. Ktoś przeciął plombę rozgrzanym drutem.',{flags:['armyThread']}),
 s.hero==='tramp'&&C('Obejrzę zamki jak przy skupie','army9','W szparze pod zawiasem wyławiasz guzik z munduru. Na spodzie ktoś wydrapał literę W.',{flags:['armyButton']})
]);

S('armyDig1',4,14,'Serwitut',s=>'28 października Józwa zawozi cię pod Biel. Na łące stoją chłopi z widłami, bo wojsko wbiło paliki w sam środek cudzego stogu.\n\n— Umawialiśmy się na wspólne — tłumaczy sołtys.\n\n— Trawa była wspólna — mówi gospodarz spod lasu. — Od kiedy ją z teściową skosiłem, jest moja. A teściową możesz sobie wziąć, ona jeszcze wspólna.','armyDig2');

S('armyDig2',4,0,'Rachunek za siano','Spod stogu wystaje kawałek białej porcelanowej osłony. Właśnie tu saperzy upatrzyli sobie początek wykopu. Gospodarz żąda odszkodowania, a kapral w odpowiedzi zaczyna odliczać ludzi do usuwania przeszkody.',s=>[
 C('Ściągnę siano na płachcie','armyDig3','Kiedy gospodarz widzi, że płachta wytrzyma, woła obu synów. Po sześciu kursach całe siano leży pod wierzbą.',{flags:['armyHay'],relations:{Józwa:1}},[2,11],'Płachta rozdziera się przy samym rogu. Siano rozłazi się po łące, a ty długo rozcierasz obite żebra.',{hp:-1}),
 C('Zobowiążę gminę do zapłaty','armyDig3','Sołtys zgrzyta zębami, ale kwituje stóg i jego przewóz. Gospodarz pokazuje wam drugą porcelanową osłonę.',{flags:['armyHay','armyBill'],relations:{Józwa:-1}}),
 s.hero==='priest'&&C('Pożyczę wóz z plebanii','armyDig3','Proboszcz przysyła z wozem karteczkę. Gdybyś tak przy okazji zdobył trochę siana dla klaczy, on chętnie zapomni o wczorajszym błocie w zakrystii.',{flags:['armyHay'],relations:{Leon:1}})
]);

S('armyDig3',4,14,'Skrzynka rozdzielcza',s=>(s.flags.armyHay?'Gospodarz podsuwa ci pod kolana worek, gdy schylasz się nad przewodem.':'Grzebiąc w rozdeptanym sianie, wyczuwasz pod darnią blaszane drzwiczki.')+' Spod uszczelki wypada zatłuszczona karta dyżurów z sierpnia 1920 roku. Przy ostatnim wpisie rozpoznajesz ołówkowy dopisek.\n\n„Kapral Wiktor został przy dolnym aparacie. Ojca odsunięto od telegrafu. Próbuje przywrócić łączność na własną rękę”.','armyDig4');

S('armyDig4',4,18,'Człowiek za wierzbą','Po przeciwnej stronie rowu przykuca znajomy mężczyzna w kapturze. Drut ma w garści przez złożoną chustkę. Kiedy podnosisz kartę, puszcza przewód i odchodzi w stronę Bielu. Na gałęzi kołysze się kawałek materiału z munduru.',s=>[
 C('Przeskoczę rów','army9','Łapiesz go za połę. Gdy wyrywa ci się z rąk, na dłoni zostaje guzik. Na odwrocie ktoś wydrapał literę W.',{flags:['armyButton']},[3,11],'Na drugim brzegu zapadasz się w torf po biodra. Nim żołnierze podają ci żerdź, kaptur znika za olchami.',{hp:-1}),
 C('Obejrzę, czego dotykał','army9','Na świeżo odciętej miedzi znajdujesz nadtopione włókna wełny. Zabezpieczasz kartę dyżurów i prosisz saperów o powrót do szkoły.',{flags:['armyThread']}),
 s.hero==='milk'&&C('Zagrodzę mu drogę wozem','army9','Znasz skrót, którym wozisz mleko. Człowiek uskakuje przed kołami i gubi coś w trawie. To guzik z wydrapaną literą W.',{flags:['armyButton']})
]);

S('army9',4,7,'Spis zaginionych',s=>(s.flags.armyFiles?'W szkole zastajesz Wronę nad stertą skarg. Podczas kopania żołnierze zniszczyli zasiewy czterech gospodarzy.':'Kiedy wracasz z łąki, Wrona rozkłada właśnie przywiezione akta.')+' Pytasz o kaprala Wiktora. Kapitan wysuwa z teczki zdjęcie. Siedzą obaj w nowych mundurach, młody z ręką na ramieniu ojca. Od ucha telegrafisty aż do kącika ust ciągnie się znajoma blizna.','army10');

S('army10',4,7,'Tajny załącznik','„Znałem Wiktora. Dzwonił do mnie, póki mu woda do ust nie podeszła”. Wrona zdejmuje okulary. „Potem zadzwonił jeszcze raz. Powiedział słowo w słowo to, co ja mu mówiłem na jego weselu. Dziś już tego toastu nie pamiętam”.\n\nNa kolanach trzyma zamknięty zeszyt nasłuchu.',s=>[
 C('Poproszę o wspólną lekturę','army11','Kapitan podsuwa ci krzesło i zatrzymuje palec na ostatnim wpisie. Pozwala ci odrysować znaki centrali.',{flags:['armyCodes'],relations:{Wrona:1}},[0,s.flags.armyDesk?9:12],'Wrona podnosi głos. Przez cienką ścianę jego rozkaz wydania zeszytu do depozytu słyszą wszyscy w sąsiedniej klasie.',{relations:{Wrona:-1}}),
 C('Poproszę o nazwisko dyżurnego','army11','„Ja, do cholery. To mój charakter pisma”. Wrona otwiera zeszyt i pozwala ci zajrzeć przez ramię.',{san:-1,flags:['armyCodes']}),
 s.flags.armyButton&&C('Pokażę mu guzik Wiktora','army11','„Sam go chłopakowi przyszyłem. Patrz, na cztery dziurki, a ja po pijaku w dwie trafiłem”. Wrona daje ci zeszyt na całą noc.',{flags:['armyCodes'],relations:{Wrona:1}})
]);

S('army11',4,19,'Dwa dzwonki',s=>(s.flags.armyCodes?'Nad ranem masz już odpis połączeń z zeszytu.':'Nad ranem szeregowy spod drzwi przynosi ci zapamiętany fragment rozkazu. Wczoraj to on zanosił zeszyt do depozytu.')+' Dolny aparat pracował przy pompie, pod lustrem wody, a do centrali zgłaszał się dwoma dzwonkami. Na wykazie z dwudziestego roku odnajdujesz jeszcze jeden numer na tej samej linii. Należał do kuźni.\n\n29 października idziesz tam zaraz po śniadaniu.','army12');

S('army12',4,2,'Abonent numer sześć','Hanka pokazuje ci na belce ślady po czterech wkrętach. „Telefon zabrali jeszcze w dwudziestym. Został dzwonek. Wczoraj ten z blizną chciał go kupić, kazałam mu przyjść po obiedzie”.\n\nWrota kuźni wychodzą na drogę do szkoły. W oddali widać już ciemny kaptur.',s=>[
 C('Schowam się przy miechu','army13','Słyszysz, jak telegrafista podaje Hance dokładny rozstaw śrub na obudowie pompy. Kreślisz paznokciem miarę na trzonku młotka.',{flags:['armyMeasure']},[3,11],'W ciasnocie potrącasz wiadro. Telegrafista chwyta za klamkę, ale Hanka zagradza mu drogę.',{relations:{Hanka:-1}}),
 C('Wyjdę mu naprzeciw','army13','Na imię Wiktora zatrzymuje się z uniesioną nogą. Ostrożnie stawia but na ziemi i daje ci wejść do środka przed sobą.',{flags:['armyOpen']}),
 s.hero==='priest'&&C('Zapytam o grób syna','army13','„Nie ma grobu, proszę księdza”. Siada ciężko na pniu i sam pokazuje ci rysunek pompy, przy której po raz ostatni widział chłopaka.',{flags:['armyOpen','armyMeasure']})
]);

S('army13',4,18,'Ojciec kaprala',s=>(s.flags.armyOpen?'Telegrafista prosi Hankę, żeby zechciała na chwilę zostawić was samych.':'Kiedy wychodzisz zza miecha, telegrafista natychmiast poznaje twoją twarz.')+'\n\n— Wiesz już, kto nosił Wyrzykowej listy? Chcę, żeby i mój syn mógł wrócić. Wiktor i reszta załogi. Na razie mówi cudzymi słowami. Jak mu dać więcej, całą wieś naraz…\n\nPrzesuwa palcem po śladzie na policzku.\n\n— Przecież ludzie i tak zapominają.','army14');

S('army14',4,2,'Części zamienne','Telegrafista zostawia pieniądze na pniu, bierze dzwonek i wychodzi. Hanka wyciąga spod stołu księgę napraw ojca. Na każdą pompę przypada w niej inny komplet śrub.\n\n— Jak wy w wojsku mówicie „dolny aparat”, to u mojego ojca będzie „robota, za którą te skurwysyny dotąd nie zapłaciły”.',s=>[
 C('Porównam wpisy z księgi','army15','Przy należności za uszczelnienie pokrywy odnajdujesz szkic dojścia i sposób zawieszenia drabiny.',{add:['Plan studni'],flags:['armyMap']},[1,s.flags.armyMeasure||s.flags.armyCodes?9:13],'Po dwóch godzinach drobne cyferki rozłażą ci się przed oczami. Hanka wzywa do pomocy ojcowskiego czeladnika.',{san:-1}),
 C('Pójdę po starego czeladnika','army15','Za zgodę na wpisanie w księgę trzech dawno przepracowanych niedziel czeladnik podejmuje się wskazać robotę własnych rąk.',{relations:{Hanka:-1}}),
 s.hero==='tramp'&&C('Dopasuję śruby z szuflady','army15','Wśród gwintów rozpoznajesz wojskową miarę. W pudełku po śrubach leży plan montażowy z zaznaczonym dojściem.',{add:['Plan studni'],flags:['armyMap']})
]);

S('army15',4,21,'Stara cembrowina',s=>'30 października '+(s.flags.armyMap?'szkic prowadzi cię między olchy na skraju Bielu.':'stary czeladnik prowadzi cię między olchy na skraju Bielu.')+' Odgarniasz igliwie ze zrębu starej studni. Za przegniłą drabiną widać wejście do komory nasłuchu, a spod pokrywy pompy słychać uderzenia.\n\n— Janek!\n\n— Ciszej tam! — Głos niesie się po mokrym murze. — Chłopaka mi tu nie przyprowadzajcie, bo dziura głęboka.','army16');

S('army16',4,7,'Warunki kapitana','31 października rano Wrona zamyka wejście do studni pod strażą. Prosi cię o zwrot wszystkich odpisów i milczenie o losie załogi.\n\n— Dostaniesz ludzi do pompy, jak tylko przywiozą z Łomży brakujący wąż. Albo sobie jutro kop po swojemu. Za cudzych synów przed sądem wojskowym odpowiadać nie będę.',[
 C('Oddam papiery za pomoc saperów','army17','Wrona wrzuca dokumenty do pieca. Podpisuje rozkaz pozostawienia przy studni czterech ludzi z pompą.',{flags:['armySecrecy','crew'],relations:{Wrona:2},village:'Rodziny zaginionych tracą ostatni pisemny dowód służby swoich bliskich przy nasłuchu.',self:'Za milczenie dostajesz pomoc saperów przy ratowaniu Janka.'}),
 C('Przekażę raport rodzinom','army17','W obecności sołtysa odczytujesz raport i dyktujesz go pisarzowi gminnemu. Szeregowy przynosi ci z rozbieranej centrali opis odłączania linii.',{flags:['armyRecord','cut'],relations:{Wrona:-2,Józwa:1},village:'Do rodzin załogi trafią odpisy raportu, ale wojsko zabiera sprzęt ratunkowy.',self:'Narażasz się wojsku i poznajesz sposób przerwania obwodu przy studni.'})
]);

S('army17',4,16,'Cztery miejsca przy stole',s=>s.flags.armySecrecy
 ? 'Helena przynosi saperom na kolację garnek krupniku. Nalewa do czterech misek, a piątą, nakrytą spodeczkiem, stawia na ciepłym piecu.\n\nWieczorem pod szkołą spotykasz dwie kobiety z Łomży. Przyjechały po wiadomości o synach. Czekają na furmankę powrotną z pustą kopertą na kolanach.'
 : 'Pod szkołą dwie kobiety z Łomży pożyczają sobie nawzajem okulary, żeby odczytać nazwiska synów. Helena patrzy za ostatnim wojskowym wozem.\n\n— A teraz powiedz mi, z kim ja ten szlam wybiorę. Bo jak wy to sobie w gminie obmyśliliście, to już naprawdę jestem ciekawa.','army18');

S('army18',4,21,'Nocna warta',s=>(s.flags.armySecrecy?'Przy studni zostają wartownicy. Przyobiecany wąż do pompy ma dotrzeć po Wszystkich Świętych.':'Na noc Józwa stawia przy studni dwóch gospodarzy. Po pompę trzeba będzie posłać do straży.')+' Przez szczelinę spuszczacie Jankowi w blaszance ciepły krupnik. Kiedy ją wyciągasz, na dnie leży troskliwie oblizany listek bobkowy.\n\nWracasz do wsi z umówionym terminem spotkania u Rozalii. Jutro o świcie.','watch');

S('smug1',4,6,'Gwarancja na towar','27 października Bolek zachodzi do ciebie z torbą pełną pustych butelek. Puka jedną o drugą, aż sąsiadka wychyla się z sieni i proponuje mu po groszu od sztuki. Dopiero gdy odchodzi z zakupem, Bolek przestaje się uśmiechać.\n\n— Ci od jądra chcą jeszcze kogoś, kto zna pismo tego ze skarbówki w Nowogrodzie. Ja im przez głupotę powiedziałem, że mój szwagier robił u niego za woźnego.','smug2');

S('smug2',4,19,'Za pokwitowaniem','Za karczmą szwagier Bolka ściska goły koniec przewodu. Drugi niknie w bruździe, gdzie wyorano starą linię. Z aparatu wysuwa się kartka. Na dole kwitu przewozowego wąski podpis z zakrętasem, u góry potwierdzenie, że od całej partii spirytusu zapłacono podatek.\n\nPrzemytnik podsuwa mu nowy blankiet.\n\n— Przypomnij no sobie, jak ci naczelnik urlop podpisał.',s=>[
 C('Odkupię resztę kwitów','smug3','Kładziesz zaliczkę na stole. Za tyle pieniędzy wolno ci zabrać szwagra i wszystkie puste druki do wieczora.',{remove:['Zaliczka'],flags:['smugBuy'],relations:{Bolek:1}}),
 C('Podmienię zwój na sznurek','smug3','Wciskasz szwagrowi w dłoń konopny sznur. Zanim przemytnik się ogląda, szwagier daje drapaka przez płot.',{flags:['smugRun']},[3,12],'Sznurek zaczepia się o guzik. Zanim szwagier puszcza drut, maszyna wystukuje drugi podpis i datę.',{hp:-1,flags:['smugHoliday']}),
 s.hero==='priest'&&C('Zapytam o chrzest najmłodszego','smug3','Szwagier skwapliwie podaje ci obie ręce. Idzie za tobą aż na ulicę, pytając szeptem, czy będzie miał jeszcze jednego, bo on o tym nic nie wie.',{flags:['smugRun']})
]);

S('smug3',4,6,'Zeznanie woźnego',s=>(s.flags.smugHoliday
 ? 'Szwagier Bolka pamięta, że pracował w urzędzie, ale nie może sobie przypomnieć pierwszego urlopu, który spędził z żoną w Augustowie. W kieszeni wciąż nosi zdjęcie sprzed pensjonatu.'
 : 'Przy studziennej pompie szwagier Bolka długo trzyma dłonie pod strumieniem. Pamięta każdy szczebel urzędowych schodów, a jak mu szef wypłacił pierwszą pensję, o tym już ci nie powie.')+'\n\n— Pytali o Wyrzyka — mówi w końcu. — Że zanim zakład ruszył, wyszedł im kwit na jego nazwisko.','smug4');

S('smug4',4,6,'Dwa końce interesu','Bolek dowiaduje się, że kwit zabrała kobieta, która na targu w Nowogrodzie skupuje masło i po cichu rozprowadza gorzałkę. Jądro nocą ma odpłynąć Narwią.\n\n— Tylko proszę cię, jak już będziesz z nią gadać, mów jej „pani kupcowa”. Za „przekupkę” dostałem osełką w zęby. W lutym, na mrozie.',[
 C('Odszukam kupcową na targu','smugMarket1','Bolek daje ci na drogę próbkę swojego wyrobu. Twierdzi, że po zapachu kupcowa pozna, od kogo przychodzisz.',{flags:['smugMarket'],village:'Przemytnicy wywożą jądro łodzią i szukają kolejnych ludzi do podpisywania kwitów.',self:'Idziesz tropem kartki wystawionej na Janka.'}),
 C('Zatrzymam transport nad wodą','smugBoat1','Każesz Bolkowi odnaleźć przewoźnika. Po godzinie wiesz już, gdzie przyczaić się na łódź.',{flags:['smugBoat'],village:'Na przystani roznosi się wieść, że Bolek sypie swoich wspólników.',self:'Rezygnujesz z pościgu za kwitem, żeby zatrzymać jądro.'})
]);

S('smugMarket1',4,22,'Pani kupcowa','28 października przychodzisz do Nowogrodu, gdy straganiarki dopiero rozkładają płótna. Zagadujesz o masło. Kobieta w lisim kołnierzu wyciąga rękę po butelkę, wącha korek i pyta, ile Bolek dołożył do tego szczyn.\n\n— Bo jak nic, to ja mu pogratuluję. Pierwszy raz od Zielonych Świątek będzie co wlać do herbaty.','smugMarket2');

S('smugMarket2',4,19,'Ręka rękę myje','Kiedy pytasz o Wyrzyka, kupcowa zamyka kosz na skobel. Kilka kroków dalej widać dwóch policjantów, którzy próbują ustalić, do kogo należy przywiązana do słupa koza.\n\n— Ja ci dam ten kwitek. Ty mi wyniesiesz za rogatkę mój koszyk. Co ci szkodzi?',s=>[
 C('Przegadam policjantów','smugMarket3','Koza wyrywa się obu stróżom prawa. Póki słuchają twojej opowieści o tym, gdzie jej szukać, kupcowa przechodzi za ich plecami.',{flags:['smugSafe']},[0,12],'Jeden z policjantów rozpoznaje butelkę po szmacie na korku. Spisuje twoje dane i ostrzega, że zajrzy do Bolka po resztę.',{flags:['smugPolice'],relations:{Bolek:-1}}),
 C('Poniosę kosz okrężną drogą','smugMarket3','Tłuczesz się z koszem po błocie aż do następnej przecznicy. W środku chlupocze chyba ze dwadzieścia litrów.',{hp:-1,flags:['smugSafe']}),
 s.hero==='milk'&&s.items.includes('Kanka mleka')&&C('Pobrudzę płótno mlekiem','smugMarket3','Wystarczy odrobina na płótno. Jeden z policjantów podtrzymuje ci kosz przy przejściu, drugi ostrzega kolegę, że mu to w mundur wsiąknie.',{flags:['smugSafe']})
]);

S('smugMarket3',4,19,'Brulion przewozów',s=>(s.flags.smugPolice?'Kupcowa odbiera resztę swoich butelek od wystraszonego pomocnika i ze złością wyrywa kartkę z brulionu.':'Za rogatkami kupcowa wydobywa z pończochy brulion i starannie wyjmuje ze środka złożony kwit.')+' Na druku czytasz słowa Janka. „Od wody mi nogi cierpną. Nad głową kto chodzi i dwa razy tupie, tu mi zaraz dzwoni”. Pod ciekącą kreską podpis.\n\n„Kapral Wiktor, obsługa nasłuchu”.','smugMarket4');

S('smugMarket4',4,19,'Kto znał to pismo','— A taki jeden, z twarzą zaszytą tu, o tutaj, przykładał do maszyny drut. Jak tylko zobaczył ten podpis, pytał, czy by całej załogi nie szło tak przywołać. Słuchaj, powiedz ty mnie, skąd on znał to pismo?\n\nW brulionie pod jej łokciem widzisz należność za wynajęcie łodzi.',s=>[
 C('Podejrzę adres przewoźnika','smug9','Na wewnętrznej stronie okładki, pod przepisem na nalewkę, odczytujesz nazwę gospody przy przeprawie. Tam odbiorcy kwitują towar.',{flags:['smugInn']},[4,11],'Kupcowa zatrzaskuje notes i odchodzi. Masz pół miasta do przejścia, zanim ktoś z przewoźników wskaże ci gospodę przy przeprawie.',{hp:-1}),
 C('Postawię jej kieliszek','smug9','Przy trzecim kieliszku kupcowa sama prowadzi cię do gospody przy przeprawie. Przy wejściu prosi, żeby o tych ostatnich dwóch nie wspominać zięciowi.',{flags:['smugAunt'],san:1}),
 s.hero==='tramp'&&C('Poznam po korku, czyja to robota','smug9','Na korku małe nacięcie w kształcie podkowy. Jej zięć tak znaczy towar z gospody przy przeprawie. Zdążycie tam jeszcze przed pierwszą kolejką.',{flags:['smugInn','smugAunt']})
]);

S('smugBoat1',4,6,'Nad odnogą','Nad ranem 28 października czekasz z Bolkiem w wiklinie. Na przycumowanej łodzi dwóch chłopów wciąga brezent na skrzynki. Trzeci wkłada palec do ust i sprawdza, skąd wieje. Bolek przeklina pod nosem.\n\n— Wszędzie bym tego sukinsyna poznał po tej ręce. Dwa palce u mnie w sieczkarni zostawił, a odszkodowanie wziął za trzy.','smugBoat2');

S('smugBoat2',4,11,'Ładunek na rufie','Jądro leży na rufie w otwartej skrzyni, przykręcone do sosnowej deski. Od spodu biegnie przewód, którego drugi koniec ktoś zacisnął na odsłoniętej linii przy brzegu. Najstarszy z przewoźników zdejmuje rękawicę.\n\n— Dwa podpisy, Józek. Przecież ci od tego ręka nie odpadnie.',s=>[
 C('Szarpnę za cumę z brzegu','smugBoat3','Łódź uderza burtą w pal. Bolek zrywa zacisk, a chłopi rzucają się ratować beczki.',{flags:['smugDry']},[2,12],'Mokra lina pali ci ręce. Jądro zdążyło już podpisać oba blankiety, zanim Bolek zdejmuje zacisk.',{hp:-1,flags:['smugJozek']}),
 C('Zagwiżdżę na alarm','smugBoat3','Przemytnicy zabierają nogi za pas. Dwóch rybaków poznaje Bolka, kiedy włazicie na łódź. Za godzinę będzie o tym wiedzieć cała przystań.',{flags:['smugKnown'],relations:{Bolek:-1}}),
 s.hero==='tramp'&&s.items.includes('Klucz francuski')&&C('Odkręcę zacisk pod pomostem','smugBoat3','Znajomą nakrętkę luzujesz po omacku. Przewoźnicy klną, że znowu nie ma prądu, i ruszają szukać uszkodzenia na brzegu.',{flags:['smugDry']})
]);

S('smugBoat3',4,11,'Przebitka',s=>(s.flags.smugJozek?'Józek siedzi na workach, próbuje przypomnieć sobie imiona córek. Bolek zna obie, bo zatrudnia je przy kopaniu ziemniaków. Kiedy szukają w kieszeniach ołówka, wysuwasz skrzynię na deski pomostu.':'Bolek wyciąga skrzynię na brzeg i staje na czatach przy wiklinie.')+' Zdejmujesz z wałka brudny arkusz kalki. Gdy obracasz go pod światło, na przebitce odczytujesz „Od wody mi nogi cierpną. Nad głową kto chodzi i dwa razy tupie, tu mi zaraz dzwoni”. Niżej cudzy podpis. „Kapral Wiktor, obsługa nasłuchu”.','smugBoat4');

S('smugBoat4',4,6,'Żelastwo za burtą','Chłopi wracają z bosakami. Do najbliższej drogi grząsko, a skrzynia tyle waży, że Bolkowi z wysiłku puściły szelki.\n\n— Jak chcą zapłaty za to pudło, wiedzą, gdzie mnie znaleźć. Za zakrętem jest gospoda. Tam u nich siedzi ten z blizną, co sobie zamówił odbitkę podpisu. Rusz się!',s=>[
 C('Zatopię jądro w nurcie','smug9','Toczysz skrzynię po deskach. Spada za burtę tam, gdzie jest dość głęboko, żeby żaden bosak jej nie wymacał.',{flags:['smugDeep'],relations:{Bolek:1}},[2,11],'Skrzynia grzęźnie na mieliźnie. Zanim wydrapiesz się na brzeg, ludzie z bosakami już brodzą wokół niej.',{hp:-1,flags:['smugCaught']}),
 C('Rozłączę części i rzucę w trzciny','smug9','W biegu odrywasz od aparatu wałek. Chłopi szukają go na kolanach w szuwarach, a ty długo jeszcze czujesz na palcach zapach tłustej farby.',{flags:['smugRoller'],san:-1}),
 s.hero==='milk'&&C('Spławię pudło na pustej beczce','smug9','Dociągasz rzemień tak jak przy przewozie baniek. Nurt za ostrogą zabiera pakunek, nim którykolwiek z przewoźników dopada łodzi.',{flags:['smugDeep']})
]);

S('smug9',4,18,'Gospoda przy przeprawie',s=>(s.flags.smugBoat
 ? 'Z Bolkiem wpadacie do sieni od kuchni. Gospodarz mierzy wzrokiem zabłoconą podłogę, wyciąga rękę i zabiera Bolkowi czapkę na poczet strat.'
 : 'W gospodzie przy przeprawie zastajesz Bolka. Na stole przed nim leżą trzy nowe kwity. „Od wczoraj ludzi na podpisy ściągają. W domu już dwoje własnych dzieci nie poznaje”.')+' Przy piecu siedzi Zakapturzony. Na kolanach trzyma zdjęcie chłopaka w mundurze. Poniżej dedykacji widzisz znajomy podpis kaprala Wiktora.','smug10');

S('smug10',4,18,'Zdjęcie w kartoniku','Gdy pytasz o Wiktora, mężczyzna zabiera fotografię i owija ją starannie w chustkę. Odzywa się ochryple, ledwie go słychać w gwarze.\n\n— A mnie kto da słowo, że jak powiem o waszym Janku, to mi ktoś pomoże odszukać mojego?',s=>[
 C('Przyrzeknę, że go wysłucham','smug11','Gospodarz oddaje wam alkierz. Telegrafista kładzie przed tobą fotografię i list, na kopercie widać ślady wielokrotnego zaklejania.',{flags:['smugLetter']},[0,s.flags.smugAunt?9:12],'Gospodarz każe płacić za osobny pokój. W końcu rozmawiacie w sieni, dokąd co chwila ktoś wychodzi za potrzebą.',{san:-1}),
 C('Pokażę mu słowa Janka','smug11','Czytasz na głos prośbę o ratunek. W połowie zdania telegrafista zaczyna poruszać wargami. Zna tę kartkę na pamięć.',{flags:['smugRead']}),
 s.hero==='priest'&&C('Zapytam, od kiedy czeka na syna','smug11','Wylicza bez wahania lata, miesiące i dni. Z kieszeni przy sercu wydobywa ostatni list syna do domu.',{flags:['smugLetter']})
]);

S('smug11',4,18,'Do ojca, z frontu',s=>(s.flags.smugLetter?'W liście Wiktor dopomina się o skarpety, bo w komorze przy pompie wciąż ma mokre nogi.':'Telegrafista powtarza ci słowa z ostatniego listu syna. „Tatku, jak będzie można, przyślijcie mi ze dwie pary skarpet”.')+'\n\n— Siedem lat dzwonię do nich pod ziemię. Dopiero ten wasz Janek poruszył aparat. Teraz ja wam noszę listy, a wy mi pomóżcie choć raz. Dam im ze wsi dość wspomnień i wróci mój Wiktor, wrócą wszyscy z siódemki.','smug12');

S('smug12',4,6,'Co dzwoni pod butem','29 października po południu Bolek stawia na kuchennym stole u Heleny dwa pełne kieliszki. Helena przelewa jeden do butelki. Bolek patrzy na ciebie z żalem.\n\n— Idę o zakład, że Jankowi dzwoni na głowie nasza stara skrytka. Kiedyśmy jeszcze cukier z Prus nosili, w dwóch miejscach podłączyliśmy dzwonki z wojska. Przez deskę się je nogą naciskało.',s=>[
 C('Odtworzę drogę od przeprawy','smug13','Na obrusie rozkładasz ziemniaki, gdzie dawniej stały budki strażników. Bolek przypomina sobie marszrutę i wskazuje zakręt przy Bielu.',{flags:['smugTrack']},[1,s.flags.smugInn||s.flags.smugLetter?9:12],'Gdy kończycie rozkładać ziemniaki, Bolek wyciąga zza cholewy drugą butelczynę i twierdzi, że do tamtej budki właśnie dotarliście po raz trzeci.',{relations:{Helena:-1}}),
 C('Zabiorę Bolka do obu skrytek','smug13','Wychodzicie zaraz po obiedzie. Przy pierwszej skrytce zlikwidowanej przed trzema laty wracasz po Bolka i wyciągasz go z rowu.',{hp:-1,flags:['smugTrack']}),
 s.hero==='tramp'&&C('Spytam, gdzie sam pędziłem zacier','smug13','Bolek sięga po kieliszek, lecz po krótkim namyśle wylewa resztkę przez okno. „Pod jesionem. Stachu, jak ja ci wtedy tego cukru nie oddałem, to teraz już chyba nie pora”.',{flags:['smugTrack'],relations:{Bolek:1}})
]);

S('smug13',4,14,'Pomost pod jesionem',s=>(s.flags.smugTrack?'Wieczorem docieracie pod jesion na Bielu.':'Dopiero nazajutrz o świcie, kiedy Bolek trzeźwieje, udaje wam się odnaleźć jesion na Bielu.')+' Z pomostu nad dawnym poidłem wystaje zardzewiały gwóźdź. Przydeptujesz łeb obcasem. Spod nóg dobiega brzęk dzwonka, a zaraz po nim powolne stukanie.\n\n— Do skrytki tędy — szepcze Bolek. — Ale ten drugi, słyszysz? Tegośmy już nie zakładali.','smug14');

S('smug14',4,2,'W którą stronę','30 października Hanka przychodzi pod jesion z obcęgami i żelaznym prętem. Wystukujecie po dwa uderzenia przy każdej z desek. Najgłośniej odpowiada po przeciwnej stronie rozlewiska, tam gdzie olchy rosną na kopczyku.\n\n— Wy tu przez pięć lat cukier chowali i ani razu żaden nie popatrzył, gdzie kabel idzie?',s=>[
 C('Przejdę po śladzie kabla','smug15','Pod darnią znajdujesz koniec liny. Po kilku szarpnięciach wyciągasz z ukrytej pod pomostem skrytki cały suchy zwój.',{add:['Lina'],flags:['smugRope']},[4,s.flags.smugTrack?10:13],'Drut rozłazi się w palcach. Trzeba obejść całe rozlewisko, brodząc w zimnej wodzie.',{hp:-1}),
 C('Rozbiorę pomost na kładkę','smug15','Zrywasz deski, podczas gdy Bolek tłumaczy ci, ile za nie dał w tartaku. Hanka pomaga ci przerzucić je do olch.',{relations:{Bolek:-1}}),
 s.hero==='milk'&&C('Przeciągnę krypę od poidła','smug15','Brodząc po kostki w wodzie, spychasz krypę z mielizny. Pod ławką znajdujesz zwój liny, którą dawniej wiązano bydło przy przeprawie.',{add:['Lina'],flags:['smugRope']})
]);

S('smug15',4,21,'Przez szparę',s=>(s.flags.smugRope?'Wiążesz linę do olchy i zsuwasz się z nasypu.':'Po drugiej stronie kładki ostrożnie schodzisz z nasypu.')+' Pod spróchniałymi deskami odsłaniasz starą studnię. Za zawaloną drabinką, tuż nad wodą, czernieje wejście do komory nasłuchu.\n\n— Janie Wyrzyk!\n\nZ głębi dochodzi długie kaszlnięcie.\n\n— Jak od Bolka, to już mu raz mówiłem. Pieniądze będą w sobotę.','smug16');

S('smug16',4,6,'Kto poręczy',s=>'31 października u Bolka czekają ludzie od przeprawy. '+(s.flags.smugMarket?'Po pierwszych skargach na utratę pamięci nikt już nie chce podpisywać kwitów.':s.flags.smugDeep?'Od rana przeszukują dno Narwi.':s.flags.smugRoller?'Są cali w rzęsie, a wałka do maszyny dalej nie mają.':'Wyłowili jądro z błota. Popękała obudowa.')+' Żądają zwrotu pieniędzy.\n\n— Oddam z wiosennego spławu — prosi Bolek. — Tylko mi teraz dajcie ludzi do pompy.\n\n— A kto za ciebie ręczy?',s=>[
 C('Poręczę za Bolka','smug17',s.items.includes('Zaliczka')?'Oddajesz zaliczkę. Do wiosny masz pokryć połowę pozostałego długu, jeśli Bolek nie zapłaci.':'Wierzyciel kreśli na desce cały twój dług. Masz czas do pierwszego wiosennego spławu.',{remove:['Zaliczka'],flags:['smugDebt','crew',...(s.flags.smugMarket?['leak']:[])],relations:{Bolek:2},self:'Odpowiadasz za dług Bolka wobec przemytników.',village:'Ludzie z przystani godzą się przyjść do pompy przy studni.'}),
 C('Wydam gorzelnię policji','smug17','Sprowadzasz policję, a szwagier wskazuje, gdzie chowają fałszywe kwity. Przy rewizji Hanka rozpoznaje w komórce Bolka wojskowy rozłącznik i pokazuje ci, jak przerwać obwód.',{flags:['smugExpose','cut',...(s.flags.smugMarket?['leak']:[])],relations:{Bolek:-2,Józwa:1},self:'Poznajesz sposób przerwania obwodu i tracisz zaufanie Bolka.',village:'Policja zamyka gorzelnię, a mieszkańcy przestają się bać handlu podpisami.'})
]);

S('smug17',4,6,'Na podwórzu',s=>s.flags.smugDebt
 ? 'Przed zmrokiem na podwórze wjeżdża wóz z drewnianą pompą. Trzech przewoźników sprawdza skórzane uszczelki. Bolek całuje cię w oba policzki, po czym ukradkiem zagląda ci do kieszeni.\n\n— Ja tak patrzę, czy masz gdzie schować weksel. U mnie po wczorajszym spodnie na przestrzał.'
 : 'Gdy policjanci wynoszą kocioł, sąsiadki przychodzą odebrać swoje balie i konewki. Wreszcie mogą powiedzieć mężom, komu je pożyczyły. Wśród nich Helena taszczy ciężki cebrzyk.\n\n— Do rana i tak zejdzie, zanim tę pompę ze straży sprowadzą. A czekać z pustymi rękami to ja już dłużej nie dam rady.','smug18');

S('smug18',4,16,'Ciepłe skarpety',s=>(s.flags.leak?'Helena po drodze mija kobietę, która po trzech podpisach na kwitach bierze własną córkę za młodszą siostrę. Obejmuje dziewczynkę i długo jej nie puszcza.':'Helena przynosi pod studnię chleb i garnuszek rosołu. Przy wiązaniu węzła tak trzęsą się jej ręce, że prosi cię o pomoc.')+' Przez szczelinę w deskach spuszczacie Jankowi kolację i parę ciepłych skarpet. Janek odwiązuje zawiniątko, obciąża sznurek kluczem od sieni i każe wam oddać go Frankowi.\n\nWieczorem Helena prosi cię na bok. — Zajdź jutro o świcie do Rozalii. Chce nas wszystkich u siebie, zanim ludzie ruszą na groby.','watch');
