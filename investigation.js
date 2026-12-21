S('post',2,5,'Po sumie',s=>s.hero==='priest'
 ?'W niedzielę, 23 października, Franek czeka pod zakrystią, aż skończysz się przebierać. W szparze między drzwiami a futryną widzisz jedno ucho, czerwone od zimna.\n\n— Mama prosi, żeby ksiądz do nas zaszedł. List od taty mamy.\n\nKiedy odruchowo pytasz, kto Jankowi pisał, chłopiec wsuwa w szparę resztę głowy.\n\n— Właśnie o to.'
 :'W niedzielę, 23 października, kiedy ludzie wychodzą z sumy, Franek Wyrzyk łapie cię za rękaw. Prosi, żeby zaraz iść z nim do matki. Na pytanie, czy ojciec wreszcie wrócił z Łomży, odpowiada dopiero za ostatnim straganem z obwarzankami.\n\n— Jeszcze nie. Ale pisze do nas.\n\nJanek w szynku swoje kreski zliczy bez omyłki, choćby i było ich ze dwadzieścia. A przecież na żadnej umowie dotąd się nie podpisał.','post_kitchen');

S('post_kitchen',2,16,'Kasztanka wróciła sama',s=>
 'Helena odsuwa talerzem okruszyny ze stołu. W piątek pod wieczór przyprowadzili jej kasztankę, którą znaleźli na łęgach z resztką postronka u chomąta. Chłopi szukali Janka wzdłuż rzeki, dopóki wczoraj rano na progu nie znalazła kartki.\n\n'+(s.flags.friend?'— Pamiętasz, jak on do mnie przy kolacji, kiedy mu na czym zależy? Przeczytaj no pierwsze słowo.':'— Niech to jeszcze ktoś przeczyta, bo mi chłopak drugi dzień wmawia, że źle rozumiem.'),'post_note');

S('post_note',2,19,'Helenko', '„Helenko, miałem ci zostawić na cukier, a zapomniałem. Są w mojej niedzielnej kapocie dwie złotówki, zaszyte w ramieniu. Weź. Przyślij ludzi do wozu, bo sam nie wylezę”.\n\n— Były obie. Prułam, a ten tu stał i patrzył. Dziś przed sumą leżał drugi list.\n\nFranek próbuje wysunąć kartkę spod łokcia matki.\n\n— Mało ci jeszcze? — pyta Helena, choć patrzy przy tym na ciebie.',[
 C('Poproszę Franka, żeby nakarmił klacz','post_second','Dajesz chłopcu czas na włożenie chodaków. Dopiero gdy domykają się drzwi stajni, Helena oddaje ci kartkę.',{flags:['trust'],relations:{Helena:1},village:'Helena ukryła przed synem treść drugiego listu.',self:'Helena zaufała ci w sprawie męża.'}),
 C('Przeczytamy razem z Frankiem','post_second','Helena zaciska usta, ale ustępuje. Franek przysuwa swój stołeczek tak blisko matki, że musi go objąć, żeby było jej wygodnie.',{flags:['postBoy'],relations:{Franek:1},village:'Franek dowiedział się, w jakim położeniu jest ojciec.',self:'Chłopiec wie, że może przy tobie prosić o prawdę.'})
]);

S('post_second',2,19,'Drugi list',s=>
 '„Wody już mam po pas. Wołam, aż mi krew idzie z gardła. Jak przyjdziecie, stuknijcie kamieniem, ja zaraz odstukam. Helenko, napisz mi, ile lat ma nasz mały, bo mnie od wczoraj o to męczą, a ja nie wiem”.\n\n'+(s.flags.postBoy?'— Dziesięć — mówi Franek. — Jak on może nie wiedzieć, kiedy sam mi dał w lipcu po groszu za każdy rok? Jeszcze ja mu jeden oddałem, że niby już dziewięć mam, a dziesięć to dopiero po południu.':'Helena czeka, aż skończysz, i dopiero wtedy pozwala sobie na płacz. Kiedy Franek wraca, zastaje matkę z głową nad cebulą. Przez pomyłkę sieka ją do zimnego już mleka.'),'post_script');

