"use strict";

// Rozwidlenia po oddaniu jądra. Każdy wariant zajmuje pięć spotkań.
const extraRoutes = {
  army1: s => ({
    title: "Pobór po śmierci", face: 7,
    text: "Wrona wpina jądro w aparat telegraficzny na stacji. Wyczytuje poległych. Z szyn wąskotorówki jeden po drugim meldują się obecni. „Do Łomży mam odstawić kompanię. Ministerstwo o puls nie pyta”.",
    choices: [
      {label: "Podsłucham meldunki", test: [4, 12],
       ok: {text: "Sto różnych gardeł nabiera tchu w tej samej chwili. Zanim kapitan zamknie teczkę, przepisujesz nazwiska z pierwszej strony.", next: "army2", add: ["Odpis listy"], flags: ["oneBreath"]},
       fail: {text: "Przykładasz ucho do szyny. Coś z drugiego końca przykłada do niej usta i szepcze twoje nazwisko.", next: "army2", san: -2}},
      {label: "Pomogę przy załadunku",
       ok: {text: "Za dwie godziny dźwigania skrzyń dostajesz grochówkę i opaskę obsługi pociągu. W grochówce trafia się kawałek świni. Chyba.", next: "army2", hp: -1, san: 1, add: ["Opaska kolejowa"], relations: {Wrona: 1}}}
    ]
  }),

  army2: s => ({
    title: "Bilet w jedną stronę", face: 0,
    text: "Na peronie stoją wdowy z tobołkami. „Jak chłop żyje, zabiorą rentę. Jak nie żyje, po kiego diabła mu kalesony?” Wrona niesie jądro na parowóz. Do pierwszego gwizdka zostało parę minut.",
    choices: [
      {label: "Wejdę na parowóz", test: [3, 11, "Opaska kolejowa"],
       ok: {text: "Przemykasz do budki. Pod siedzeniem maszynisty leży schemat uzwojenia jądra z poprawkami naniesionymi czerwonym ołówkiem.", next: "armyCab", add: ["Schemat uzwojenia"]},
       fail: {text: "Sierżant następuje ci na dłoń. Puszczasz poręcz i lądujesz po pas w węglu. Stąd też da się wejść do budki.", next: "armyCab", hp: -2}},
      {label: "Zbiorę rodziny poległych",
       ok: {text: "Wdowy obstawiają przejazd. Rozalia przyprowadza jeszcze cztery. Połowa była zaręczona z tym samym ułanem.", next: "armyWomen", relations: {Rozalia: 1, Wrona: -1}}}
    ]
  }),

  armyCab: s => ({
    title: "Cudzy oddech", face: 7,
    text: s.flags.oneBreath
      ? "Jeden oddech na całą kompanię. Teraz widzisz skąd. Spod torów wyłazi mokry przewód, pęcznieje z każdym wdechem i wciska się do gniazda w jądrze."
      : "Jądro łapie oddech przez mokry przewód, który wyrósł między podkładami. Wrona przykrywa go płaszczem. „Kapelan już to oglądał. Poprosił o przeniesienie do artylerii”.",
    choices: [
      ({
        priest: {label: "Odprawię apel zmarłych", test: [0, 12, "Brewiarz"],
          ok: {text: "Na wezwanie „Wieczny odpoczynek” szereg odpowiada „Tak jest!”. W tej krótkiej ciszy dostrzegasz, który styk porusza językami żołnierzy.", next: "armyWire", flags: ["contact"]},
          fail: {text: "Każdy głos odmawia inną zwrotkę. Rozpoznajesz głos matki, choć wczoraj przysłała ci świeżo upieczony placek.", next: "armyWire", san: -2}},
        milk: {label: "Wykręcę przewód", test: [2, 10],
          ok: {text: "Wykręcasz przewód jak mokrą szmatę. Gasną wszystkie lampki prócz jednej. Już wiesz, którym stykiem płynie głos.", next: "armyWire", flags: ["contact"]},
          fail: {text: "Z przewodu strzela gorąca, słona piana. Pod paznokciami zostaje ci czarny piasek.", next: "armyWire", hp: -2}},
        tramp: {label: "Rozkręcę gniazdo", test: [3, 12, "Klucz francuski"],
          ok: {text: "Gwint lewy, jak w przedwojennych kroczakach. Pod pokrywą drga jeden styk. Przy każdym drgnięciu słyszysz urwaną sylabę.", next: "armyWire", flags: ["contact"]},
          fail: {text: "Zardzewiała pokrywa puszcza nagle. Masz rozciętą brew i pełne usta smaru.", next: "armyWire", hp: -2}}
      })[s.hero],
      {label: "Wciągnę palacza do spisku",
       ok: {text: "Palacz wysłuchuje cię przy łopacie. Jego syn zginął pod Radzyminem. Za jedno słowo od chłopaka oddałby obie ręce.", next: "armyWire", flags: ["fireman"], san: -1}}
    ]
  }),

  armyWire: s => ({
    title: "Ostatni podkład", face: 7,
    text: s.flags.fireman
      ? "Z paleniska pada ciche „Tatulu”. Palacz zastępuje ci drogę z łopatą. Za ostatnim podkładem zaczyna się dawna miedza. Jeśli pociąg ruszy, przeciągnie przez nią przewód."
      : "Z ostatniego podkładu wyrastają małe białe korzenie. Za nim dawna miedza. Jeśli pociąg ruszy, przeciągnie przez nią przewód. Wrona unosi gwizdek.",
    choices: [
      {label: s.flags.contact ? "Odłączę namierzony styk" : "Odszukam styk głosu",
       test: [1, s.flags.contact ? 9 : 14, "Schemat uzwojenia"],
       ok: {text: "Szczypce przecinają blaszkę. Przewód wiotczeje. Po raz pierwszy każdy żołnierz oddycha we własnym tempie.", next: "army5", flags: ["cutVoice"]},
       fail: {text: "Rozlega się gwizd. Prąd rzuca cię na ścianę budki. Koła drgnęły, a mokry przewód jest już po drugiej stronie miedzy.", next: "army5", hp: -2, san: -1}},
      {label: "Zablokuję koła łopatą",
       ok: s.flags.fireman
         ? {text: "Palacz nie puszcza łopaty. Parowóz podjeżdża o metr. Tyle wystarczyło, żeby przewód przerósł miedzę.", next: "army5", san: -2}
         : {text: "Trzonek pęka, metalowa część łopaty klinuje koło. Dostajesz drzazgą w policzek. Kolejarze zatrzymują skład.", next: "army5", hp: -2, flags: ["railCrew"]}},
      ...(s.flags.fireman ? [{label: "Oddam mu słuchawkę",
        ok: {text: "Głos prosi o imię. „Synu, ty przecież wiesz, jak mi na imię”. Palacz zdejmuje z głowy czapkę i sam zaciąga hamulec.", next: "army5", flags: ["railCrew"], san: -1}}] : [])
    ]
  }),

  armyWomen: s => ({
    title: "Wdowy na torach", face: 1,
    text: s.flags.oneBreath
      ? "Mówisz Rozalii o jednym oddechu stu ludzi. „To każ im kaszlnąć po kolei”. Z wagonu wołają już mężowie. Kobiety puszczają się pod ręce coraz luźniej."
      : "Z pustych wagonów każdy mąż woła swoją żonę. Jedna z kobiet podnosi rogatkę. Rozalia wzdycha. „Siedem lat spokoju. Musiał akurat dziś wytrzeźwieć”.",
    choices: [
      ({
        priest: {label: "Zapytam o imiona z chrztu", test: [1, 11, "Odpis listy"],
          ok: {text: "Kaprala Wilka chrzczono jako Bonifacego. „Kapral Wilk!” upiera się głos. Zosia potwierdza, że mąż znał swoje imię nawet w sobotę.", next: "armyProof", flags: ["witness"]},
          fail: {text: "Głos zna wszystkie imiona. Przy bierzmowaniu wymienia też twoje. Nigdy tu o nim nikomu nie było mowy.", next: "armyProof", san: -2}},
        milk: {label: "Spytam, komu winni za mleko", test: [4, 11, "Odpis listy"],
          ok: {text: "Każdy z osobna zarzeka się, że nie ma długu. „Mój by się tak bezczelnie nie zapierał. Zawsze mówił, że w piątek odda”. Zosia staje przy tobie.", next: "armyProof", flags: ["witness"]},
          fail: {text: "Rozliczają się co do grosza. Potem pytają o tę wodę dolewaną do mleka na plebanii. Wdowy patrzą na ciebie z nowym zainteresowaniem.", next: "armyProof", san: -1, relations: {Leon: -1}}},
        tramp: {label: "Zagwiżdżę po złomiarsku", test: [4, 10],
          ok: {text: "Na sygnał do zbiórki złomu wszystkie wagony odpowiadają stukiem jednego młotka. Zosia też to słyszy. „Pod podłogą, koło osi”.", next: "armyProof", flags: ["witness"]},
          fail: {text: "Ktoś odgwizduje z wnętrza twoich ust. Zęby bolą jak po całym tygodniu na denaturacie.", next: "armyProof", hp: -1, san: -1}}
      })[s.hero],
      {label: "Położę się na szynach",
       ok: {text: "Ułani próbują cię odciągnąć. Zaraz obok kładzie się Zosia. „Przynajmniej raz legnę przy kimś, kto rano będzie na miejscu”.", next: "armyProof", hp: -2, flags: ["witness"], relations: {Rozalia: 1}}}
    ]
  }),

  armyProof: s => ({
    title: "Sto par butów", face: 0,
    text: (s.flags.witness ? "Zosia przytrzymuje ci lustro pod wagonem." : "Józwa wsuwa pod wagon lusterko do golenia.") + " W odbiciu widać sto par butów, a w każdym ten sam siny paluch. Spod osi w stronę wsi pełznie gruby, mokry sznur.",
    choices: [
      {label: "Pokażę prawdę wdowom", test: [0, s.flags.witness ? 9 : 14],
       ok: {text: "Rozalia rozdziela robotę. Trzy wdowy do hamulca, pięć do sznura, jedna do kapitana. Ta ostatnia wraca w jego czapce.", next: "army5", flags: ["widows"], relations: {Rozalia: 1}},
       fail: {text: "Lustro pęka pod oficerką. Wdowy rzucają się do wagonów, a sznur wpełza pod pierwszą chałupę.", next: "army5", san: -2, relations: {Wrona: -1}}},
      {label: "Przetnę sznur na szynie",
       ok: {text: "Ciągniesz sznur pod koło. Na pierwszy obrót osi sznur pęka, z gardła wyrywa ci się cudzy wrzask. Na torach zostaje brunatna posoka.", next: "army5", hp: -2, san: -1, flags: ["cutVoice"]}}
    ]
  }),

  army5: s => ({
    title: "Raport do Łomży", face: 7,
    text: (s.flags.cutVoice ? "Przerwany obwód milczy." : s.flags.widows || s.flags.railCrew ? "Przy unieruchomionym składzie stoją już straże." : "We wsi głos kaprala Wilka prosi o otwarcie drzwi.") + " Wrona podsuwa raport. „Przerwa w ruchu z winy bydła na torach. Kto się podpisze?”",
    choices: [
      {label: "Zmuszę go do zeznań", test: [0, s.relations.Wrona > 0 ? 10 : 13, "Odpis listy"],
       ok: {text: "Wrona dyktuje depeszę o nieudanym poborze. Na rozkaz z Łomży saperzy odcinają linię, a odcinek przy miedzy zasypują solą. Zapisujesz sposób.", next: "vigil", flags: ["seal"], relations: {Wrona: -1}},
       fail: {text: "Kapitan zarządza powtórny apel i każe podłączyć zapasową linię. Z pierwszej chałupy po drugiej stronie miedzy ktoś melduje obecność.", next: "vigil", flags: ["breach"], san: -2}},
      {label: "Podpiszę, żeby odjechali",
       ok: s.flags.cutVoice
         ? {text: "Wojsko zabiera jądro ciężarówką. Wiesz już, że przerwanie obwodu na samej granicy ucisza to, co siedzi w ziemi.", next: "vigil", flags: ["seal"], relations: {Wrona: 1}}
         : s.flags.railCrew || s.flags.widows
         ? {text: (s.flags.widows ? "Wdowy" : "Kolejarze") + " zostają na straży przy miedzy i obiecują stawić się na każde wezwanie. Kapitanowi brakuje odwagi, żeby spytać o podpis bydła.", next: "vigil", flags: ["allies"], relations: {Wrona: 1}}
         : {text: "Wojsko odjeżdża. Spod podłogi w pierwszej chałupie dochodzi komenda do zbiórki. Ktoś odpowiada głosem dziecka.", next: "vigil", flags: ["breach"], san: -1, relations: {Wrona: 1}}}
    ]
  }),

  forge1: s => ({
    title: "Wirówka po ojcu", face: 2,
    text: "Hanka łączy jądro z wirówką do mleka. Jednym dziobkiem leci śmietanka, drugim chude mleko. Z trzeciego, którego rano jeszcze nie było, ojciec Hanki pyta, kto mu ruszał narzędzia. Poległ siedem lat temu.",
    choices: [
      {label: "Zbadam trzeci dziobek", test: [1, 11, "Klucz francuski"],
       ok: {text: "Pod języczkiem zaworu widać drobne rowki, zupełnie jak na płycie gramofonowej. Odrysowujesz ich układ na skrawku papieru.", next: "forge2", add: ["Wzór rowków"]},
       fail: {text: "Z otworu chwyta cię za palec para mlecznych zębów. Hanka wyłącza wirówkę. Zęby zostają.", next: "forge2", hp: -2}},
      {label: "Dam Hance chwilę z ojcem",
       ok: {text: "Czekasz za drzwiami. Kowal dyktuje córce przepis na nalewkę, potem już tylko płaczą. Na koniec Hanka po raz pierwszy od lat mówi do kogoś „tatusiu”.", next: "forge2", san: -1, relations: {Hanka: 1}, flags: ["farewell"]}}
    ]
  }),

  forge2: s => ({
    title: "Dwa zamówienia", face: 0,
    text: "„Spółdzielnia musi do soboty odstawić masło do Łomży, inaczej bank zabierze wirówkę. A stary kowal pamięta, którędy szły miedze przed scaleniem”. Hanka ma dość smaru na jedną noc pracy.",
    choices: [
      {label: "Poproszę o dawne granice", test: [0, s.flags.farewell ? 9 : 12],
       ok: {text: "Józwa przynosi z gminy mapę sprzed wojny. Droga do młyna jest na niej jeszcze rzeką. Kowal chichocze na widok starego koryta.", next: "forgeMemory", add: ["Stara mapa"], relations: {Hanka: 1}},
       fail: {text: "Sołtys zgadza się dopiero po długiej kłótni. Mapy nie dostaniesz. „Jeszcze mi tu ktoś znajdzie, gdzie się dawniej kończył mój sad”.", next: "forgeMemory", relations: {Józwa: -1}}},
      {label: "Ratujmy spółdzielnię",
       ok: {text: "Przed kuźnią wyrasta las baniek. Jedną przynosi nawet organista. We wsi od dawna podejrzewają, że ma kozę na chórze.", next: "forgeDairy", hp: -1, relations: {Józwa: 1}}}
    ]
  }),

  forgeMemory: s => ({
    title: "Droga przez sad", face: 2,
    text: "Kowal dyktuje znaki graniczne. „Od krzyża czterdzieści kroków do gruszy. Potem na wprost, przez naszą kuźnię”. Hanka przestaje rysować. „Jak myśmy za piecem mieli miedzę, to ja jestem cesarzowa Austrii”.",
    choices: [
      ({
        priest: {label: "Sprawdzę trasę procesji", test: [1, 12, "Brewiarz"],
          ok: {text: "W starym brewiarzu proboszcz zapisał kolejność ołtarzy. Procesja obchodziła sad od strony rowu. Zgadza się nawet liczba kroków.", next: "forgeBoundary", flags: ["trueLine"]},
          fail: {text: "Zapiski o procesji kończą się w pół słowa. Dalej, twoim pismem, opisano pogrzeb Hanki.", next: "forgeBoundary", san: -2}},
        milk: {label: "Przesunę kowadło", test: [2, 11],
          ok: {text: "Na spodzie kowadła wciąż tkwi rachunek za przewóz. Kuźnia stała kiedyś przy rowie. Jądro podaje adres sprzed przeprowadzki.", next: "forgeBoundary", flags: ["trueLine"]},
          fail: {text: "Podstawa wysuwa się spod kowadła. Ratujesz stopę kosztem dwóch paznokci.", next: "forgeBoundary", hp: -2}},
        tramp: {label: "Przesieję ziemię przy rowie", test: [4, 10],
          ok: {text: "Za garść starego żużla nie będzie nawet na kielicha, ale teraz wiesz, gdzie przed wojną stała kuźnia. Właśnie tędy biegła miedza.", next: "forgeBoundary", flags: ["trueLine"]},
          fail: {text: "W garści same zęby. Jeden ze złotą koronką. Własnym językiem wyczuwasz puste miejsce po niej.", next: "forgeBoundary", san: -2}}
      })[s.hero],
      {label: "Wymierzę drogę krokami",
       ok: {text: "Za każdym razem wychodzi czterdzieści kroków, choć raz idziesz pod górę, a raz przez staw. Przy rowie znajdujesz pierwszy graniczny kamień.", next: "forgeBoundary", hp: -1, san: -1, flags: ["pace"]}}
    ]
  }),

  forgeBoundary: s => ({
    title: "Tam, gdzie stała kuźnia", face: 1,
    text: (s.flags.trueLine ? "Wbijasz kołek przy rowie." : "Rozalia szuka w rowie śladu po starej kuźni.") + " „Jak się granicę raz zaorze, to już nie wiadomo, kto u kogo straszy”. Od kuźni pełznie po ziemi cienka strużka śmietanki.",
    choices: [
      {label: "Odtworzę starą miedzę", test: [4, s.flags.trueLine ? 9 : s.flags.pace ? 11 : 14, "Stara mapa"],
       ok: {text: "Na linii z polnych kamieni śmietanka ścina się w biały sznur. Po tamtej stronie rowu coś bezgłośnie otwiera tysiące ust.", next: "forge5", flags: ["chalkLine"]},
       fail: {text: "Przy ostatnim kamieniu biała strużka rozdwaja się i obiega cię dookoła. Z kuźni odzywają się dwa identyczne głosy.", next: "forge5", san: -2}},
      {label: "Wyprowadzę ludzi w pole",
       ok: {text: "Każdy gospodarz pamięta, gdzie mu sąsiad podorał. Do północy każdy sporny łokieć ma swoją dwuosobową straż. Przeważnie uzbrojoną.", next: "forge5", hp: -2, flags: ["fieldWatch"], relations: {Rozalia: 1}}}
    ]
  }),

  forgeDairy: s => ({
    title: "Masło na zeszyt", face: 0,
    text: "Przy pierwszej beczce gospodyni zapomina, jak się woła na cielaka. Przy drugiej nie poznaje córki. Józwa skrobie się pod czapką. „Jak to tak działa, to może by tu posadzić tego z banku?”",
    choices: [
      ({
        priest: {label: "Każę powtarzać litanię", test: [0, 12, "Brewiarz"],
          ok: {text: "Po każdym obrocie ubywa jedno wezwanie. Gdy przymykasz trzeci dziobek, wierni bez zająknięcia dochodzą do końca.", next: "forgeDebt", flags: ["valve"]},
          fail: {text: "Od połowy litanii kobiety modlą się do czegoś, czego imienia nie potrafisz wymówić.", next: "forgeDebt", san: -2}},
        milk: {label: "Puszczę mleko drugi raz", test: [1, 10, "Kanka mleka"],
          ok: {text: "Zatykasz trzeci dziobek gałganem. Strumień wspomnień zawraca. Kobieta woła córkę po imieniu.", next: "forgeDebt", flags: ["valve"]},
          fail: {text: "Z otworu tryska kwaśne mleko. Na chwilę zapominasz, jak się oddycha.", next: "forgeDebt", hp: -2}},
        tramp: {label: "Podepnę chłodnicę Bolka", test: [3, 12, "Klucz francuski"],
          ok: {text: "W chłodnicy skrapla się cudze wesele. Poznajesz po muzyce. Przymykasz trzeci dziobek i orkiestra milknie.", next: "forgeDebt", flags: ["valve"]},
          fail: {text: "Z przyzwyczajenia próbujesz pierwszych kropel. Przez chwilę pamiętasz dwa porody i imiona sześciu teściowych.", next: "forgeDebt", san: -2}}
      })[s.hero],
      {label: "Zastąpię kobietę przy korbie",
       ok: {text: "Zanim beczka się napełnia, z pamięci znika twarz najbliższej ci osoby. Gospodyni tuli córkę. Tej twarzy akurat nie zapomnisz.", next: "forgeDebt", san: -2, flags: ["workedShift"], relations: {Józwa: 1}}}
    ]
  }),

  forgeDebt: s => ({
    title: "Ostatnia beczka", face: 2,
    text: (s.flags.valve ? "Hanka podaje ci zawleczkę do trzeciego dziobka." : "Hanka podaje ci pilnik i kawał blachy.") + " „Trzeba zamknąć ten pysk, zanim zeżre nam całą wieś”. Kupiec już podjechał. Brakuje jednej beczki.",
    choices: [
      {label: "Zablokuję zawór", test: [3, s.flags.valve ? 9 : 14, "Wzór rowków"],
       ok: {text: "Masło trafia do beczki. Zdziwiony kupiec dostaje na drogę całusa od sołtysa i zapewnienie, że sołtys nigdy tego nie zapomni.", next: "forge5", flags: ["chalkLine"], relations: {Hanka: 1}},
       fail: {text: "Blaszka wrzyna ci się w dłoń. Kupiec zabiera ostatnią beczkę. Nikt nie pamięta, czy zapłacił.", next: "forge5", hp: -2}},
      {label: "Dokończymy ręcznie",
       ok: s.flags.workedShift
         ? {text: "Kobiety przynoszą masielnice. „Tobie już wystarczy tej korby. Siadaj”. Ktoś wciska ci do ręki pajdę z masłem.", next: "forge5", hp: 1, flags: ["fieldWatch"]}
         : {text: "Do świtu ubijacie masło w masielnicach. Kiedy ostatnia beczka trafia na wóz, nikt nie ma już siły podnieść ręki na pożegnanie.", next: "forge5", hp: -2, flags: ["fieldWatch"]}}
    ]
  }),

  forge5: s => ({
    title: "Ostatnie słowo ojca", face: 2,
    text: (s.flags.pact ? "Miedziana nić w twojej kieszeni zaczyna drżeć." : "Miedziany przewód nawija się na oś wirówki.") + " Głos kowala prosi Hankę, żeby nitkę z cewki wetkać w płótno ochronne. „Tatuś nigdy nie umiał nawet guzika przyszyć. A teraz mi tu o osnowie gada”.",
    choices: [
      {label: "Oddzielę nagranie od głosu", test: [1, s.relations.Hanka > 0 ? 11 : 14, "Wzór rowków"],
       ok: {text: "Na mosiężnym zaworze zostaje śmiech ojca. Spod ziemi dochodzi wściekłe wycie. Wystarczyło przerwać jeden zwój, dokładnie tam, gdzie wracał do początku.", next: "vigil", flags: ["seal"], relations: {Hanka: 1}},
       fail: {text: "Zwoje się stykają. Głos ojca milknie w kuźni i odzywa się w domu Hanki, za zasuwą. Przekroczył granicę.", next: "vigil", flags: ["breach"], san: -2}},
      {label: "Rozbiję jądro młotem",
       ok: s.flags.chalkLine
         ? {text: "Hanka odwraca się do ściany. Po uderzeniu zostaje na podłodze biały ślad. Wiesz już, gdzie przerwać obwód, żeby głos zamilkł.", next: "vigil", flags: ["seal"], relations: {Hanka: -1}}
         : s.flags.fieldWatch
         ? {text: "Głos urywa się w połowie „córeczko”. Sąsiedzi odkładają robotę i przychodzą pomóc. Hanka zostaje w kuźni sama.", next: "vigil", flags: ["allies"], relations: {Hanka: -1}}
         : {text: "Jądro pęka. Spod progu po drugiej stronie ulicy dobiega znajome „córeczko”. Hanka upuszcza lampę.", next: "vigil", flags: ["breach"], relations: {Hanka: -1}, san: -1}}
    ]
  })
};
