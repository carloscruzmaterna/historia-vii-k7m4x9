(()=>{'use strict';
const DATA={
  "usa": [
    {
      "id": "recall31-usa-1",
      "question": "W jaki sposób Stany Zjednoczone powiększały swoje terytorium w XIX wieku?",
      "model": "USA kupowały ziemie, zawierały umowy z innymi państwami i zdobywały tereny w wojnach. W 1803 r. kupiły Luizjanę od Francji, w 1867 r. Alaskę od Rosji, a w wyniku wojny z Meksykiem uzyskały duże obszary na zachodzie. Rozwój terytorialny odbywał się także kosztem rdzennej ludności. Kierunek ekspansji prowadził głównie na zachód, ku Oceanowi Spokojnemu.",
      "criteria": [
        [
          "Zakup ziem",
          "kup|naby|odkup"
        ],
        [
          "Porozumienia z innymi państwami",
          "umow|porozum|traktat"
        ],
        [
          "Zdobywanie terenów w wojnach",
          "wojn|podb|zbrojn"
        ]
      ],
      "anchor": "s1",
      "strict": null,
      "level": 1
    },
    {
      "id": "recall31-usa-3",
      "question": "Czym różniła się gospodarka Północy od gospodarki Południa?",
      "model": "Na Północy rozwijały się przemysł, miasta, fabryki i kolej. Południe opierało gospodarkę przede wszystkim na rolnictwie, w tym wielkich plantacjach bawełny wykorzystujących pracę ludzi zniewolonych. Te różnice wzmacniały spór o przyszłość niewolnictwa. Większość pracowników Północy otrzymywała wynagrodzenie.",
      "criteria": [
        [
          "Przemysł Północy",
          "przemysl|fabryk|kolej"
        ],
        [
          "Rolnictwo i plantacje Południa",
          "rolni|plantac|baweln"
        ],
        [
          "Praca ludzi zniewolonych",
          "niewol|zniewol"
        ]
      ],
      "anchor": "s3",
      "strict": null,
      "level": 1
    },
    {
      "id": "recall31-usa-6",
      "question": "Kim był Abraham Lincoln, w którym roku został wybrany na prezydenta i dlaczego ten wybór był ważny?",
      "model": "Abraham Lincoln został wybrany na prezydenta USA w 1860 r. Sprzeciwiał się rozszerzaniu niewolnictwa i chciał zachować jedność państwa. Przywódcy stanów południowych obawiali się jego polityki; po jego wyborze jedenaście stanów dokonało secesji. Lincoln kierował Unią podczas wojny secesyjnej. Z wykształcenia był prawnikiem; w 1863 r. ogłosił proklamację emancypacji.",
      "criteria": [
        [
          "Prezydent USA",
          "prezydent"
        ],
        [
          "Rok 1860",
          "\\b1860\\b"
        ],
        [
          "Spór o niewolnictwo lub jedność państwa",
          "niewol|zniewol|jednos|secesj"
        ]
      ],
      "anchor": "s5",
      "strict": null,
      "level": 1
    },
    {
      "id": "recall31-usa-8",
      "question": "W jakich latach trwała wojna secesyjna?",
      "model": "Wojna secesyjna trwała od 1861 do 1865 r. Była wojną domową pomiędzy Unią a Konfederacją. Bezpośrednim początkiem wojny były walki o Fort Sumter; zakończyła się zwycięstwem Unii.",
      "criteria": [
        [
          "Początek: 1861",
          "\\b1861\\b"
        ],
        [
          "Koniec: 1865",
          "\\b1865\\b"
        ]
      ],
      "anchor": "s6",
      "strict": "range:1861,1865",
      "level": 1
    },
    {
      "id": "usa-open-2",
      "question": "Dlaczego Europejczycy przybywali do Ameryki?",
      "model": "Europejczycy szukali pracy, ziemi, lepszych warunków życia i większej wolności. Rozwijający się przemysł oraz możliwość założenia gospodarstwa przyciągały imigrantów.",
      "criteria": [
        [
          "Praca i zarobki",
          "prac|zarob"
        ],
        [
          "Ziemia i gospodarstwa",
          "ziem|gospodar"
        ],
        [
          "Lepsze życie lub większa wolność",
          "wolno|lepsz"
        ]
      ],
      "anchor": "s1",
      "strict": null,
      "level": 1
    },
    {
      "id": "recall31-usa-5",
      "question": "Czym był abolicjonizm i jaki był jego cel?",
      "model": "Abolicjonizm był ruchem społecznym, którego celem było całkowite zniesienie niewolnictwa. Jego zwolennicy sprzeciwiali się traktowaniu ludzi jak własności i dążyli do przywrócenia im wolności.",
      "criteria": [
        [
          "Dążenie do likwidacji niewolnictwa",
          "znies|likwid|zakaz|zakonc|usun",
          "niewol|zniewol"
        ]
      ],
      "anchor": "s4",
      "strict": null,
      "level": 2
    },
    {
      "id": "recall31-usa-7",
      "question": "Co oznacza secesja i jakie państwo utworzyło 11 stanów południowych?",
      "model": "Secesja oznacza odłączenie się części państwa. Jedenaście stanów południowych wystąpiło z USA i utworzyło Skonfederowane Stany Ameryki, czyli Konfederację. Stany pozostające wierne USA nazywano Unią. Rozpad państwa doprowadził do wojny domowej.",
      "criteria": [
        [
          "Odłączenie od państwa",
          "odlacz|wystap|oderw|oddziel"
        ],
        [
          "Konfederacja",
          "konfeder"
        ]
      ],
      "anchor": "s6",
      "strict": null,
      "level": 2
    },
    {
      "id": "usa-open-7",
      "question": "Czym było niewolnictwo?",
      "model": "Niewolnictwo to system, w którym ludzie są traktowani jako własność innych, pozbawieni wolności i zmuszani do pracy. Nie mogli swobodnie decydować o swoim życiu.",
      "criteria": [
        [
          "Traktowanie człowieka jako własności",
          "wlasnosc"
        ],
        [
          "Pozbawienie wolności",
          "wolno"
        ],
        [
          "Przymusowa praca",
          "przymus|zmus"
        ]
      ],
      "anchor": "s4",
      "strict": null,
      "level": 2
    },
    {
      "id": "usa-open-10",
      "question": "Czym różniła się Unia od Konfederacji?",
      "model": "Unia obejmowała stany wierne USA, a Konfederacja jedenaście stanów, które się odłączyły. Unia broniła jedności kraju, Konfederacja chciała niezależności i zachowania niewolnictwa.",
      "criteria": [
        [
          "Unia – stany wierne USA",
          "unia|polnoc"
        ],
        [
          "Konfederacja – odłączone stany",
          "konfeder|poludn"
        ],
        [
          "Odmienne cele obu stron",
          "jednosc|niewol"
        ]
      ],
      "anchor": "s6",
      "strict": null,
      "level": 2
    },
    {
      "id": "usa-open-11",
      "question": "Czym jest dyskryminacja? Podaj własny przykład.",
      "model": "Dyskryminacja to niesprawiedliwe traktowanie z powodu określonej cechy, np. pochodzenia. Przykład: odmowa zatrudnienia wyłącznie z powodu koloru skóry. Inne trafne przykłady również są poprawne.",
      "criteria": [
        [
          "Niesprawiedliwe lub nierówne traktowanie",
          "niesprawied|nierown|krzywd"
        ],
        [
          "Cecha, ze względu na którą kogoś dyskryminowano",
          "pochodz|skor|religi|plec"
        ]
      ],
      "anchor": "s9",
      "strict": null,
      "level": 2
    },
    {
      "id": "recall31-usa-2",
      "question": "Jakie konsekwencje miało osadnictwo dla rdzennej ludności Ameryki?",
      "model": "Osadnicy zajmowali ziemie rdzennych mieszkańców. Dochodziło do wojen, przymusowych wysiedleń do rezerwatów i zabijania ludzi. Wiele osób zmarło także z powodu chorób przywiezionych przez przybyszów. Rdzenne społeczności utraciły znaczną część ziem i swobody życia, ale przetrwały do dziś.",
      "criteria": [
        [
          "Utrata ziem",
          "ziem|terytor"
        ],
        [
          "Przymusowe przesiedlenia lub rezerwaty",
          "wysied|przesied|rezerwat"
        ],
        [
          "Przemoc lub choroby",
          "chorob|wojn|zabij|mord|przemoc"
        ]
      ],
      "anchor": "s2",
      "strict": null,
      "level": 3
    },
    {
      "id": "recall31-usa-4",
      "question": "Dlaczego wybuchła wojna secesyjna?",
      "model": "Główną przyczyną był spór o utrzymanie i rozszerzanie niewolnictwa. Południowi plantatorzy bronili systemu, na którym opierała się ich gospodarka. Po wyborze Lincolna w 1860 r. część stanów południowych odłączyła się od USA. Spór o rozpad państwa doprowadził w 1861 r. do wojny.",
      "criteria": [
        [
          "Niewolnictwo jako główne źródło konfliktu",
          "niewol|zniewol"
        ],
        [
          "Wybór Lincolna",
          "lincoln"
        ],
        [
          "Odłączenie stanów",
          "secesj|odlacz|konfeder|wystap"
        ]
      ],
      "anchor": "s6",
      "strict": null,
      "level": 3
    },
    {
      "id": "recall31-usa-9",
      "question": "Jakie dwa ważne wydarzenia z 1863 roku zmieniły przebieg wojny?",
      "model": "1 stycznia 1863 r. wszedł w życie dekret emancypacyjny Lincolna, ogłaszający wolność ludzi zniewolonych na terenach objętych buntem. W lipcu 1863 r. Unia odniosła ważne zwycięstwo pod Gettysburgiem. Oba wydarzenia osłabiły Konfederację; dekret nadał wojnie również wyraźny cel walki z niewolnictwem.",
      "criteria": [
        [
          "Dekret emancypacyjny",
          "dekret|emancyp|znies",
          "niewol|zniewol|wolnos"
        ],
        [
          "Bitwa pod Gettysburgiem",
          "gettysburg"
        ]
      ],
      "anchor": "s7",
      "strict": null,
      "level": 3
    },
    {
      "id": "recall31-usa-10",
      "question": "Kto wygrał wojnę secesyjną i jakie były jej najważniejsze skutki?",
      "model": "W 1865 r. zwyciężyła Unia, czyli Północ. Zachowano jedność USA. Trzynasta poprawka do konstytucji zniosła niewolnictwo w całym kraju (z wyjątkiem kary za przestępstwo). Południe było zniszczone i osłabione, a państwo odbudowywało się po wojnie. Wzmocniła się władza centralna; dyskryminacja nie zniknęła, a gospodarka kraju w kolejnych latach szybko się rozwijała.",
      "criteria": [
        [
          "Zwycięstwo Unii lub Północy",
          "unia|unii|polnoc"
        ],
        [
          "Zachowanie jedności USA",
          "jednos|zachow|rozpad"
        ],
        [
          "Zniesienie niewolnictwa",
          "znies|likwid|zakaz",
          "niewol|zniewol"
        ],
        [
          "Osłabienie Południa i wzmocnienie władzy centralnej",
          "zniszcz|oslab|central|wzmocn"
        ]
      ],
      "anchor": "s9",
      "strict": null,
      "level": 3
    },
    {
      "id": "usa-open-12",
      "question": "Dlaczego plantatorzy z Południa chcieli zachować niewolnictwo?",
      "model": "Przymusowa praca niewolników przynosiła plantatorom zyski. Obawiali się utraty majątku oraz zmiany sposobu prowadzenia plantacji.",
      "criteria": [
        [
          "Zyski plantatorów",
          "zysk|pieniadz|majat"
        ],
        [
          "Praca osób zniewolonych",
          "prac|niewol"
        ]
      ],
      "anchor": "s4",
      "strict": null,
      "level": 3
    },
    {
      "id": "usa-open-13",
      "question": "Dlaczego wybór Lincolna na prezydenta doprowadził do odłączenia się stanów południowych?",
      "model": "Lincoln sprzeciwiał się rozszerzaniu niewolnictwa. Przywódcy Południa obawiali się zagrożenia dla tego systemu i po jego wyborze zdecydowali o secesji.",
      "criteria": [
        [
          "Spór o niewolnictwo",
          "niewol"
        ],
        [
          "Obawy przywódców Południa",
          "obaw|strach|zagroz"
        ],
        [
          "Decyzja o secesji",
          "seces|odlacz"
        ]
      ],
      "anchor": "s5",
      "strict": null,
      "level": 3
    },
    {
      "id": "usa-open-14",
      "question": "Dlaczego Północ ostatecznie wygrała wojnę?",
      "model": "Północ miała większą ludność, rozwinięte fabryki, kolej i silniejszą flotę. Mogła dłużej zaopatrywać armię, a blokada portów osłabiała gospodarkę Południa.",
      "criteria": [
        [
          "Większa liczba ludności",
          "ludn"
        ],
        [
          "Rozwinięty przemysł",
          "fabr|przemys"
        ],
        [
          "Transport i kolej",
          "kolej|transport"
        ],
        [
          "Flota lub blokada portów",
          "flot|blokad"
        ]
      ],
      "anchor": "s8",
      "strict": null,
      "level": 3
    },
    {
      "id": "usa-open-15",
      "question": "Dlaczego bitwa pod Gettysburgiem była przełomowym wydarzeniem?",
      "model": "Pod Gettysburgiem w 1863 r. wojska Konfederacji poniosły klęskę. Był to jeden z punktów zwrotnych, po którym Południe coraz bardziej traciło inicjatywę.",
      "criteria": [
        [
          "Rok 1863",
          "1863"
        ],
        [
          "Klęska Konfederacji",
          "poraz|klesk|przegr"
        ],
        [
          "Zmiana inicjatywy w wojnie",
          "przewag|obron|inicjatyw"
        ]
      ],
      "anchor": "s7",
      "strict": null,
      "level": 3
    },
    {
      "id": "usa-open-17",
      "question": "Jak zakończyła się bitwa nad Little Big Horn? Czy powstrzymała podbój ziem rdzennej ludności?",
      "model": "W 1876 r. rdzenni mieszkańcy pokonali oddział wojsk USA nad Little Big Horn. Zwycięstwo nie powstrzymało dalszego zajmowania ich ziem i wysiedleń.",
      "criteria": [
        [
          "Rok 1876",
          "1876"
        ],
        [
          "Zwycięstwo rdzennych mieszkańców",
          "wygr|pokon|zwyci"
        ],
        [
          "Dalsze zajmowanie ich ziem mimo zwycięstwa",
          "nie|pomimo"
        ]
      ],
      "anchor": "s2",
      "strict": null,
      "level": 3
    },
    {
      "id": "usa-open-18",
      "question": "Pokaż, w którym kierunku powiększało się terytorium Stanów Zjednoczonych.",
      "model": "USA rozszerzały się ze wschodu na zachód, od Atlantyku w kierunku Pacyfiku. Na mapie warto wskazać też Alaskę.",
      "criteria": [
        [
          "Kierunek zachodni",
          "zachod"
        ],
        [
          "Od Atlantyku ku Pacyfikowi",
          "pacyfik|spokoj|atlantyk"
        ]
      ],
      "anchor": "s1",
      "strict": null,
      "level": 4
    },
    {
      "id": "usa-open-19",
      "question": "Wskaż przykładowe stany należące do Unii i Konfederacji.",
      "model": "Do Unii należały np. Nowy Jork, Ohio i Pensylwania, a do Konfederacji np. Teksas, Georgia i Karolina Południowa. Inne poprawne przykłady też się liczą.",
      "criteria": [
        [
          "Przykład stanu Unii",
          "jork|ohio|pensylw|illinois"
        ],
        [
          "Przykład stanu Konfederacji",
          "teksas|georgia|karolin|wirgini"
        ]
      ],
      "anchor": "s6",
      "strict": null,
      "level": 4
    },
    {
      "id": "usa-open-20",
      "question": "Od którego państwa USA kupiły Alaskę?",
      "model": "Alaskę USA kupiły od Rosji w 1867 r.",
      "criteria": [
        [
          "Rosja",
          "rosj|rosyj"
        ]
      ],
      "anchor": "s1",
      "strict": null,
      "level": 4
    },
    {
      "id": "usa-open-21",
      "question": "Jakiego zachowania władze Unii oczekiwały od wyzwolonych niewolników?",
      "model": "Władze oczekiwały powstrzymania się od przemocy poza samoobroną oraz pracy za rozsądne wynagrodzenie, jeśli było to możliwe.",
      "criteria": [
        [
          "Powstrzymanie przemocy poza samoobroną",
          "przemoc|samoobron"
        ],
        [
          "Praca",
          "prac"
        ],
        [
          "Rozsądne wynagrodzenie",
          "wynagrod|zaplac"
        ]
      ],
      "anchor": "s7",
      "strict": null,
      "level": 4
    },
    {
      "id": "usa-open-22",
      "question": "Czy wyzwoleni ludzie mogli wstąpić do armii Północy?",
      "model": "Tak. Wyzwoleni ludzie spełniający warunki mogli służyć w siłach zbrojnych USA.",
      "criteria": [
        [
          "Możliwość wstąpienia do armii",
          "tak|mogli"
        ],
        [
          "Służba w siłach zbrojnych",
          "arm|wojsk|sluzb"
        ]
      ],
      "anchor": "s7",
      "strict": null,
      "level": 4
    },
    {
      "id": "usa-open-23",
      "question": "Jak decyzja Lincolna mogła wpłynąć na dalszy przebieg wojny?",
      "model": "Dekret osłabiał system niewolniczy Konfederacji i umożliwiał wyzwolonym osobom wstępowanie do armii Unii. Wzmocnił znaczenie walki o wolność.",
      "criteria": [
        [
          "Wzmocnienie armii Unii",
          "arm|wojsk"
        ],
        [
          "Osłabienie niewolnictwa",
          "oslab|niewol"
        ],
        [
          "Walka o wolność",
          "wolno"
        ]
      ],
      "anchor": "s7",
      "strict": null,
      "level": 4
    },
    {
      "id": "recall31-usa-11",
      "question": "Dlaczego zniesienie niewolnictwa nie oznaczało końca dyskryminacji?",
      "model": "Uwolnienie ludzi zniewolonych nie sprawiło, że wszyscy zaczęli być traktowani jednakowo. Nadal istniały rasizm, przemoc, nierówności i ograniczenia praw. Dyskryminacja oznacza nierówne traktowanie ludzi ze względu na ich pochodzenie, kolor skóry lub inne cechy.",
      "criteria": [
        [
          "Nadal istniało nierówne traktowanie",
          "nierown|dyskrymin|rasizm|segregac"
        ],
        [
          "Wolność prawna nie oznaczała równości w praktyce",
          "praw|wolnos|rown"
        ]
      ],
      "anchor": "s9",
      "strict": null,
      "level": 5
    },
    {
      "id": "usa-open-24",
      "question": "Jak rewolucja przemysłowa pomogła Północy wygrać wojnę?",
      "model": "Fabryki produkowały wyposażenie, kolej przewoziła ludzi i zaopatrzenie, a rozwinięta gospodarka pozwalała dłużej prowadzić wojnę.",
      "criteria": [
        [
          "Produkcja przemysłowa",
          "fabr|przemys"
        ],
        [
          "Transport kolejowy",
          "kolej|transport"
        ],
        [
          "Zaopatrzenie armii",
          "zaopatr|wyposaz"
        ]
      ],
      "anchor": "s8",
      "strict": null,
      "level": 5
    },
    {
      "id": "usa-open-25",
      "question": "Czy człowiek może być wolny, ale nadal nie być traktowany na równi z innymi? Uzasadnij.",
      "model": "Tak. Wolność prawna nie gwarantuje równego traktowania. Po zniesieniu niewolnictwa czarnoskórzy Amerykanie nadal spotykali się z dyskryminacją.",
      "criteria": [
        [
          "Wolność prawna",
          "wolno"
        ],
        [
          "Różnica między wolnością a równym traktowaniem",
          "dyskrymin|nierown|niesprawied"
        ]
      ],
      "anchor": "s9",
      "strict": null,
      "level": 5
    },
    {
      "id": "usa-open-26",
      "question": "Dlaczego zdobywanie nowych ziem było korzystne dla osadników, ale tragiczne dla rdzennych mieszkańców?",
      "model": "Osadnicy uzyskiwali ziemię i nowe możliwości pracy, ale rdzenni mieszkańcy tracili domy, ziemie i samodzielność. Doświadczali przemocy, chorób i wysiedleń.",
      "criteria": [
        [
          "Ziemia",
          "ziem"
        ],
        [
          "Korzyści osadników",
          "osad|imigr"
        ],
        [
          "Straty rdzennej ludności",
          "utrac|trac|wysied|przemoc"
        ]
      ],
      "anchor": "s2",
      "strict": null,
      "level": 5
    },
    {
      "id": "usa-open-27",
      "question": "Jak pogodzisz fakt, że Stany Zjednoczone były dla wielu imigrantów krajem szans i wolności, a jednocześnie istniało tam niewolnictwo?",
      "model": "Możliwości i prawa były nierówno rozdzielone. Wielu imigrantów mogło rozpocząć nowe życie, podczas gdy osoby zniewolone nie miały wolności. Rozwój gospodarczy nie oznaczał równości.",
      "criteria": [
        [
          "Szanse imigrantów",
          "imigr"
        ],
        [
          "Niewolnictwo",
          "niewol"
        ],
        [
          "Nierówny dostęp do praw",
          "nierown|wolno"
        ]
      ],
      "anchor": "s4",
      "strict": null,
      "level": 5
    },
    {
      "id": "usa-open-28",
      "question": "Który skutek wojny secesyjnej uważasz za najważniejszy? Dlaczego?",
      "model": "Można uznać zniesienie niewolnictwa za najważniejsze, bo miliony ludzi odzyskały wolność. Można też wskazać zachowanie jedności kraju. Ważne jest uzasadnienie wyboru na podstawie faktów.",
      "criteria": [],
      "anchor": "s9",
      "strict": null,
      "level": 5
    }
  ],
  "wlochy-niemcy": [
    {
      "id": "recall31-wlochy-niemcy-4",
      "question": "W którym roku powstało Królestwo Włoch i kto został jego królem?",
      "model": "Królestwo Włoch powstało w 1861 r. Jego królem został Wiktor Emanuel II. Poza granicami królestwa pozostawały jeszcze Wenecja oraz Rzym z resztą Państwa Kościelnego.",
      "criteria": [
        [
          "Rok 1861",
          "\\b1861\\b"
        ],
        [
          "Wiktor Emanuel II",
          "wiktor",
          "emanuel"
        ]
      ],
      "anchor": "part-5",
      "strict": null,
      "level": 1
    },
    {
      "id": "recall31-wlochy-niemcy-10",
      "question": "Kto i kiedy został cesarzem niemieckim? Jaką funkcję pełnił Bismarck?",
      "model": "W 1871 r. we francuskim Wersalu ogłoszono powstanie Cesarstwa Niemieckiego. Cesarzem został Wilhelm I, dotychczasowy król Prus. Otto von Bismarck został kanclerzem, czyli szefem rządu cesarstwa.",
      "criteria": [
        [
          "Rok 1871",
          "\\b1871\\b"
        ],
        [
          "Wilhelm I",
          "wilhelm"
        ],
        [
          "Bismarck – kanclerz",
          "bismarck",
          "kancler|szef|premier"
        ]
      ],
      "anchor": "part-11",
      "strict": null,
      "level": 1
    },
    {
      "id": "wlochy-niemcy-open-1",
      "question": "Dlaczego w połowie XIX wieku nie istniały jeszcze zjednoczone Włochy i Niemcy?",
      "model": "Ziemie włoskie i niemieckie były podzielone na królestwa, księstwa i inne państwa. Po kongresie wiedeńskim podział nadal istniał, choć rosło poczucie wspólnoty narodowej.",
      "criteria": [
        [
          "Podział ziem",
          "podzial|podziel"
        ],
        [
          "Istnienie wielu państw",
          "panstw|krolest|ksiest"
        ]
      ],
      "anchor": "part-0",
      "strict": null,
      "level": 1
    },
    {
      "id": "wlochy-niemcy-open-2",
      "question": "Które państwo kierowało zjednoczeniem Włoch?",
      "model": "Zjednoczeniem Włoch kierowało Królestwo Sardynii, nazywane Piemontem, pod rządami Wiktora Emanuela II.",
      "criteria": [
        [
          "Piemont / Królestwo Sardynii",
          "piemont|sardyn"
        ]
      ],
      "anchor": "part-1",
      "strict": null,
      "level": 1
    },
    {
      "id": "wlochy-niemcy-open-3",
      "question": "Kim był Wiktor Emanuel II?",
      "model": "Wiktor Emanuel II był królem Sardynii, a od 1861 r. pierwszym królem zjednoczonych Włoch.",
      "criteria": [
        [
          "Król Sardynii",
          "krol"
        ],
        [
          "Król Włoch od 1861 r.",
          "1861|wloch"
        ]
      ],
      "anchor": "part-5",
      "strict": null,
      "level": 1
    },
    {
      "id": "wlochy-niemcy-open-4",
      "question": "Kim był Giuseppe Garibaldi?",
      "model": "Garibaldi był włoskim rewolucjonistą i dowódcą wyprawy tysiąca czerwonych koszul. Pomógł przyłączyć południowe ziemie włoskie.",
      "criteria": [
        [
          "Włoski dowódca i rewolucjonista",
          "dowod|rewoluc"
        ],
        [
          "Wyprawa czerwonych koszul",
          "koszul|tysiac"
        ],
        [
          "Przyłączenie południa",
          "polud|sycyl"
        ]
      ],
      "anchor": "part-4",
      "strict": null,
      "level": 1
    },
    {
      "id": "wlochy-niemcy-open-6",
      "question": "Które państwo kierowało zjednoczeniem Niemiec?",
      "model": "Zjednoczeniem Niemiec kierowały Prusy pod rządami Wilhelma I i Bismarcka.",
      "criteria": [
        [
          "Prusy",
          "prus"
        ]
      ],
      "anchor": "part-7",
      "strict": null,
      "level": 1
    },
    {
      "id": "wlochy-niemcy-open-7",
      "question": "Kim był Otto von Bismarck?",
      "model": "Bismarck był pruskim politykiem, szefem rządu od 1862 r. i głównym organizatorem zjednoczenia Niemiec. W 1871 r. został kanclerzem cesarstwa.",
      "criteria": [
        [
          "Pruski polityk",
          "prus"
        ],
        [
          "Organizator zjednoczenia",
          "zjednoc"
        ],
        [
          "Kanclerz",
          "kancler|szef|premier"
        ]
      ],
      "anchor": "part-9",
      "strict": null,
      "level": 1
    },
    {
      "id": "recall31-wlochy-niemcy-7",
      "question": "Na czym polegał Niemiecki Związek Celny i jak pomagał Prusom?",
      "model": "Utworzony w 1834 r. pod przewodnictwem Prus Związek Celny znosił cła między państwami członkowskimi. Ułatwiał handel i rozwój gospodarczy. Zacieśniał współpracę między państwami niemieckimi i wzmacniał pozycję Prus. Austria nie należała do związku.",
      "criteria": [
        [
          "Zniesienie ceł",
          "cel|cl"
        ],
        [
          "Łatwiejszy handel",
          "handel|handl|towar"
        ],
        [
          "Wzrost znaczenia Prus",
          "prus",
          "wzmac|znaczen|pozycj|przewod"
        ]
      ],
      "anchor": "part-8",
      "strict": null,
      "level": 2
    },
    {
      "id": "recall31-wlochy-niemcy-8",
      "question": "Co oznaczało hasło Bismarcka „krwią i żelazem”?",
      "model": "Bismarck uważał, że zjednoczenie Niemiec pod przewodnictwem Prus wymaga użycia siły wojskowej, a nie tylko przemówień i uchwał. Krew oznaczała walkę i ofiary, żelazo – siłę armii i uzbrojenie. W praktyce korzystał również z dyplomacji.",
      "criteria": [
        [
          "Wykorzystanie siły wojskowej",
          "wojn|arm|militar|zbrojn"
        ],
        [
          "Cel: zjednoczenie pod przewodnictwem Prus",
          "zjednoc|prus"
        ]
      ],
      "anchor": "part-9",
      "strict": null,
      "level": 2
    },
    {
      "id": "wlochy-niemcy-open-9",
      "question": "Co oznacza słowo „plebiscyt”?",
      "model": "Plebiscyt to głosowanie mieszkańców w ważnej sprawie, np. o przynależności terytorium do państwa.",
      "criteria": [
        [
          "Głosowanie mieszkańców",
          "glos"
        ],
        [
          "Ważna sprawa publiczna",
          "przynalezn|terytor|spraw"
        ]
      ],
      "anchor": "part-4",
      "strict": null,
      "level": 2
    },
    {
      "id": "wlochy-niemcy-open-12",
      "question": "Dlaczego Bismarcka nazywano Żelaznym Kanclerzem?",
      "model": "Bismarcka nazywano Żelaznym Kanclerzem ze względu na stanowczość i bezkompromisową politykę, w której wykorzystywał także siłę wojskową.",
      "criteria": [
        [
          "Stanowczość",
          "stanow|nieustep|bezkomprom|tward"
        ],
        [
          "Polityka wykorzystująca siłę",
          "wojn|arm|polity"
        ]
      ],
      "anchor": "part-9",
      "strict": null,
      "level": 2
    },
    {
      "id": "wlochy-niemcy-open-13",
      "question": "Co oznacza autonomia?",
      "model": "Autonomia oznacza samodzielność w części własnych spraw bez całkowitego odłączenia od większego państwa.",
      "criteria": [
        [
          "Samodzielność",
          "samodziel"
        ],
        [
          "Własne sprawy w większym państwie",
          "panstw|spraw"
        ]
      ],
      "anchor": "part-12",
      "strict": null,
      "level": 2
    },
    {
      "id": "recall31-wlochy-niemcy-1",
      "question": "Dlaczego Włosi i Niemcy chcieli zjednoczenia swoich ziem?",
      "model": "W połowie XIX w. ziemie włoskie i niemieckie były podzielone na wiele państw. Rosła świadomość narodowa, czyli poczucie wspólnego języka, kultury i historii. Zwolennicy zjednoczenia chcieli jednego państwa, większej siły politycznej i łatwiejszej współpracy gospodarczej. Nie wszyscy popierali taki sam sposób jednoczenia.",
      "criteria": [
        [
          "Podział na państwa",
          "podziel|podzial|wiele|rozbici"
        ],
        [
          "Wspólnota narodowa",
          "narod|kultur|jezyk|ojczyzn"
        ],
        [
          "Cel polityczny lub gospodarczy",
          "panstw|sil|handel|gospodar"
        ]
      ],
      "anchor": "part-0",
      "strict": null,
      "level": 3
    },
    {
      "id": "recall31-wlochy-niemcy-2",
      "question": "Dlaczego Piemont zawarł sojusz z Francją?",
      "model": "Austria kontrolowała część ziem włoskich, w tym Lombardię i Wenecję. Piemont nie był dość silny, by samodzielnie pokonać Austrię. Dzięki pomocy Francji zwyciężył w wojnie w 1859 r. i uzyskał Lombardię. Francja otrzymała później Sabaudię i Niceę.",
      "criteria": [
        [
          "Austria jako przeszkoda",
          "austr"
        ],
        [
          "Piemont potrzebował pomocy",
          "pomoc|wspar|slab|sojusz"
        ],
        [
          "Uzyskanie Lombardii",
          "lombard"
        ]
      ],
      "anchor": "part-2",
      "strict": null,
      "level": 3
    },
    {
      "id": "recall31-wlochy-niemcy-3",
      "question": "Na czym polegała wyprawa tysiąca czerwonych koszul i co przyniosła Włochom?",
      "model": "W 1860 r. Giuseppe Garibaldi z grupą ponad tysiąca ochotników wyruszył na Sycylię. Ochotnicy pokonali wojska Królestwa Obojga Sycylii, a następnie dotarli do Neapolu. Po plebiscytach południowe ziemie przyłączono do państwa Wiktora Emanuela II.",
      "criteria": [
        [
          "Garibaldi i ochotnicy",
          "garibald",
          "ochot|tysiac|czerwon"
        ],
        [
          "Sycylia i Neapol",
          "sycyl",
          "neapol"
        ],
        [
          "Przyłączenie południowych ziem",
          "przylacz|zjednoc|wciel"
        ]
      ],
      "anchor": "part-4",
      "strict": null,
      "level": 3
    },
    {
      "id": "recall31-wlochy-niemcy-5",
      "question": "W jaki sposób Włochy uzyskały Wenecję i Rzym?",
      "model": "W 1866 r. Włochy wsparły Prusy w wojnie z Austrią, a po klęsce Austrii uzyskały Wenecję. W 1870 r. Francja wycofała oddziały chroniące Rzym z powodu wojny z Prusami. Włosi zajęli Rzym, który w 1871 r. został stolicą.",
      "criteria": [
        [
          "Wenecja w 1866 r.",
          "wenec",
          "1866|austr"
        ],
        [
          "Rzym w 1870 r.",
          "rzym",
          "1870|franc"
        ],
        [
          "Związek z wojnami Prus",
          "prus|wojn"
        ]
      ],
      "anchor": "part-6",
      "strict": null,
      "level": 3
    },
    {
      "id": "recall31-wlochy-niemcy-6",
      "question": "W jakim celu powstał Czerwony Krzyż, dlaczego i kto przyczynił się do jego powstania?",
      "model": "Henri Dunant zobaczył cierpienie rannych po bitwie pod Solferino w 1859 r. Zorganizował pomoc niezależnie od strony konfliktu. Jego działania doprowadziły w 1863 r. do powstania organizacji, która pomaga osobom poszkodowanym przez wojny.",
      "criteria": [
        [
          "Henri Dunant",
          "dunant"
        ],
        [
          "Ranni po bitwie pod Solferino",
          "solferin|rann"
        ],
        [
          "Pomoc ofiarom wojen",
          "pomoc|ratow|opieka"
        ]
      ],
      "anchor": "part-3",
      "strict": null,
      "level": 3
    },
    {
      "id": "recall31-wlochy-niemcy-9",
      "question": "Jakie trzy wojny doprowadziły do zjednoczenia Niemiec? Podaj kolejność, daty i najważniejsze skutki.",
      "model": "W 1864 r. Prusy wraz z Austrią pokonały Danię i odebrały jej Szlezwik oraz Holsztyn. W 1866 r. Prusy pokonały Austrię pod Sadową; Austria utraciła wpływy w państwach niemieckich, a w 1867 r. powstał Związek Północnoniemiecki. W latach 1870–1871 Prusy i ich sojusznicy pokonali Francję. Państwa południowoniemieckie przystąpiły do cesarstwa, ogłoszonego w 1871 r. Niemcy uzyskały Alzację i część Lotaryngii.",
      "criteria": [
        [
          "Dania (1864) i księstwa",
          "dani",
          "1864|szlezw|holsztyn"
        ],
        [
          "Austria (1866) i przejęcie przywództwa",
          "austr",
          "1866|przywod|sadow|polnocnoniemieck"
        ],
        [
          "Francja (1870–1871) i powstanie cesarstwa",
          "franc",
          "1870|1871|cesarstw|zjednoc"
        ]
      ],
      "anchor": "part-10",
      "strict": null,
      "level": 3
    },
    {
      "id": "recall31-wlochy-niemcy-11",
      "question": "Dlaczego powstały Austro-Węgry i jakie sprawy były wspólne dla Austrii i Węgier?",
      "model": "Po klęsce Austrii w wojnie z Prusami w 1866 r. nasiliły się dążenia Węgrów do samodzielności. W 1867 r. zawarto porozumienie i powstała monarchia austro-węgierska. Austria i Węgry miały własne rządy i parlamenty, ale wspólnego władcę, armię, politykę zagraniczną oraz finansowanie wspólnych spraw.",
      "criteria": [
        [
          "Klęska Austrii i dążenie Węgrów do samodzielności",
          "austr",
          "wegr|prus|samodziel"
        ],
        [
          "Rok 1867",
          "\\b1867\\b"
        ],
        [
          "Wspólne sprawy",
          "arm|wojsk|wladc|zagranicz|finans"
        ]
      ],
      "anchor": "part-12",
      "strict": null,
      "level": 3
    },
    {
      "id": "wlochy-niemcy-open-17",
      "question": "Dlaczego Włochy nie mogły od razu przyłączyć Rzymu?",
      "model": "Rzym był częścią Państwa Kościelnego, chronionego przez wojska francuskie. Włochy wykorzystały ich wycofanie w 1870 r.",
      "criteria": [
        [
          "Państwo Kościelne",
          "papiez|kosciel"
        ],
        [
          "Ochrona przez Francję",
          "franc"
        ],
        [
          "Rok 1870",
          "1870"
        ]
      ],
      "anchor": "part-6",
      "strict": null,
      "level": 3
    },
    {
      "id": "wlochy-niemcy-open-18",
      "question": "Dlaczego Austria i Prusy rywalizowały ze sobą?",
      "model": "Prusy i Austria chciały przewodzić państwom niemieckim. Rosnąca siła gospodarcza i wojskowa Prus zagrażała dotychczasowej pozycji Austrii.",
      "criteria": [
        [
          "Rywalizacja o przywództwo",
          "przywod|przewod|wplyw"
        ],
        [
          "Prusy",
          "prus"
        ],
        [
          "Austria",
          "austri"
        ]
      ],
      "anchor": "part-7",
      "strict": null,
      "level": 3
    },
    {
      "id": "wlochy-niemcy-open-20",
      "question": "Dlaczego pokonanie Austrii było ważne dla Bismarcka?",
      "model": "Zwycięstwo usunęło Austrię z rywalizacji o przywództwo w Niemczech. Prusy utworzyły Związek Północnoniemiecki w 1867 r.",
      "criteria": [
        [
          "Pokonanie Austrii",
          "austri"
        ],
        [
          "Przejęcie przywództwa",
          "przywod|przewod"
        ],
        [
          "Związek Północnoniemiecki",
          "polnocnoniemieck"
        ]
      ],
      "anchor": "part-10",
      "strict": null,
      "level": 3
    },
    {
      "id": "wlochy-niemcy-open-23",
      "question": "Prześledź trasę wyprawy Garibaldiego: od północnych Włoch przez Sycylię do Neapolu.",
      "model": "Garibaldi wyruszył z okolic Genui, dotarł drogą morską na Sycylię (Marsala), a następnie przeszedł do południowych Włoch i Neapolu.",
      "criteria": [
        [
          "Okolice Genui",
          "genu"
        ],
        [
          "Sycylia / Marsala",
          "sycyl|marsal"
        ],
        [
          "Neapol",
          "neapol"
        ]
      ],
      "anchor": "part-4",
      "strict": null,
      "level": 4
    },
    {
      "id": "wlochy-niemcy-open-24",
      "question": "Wskaż Wenecję i Rzym. Dlaczego w 1861 roku nie należały jeszcze do Królestwa Włoch?",
      "model": "Wenecja pozostawała pod władzą Austrii, a Rzym należał do Państwa Kościelnego chronionego przez Francję.",
      "criteria": [
        [
          "Wenecja pod władzą Austrii",
          "wenec|austri"
        ],
        [
          "Rzym i Państwo Kościelne",
          "rzym|kosciel|papiez"
        ],
        [
          "Ochrona francuska",
          "franc"
        ]
      ],
      "anchor": "part-6",
      "strict": null,
      "level": 4
    },
    {
      "id": "wlochy-niemcy-open-25",
      "question": "Wymień kilka państw, które oprócz Prus weszły w skład Cesarstwa Niemieckiego.",
      "model": "Do cesarstwa weszły np. Bawaria, Saksonia, Wirtembergia i Badenia. Inne poprawne przykłady również są możliwe.",
      "criteria": [
        [
          "Przykłady państw niemieckich",
          "bawari|sakson|wirtem|baden"
        ]
      ],
      "anchor": "part-11",
      "strict": null,
      "level": 4
    },
    {
      "id": "wlochy-niemcy-open-26",
      "question": "Porównaj obszar Związku Północnoniemieckiego z obszarem Cesarstwa Niemieckiego.",
      "model": "Cesarstwo było większe: do Związku Północnoniemieckiego dołączyły państwa południowoniemieckie, m.in. Bawaria i Wirtembergia.",
      "criteria": [
        [
          "Większe terytorium cesarstwa",
          "wieksz"
        ],
        [
          "Dołączenie państw południowych",
          "polud|bawari|wirtem"
        ]
      ],
      "anchor": "part-11",
      "strict": null,
      "level": 4
    },
    {
      "id": "wlochy-niemcy-open-27",
      "question": "Jak Wilhelm I uzasadniał swoją decyzję o zostaniu cesarzem?",
      "model": "Wilhelm I powoływał się na wezwanie niemieckich książąt i wolnych miast oraz obowiązek wobec wspólnej ojczyzny.",
      "criteria": [
        [
          "Wezwanie książąt i miast",
          "ksiazat|ksiaze|miast"
        ],
        [
          "Obowiązek wobec ojczyzny",
          "obowiazek|ojczyzn"
        ]
      ],
      "anchor": "part-11",
      "strict": null,
      "level": 4
    },
    {
      "id": "wlochy-niemcy-open-28",
      "question": "Dlaczego przez ponad 60 lat nie było cesarza niemieckiego?",
      "model": "W 1806 r. rozwiązano Święte Cesarstwo Rzymskie pod naciskiem Napoleona. Niemcy pozostały podzielone; Związek Niemiecki nie miał cesarza.",
      "criteria": [
        [
          "Rok 1806",
          "1806"
        ],
        [
          "Napoleon",
          "napoleon"
        ],
        [
          "Rozwiązanie cesarstwa i podział Niemiec",
          "cesarstw|zwiazek"
        ]
      ],
      "anchor": "part-7",
      "strict": null,
      "level": 4
    },
    {
      "id": "recall31-wlochy-niemcy-12",
      "question": "Jakie były najważniejsze podobieństwa i różnice pomiędzy zjednoczeniem Włoch i Niemiec?",
      "model": "Obydwoma procesami kierowały silniejsze państwa: Piemont we Włoszech i Prusy w Niemczech. W obu wykorzystywano wojny i sojusze, a Austria była przeciwnikiem. We Włoszech ważne były powstania, ochotnicy Garibaldiego i plebiscyty. W Niemczech główną rolę odegrały polityka Bismarcka, armia pruska oraz współpraca gospodarcza.",
      "criteria": [
        [
          "Państwa kierujące procesem",
          "piemont|sardyn",
          "prus"
        ],
        [
          "Podobieństwa: wojny lub Austria",
          "wojn|sojusz|austr"
        ],
        [
          "Różnice: działania Garibaldiego i Bismarcka",
          "garibald|ochot|plebiscyt",
          "bismarck|celn|arm"
        ]
      ],
      "anchor": "part-14",
      "strict": null,
      "level": 5
    },
    {
      "id": "wlochy-niemcy-open-30",
      "question": "Dlaczego rozwój handlu i przemysłu ułatwiał Prusom zjednoczenie Niemiec?",
      "model": "Handel bez wewnętrznych ceł łączył gospodarki państw niemieckich. Przemysł wzmacniał możliwości finansowania i zaopatrywania armii Prus.",
      "criteria": [
        [
          "Handel bez ceł",
          "handel|cl"
        ],
        [
          "Rozwój przemysłu",
          "przemys|fabr"
        ],
        [
          "Zaopatrzenie armii",
          "arm|wojsk"
        ]
      ],
      "anchor": "part-8",
      "strict": null,
      "level": 5
    },
    {
      "id": "wlochy-niemcy-open-31",
      "question": "Czy silna armia wystarczyłaby Bismarckowi do zjednoczenia Niemiec bez umiejętności prowadzenia dyplomacji? Uzasadnij.",
      "model": "Sama armia nie wystarczała. Bismarck potrzebował sojuszy, izolowania przeciwników i poparcia innych państw niemieckich. Uzasadnienie może być sformułowane inaczej.",
      "criteria": [
        [
          "Dyplomacja i sojusze",
          "dyplomac|sojusz"
        ],
        [
          "Poparcie lub izolowanie przeciwników",
          "popar|izol|porozum"
        ]
      ],
      "anchor": "part-9",
      "strict": null,
      "level": 5
    },
    {
      "id": "wlochy-niemcy-open-32",
      "question": "Dlaczego wojna pomiędzy dwoma państwami może przynieść korzyści trzeciemu państwu? Podaj przykład z lekcji.",
      "model": "Wojna osłabia państwa i zmienia ich możliwości działania. Na przykład konflikt Prus z Francją pozwolił Włochom zająć Rzym po wycofaniu francuskich wojsk.",
      "criteria": [
        [
          "Osłabienie państwa / wycofanie sił",
          "oslab|wycof"
        ],
        [
          "Korzyść Włoch",
          "wloch"
        ],
        [
          "Przykład Wenecji lub Rzymu",
          "wenec|rzym"
        ]
      ],
      "anchor": "part-13",
      "strict": null,
      "level": 5
    },
    {
      "id": "wlochy-niemcy-open-33",
      "question": "Która z poznanych postaci historycznych najbardziej Cię zainteresowała i dlaczego?",
      "model": "Każda uzasadniona odpowiedź jest możliwa. Na przykład Garibaldi może zainteresować odwagą i udziałem ochotników w zjednoczeniu Włoch. Podaj postać, jej dokonanie i własne uzasadnienie.",
      "criteria": [],
      "anchor": "part-15",
      "strict": null,
      "level": 5
    }
  ],
  "kolonializm": [
    {
      "id": "kolonializm-open-3",
      "question": "Które kontynenty kolonizowano w XIX w.?",
      "model": "W XIX wieku ekspansja kolonialna koncentrowała się przede wszystkim na Afryce i Azji.",
      "criteria": [
        [
          "Afryka",
          "afryk"
        ],
        [
          "Azja",
          "azj"
        ]
      ],
      "anchor": "part-0",
      "strict": null,
      "level": 1
    },
    {
      "id": "kolonializm-open-5",
      "question": "Które państwo stworzyło największe imperium?",
      "model": "Największe imperium kolonialne stworzyła Wielka Brytania.",
      "criteria": [
        [
          "Wielka Brytania",
          "brytan|angli"
        ]
      ],
      "anchor": "part-4",
      "strict": null,
      "level": 1
    },
    {
      "id": "kolonializm-open-6",
      "question": "Kim była królowa Wiktoria?",
      "model": "Wiktoria była królową Wielkiej Brytanii w latach 1837–1901 i symbolem potęgi brytyjskiego imperium.",
      "criteria": [
        [
          "Królowa",
          "krolow"
        ],
        [
          "Wielka Brytania",
          "brytan|angli"
        ],
        [
          "Symbol imperium",
          "imper"
        ]
      ],
      "anchor": "part-4",
      "strict": null,
      "level": 1
    },
    {
      "id": "recall31-kolonializm-1",
      "question": "Czym był kolonializm? Wyjaśnij również, czym są kolonia i metropolia.",
      "model": "Kolonializm to polityka podporządkowywania obcych ziem i ich mieszkańców w celu zdobycia zasobów, zysków i wpływów. Kolonia to podporządkowane terytorium, a metropolia to państwo, które nim włada. Mieszkańcy kolonii często tracili możliwość decydowania o własnych sprawach.",
      "criteria": [
        [
          "Podporządkowanie obcych ziem",
          "podporzadk|podb|zajm|kontrol"
        ],
        [
          "Wykorzystywanie zasobów lub wpływy",
          "surow|zasob|zysk|wplyw"
        ],
        [
          "Wyjaśnienie pojęcia metropolii",
          "metropol|panstw"
        ]
      ],
      "anchor": "part-0",
      "strict": null,
      "level": 2
    },
    {
      "id": "kolonializm-open-8",
      "question": "Co to rynek zbytu?",
      "model": "Rynek zbytu to miejsce lub grupa odbiorców, którym przedsiębiorcy sprzedają swoje towary.",
      "criteria": [
        [
          "Sprzedaż",
          "sprzed"
        ],
        [
          "Towary i odbiorcy",
          "towar|produkt|odbior"
        ]
      ],
      "anchor": "part-1",
      "strict": null,
      "level": 2
    },
    {
      "id": "kolonializm-open-9",
      "question": "Czym była kompania handlowa?",
      "model": "Kompania handlowa była organizacją kupców prowadzących handel międzynarodowy. Niektóre kompanie posiadały własne wojska i zarządzały terytoriami.",
      "criteria": [
        [
          "Organizacja kupców i handel",
          "kup|handel|handl"
        ],
        [
          "Wojsko, flota lub zarządzanie ziemiami",
          "wojsk|flot|terytor"
        ]
      ],
      "anchor": "part-2",
      "strict": null,
      "level": 2
    },
    {
      "id": "kolonializm-open-10",
      "question": "Co oznacza strefa wpływów?",
      "model": "Strefa wpływów to obszar, gdzie obce mocarstwo ma szczególne wpływy polityczne lub gospodarcze, nawet bez formalnego przejęcia całego państwa.",
      "criteria": [
        [
          "Obce wpływy",
          "wplyw"
        ],
        [
          "Polityka lub gospodarka",
          "gospodar|polity"
        ],
        [
          "Określony obszar",
          "obszar|terytor"
        ]
      ],
      "anchor": "part-3",
      "strict": null,
      "level": 2
    },
    {
      "id": "kolonializm-open-11",
      "question": "Kim byli sipajowie?",
      "model": "Sipajowie byli miejscowymi żołnierzami w Indiach służącymi w armii brytyjskiej. W 1857 r. wybuchło ich powstanie.",
      "criteria": [
        [
          "Żołnierze",
          "zolnier"
        ],
        [
          "Indie",
          "indi"
        ],
        [
          "Służba brytyjska",
          "brytan|angli"
        ]
      ],
      "anchor": "part-5",
      "strict": null,
      "level": 2
    },
    {
      "id": "recall31-kolonializm-2",
      "question": "Dlaczego mocarstwa zdobywały kolonie w XIX wieku?",
      "model": "Rozwijający się przemysł potrzebował surowców i nowych rynków zbytu. Mocarstwa chciały zwiększać zyski, zdobywać tanią siłę roboczą i kontrolować ważne porty oraz szlaki handlowe. Rywalizowały też o prestiż i wpływy. Podboje uzasadniano przekonaniem o wyższości Europejczyków.",
      "criteria": [
        [
          "Surowce i rynki zbytu",
          "surow|zasob",
          "rynk|zbyt|klient"
        ],
        [
          "Zyski lub tania praca",
          "zysk|tani|zarob"
        ],
        [
          "Szlaki, wpływy lub rywalizacja",
          "szlak|port|wplyw|rywal|prestiz"
        ]
      ],
      "anchor": "part-1",
      "strict": null,
      "level": 3
    },
    {
      "id": "recall31-kolonializm-3",
      "question": "Jak przebiegała kolonizacja Afryki i które mocarstwa zdobyły największe obszary?",
      "model": "Początkowo Europejczycy zakładali osady handlowe i porty na wybrzeżach. W XIX w. coraz częściej zajmowali wnętrze kontynentu dzięki przewadze technicznej, wojskowej i rozwojowi medycyny. Największe obszary opanowały Wielka Brytania i Francja. Na początku XX w. niezależność zachowały przede wszystkim Liberia i Etiopia.",
      "criteria": [
        [
          "Od wybrzeży do wnętrza kontynentu",
          "wybrzez|port",
          "gleb|wnetrz|srodk"
        ],
        [
          "Przewaga techniczna lub militarna",
          "techn|militar|wojsk|medyc"
        ],
        [
          "Wielka Brytania i Francja",
          "brytan|angli",
          "franc"
        ]
      ],
      "anchor": "part-2",
      "strict": null,
      "level": 3
    },
    {
      "id": "recall31-kolonializm-4",
      "question": "Jak różniła się sytuacja Indii, Chin i Japonii w XIX wieku?",
      "model": "Indie zostały stopniowo podporządkowane Wielkiej Brytanii, najpierw przez Kompanię Wschodnioindyjską, a od 1858 r. bezpośrednio przez państwo brytyjskie. Chiny zachowały własne państwo, lecz mocarstwa narzucały im nierówne warunki i strefy wpływów. Japonia po wymuszonym otwarciu na handel modernizowała gospodarkę i armię, zachowała niezależność i sama rozpoczęła ekspansję.",
      "criteria": [
        [
          "Indie pod władzą brytyjską",
          "indi",
          "brytan|angli|kompan"
        ],
        [
          "Chiny – strefy wpływów",
          "chin",
          "wplyw|stref|niezalez|nierown"
        ],
        [
          "Japonia – modernizacja i niezależność",
          "japon",
          "modern|unowoczes|niezalez"
        ]
      ],
      "anchor": "part-3",
      "strict": null,
      "level": 3
    },
    {
      "id": "recall31-kolonializm-6",
      "question": "Dlaczego ludność kolonizowanych ziem buntowała się przeciwko mocarstwom? Podaj przykłady.",
      "model": "Mieszkańcy sprzeciwiali się utracie samodzielności, wykorzystywaniu gospodarczemu i narzucaniu obcych rządów. Przykładami były powstanie sipajów w Indiach w 1857 r., powstanie Mahdiego w Sudanie od 1881 r. i powstanie bokserów w Chinach na przełomie XIX i XX w. W Sudanie ruch Mahdiego przejściowo utworzył własne państwo.",
      "criteria": [
        [
          "Utrata wolności lub wyzysk",
          "samodziel|niezalez|wolnos|wyzysk|eksploat|obc"
        ],
        [
          "Powstanie sipajów",
          "sipaj"
        ],
        [
          "Powstanie Mahdiego",
          "mahd"
        ],
        [
          "Powstanie bokserów",
          "bokser"
        ]
      ],
      "anchor": "part-5",
      "strict": null,
      "level": 3
    },
    {
      "id": "recall31-kolonializm-7",
      "question": "Jakie skutki kolonializmu można dostrzec i dlaczego inwestycje nie usprawiedliwiają podbojów?",
      "model": "W koloniach budowano kolej, porty, kopalnie i szkoły, wprowadzano niektóre rozwiązania medyczne. Inwestycje służyły często wywożeniu surowców i zyskom metropolii. Kolonializm przynosił także utratę niezależności, wyzysk, przemoc, niszczenie środowiska oraz kultury. Korzyści z infrastruktury nie usprawiedliwiają krzywd ani odebrania wolności. Kolej mogła pomagać części mieszkańców, ale korzyści nie były równo rozdzielane.",
      "criteria": [
        [
          "Przykłady inwestycji",
          "kolej|port|szkol|medyc|kopal"
        ],
        [
          "Krzywdy i utrata samodzielności",
          "wyzysk|przemoc|niezalez|wolnos|niszcz|eksploat"
        ],
        [
          "Rozróżnienie inwestycji od usprawiedliwienia podboju",
          "usprawiedliw|krzywd|koszt|zysk|metropol"
        ]
      ],
      "anchor": "part-6",
      "strict": null,
      "level": 3
    },
    {
      "id": "kolonializm-open-12",
      "question": "Jak rewolucja przemysłowa przyczyniła się do ekspansji?",
      "model": "Fabryki potrzebowały surowców i odbiorców produktów. Rozwój transportu oraz techniki ułatwiał mocarstwom podboje i handel.",
      "criteria": [
        [
          "Surowce dla fabryk",
          "surow"
        ],
        [
          "Rynki zbytu",
          "rynk|zbyt|odbior"
        ],
        [
          "Transport i technika",
          "transport|technik"
        ]
      ],
      "anchor": "part-1",
      "strict": null,
      "level": 3
    },
    {
      "id": "kolonializm-open-13",
      "question": "Dlaczego Europejczycy zaczęli zajmować wnętrze Afryki?",
      "model": "Europejczycy mieli przewagę techniczną i militarną, a postępy medycyny (m.in. stosowanie chininy przeciw malarii) ułatwiały wyprawy w głąb kontynentu. Szukali surowców i ziem.",
      "criteria": [
        [
          "Przewaga techniczna i wojskowa",
          "technik|wojsk|milit"
        ],
        [
          "Chinina / malaria / medycyna",
          "chinin|malar|medyc"
        ],
        [
          "Poszukiwanie surowców i ziem",
          "surow|ziem"
        ]
      ],
      "anchor": "part-2",
      "strict": null,
      "level": 3
    },
    {
      "id": "kolonializm-open-15",
      "question": "Dlaczego doszło do wojen opiumowych?",
      "model": "Brytyjczycy sprzedawali opium w Chinach. Chińskie władze próbowały powstrzymać szkodliwy handel i skonfiskowały opium; konflikt doprowadził do wojen.",
      "criteria": [
        [
          "Opium",
          "opium"
        ],
        [
          "Handel opium",
          "handel|sprzed"
        ],
        [
          "Próba powstrzymania handlu",
          "zakaz|skonfisk|powstrzym"
        ]
      ],
      "anchor": "part-5",
      "strict": null,
      "level": 3
    },
    {
      "id": "recall31-kolonializm-5",
      "question": "Dlaczego Wielką Brytanię nazywano imperium, nad którym nigdy nie zachodzi słońce? Podaj przykłady posiadłości.",
      "model": "Wielka Brytania miała posiadłości w różnych częściach świata, dlatego w jakiejś części imperium zawsze trwał dzień. Przykładami były Indie, Kanada, Australia oraz posiadłości w Afryce. Egipt znalazł się pod brytyjską okupacją od 1882 r.; Kanał Sueski miał wielkie znaczenie dla drogi do Indii. Rozległość imperium oznaczała położenie w wielu strefach czasowych.",
      "criteria": [
        [
          "Posiadłości na różnych kontynentach",
          "kontynent|swiat|rozleg|roznych"
        ],
        [
          "Przykłady posiadłości",
          "indi|kanad|australi|egipt|afryk"
        ],
        [
          "Znaczenie powiedzenia",
          "slonc|dzien|noc|czas"
        ]
      ],
      "anchor": "part-4",
      "strict": null,
      "level": 4
    },
    {
      "id": "recall31-kolonializm-8",
      "question": "Czym różniła się kolonizacja Afryki od kolonialnej polityki w Azji?",
      "model": "W Afryce pod koniec XIX w. mocarstwa przejęły bezpośrednią kontrolę nad większością kontynentu. W Azji wiele istniejących państw stawiało opór, a formy podporządkowania były różne. Indie były pod władzą brytyjską, Chiny zachowały formalną państwowość przy silnych obcych wpływach, a Japonia zachowała niezależność dzięki modernizacji. W obu regionach dochodziło do przemocy i oporu.",
      "criteria": [
        [
          "Podbój większości Afryki",
          "afryk",
          "podb|kolon|podzial|kontrol"
        ],
        [
          "Różne formy podporządkowania w Azji",
          "azj|chin|indi|japon",
          "wplyw|kolon|niezalez|panstw"
        ],
        [
          "Opór lub zachowanie państwowości",
          "opor|niezalez|samodziel|modern"
        ]
      ],
      "anchor": "part-7",
      "strict": null,
      "level": 4
    },
    {
      "id": "recall31-kolonializm-9",
      "question": "Do czego John Ruskin zachęcał młodzież angielską i dlaczego jego tekst nie jest neutralny?",
      "model": "Ruskin zachęcał młodych Anglików do osiedlania się w koloniach, zdobywania ziem i umacniania potęgi kraju na lądzie i morzu. Uważał, że koloniści mają być wierni Anglii. Był zwolennikiem ekspansji, przedstawiał interesy swojego państwa, a nie punkt widzenia ludności kolonizowanej.",
      "criteria": [
        [
          "Zdobywanie i zasiedlanie kolonii",
          "kolon|osiedl|zasiedl|ziem"
        ],
        [
          "Umacnianie potęgi Anglii i lojalność",
          "poteg|wiernos|lojal|angli|brytan"
        ],
        [
          "Perspektywa zwolennika kolonializmu",
          "zwolenn|interes|stronn|nieutral|neutral|perspektyw"
        ]
      ],
      "anchor": "part-8",
      "strict": null,
      "level": 4
    },
    {
      "id": "kolonializm-open-18",
      "question": "Wskaż skolonizowane tereny na mapie.",
      "model": "Na mapie można wskazać znaczną część Afryki, Indie, obszary Azji Południowo-Wschodniej i Australię. Przykłady powinny odpowiadać legendzie mapy.",
      "criteria": [
        [
          "Przykład z Afryki",
          "afryk"
        ],
        [
          "Przykład z Azji lub Australii",
          "indi|azj|austral"
        ]
      ],
      "anchor": "part-7",
      "strict": null,
      "level": 4
    },
    {
      "id": "kolonializm-open-19",
      "question": "Jak kanały zmieniały szlaki morskie?",
      "model": "Kanał Sueski skracał drogę z Europy do Azji bez opływania Afryki. Kanał Panamski, otwarty w 1914 r., połączył Atlantyk i Pacyfik, skracając trasę wokół Ameryki Południowej.",
      "criteria": [
        [
          "Kanał Sueski",
          "sues"
        ],
        [
          "Skrócenie drogi",
          "skrac"
        ],
        [
          "Europa i Azja bez opływania Afryki",
          "afryk|azj"
        ],
        [
          "Kanał Panamski",
          "panam"
        ]
      ],
      "anchor": "part-4",
      "strict": null,
      "level": 4
    },
    {
      "id": "kolonializm-open-21",
      "question": "Dlaczego Ruskin zwrócił się do młodzieży?",
      "model": "Ruskin zwracał się do młodzieży, ponieważ widział w niej przyszłych obywateli i kolonistów, którzy mieli rozwijać potęgę Anglii. Był zwolennikiem ekspansji.",
      "criteria": [
        [
          "Młodzież jako przyszli koloniści",
          "mlod|przysz"
        ],
        [
          "Kolonie",
          "kolon"
        ],
        [
          "Potęga Anglii",
          "poteg|angli"
        ]
      ],
      "anchor": "part-8",
      "strict": null,
      "level": 4
    },
    {
      "id": "kolonializm-open-24",
      "question": "Dlaczego Japonia uniknęła podporządkowania?",
      "model": "Japonia po wymuszonym otwarciu na handel z zagranicą szybko modernizowała gospodarkę i armię, dzięki czemu wzmocniła swoją pozycję i uniknęła podporządkowania.",
      "criteria": [
        [
          "Modernizacja",
          "modern"
        ],
        [
          "Gospodarka",
          "gospodar"
        ],
        [
          "Armia",
          "arm|wojsk"
        ]
      ],
      "anchor": "part-3",
      "strict": null,
      "level": 5
    },
    {
      "id": "kolonializm-open-25",
      "question": "Porównaj podbój ziem Indian w USA z kolonizacją Afryki.",
      "model": "W obu przypadkach silniejsi przybysze zajmowali ziemie i ograniczali samodzielność miejscowej ludności. W USA szczególną rolę miało osadnictwo, a w Afryce także rywalizacja europejskich mocarstw o zasoby.",
      "criteria": [
        [
          "Zajmowanie ziem",
          "ziem"
        ],
        [
          "Przemoc i utrata samodzielności",
          "przemoc|podporzad|utrac"
        ],
        [
          "Różnica motywów / form podboju",
          "osad|surow|mocarstw"
        ]
      ],
      "anchor": "part-7",
      "strict": null,
      "level": 5
    },
    {
      "id": "kolonializm-open-26",
      "question": "Jak mogliby opisać kolonializm mieszkańcy kolonii, a jak kupcy z metropolii?",
      "model": "Kupcy z metropolii mogli podkreślać zyski i handel, a mieszkańcy kolonii utratę wolności, ziemi i wyzysk. Warto rozróżnić interesy grup i pamiętać, że doświadczenia ludzi były różne.",
      "criteria": [
        [
          "Interesy kupców i zyski",
          "kup|zysk|handel"
        ],
        [
          "Perspektywa mieszkańców kolonii",
          "wolno|wyzysk|ziem"
        ]
      ],
      "anchor": "part-6",
      "strict": null,
      "level": 5
    }
  ]
}, ALIASES={
  "usa-open-1": "recall31-usa-1",
  "usa-open-3": "recall31-usa-3",
  "usa-open-4": "recall31-usa-6",
  "usa-open-5": "recall31-usa-8",
  "usa-open-6": "recall31-usa-10",
  "usa-open-8": "recall31-usa-5",
  "usa-open-9": "recall31-usa-7",
  "usa-open-16": "recall31-usa-10",
  "wlochy-niemcy-open-5": "recall31-wlochy-niemcy-4",
  "wlochy-niemcy-open-8": "recall31-wlochy-niemcy-10",
  "wlochy-niemcy-open-10": "recall31-wlochy-niemcy-7",
  "wlochy-niemcy-open-11": "recall31-wlochy-niemcy-8",
  "wlochy-niemcy-open-14": "recall31-wlochy-niemcy-6",
  "wlochy-niemcy-open-15": "recall31-wlochy-niemcy-2",
  "wlochy-niemcy-open-16": "recall31-wlochy-niemcy-3",
  "wlochy-niemcy-open-19": "recall31-wlochy-niemcy-9",
  "wlochy-niemcy-open-21": "recall31-wlochy-niemcy-11",
  "wlochy-niemcy-open-22": "recall31-wlochy-niemcy-5",
  "wlochy-niemcy-open-29": "recall31-wlochy-niemcy-12",
  "kolonializm-open-1": "recall31-kolonializm-1",
  "kolonializm-open-2": "recall31-kolonializm-2",
  "kolonializm-open-4": "recall31-kolonializm-3",
  "kolonializm-open-7": "recall31-kolonializm-1",
  "kolonializm-open-14": "recall31-kolonializm-4",
  "kolonializm-open-16": "recall31-kolonializm-7",
  "kolonializm-open-17": "recall31-kolonializm-6",
  "kolonializm-open-20": "recall31-kolonializm-5",
  "kolonializm-open-22": "recall31-kolonializm-9",
  "kolonializm-open-23": "recall31-kolonializm-7"
};
const KEY='historia-adaptive-v2';
const LOCAL_VERSION='4.0-local';
const verdicts={exact:'Zgodna z kluczem ścisłym',error:'Rozpoznano możliwy błąd',partial:'Do utrwalenia',uncertain:'Porównaj z wyjaśnieniem',remember:'Nie pamiętam – do powtórki'};
function dueReview(r){return !!(r.reviewRequested||r.notRemembered||(r.localAssessment?r.localAssessment.verdict!=='exact':r.exact!==true));}
const box=document.querySelector('.learn')?.closest('section');
const section=document.querySelector('.open-item')?.closest('section');
const lesson=({'s13':'usa','part-18':'wlochy-niemcy','part-11':'kolonializm'})[box?.id];
const questions=DATA[lesson];
if(!box||!section||!questions)return;
const el=(tag,txt='',cls='')=>{const n=document.createElement(tag);n.textContent=txt;if(cls)n.className=cls;return n};
const button=(txt,fn)=>{const b=el('button',txt);b.type='button';b.addEventListener('click',fn);return b};
const norm=s=>String(s??'').toLowerCase().replace(/ł/g,'l').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const levels=['Podstawowa wiedza','Rozumienie pojęć','Przyczyny i skutki','Łączenie faktów, mapy i źródła','Samodzielne myślenie'];
const active=new Map(questions.map(q=>[q.id,q]));
function read(){try{const raw=localStorage.getItem(KEY);if(raw===null)return {attempts:[],written:[],topics:{}};const s=JSON.parse(raw);return s&&Array.isArray(s.written)&&Array.isArray(s.attempts)&&s.topics&&typeof s.topics==='object'?s:null}catch(e){return null}}
const session=[];
function write(r,update=false){try{const s=read();if(!s)return false;const i=s.written.findIndex(x=>x.attemptId===r.attemptId);if(update&&i>=0)s.written[i]=r;else if(!update&&i<0)s.written.push(r);else return false;localStorage.setItem(KEY,JSON.stringify(s));return true}catch(e){return false}}
function history(){const a=(read()?.written||[]).filter(r=>r.lesson===lesson);const seen=new Set(a.map(r=>r.attemptId).filter(Boolean));return a.concat(session.filter(r=>!seen.has(r.attemptId)))}
const latest=new Map();const archived=new Map();
function refresh(){latest.clear();archived.clear();for(const r of history()){if(active.has(r.id))latest.set(r.id,r);else if(ALIASES[r.id]){const dest=ALIASES[r.id];if(active.has(dest))archived.set(dest,r)}}}
refresh();
const LOCAL_PATCH={"recall31-usa-3": [["Przemysł Północy", "polnoc[^.!?;]{0,40}(?:przemysl|fabryk|kolej)|(?:przemysl|fabryk|kolej)[^.!?;]{0,30}polnoc"], ["Rolnictwo i plantacje Południa", "poludn[^.!?;]{0,40}(?:rolni|plantac|baweln)|(?:rolni|plantac|baweln)[^.!?;]{0,30}poludn"], ["Praca ludzi zniewolonych", "niewol|zniewol|przymusow"]], "usa-open-22": [["Możliwość wstąpienia do armii", "\\b(tak|mogli|mogly|dopuszczono)\\b"], ["Służba w siłach zbrojnych", "arm|wojsk|sluzb"]], "recall31-usa-5": [["Dążenie do likwidacji niewolnictwa", "znies|likwid|zakaz|zakonc|usun|uwoln|wyzwol|abol", "niewol|zniewol"]], "usa-open-7": [["Traktowanie człowieka jako własności", "wlasnosc|towar|posiad"], ["Pozbawienie wolności", "wolno|swobod"], ["Przymusowa praca", "przymus|zmus|musiel"]], "recall31-wlochy-niemcy-7": [["Zniesienie ceł", "znies|usun|likwid|bez", "\\bcel\\b|cla|cle|clo"], ["Łatwiejszy handel", "handel|handl|towar"], ["Wzrost znaczenia Prus", "prus", "wzmac|znaczen|pozycj|przewod"]], "kolonializm-open-8": [["Sprzedaż", "sprzed|zbyt|nabyw|kup"], ["Towary i odbiorcy", "towar|produkt|odbior|klient"]], "kolonializm-open-24": [["Modernizacja", "modern|unowoczes|reform"], ["Gospodarka", "gospodar|przemys|fabryk"], ["Armia", "arm|wojsk|militar"]]};
const SHORT={"usa-open-20": ["(?:od\\s+)?(?:rosj[aię]|rosyjskiego imperium|imperium rosyjskiego|car[sa]? rosji)", "(?:od\\s+)?(?:francji|francja|hiszpanii|hiszpania|meksyku|meksyk|wielkiej brytanii|anglii|kanady)"], "wlochy-niemcy-open-2": ["(?:piemont|piemontu|sardynia|sardynii|krolestwo sardynii|piemont[- ]sardynia)", "(?:prusy|austria|francja|sycylia|neapol|niemcy)"], "wlochy-niemcy-open-6": ["(?:prusy|krolestwo prus|panstwo pruskie)", "(?:austria|francja|wlochy|bawaria|saksonia)"], "kolonializm-open-5": ["(?:wielka brytania|anglia|imperium brytyjskie|zjednoczone krolestwo)", "(?:francja|niemcy|portugalia|hiszpania|japonia|wlochy)"], "kolonializm-open-3": ["(?:afryka i azja|azja i afryka|afryke i azje|azje i afryke|afryka,\\s*azja|azja,\\s*afryka)", "(?:europa i antarktyda|antarktyda i europa)"]};
const ERROR_RULES={"recall31-usa-3": [["polnoc (?:byla |byl |to )?(?:glownie |przede wszystkim )?rolnicz\\w*[^.!?]{0,50}poludn\\w* (?:bylo |byla |to )?(?:glownie |przede wszystkim )?przemyslow\\w*", "Zamieniono Północ i Południe: przemysł dominował na Północy, plantacje na Południu."]], "recall31-usa-5": [["abolicjonizm (?:to |byl )?(?:ruch )?(?:popierajacy|popieral|bronil|dazyl do utrzymania) niewolnictw\\w*", "Abolicjonizm dążył do zniesienia niewolnictwa, nie jego utrzymania."]], "recall31-usa-10": [["(?:wojne (?:secesyjna )?(?:wygral[oa]?|zwyciezyl[oa]?) (?:poludnie|konfederacja)|(?:poludnie|konfederacja) wygral[oa]? wojne)", "Wojnę wygrała Unia (Północ)."]], "recall31-usa-6": [["lincoln[^.!?]{0,35}(?:wybran\\w*|zostal prezydentem)[^.!?]{0,20}\\b(?:1861|1863|1865|1870)\\b", "Lincoln został wybrany w 1860 r."]], "recall31-wlochy-niemcy-4": [["krolestwo wloch powstalo w (?:1866|1870|1871)(?: roku)?\\b", "Królestwo Włoch powstało w 1861 r."]], "recall31-wlochy-niemcy-10": [["cesarzem (?:niemiec|niemieckim) zostal bismarck", "Cesarzem został Wilhelm I; Bismarck był kanclerzem."]], "kolonializm-open-24": [["japonia byla kolonia (?:brytyjska|francuska|angielska)", "Japonia zachowała niezależność."]], "recall31-kolonializm-4": [["indie byly kolonia francuska", "Indie znajdowały się pod władzą brytyjską."], ["japonia byla kolonia (?:brytyjska|francuska|angielska)", "Japonia zachowała niezależność."]]};
function analyze(answer,q){
 const s=norm(answer).trim(), criteria=LOCAL_PATCH[q.id]||q.criteria, warnings=[];
 const ambiguous=/\b(nie|nigdy|wcale|chyba|moze|albo|lub|rzekomo|jednak|raczej)\b|["„”«»?]/u.test(s);
 const hits=criteria.map(g=>g.slice(1).every(p=>new RegExp(p,'u').test(s)));
 let exact=null, verdict='uncertain';
 if(!ambiguous && q.strict?.startsWith('range:')){const expected=q.strict.slice(6).split(',');const years=s.match(/\b\d{4}\b/g)||[];if(years.length===2&&/^\s*(?:od\s+|w\s+latach\s+)?\d{4}\s*(?:r\.?\s*)?(?:[-–—/]|do|i)\s*\d{4}\s*(?:r\.?|roku)?\s*\.?\s*$/.test(s)){exact=years[0]===expected[0]&&years[1]===expected[1];if(!exact)warnings.push('Prawidłowy zakres to '+expected.join('–')+'.');}}
 if(!ambiguous && SHORT[q.id]){const [yes,no]=SHORT[q.id];const t=s.replace(/[.!]$/,'').trim();if(new RegExp('^(?:'+yes+')$','u').test(t))exact=true;else if(new RegExp('^(?:'+no+')$','u').test(t)){exact=false;warnings.push('Podana odpowiedź nie odpowiada kluczowi.');}}
 if(!ambiguous && exact===null){for(const [p,msg] of ERROR_RULES[q.id]||[])if(new RegExp(p,'u').test(s))warnings.push(msg);}
 if(exact===true)verdict='exact';else if(exact===false||warnings.length)verdict='error';else if(!ambiguous&&hits.some(Boolean)&&hits.some(x=>!x))verdict='partial';
 if(ambiguous)warnings.push('Wypowiedź zawiera zaprzeczenie, alternatywę lub niepewność. Nie można ustalić jej znaczenia na podstawie reguł.');
 const matched=criteria.filter((_,i)=>hits[i]).map(g=>g[0]), missing=criteria.filter((_,i)=>!hits[i]).map(g=>g[0]);
 return {hits,warnings,exact,verdict,matched,missing,ambiguous};
}
const css=el('style',`.recall32{margin-top:1rem}.recall32 .recall32-card{margin:.8rem 0;padding:1rem;border:1px solid #cbd9d5;border-radius:10px;background:#fff}.recall32-card h4{margin:.2rem 0 .6rem;color:#17575c;font-size:1.04rem}.recall32-card textarea{width:100%;min-height:100px;border:1px solid #9aafaa;border-radius:8px;padding:.7rem;font:inherit;resize:vertical;box-sizing:border-box}.recall32-actions{display:flex;gap:.55rem;flex-wrap:wrap;margin:.6rem 0}.recall32-actions button{font-size:.92rem}.recall32-status{color:#40535a;font-size:.88rem}.recall32-result{background:#eef5f2;padding:1rem;border-radius:8px;overflow-wrap:anywhere}.recall32-result:empty{display:none}.recall32-result p{white-space:pre-wrap}.recall32-result select{width:100%;font:inherit;margin:.5rem 0}.recall32-warning{border-left:3px solid #97652d;padding-left:.7rem}.recall32-legacy[hidden]{display:none!important}.recall32-check{display:block;font-size:.92rem}.recall32-summary{font-weight:600}.recall32-model{border-left:3px solid #176369;padding-left:1rem}.recall32 .recall32-level{border-top:1px solid #ccd9d5;padding-top:.8rem;margin-top:1.5rem}.recall32-alias{display:block;height:0;scroll-margin-top:16px}.recall32-card{scroll-margin-top:16px}.recall32-extra{margin-top:1rem}@media print{.recall32-actions,.recall32-card textarea,.recall32-result select,.recall32-export{display:none!important}}`);document.head.append(css);
const container=el('div','','recall32');container.dataset.version='4.0.1-local';
container.append(el('p','Najpierw przeczytaj opowieść podsumowującą lekcję. Potem odpowiadaj własnymi słowami, bez podglądania. Po odpowiedzi sprawdź wskazówki i pełne wyjaśnienie. W razie trudności wybierz „Nie pamiętam”.'),el('p','Nie musisz wystawiać sobie oceny. Sprawdzanie działa na tym urządzeniu, bez AI i bez wysyłania odpowiedzi. Przy dłuższych wypowiedziach podaje wskazówki, nie pewną ocenę.','recall32-status'));
const meter=el('progress');meter.max=questions.length;meter.value=0;meter.setAttribute('aria-label','Liczba pytań z zapisaną próbą');const summary=el('p','','recall32-summary');summary.setAttribute('aria-live','polite');container.append(meter,summary);
const mapBox=el('div','','recall32-extra');container.append(mapBox);
function count(){const rows=[...latest.values()];meter.value=rows.length;summary.textContent=`Sprawdzone: ${rows.length} / ${questions.length} • Do powtórki: ${rows.filter(dueReview).length}`;mapBox.replaceChildren(el('h3','Mapa wiedzy – ostatnie próby'),el('p','To mapa dowodów i trudności, a nie procent opanowania materiału. Starsze próby bez nowych reguł pozostają niezweryfikowane.'));for(const anchor of new Set(questions.map(q=>q.anchor))){const qs=questions.filter(q=>q.anchor===anchor),rs=qs.map(q=>latest.get(q.id)).filter(Boolean);const label=document.getElementById(anchor)?.querySelector('h2,h3')?.textContent||qs[0].question;mapBox.append(el('p',`${label}: ${rs.length}/${qs.length} prób; ${rs.filter(r=>r.localAssessment?.verdict==='exact').length} zgodnych z kluczem ścisłym; ${rs.filter(r=>r.localAssessment?.verdict==='error').length} możliwych błędów; ${rs.filter(dueReview).length} do powtórki.`));}}
const exportBtn=button('Pobierz wszystkie odpowiedzi z tej lekcji',()=>{const blob=new Blob([JSON.stringify({version:'4.0-local',lesson,records:history(),mergedQuestionIds:Object.fromEntries(Object.entries(ALIASES).filter(([a,b])=>active.has(b)))},null,2)],{type:'application/json'});const u=URL.createObjectURL(blob),a=el('a');a.href=u;a.download='odpowiedzi-'+lesson+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)});exportBtn.className='recall32-export';container.append(exportBtn);
container.append(el('p','Pytania o takim samym zakresie zostały połączone. Dawne odpowiedzi pozostają w raporcie; nie są traktowane automatycznie jako pełne odpowiedzi na rozszerzone pytania.','recall32-status'));
let level=0;
questions.forEach((q,i)=>{if(q.level!==level){level=q.level;container.append(el('h3',`${level}. ${levels[level-1]}`,'recall32-level'))}
const card=el('article','','recall32-card');card.id='pyt-'+q.id;card.dataset.questionId=q.id;
for(const [old,dest] of Object.entries(ALIASES))if(dest===q.id){const alias=el('span','','recall32-alias');alias.id='pyt-'+old;card.append(alias)}
const heading=el('h4',`${i+1}. ${q.question}`),status=el('p','','recall32-status'),form=el('form','','op-form'),label=el('label','Twoja odpowiedź'),ta=el('textarea');ta.id=q.id;ta.rows=3;ta.placeholder='Napisz własnymi słowami…';label.htmlFor=ta.id;
const actions=el('div','','recall32-actions'),submit=el('button','Sprawdź odpowiedź');submit.type='submit';const fb=el('div','','recall32-result');fb.setAttribute('aria-live','polite');
function statusText(){const r=latest.get(q.id);status.textContent=!r?(archived.has(q.id)?'Starsza odpowiedź na połączone zagadnienie – spróbuj ponownie.':'Jeszcze nie sprawdzono'):r.localAssessment?(verdicts[r.localAssessment.verdict]||'Do sprawdzenia')+(dueReview(r)?' • Do powtórki':''):'Starsza próba – bez nowej oceny';}
let renderId=0;
function show(r,previous=false,fromArchive=false){const thisRender=++renderId;fb.replaceChildren();if(previous){fb.append(el('p',fromArchive?'Starsza odpowiedź na pytanie w poprzedniej wersji:':'Ostatnia zapisana próba:','recall32-status'));if(r.question&&r.question!==q.question)fb.append(el('p',r.question));}
fb.append(el('h4','Twoja odpowiedź'),el('p',r.answer||'Nie pamiętam — brak odpowiedzi.'));
const assessment=analyze(r.answer||'',q);
if(r.notRemembered){fb.append(el('p','Warto powtórzyć temat. Przeczytaj wyjaśnienie i wróć do pytania później.'));}else if(!fromArchive){
if(assessment.exact===true)fb.append(el('h4','Poprawna krótka odpowiedź'),el('p','Krótka odpowiedź odpowiada kluczowi.'));
else {
if(assessment.verdict==='error')fb.append(el('h4','Możliwy błąd – sprawdź'));
if(assessment.verdict==='uncertain')fb.append(el('p','Porównaj swoją odpowiedź z wyjaśnieniem poniżej.'));
if(assessment.matched.length&&!assessment.ambiguous)fb.append(el('h4','Rozpoznane zagadnienia'),el('p',assessment.matched.join(' • ')));
if(assessment.missing.length&&!assessment.ambiguous)fb.append(el('h4','Co warto jeszcze sprawdzić'),el('p',assessment.missing.join(' • ')));
if(!q.criteria.length)fb.append(el('p','To pytanie wymaga własnego uzasadnienia. Nie ma jednej prawidłowej opinii.'));}
if(!assessment.ambiguous)for(const w of assessment.warnings)fb.append(el('p',w,'recall32-warning'));
}
fb.append(el('h4','Pełna odpowiedź wzorcowa'),el('p',q.model,'recall32-model'));const link=el('a','Wróć do właściwego fragmentu lekcji');link.href='#'+q.anchor;fb.append(link);
if(!previous){const msg=el('p',r.persisted?'Zapisano próbę w tej przeglądarce.':'Zapis lokalny niedostępny – pobierz raport przed zamknięciem.','recall32-status');fb.append(msg);const mark=button(r.reviewRequested?'Usuń własne oznaczenie powtórki':'Zapisz do powtórki',()=>{r.reviewRequested=!r.reviewRequested;mark.textContent=r.reviewRequested?'Usuń własne oznaczenie powtórki':'Zapisz do powtórki';msg.textContent=write(r,true)?'Zapisano w tej przeglądarce.':'Zapis lokalny niedostępny – pobierz raport.';statusText();count()});fb.append(mark)}
const retry=button('Spróbuj ponownie bez podglądu',()=>{renderId++;fb.replaceChildren();ta.value='';ta.focus()});fb.append(retry);
if(!fromArchive&&(r.notRemembered||assessment.verdict!=='exact')){const target=assessment.missing[0]||assessment.matched[0];const related=questions.filter(x=>x.id!==q.id).map(x=>({x,score:(x.anchor===q.anchor?3:0)+(target&&x.criteria.some(g=>g[0]===target)?5:0)})).sort((a,b)=>b.score-a.score)[0];if(target)fb.append(el('h4','Dodatkowe zadanie'),el('p','Wyjaśnij własnymi słowami: '+target+'. Następnie wróć do tego pytania i odpowiedz ponownie.'));if(related?.score>0){const a=el('a','Pytanie uzupełniające: '+related.x.question);a.href='#pyt-'+related.x.id;a.className='recall32-extra';fb.append(el('p'));fb.append(a);}}

}
function attempt(answer,notRemembered){const result=analyze(answer,q),date=new Date().toISOString();const r={attemptId:q.id+'-'+date+'-'+Math.random().toString(36).slice(2,8),id:q.id,lesson,question:q.question,answer,model:q.model,signals:result.hits,warnings:result.warnings,exact:result.exact,criteria:[],date,method:'4.0-local',localAssessment:{...result,verdict:notRemembered?'remember':result.verdict},notRemembered,reviewSuggested:notRemembered||result.verdict!=='exact',selfAssessment:null};r.persisted=write(r);session.push(r);latest.set(q.id,r);statusText();count();show(r)}
form.addEventListener('submit',e=>{e.preventDefault();const a=ta.value.trim();if(a)attempt(a,false);else ta.focus()});actions.append(submit,button('Nie pamiętam',()=>{ta.value='';attempt('',true)}));form.append(label,ta,actions);card.append(heading,status,form);if(latest.has(q.id)||archived.has(q.id)){const previous=button('Pokaż poprzednią odpowiedź',()=>{const old=latest.get(q.id)||archived.get(q.id);show(old,true,!latest.has(q.id));previous.hidden=true});card.append(previous)}card.append(fb);statusText();container.append(card);
});
// Retain non-question assignments and their original content.
for(const h of [...section.children]){if(h.tagName==='H3'&&h.textContent.trim().startsWith('Zadanie dodatkowe')){let item=h;while(item){const next=item.nextElementSibling;container.append(item.cloneNode(true));item=next}break;}}
// Only hide old UI after the replacement is completely built. Preserve legacy checkbox values in storage.
box.hidden=true;box.classList.add('recall32-legacy');[...section.children].forEach(x=>{x.hidden=true;x.classList.add('recall32-legacy')});
const h=section.querySelector('h2');h.hidden=false;h.classList.remove('recall32-legacy');h.textContent=lesson==='usa'?'15. Sprawdź, ile rozumiesz':lesson==='wlochy-niemcy'?'20. Sprawdź, ile rozumiesz':'Sprawdź, ile rozumiesz';
section.append(container);count();
// Keep anchor links and navigation consistent, renumber after removing the former checklist.
const oldAnchor='#'+box.id, newAnchor='#'+section.id;
for(const a of document.querySelectorAll('nav a')){if(a.getAttribute('href')===oldAnchor)a.remove();else if(a.getAttribute('href')===newAnchor)a.textContent=lesson==='usa'?'15. Sprawdź, ile rozumiesz':'Sprawdź wiedzę';}
if(lesson==='usa'){const story=document.querySelector('#s14 h2'),test=document.querySelector('#s16 h2');if(story)story.textContent=story.textContent.replace(/^15\./,'14.');if(test)test.textContent=test.textContent.replace(/^17\./,'16.');for(const a of document.querySelectorAll('nav a')){if(a.getAttribute('href')==='#s14')a.textContent=a.textContent.replace(/^15\./,'14.');if(a.getAttribute('href')==='#adaptive')a.textContent=a.textContent.replace(/^17\./,'16.')}}
if(lesson==='wlochy-niemcy'){const story=document.querySelector('#opowiesc h2'),test=document.querySelector('#test h2');if(story)story.textContent=story.textContent.replace(/^20\./,'19.');if(test)test.textContent=test.textContent.replace(/^22\./,'21.')}
function followHash(){if(location.hash===oldAnchor){section.scrollIntoView();return}const id=location.hash.slice(1);const target=document.getElementById(id);if(target?.classList.contains('recall32-alias'))target.parentElement.scrollIntoView();else if(target?.classList.contains('recall32-card'))target.scrollIntoView()}
window.addEventListener('hashchange',followHash);requestAnimationFrame(followHash);
window.addEventListener('storage',e=>{if(e.key===KEY){refresh();count()}});
})();