S('post_script',2,5,'Duże H',s=>
 'Franek przynosi zeszyt. W szkole uczyli się w zeszłym tygodniu pisać imiona rodziców. Chłopiec miał szczęście, bo „Jan” mieścił mu się siedem razy w linijce.\n\n— O, tu pani mi pokazała, jak się mamę zaczyna.\n\nWielkie H na pierwszej kartce ma po lewej tę samą pętelkę, ciasną u góry i przekreśloną za daleko w dół.',s=>[
 C('Porównam poprawki nauczycielki',({priest:'post_p1',milk:'post_m1',tramp:'post_t1'})[s.hero],'W jednej i drugiej pętelce widzisz punkcik w miejscu, gdzie stalówka przebiła papier. Franek przygląda się poprawkom, po czym pyta, kto mu pomazał zeszyt. Przecież przed chwilą sam ci o tym opowiadał.',{flags:['hand'],san:-1},[1,11,'Brewiarz'],'Dzieci z całej klasy stawiają podobne kulfony. Z tym do nauczycielki nie pójdziesz.',{}),
 C('Zapytam, kto już wie o wozie',({priest:'post_p1',milk:'post_m1',tramp:'post_t1'})[s.hero],'W Łomży sprawdzili skup, wzdłuż szosy obeszli rowy aż do rogatki. Józwa na wieść o wodzie posłał dwóch ludzi z bosakami pod most.',{flags:['postSearch'],relations:{Józwa:1}}),
 s.flags.survey&&C('Użyję cienkiego papieru z odpisu mapy',({priest:'post_p1',milk:'post_m1',tramp:'post_t1'})[s.hero],'Przy oknie przerysowujesz na brzeg mapy pierwszych pięć liter z zeszytu. Po przyłożeniu do pierwszego listu kreski pokrywają się co do włoska, nawet w miejscu, gdzie drgnęła ręka. Franek nagle wypiera się, że pamięta tę lekcję.',{flags:['hand'],san:-1})
]);

S('post_p1',2,8,'Przed nieszporami','Wracasz do kościoła, gdzie pod chórem czeka Bolek, z czapką wciśniętą w rękaw tak głęboko, że aż mu sterczy łokieć.\n\n— Miałem dziś iść do starego księdza, ale on zna moją ślubną od chrztu.\n\nKlęka przy kratce konfesjonału. Wśród grzechów, do których się przyznaje, jest i ten, że od piątku pozwala ludziom szukać Janka w rzece, choć widział, dokąd skręciła furmanka.','post_p2');

S('post_p2',2,6,'Cudzy grzech','— Za Wyrzykiem szedłem, bo mi po gorzałce było spieszno pod krzak. A z krzaka, proszę księdza, widać aż po szosę. Dobrze, że mnie wtedy z szosy widać nie było.\n\nBolek nabiera tchu, żeby powiedzieć, gdzie zniknął wóz. Choćby przy wyjściu czekała cała wieś z pochodniami, słowa usłyszane przy spowiedzi musisz zachować dla siebie.',[
 C('Poproszę, by po spowiedzi sam odszukał Helenę','post_p3','Po rozgrzeszeniu Bolek siedzi jeszcze przez całe nieszpory w pierwszej ławce. Wreszcie rusza do wyjścia, niosąc czapkę w dłoniach.',{flags:['postPublic'],relations:{Bolek:1}},[0,11],'Bolek tak się boi pytań Heleny, że woli samemu jeszcze raz przejść drogę, którą jechał Janek.',{flags:['postAlone']}),
 C('Przypomnę, że szukającym wystarczy znak przy drodze','post_p3','Nie pytasz o nazwę pola. Nim kończy się nabożeństwo, Bolek znika spod chóru razem z kredą, którą kościelny podpisuje ławki.',{flags:['postChalk']})
]);

S('post_p3',2,16,'Poza kratką',s=>s.flags.postPublic
 ?'Po nieszporach Helena sama przychodzi po ciebie na plebanię. Czeka z nią Bolek, który na jej prośbę opowiada ci od początku, już w sieni, jak wóz skręcił za przepustem w stronę Bielu.\n\n— Od czwartku żeś się, Bolek, nie mógł wysrać drugi raz? — pyta Helena. — Żeby choć przy okazji zerknąć, czy wrócił?'
 :s.flags.postChalk
 ?'O zmierzchu Helena przynosi na plebanię deskę z płotu przy przepuście. Franek zobaczył na niej z daleka strzałkę, a z bliska napisane kredą „Wyrzyk tędy”.\n\n— Mówię mu, po co ci było cudzy płot rozbierać, jak już umiesz pisać. A on na to, że strzałek w szkole jeszcze nie mieli.'
 :'Późnym wieczorem Helena przychodzi na plebanię z kartką, którą znalazła przybitą do furtki. Ktoś napisał węglem, żeby szukać na drodze za przepustem, i dopisał, że do rana spróbuje sam.\n\n— Ja już żadnego listu do domu nie wniosę, proszę księdza. Nawet jakby mi w nim przysłali rentę.','post_p4');

S('post_p4',2,8,'Za przepustem','W poniedziałek rano Helena prowadzi cię do przepustu. Droga rozchodzi się tutaj na dwie koleiny, jedną ku torfowiskom, drugą pod górę, gdzie ktoś jesienią rozsypywał gruz. Chłopcy, którzy przez trzy dni deptali po skarpie, wyślizgali ją do gliny. Na dole bieleje odłupany kawałek dyszla.',[
 C('Zejdę po dyszel','post_p5','Wczepiasz palce w korzenie wikliny. Z dołu widać, gdzie osunęła się ziemia pod kołem.',{flags:['postWood']},[3,10],'Zjeżdżasz po skarpie z sutanną zadartą pod pachy. Helena podaje ci rękę i przez grzeczność czeka ze śmiechem, aż zaczniesz pierwszy.',{hp:-1,flags:['postWood']}),
 C('Obejdę skarpę od drogi na torfowisko','post_p5','Nadkładasz dobrą godzinę. Po drodze dwaj pastuszkowie pokazują ci, którędy w piątek rano wracała kasztanka.',{flags:['postWalk']})
]);

S('post_p5',2,14,'W tarninie',s=>
 (s.flags.postWood?'Wydobywasz z wikliny odłamek. Helena bierze go przez fartuch, żeby się nie pokaleczyć, i odwraca w palcach.':'Tam, gdzie pastuszkowie widzieli konia, Helena schyla się po odłamek dyszla i odwraca go w palcach.')+'\n\nWokół drewna ciasno owinięto sznurek z dwoma węzełkami. Chowasz go do kieszeni. Dalej na mokrej drodze widać głęboką bruzdę, którą pęknięte drewno wyorało aż do grobli pod wrakiem. Z tej odległości ledwo możesz odczytać wymalowaną na pancerzu siódemkę.','post_home');

S('post_m1',2,9,'Wieczorny udój','W niedzielę wieczorem wyręczasz Helenę przy udoju. Dwa razy musisz wiązać Łaciatą. Ilekroć ucho wiadra stuknie o blachę, krowa podnosi łeb i odpowiada przeciągłym rykiem. Zza ściany odzywają się pozostałe.\n\n— Całe popołudnie tego słucham — żali się pastuch. — Przy żelaznym na Bielu się zaczęło. Jedna mi tam do teraz została.','post_m2');

S('post_m2',2,14,'Jałówka','Zanim zajdzie słońce, dochodzicie do skraju pastwiska. Za rowem, na tle nieruchomej nogi kroczaka, widzisz biały zad jałówki. Wcisnęła łeb między dwie żerdzie i szarpie się, kiedy próbujesz podejść od tyłu. W rowie jest woda po kolana, a na drugą stronę prowadzi pojedyncza deska.',[
 C('Wyrwę żerdź, zanim sobie skręci kark','post_m3','Puszcza dolny kołek i nim jałówka zdąży cię bodnąć, masz ją na powrozie. Pastuch przyznaje, że sam by tę żerdź wyrwał, gdyby wiedział, że tak łatwo pójdzie.',{flags:['postHeifer']},[2,11],'Kiedy żerdź wyskakuje ze słupka, dostajesz jej końcem w żebra. Pastuch zdążył przynajmniej złapać powróz.',{hp:-1}),
 C('Przytrzymam łeb, a chłopak niech odkopie słupek','post_m3','Przez dobre pół godziny wygarniacie glinę, pastuch scyzorykiem, ty obcasem. Pod koniec jałówka już nawet nie próbuje się wyrwać.',{flags:['postDig']})
]);

S('post_m3',2,9,'Głos pod racicami',s=>
 (s.flags.postDig?'W dole po słupku woda zbiera się tak szybko, że ledwie zdążasz wyjąć nogę.':'Kiedy odciągasz jałówkę od płotu, czujesz przez podeszwę trzy lekkie uderzenia.')+' Pastuch przykłada ucho do ziemi.\n\n— Odkąd tu pasę, jeszcze się nie zdarzyło, żeby która tak stała przy płocie, choćby za nim sam buhaj był.\n\nTeraz i ty słyszysz stukanie. Z przerwami, w których zdążyłoby się nabrać tchu. Przed nocą trzeba odprowadzić bydlę do obory.','post_m4');

S('post_m4',2,9,'Pusta bańka','O świcie w poniedziałek wracasz nad rów. Kiedy przykładasz rękę do mokrego słupka, znów czujesz słabe drgania. Za ogrodzeniem ciągnie się świeża bruzda. W zeszłym tygodniu, gdy pasły się tu krowy, ziemia była równa aż do grobli.',[
 C('Przyłożę do ziemi dno kanki i posłucham','post_m5','W blasze wyraźnie słyszysz, jak po twoim stuknięciu odzywają się dwa słabsze. Idziesz za dźwiękiem, przytykając bańkę co kilka kroków.',{flags:['postEcho'],san:-1},[4,12,'Kanka mleka'],'Od ciągłego nasłuchiwania w uszach dudni ci własne serce. Ruszasz wzdłuż bruzdy.',{}),
 C('Sprawdzę, co zryło pastwisko','post_m5','Rozgarniasz palcami rozmiękłą ziemię. Na dnie bruzdy tkwią długie, jasne drzazgi z brzozowego dyszla.',{flags:['postWood']})
]);

S('post_m5',2,14,'Pod płotem',s=>
 (s.flags.postEcho?'Gdzie urywa się płot, dźwięk jest tak mocny, że aż brzęczy przykrywka.':'Za ostatnim słupkiem bruzda sięga ci do kostki.')+' Z gliny wystaje drzazga długości przedramienia. Wokół niej ktoś omotał cienki sznurek z dwoma supełkami.\n\nChowasz go za pazuchę. Po drugiej stronie rowu bruzda biegnie prosto ku siódemce na pancerzu kroczaka.','post_home');
S('post_t1',2,10,'Tam, gdzie się urwało',s=>
 'Po niedzielnym obiedzie ściągasz Bolka na ganek Wyrzyków. Z czwartku pamiętasz dobrze pierwszy kieliszek i zgrzyt obręczy na kamieniu, gdy Janek ruszał do Łomży. Z tym, coście po drodze gadali, jest gorzej.\n\n'+(s.flags.trEar?'Wyjmujesz z kieszeni słuchawkę, żeby ręka miała zajęcie. Bolek odwraca ją muszlą do góry.\n\n— W to żeście sobie lali? Przecie ja wam szklankę zostawiłem.':'— Żebyś choć wiedział, z czego żeście pili — wzdycha Bolek. — Moja mówi, że jej od czwartku brakuje miarki od syropu na kaszel.'),'post_t2');

S('post_t2',2,6,'Jeszcze po jednym','Stawiacie przed sobą na stole po kubku. Bolek przesuwa twój odrobinę w lewo, na krążek, który został na drewnie z czwartku.\n\n— No, siedział tu, gdzie ja. Jakem się z wami żegnał, tyś go pytał, czemu tak późno jedzie. I co powiedział?',s=>[
 C('Odtworzę rozmowę bez picia','post_t3','Pod kciukiem trafiasz na szczerbę w kubku. Janek aż syknął, kiedy przyłożył do niej wargę. Pamiętasz teraz, co mówił.',{flags:['postClear'],san:1},[4,11],'Im dłużej się męczysz, tym wyraźniej słyszysz w głowie cierpliwy głos Heleny, która w kółko pyta, czemu mu nikt nie zabrał lejców.',{san:-1}),
 C('Naleję sobie tyle, ile wtedy','post_t3','Przy trzecim łyku wraca do ciebie każde słowo, a przy czwartym kolacja z soboty. Bolek własnoręcznie wyciera ci wąsy.',{flags:['postDrink'],hp:-1}),
 s.flags.friend&&C('Przypomnę sobie, co mi obiecał za pomoc','post_t3','Janek nigdy nie mógł dokończyć targu, kiedy ktoś słuchał. Już wiesz, po co tak długo czekał, aż Bolek sobie pójdzie.',{flags:['postClear']})
]);

S('post_t3',2,17,'Pół na pół',s=>
 (s.flags.postDrink?'Z podwórza wołasz Bolka, żeby prędzej wziął cię pod rękę, póki jeszcze wiesz, dokąd chcesz iść.':'Wychodzicie z Bolkiem na podwórze. W śladach kół deszcz zdążył już ubić drobny żwir.')+'\n\n'+(s.flags.postClear||s.flags.postDrink?'„Na Bielu, Stasiu. Jak ja tego sam nie dźwignę, to jutro we dwóch, po połowie”. Janek pokazywał ci na palcach, ile szpadli trzeba wbić w torf, żeby dobrać się do przewodu.':'— Pół na pół! — wyrywa ci się wreszcie. — Tyle mi dawał, jak z nim pójdę na Biel.\n\nCo miałeś dostać, nie pamiętasz. Ale wiesz, przy której grobli się umawialiście.'),'post_t4');

S('post_t4',2,10,'Siódmy z kolei','W poniedziałek przed południem docierasz pod groblę. Odkąd stoją tu wraki, liczysz je zawsze od strony lasu. Siódmy, jedyny z całym kominem, ma jeszcze na boku numer, który zgadza się z twoim rachunkiem.\n\nBolek woła cię z rowu. Pod żelaznym rusztem przepustu zaklinował się ułomek brzozowego dyszla.',[
 C('Odkręcę zardzewiały ruszt','post_t5','Obie nakrętki odchodzą razem z gwintem. Na żelaznej obejmie pod spodem odkrywasz świeży ślad po ostrzu.',{flags:['postBlade']},[3,12,'Klucz francuski'],'Klucz ześlizguje się z nakrętki i tłuczesz knykciami o żelazo. Bolek wyciąga drewno przez szparę.',{hp:-1}),
 C('Poproszę Bolka, żeby przytrzymał mnie za nogi','post_t5','Drewno wydobywasz z mułu po omacku. Kiedy prosisz, żeby cię wyciągnął, Bolek najpierw upewnia się, czy na pewno wziąłeś i drewno, i żelazo.',{relations:{Bolek:1}})
]);

S('post_t5',2,6,'Mokra brzoza',s=>
 (s.flags.postBlade?'Znasz tę robotę. Ktoś ciął w pośpiechu, na oślep, byle konia uwolnić.':'Bolek klnie na tego, co taką ładną brzozę w bagienku utopił. Pod obejmą ocalał jeszcze kawałek kory.')+' Wokół dyszla owinięty jest sznurek, którym przy tobie Janek mierzył synowi stopę. Zdejmujesz go ostrożnie, żeby nie naruszyć supełków.\n\nNa grobli od strony siódemki grzęźniecie zaraz po kolana, więc wracacie po pomoc do wsi.','post_home');

S('post_home',2,5,'Pół cala na zimę',s=>
 (s.hero==='priest'?'W poniedziałek po południu, kiedy wracacie z Heleną do domu, Franek siedzi na ławie i moczy nogi w cebrze.':'W poniedziałek po południu zastajesz Franka w kuchni Wyrzyków z nogami w cebrze.')+' Na widok sznurka wyciąga mokrą stopę i sam przykłada pierwszy węzełek do pięty. Między drugim węzełkiem a dużym palcem zostaje pół cala.\n\n'+(s.flags.fairSock?'— A w skarpetach by pasowało. Chcecie, to przyniosę.':s.flags.fairKnot?'— Widzisz? Węzeł trzyma. Ten nasz.':'— Tutaj tato sam dołożył. Bo tamten nam się splątał, pamiętasz?')+'\n\nNikt mu już nie każe zdejmować nogi ze stołu.','post_rain');

S('post_rain',2,16,'Do świtu',s=>
 'Józwa wraca z ludźmi, których po południu wysłał na groblę. Po deszczach wyrwało środkowe przęsło kładki, a z dwóch tyczek, którymi próbowali wymacać przejście, jedna poszła pod torf po samą dłoń. O świcie spróbujecie z drugiej strony, od lasu.\n\n'+(s.flags.postSearch?'Jeden z tych, co szukali pod mostem, oddaje Frankowi ojcowskie rękawiczki. Okazuje się, że chłopak zdążył mu je rano podrzucić do torby.':'Helena nalewa gorącej wody do miski, żebyście mogli ogrzać zziębnięte ręce.')+'\n\n— Tędy niby nie przejdzie — odzywa się Helena. — A ten od listów którędy tam i z powrotem po ciemku łazi?', 'post_watch');

S('post_watch',2,22,'Kto przychodzi nocą',s=>
 'Obie kartki Helena podniosła z progu, zanim ktokolwiek wstał. Od kuchni furtki nie widać, ale przez szparę w szalunku stajni widać całą drogę aż do zakrętu za chałupą Rozalii.\n\n'+(s.flags.vow?'Rozalia już wie, o co idzie. Proponuje, że dopilnuje swojego końca ulicy, jeśli tylko ktoś zechce pilnować drugiego.':'Od podwórza ktoś przesuwa zasuwę. To Helena zamyka kury, żeby jutro było po czym poznać, czy ktoś deptał w błocie.'),s=>[
 C('Zaczaję się w stajni','post_door','Po paru godzinach nogi drętwieją ci na amen. Gdy wreszcie słyszysz, jak pod oknem trzeszczy żwir, masz jeszcze dość czasu, by spojrzeć przez szparę.',{flags:['track'],village:'Przy domu Wyrzyków udało się podpatrzeć nocnego posłańca.',self:'Umiesz rozpoznać ślad buta, który zostawił doręczyciel.'},[4,12],'Zrywasz się z siana na odgłos stukania. Głową trafiasz prosto w niski pułap. Kiedy dobiegasz pod drzwi, podwórze jest puste.',{hp:-1,village:'Ktoś zdołał podejść pod sam próg Wyrzyków.',self:'Bolesny guz przypomina ci o nieudanej warcie.'}),
 C('Zostanę przy Helenie i Franku','post_door','Przez długą chwilę rodzina słucha, czy za oknem nikt nie idzie. Później Franek zmusza was do gry w bierki i Helena po raz pierwszy tego dnia się śmieje.',{flags:['trust','postGame'],san:1,relations:{Helena:1},village:'Wyrzykowie wspólnie doczekali nadejścia trzeciego listu.',self:'Helena wie, że może liczyć na twoją pomoc.'}),
 s.flags.vow&&C('Z Rozalią obsadzimy oba końce ulicy','post_door','Rozalia wraca po ciemku z butami w ręku. Z szacunku dla ciebie powstrzymuje się od przekleństw, póki nie obejrzy dokładnie, w co wdepnęła.',{flags:['track','postRose'],relations:{Rozalia:1},village:'Rozalia pomogła ustalić drogę, którą przychodzi posłaniec.',self:'Znasz ślad buta nocnego doręczyciela.'})
]);

S('post_door',2,19,'Trzecia kartka',s=>
 (s.flags.track?(s.flags.postRose?'Rozalia prowadzi cię do kałuży, przez którą skakał człowiek w długim płaszczu, gdy wracał od Wyrzyków.':'Człowiek w długim płaszczu schodzi z progu i znika za stodołą. Z latarnią znajdujesz pod oknem odcisk buta.')+' W lewym obcasie brakuje trójkątnego kawałka skóry. Trop urywa się na kamieniach przy drodze do lasu.':s.flags.postGame?'Franek właśnie podważa najcieńszą bierkę, kiedy na progu zaskrzypi deska. Nim Helena zdoła odsunąć zasuwę, przez szparę pod drzwiami wsuwa się róg papieru.':'Helena podnosi latarnię wysoko nad głowę. Na progu widać błoto naniesione z podwórza i maleńką kartkę, którą ktoś wcisnął pod drzwi.')+'\n\nW kuchni Helena rozkłada trzeci list na stole. Papier jest tak cienki, że prześwieca przez niego słój w desce.','post_last');

S('post_last',2,19,'Tam, gdzie dzwonili',s=>
 '„Helenko, nie wiem, czy to do ciebie dochodzi. Jestem pod wodą, tam gdzie dawniej dzwonili. Dziś długo słyszałem, jak ktoś nad głową chodził. Potem już do wieczora nic”.\n\n'+(s.flags.hand?'W trzecim liście duże H ma prostą, pewną kreskę. Znasz to pismo z kwitów wystawianych przez Józwę. Helena przynosi z komody jeden taki kwit i kładzie obok listu, równo, brzeg przy brzegu.':s.flags.postEcho?'Kiedy dochodzisz do słów o krokach, przypomina ci się blaszane dno przyciśnięte do ziemi. Wtedy, na pastwisku, można było jeszcze raz zastukać.':'Helena obraca kartkę. Po drugiej stronie ktoś z wielkim trudem odcisnął na papierze krzyżyk, jakim Janek zwykle kwituje odbiór pieniędzy.'),'post_decide');

S('post_decide',2,16,'Prośba Heleny',s=>
 '— Weź mnie jutro ze sobą. Raz mi się pod lodem znalazł, przy młynie. Póki obcy wołali, nic. Aż ja krzyknęłam i zaraz zaczął walić pięściami w lód.\n\n'+(s.flags.trust?'Helena siada przy tobie. Trzyma cię za przegub tak mocno, że zaczynają ci cierpnąć palce.':'Zanim zdążysz odpowiedzieć, Helena ściąga już z pieca parę podsuszonych pończoch i zaczyna je cerować na piętach.'),s=>[
 C('Poproszę, żeby zaczekała z Frankiem','post_night','Helena jeszcze przez chwilę ślini koniec nitki, choć igła dawno już leży na stole. Wreszcie kiwa głową.',{flags:['postStay'],relations:{Franek:1}}),
 C('Powierzę jej przygotowanie drogi powrotnej','post_night','Razem ustalacie, gdzie od strony lasu najłatwiej będzie podjechać furmanką. Dalej Helena nie pojedzie. Do rozmokłej grobli trzeba dojść pieszo.',{flags:['postCart'],relations:{Helena:1}}),
 s.flags.trust&&C('Poproszę, żeby nauczyła mnie ich zawołania','post_night','Helena składa palce przy ustach. Najpierw przeciągły gwizd, potem dwa krótkie. Ćwiczycie po kolei, aż w stajni zaczyna się dobijać do drzwi kasztanka.',{flags:['postCall'],san:1})
]);

S('post_night',2,16,'U Wyrzyków',s=>
 (s.flags.postCart?'Helena liczy na palcach, ile snopków trzeba rozścielić na wozie, żeby rannego nie trzęsło na wybojach. W połowie rachunku przysypia przy stole.':s.flags.postCall?'Na trzeci gwizd Franek odpowiada przez sen. Helena zastyga z ręką przy ustach, nasłuchując, czy czasem z drugiej izby nie odezwie się także Janek.':'Franek podsuwa matce nogi pod fartuch, żeby się zagrzać. Helena drapie go paznokciem po pięcie, aż oboje zasypiają na ławie.')+'\n\nSiedzisz u Wyrzyków nad trzema listami. Kiedy tylko zacznie się rozwidniać, ruszysz przez las na Biel, do kroczaka numer siedem.','biel');
