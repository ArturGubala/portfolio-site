import type { SiteConfig, SiteContent } from "@types";

export const CONFIG_PL: SiteConfig = {
  title: "Artur Gubała — Software Developer",
  author: "Artur Gubała",
  description:
    "Tworzę oprogramowanie, które usprawnia procesy biznesowe i automatyzuje codzienną pracę. Pracuję z systemami ERP, bazami danych oraz aplikacjami webowymi i mobilnymi, łącząc różne technologie w spójne rozwiązania.",
  lang: "pl",
  siteLogo: "/artur-small.jpeg",
  navLinks: [
    { text: "Doświadczenie", href: "#experience" },
    { text: "Projekty", href: "#projects" },
    { text: "O mnie", href: "#about" },
    { text: "Kontakt", href: "#contact" },
  ],
  socialLinks: [
    { text: "GitHub", href: "https://github.com/ArturGubala" },
    { text: "LinkedIn", href: "https://www.linkedin.com/in/artur-gubala" },
  ],
  socialImage: "/og-pl.png",
};

export const CONTENT_PL: SiteContent = {
  hero: {
    name: "Artur Gubała",
    specialty: "Software Developer",
    summary:
      "Tworzę oprogramowanie, które usprawnia procesy biznesowe i automatyzuje codzienną pracę. Pracuję z systemami ERP, bazami danych oraz aplikacjami webowymi i mobilnymi, łącząc różne technologie w spójne rozwiązania.",
    email: "example@email.com",
  },
  experience: [
    {
      company: "Prospeo",
      position: "Programista",
      startDate: "Kwiecień 2026",
      endDate: "Do teraz",
      summary: [
        "Projektowanie i rozwój rozwiązań dla systemów ERP Comarch, obejmujących raporty, rozszerzenia, dodatki oraz dedykowane aplikacje.",
        "Praca z bazą danych Microsoft SQL Server, w tym tworzenie i optymalizacja zapytań SQL, projektowanie procedur składowanych oraz przetwarzanie danych na potrzeby raportów, integracji i rozwiązań biznesowych.",
      ],
    },
    {
      company: "ArtexIT",
      position: "Programista Backend & Mobile",
      startDate: "Wrzesień 2021",
      endDate: "Marzec 2026",
      summary: [
        {
          title: "Raportowanie i bazy danych",
          description:
            "Projektowanie i optymalizacja raportów biznesowych w oparciu o dane z różnych modułów systemu PCBiznes. Tworzenie zaawansowanych zapytań SQL, procedur składowanych i triggerów w bazie Firebird.",
        },
        {
          title: "Rozwój systemu i integracje",
          description:
            "Rozwój systemu PCBiznes poprzez tworzenie dedykowanych modułów, rozszerzeń i integracji. Projektowanie oraz utrzymywanie REST API, a także integracja systemu z platformami e-commerce w zakresie synchronizacji zamówień, produktów i stanów magazynowych.",
        },
        {
          title: "Aplikacje mobilne",
          description:
            "Rozwój i utrzymanie aplikacji mobilnych współpracujących z systemem PCBiznes. Implementacja nowych funkcjonalności, integracja z API oraz optymalizacja działania aplikacji.",
        },
      ],
    },
  ],
  projects: [
    {
      name: "Tasky",
      summary:
        "Organizator dnia na Androida, który łączy zadania, wydarzenia i przypomnienia w jednej aplikacji. Zaprojektowany z myślą o szybkim dostępie do najważniejszych informacji, również bez połączenia z internetem.",
      linkSource: "https://github.com/ArturGubala/Tasky",
      image: "/projects/tasky/tasky-card.webp",
      category: "mobile" as const,
      technologies: ["Kotlin", "Jetpack Compose", "Room", "MVI"],
      slug: "tasky",
    },
    {
      name: "ScribbleDash",
      summary:
        "Gra mobilna sprawdzająca pamięć i precyzję. Zapamiętaj wyświetlony szkic, a następnie odtwórz go z pamięci. Trzy tryby rozgrywki, system punktacji i sklep z nagrodami urozmaicają zabawę.",
      linkSource: "https://github.com/ArturGubala/ScribbleDash",
      image: "/projects/scribbledash/scribbledash-card.webp",
      category: "mobile" as const,
      technologies: ["Kotlin", "Jetpack Compose", "Canvas", "Room", "MVI"],
      slug: "scribbledash",
    },
    {
      name: "KwiatkiBeatkiAPI",
      summary:
        "Backend aplikacji magazynowej oparty na ASP.NET Core. Udostępnia REST API, obsługuje uwierzytelnianie JWT i role użytkowników oraz umożliwia generowanie dokumentów PDF.",
      linkSource: "https://github.com/ArturGubala/KwiatkiBeatkiAPI",
      image: "/projects/kwiatki-beatki-api/kwiatki-beatki-api-card.webp",
      category: "backend" as const,
      technologies: ["ASP.NET Core", "REST API", "JWT"],
      slug: "kwiatki-beatki-api",
    },
    {
      name: "Battle City Clone",
      summary:
        "Klon klasycznej gry Battle City z konsoli NES, stworzony w Pythonie i Pygame. Projekt obejmuje mechanikę poruszania się i niszczenia przeszkód oraz przeciwnika sterowanego przez komputer.",
      linkSource: "https://github.com/ArturGubala/Battle-City-Clone",
      image: "/projects/battle-city-clone/battle-city-clone-card.webp",
      category: "other" as const,
      technologies: ["Python", "Pygame"],
      slug: "battle-city-clone",
    },
  ],
  ui: {
    heroCtaButton: "Skontaktuj się",
    experienceTitle: "Doświadczenie zawodowe",
    projectsTitle: "Wybrane projekty",
    aboutTitle: "O mnie",
    projectSource: "Kod źródłowy",
    projectPreview: "Podgląd",
    projectViewDetails: "Zobacz szczegóły",
    projectTechnologies: "Technologie",
    projectTabFrontend: "Frontend",
    projectTabBackend: "Backend",
    projectTabMobile: "Mobile",
    projectTabOther: "Inne",
    projectsEmptyState: "Wkrótce coś tu wyląduje!",
    contactTitle: "Kontakt",
    contactDescription:
      "Masz pomysł na projekt, pytanie lub propozycję współpracy? Napisz do mnie. Chętnie porozmawiam o tym, co możemy wspólnie stworzyć.",
    contactNameLabel: "Imię",
    contactNamePlaceholder: "Twoje imię",
    contactEmailLabel: "Email",
    contactEmailPlaceholder: "twoj@email.com",
    contactMessageLabel: "Wiadomość",
    contactMessagePlaceholder: "Twoja wiadomość...",
    contactSubmitButton: "Wyślij wiadomość",
    contactSuccessMessage: "Dziękuję! Twoja wiadomość została wysłana.",
    contactErrorMessage: "Coś poszło nie tak. Spróbuj ponownie później.",
    contactCaptchaError: "Proszę potwierdzić, że nie jesteś robotem.",
    // Project detail page
    projectDetailBack: "Powrót do portfolio",
    projectDetailGeneral: "Informacje ogólne",
    projectDetailTech: "Szczegóły techniczne",
    projectDetailTechStack: "Stack technologiczny",
    projectDetailArchitecture: "Architektura",
    projectDetailLive: "Zobacz live",
    projectDetailSource: "Kod źródłowy",
    projectDetailDownload: "Pobierz",
    projectDetailScreenshots: "Zrzuty ekranu",
    projectDetailDiagrams: "Diagramy",
    gallery: {
      close: "Zamknij galerię",
      previous: "Poprzedni obraz",
      next: "Następny obraz",
      enterFullscreen: "Pełny ekran",
      exitFullscreen: "Zamknij pełny ekran",
    },
  },
  projectDetails: [
    {
      slug: "tasky",
      name: "Tasky",
      summary:
        "Organizator dnia na Androida, który łączy zadania, wydarzenia i przypomnienia w jednej aplikacji. Zaprojektowany z myślą o szybkim dostępie do najważniejszych informacji, również bez połączenia z internetem.",
      description: `Tasky to natywna aplikacja na Androida do zarządzania agendą: wydarzeniami, zadaniami i przypomnieniami zebranymi w jednym widoku dnia. Obejmuje pełną ścieżkę użytkownika — od rejestracji i logowania, przez plan dnia, po edycję szczegółów i powiadomienia.

Ekran główny pokazuje agendę wybranego dnia z poziomym wyborem daty (±15 dni), kalendarzem oraz wskaźnikiem bieżącej godziny. Nowe wpisy dodaje się z menu przycisku „+”, a każdy element można otworzyć, edytować lub usunąć z menu kontekstowego. Zadania oznacza się jako wykonane bezpośrednio z listy.

Wydarzenia mają godzinę rozpoczęcia i zakończenia, przypomnienie, do 10 zdjęć (automatycznie kompresowanych do maks. 1 MB) oraz listę uczestników z podziałem na osoby, które przyjdą lub nie. Uprawnienia zależą od roli: twórca może edytować całe wydarzenie, a uczestnik tylko je przegląda i ustawia własne przypomnienie.

Aplikacja działa w trybie offline-first — po pierwszym zalogowaniu można z niej korzystać bez internetu, a zmiany synchronizują się z serwerem w tle, gdy wróci połączenie. Lokalne powiadomienia przypominają o nadchodzących wpisach, a dotknięcie powiadomienia otwiera szczegóły elementu. Interfejs obsługuje tryb jasny i ciemny oraz dopasowuje układ do telefonów i tabletów w obu orientacjach.`,
      image: "/projects/tasky/tasky-cover.webp",
      category: "mobile" as const,
      linkSource: "https://github.com/ArturGubala/Tasky",
      screenshots: [
        "/projects/tasky/01-agenda.webp",
        "/projects/tasky/02-new-item.webp",
        "/projects/tasky/03-event-details.webp",
        "/projects/tasky/04-event-attendees.webp",
        "/projects/tasky/05-event-edit.webp",
        "/projects/tasky/06-task-details.webp",
        "/projects/tasky/07-dark-mode.webp",
        "/projects/tasky/08-sign-up.webp",
      ],
      techStack: [
        "Kotlin",
        "Jetpack Compose",
        "Material 3",
        "Coroutines & Flow",
        "MVI",
        "Clean Architecture",
        "Room",
        "Ktor",
        "Koin",
        "WorkManager",
        "DataStore",
        "Android Keystore",
        "Navigation Compose",
        "Kotlinx Serialization",
        "Coil",
      ],
      architecture: `Aplikacja jest zbudowana zgodnie z Clean Architecture — z podziałem na warstwy prezentacji, domeny i danych, pogrupowane według funkcjonalności (auth, agenda, core). Warstwa prezentacji wykorzystuje wzorzec MVI: każdy ekran ma ViewModel, który udostępnia niemutowalny stan przez StateFlow, przyjmuje akcje użytkownika i emituje jednorazowe zdarzenia (nawigacja, komunikaty) przez Channel. Interfejs powstał w całości w Jetpack Compose, z własnym design systemem opartym o Material 3.

Repozytoria działają w modelu offline-first: każda zmiana trafia najpierw do bazy Room, która jest jedynym źródłem prawdy dla UI, a dopiero potem jest wysyłana do API. Jeśli żądanie się nie powiedzie, operacja ląduje w tabelach oczekujących synchronizacji, a WorkManager ponawia ją z wykładniczym backoffem, gdy urządzenie odzyska połączenie. Osobny, okresowy worker pobiera agendę z serwera, a konflikty rozwiązywane są strategią „ostatni zapis wygrywa”.

Komunikację sieciową obsługuje Ktor — z kluczem API i automatycznym odświeżaniem tokenów Bearer. Dane sesji są przechowywane w DataStore i szyfrowane algorytmem AES kluczem z Android Keystore. Zdjęcia wydarzeń są kompresowane na urządzeniu i wysyłane dwuetapowo: bezpośrednio do S3 przez wygenerowany adres, a następnie potwierdzane w API. Powiadomienia planuje AlarmManager, a przy wylogowaniu zaplanowane alarmy i tokeny są czyszczone.

Zależności są wstrzykiwane przez Koin, a błędy modelowane typowanym wrapperem Result<T, DataError> i mapowane w UI na czytelne komunikaty.`,
      diagrams: ["/projects/tasky/tasky-architecture.svg"],
    },
    {
      slug: "scribbledash",
      name: "ScribbleDash",
      summary:
        "Gra mobilna sprawdzająca pamięć i precyzję. Zapamiętaj wyświetlony szkic, a następnie odtwórz go z pamięci. Trzy tryby rozgrywki, system punktacji i sklep z nagrodami urozmaicają zabawę.",
      description: `ScribbleDash to natywna gra na Androida, która sprawdza pamięć wzrokową i precyzję rysowania. Na początku rundy gracz przez 3 sekundy widzi prosty szkic — jeden z 34 wzorów, np. helikopter, kota albo rakietę — a gdy obrazek zniknie, rysuje go palcem z pamięci. Aplikacja porównuje rysunek ze wzorem i od razu pokazuje wynik procentowy, ocenę od „Oops” do „Woohoo!” oraz oba rysunki obok siebie.

Gra ma trzy tryby: One Round Wonder (jedna runda nastawiona na dokładność), Speed Draw (jak najwięcej rysunków w 45 sekund — liczą się te z wynikiem co najmniej 40%) i Endless Mode (kolejne rysunki tak długo, jak wynik nie spadnie poniżej 70%). Przed startem wybiera się poziom trudności — Beginner, Challenging albo Master — od którego zależy, jak dokładnie trzeba trafić w linie wzoru. Na płótnie można cofać i ponawiać do 5 ostatnich ruchów.

Za każdą rundę gracz dostaje monety — tym więcej, im lepszy wynik i wyższy poziom trudności. Wydaje je w sklepie na kolory pisaka (w tym tęczowy gradient) i tła płótna (kolory oraz tekstury drewna i papieru) w kategoriach Basic, Premium i Legendary. Wybrane przedmioty od razu zmieniają wygląd płótna w grze. Ekran statystyk zbiera rekordy z trybów Speed Draw i Endless — najwyższą dokładność i największą liczbę rysunków — a nowy rekord jest wyróżniany w podsumowaniu rozgrywki. Cały postęp zapisuje się lokalnie na urządzeniu.`,
      image: "/projects/scribbledash/scribbledash-cover.webp",
      category: "mobile" as const,
      linkSource: "https://github.com/ArturGubala/ScribbleDash",
      screenshots: [
        "/projects/scribbledash/01-home.webp",
        "/projects/scribbledash/02-preview.webp",
        "/projects/scribbledash/03-drawing.webp",
        "/projects/scribbledash/04-result.webp",
        "/projects/scribbledash/05-speed-draw.webp",
        "/projects/scribbledash/06-summary.webp",
        "/projects/scribbledash/07-statistics.webp",
        "/projects/scribbledash/08-shop.webp",
      ],
      techStack: [
        "Kotlin",
        "Jetpack Compose",
        "Material 3",
        "Compose Canvas",
        "Coroutines & Flow",
        "MVI",
        "Room",
        "Koin",
        "Navigation Compose",
        "Kotlinx Serialization",
        "Android Graphics (Path, Bitmap)",
      ],
      architecture: `Aplikacja jest podzielona według funkcjonalności (home, gameplay, statistics, shop), z rozdzieleniem warstw prezentacji, domeny i danych. Warstwa prezentacji wykorzystuje wzorzec MVI: każdy ekran ma ViewModel, który udostępnia niemutowalny stan przez StateFlow, przyjmuje akcje użytkownika i emituje jednorazowe zdarzenia (np. nawigację) przez Channel. Interfejs powstał w całości w Jetpack Compose — z własnymi komponentami, typografią i kolorami na bazie Material 3. Ekrany rozgrywki, wyniku i podsumowania należą do zagnieżdżonego grafu nawigacji i współdzielą jeden ViewModel, a trasy z parametrami (tryb gry, poziom trudności) są typowane dzięki Kotlinx Serialization.

Rysowanie odbywa się na Canvas w Compose: gesty przeciągania trafiają do stanu jako listy punktów, a linie są wygładzane krzywymi kwadratowymi. Cofanie i ponawianie działa na dwóch stosach ograniczonych do 5 kroków. Wzory to wektorowe pliki XML, które aplikacja sama parsuje (XmlPullParser + PathParser) do obiektów Path i skaluje do rozmiaru płótna.

Ocena rysunku jest liczona w tle na Dispatchers.Default. Oba rysunki są normalizowane do wspólnej przestrzeni 500 × 500 px i rasteryzowane do bitmap: wzór grubą linią, której szerokość zależy od poziomu trudności, a rysunek gracza cienką. Wynik to odsetek pikseli gracza, które trafiają w obrys wzoru (z tolerancją jednego piksela) — dzięki normalizacji nie ma znaczenia, w którym miejscu płótna ani w jakiej skali powstał rysunek. Na tej podstawie wyliczana jest ocena i liczba monet (mnożnik 0,5 / 1 / 1,75 dla kolejnych poziomów trudności).

Statystyki, portfel monet i przedmioty sklepu przechowuje Room. Baza jest wypełniana przy pierwszym uruchomieniu (30 przedmiotów, rekordy statystyk i pusty portfel), a sklep obserwuje saldo i listy przedmiotów jako Flow, więc zakup od razu odświeża interfejs. Repozytoria są ukryte za interfejsami domeny, a zależności wstrzykuje Koin. Odliczanie podglądu i limitu czasu w Speed Draw obsługuje własny timer oparty na korutynach, który pauzuje na czas podglądu kolejnego wzoru.`,
      diagrams: [
        "/projects/scribbledash/scribbledash-architecture.svg",
        "/projects/scribbledash/scribbledash-scoring.svg",
      ],
    },
    {
      slug: "kwiatki-beatki-api",
      name: "KwiatkiBeatkiAPI",
      summary:
        "Backend aplikacji magazynowej oparty na ASP.NET Core. Udostępnia REST API, obsługuje uwierzytelnianie JWT i role użytkowników oraz umożliwia generowanie dokumentów PDF.",
      description: `KwiatkiBeatkiAPI to backend do zarządzania towarami i dokumentami magazynowymi. Udostępnia REST API, z którego może korzystać aplikacja webowa lub mobilna.

Obejmuje kartoteki towarów i producentów, dokumenty z automatyczną numeracją oraz ich wydruk do PDF. Dostęp jest oparty na logowaniu i rolach użytkowników, a całe API jest opisane w Swaggerze.`,
      image: "/projects/kwiatki-beatki-api/kwiatki-beatki-api-cover.webp",
      category: "backend" as const,
      linkSource: "https://github.com/ArturGubala/KwiatkiBeatkiAPI",
      screenshots: [
        "/projects/kwiatki-beatki-api/01-swagger.webp",
        "/projects/kwiatki-beatki-api/02-login.webp",
        "/projects/kwiatki-beatki-api/03-new-document.webp",
        "/projects/kwiatki-beatki-api/04-document-pdf.webp",
      ],
      techStack: [
        "C#",
        ".NET 6",
        "ASP.NET Core Web API",
        "Entity Framework Core",
        "SQL Server",
        "JWT",
        "FluentValidation",
        "AutoMapper",
        "QuestPDF",
        "Swagger / OpenAPI",
        "API Versioning",
        "NLog",
      ],
      architecture: `Aplikacja jest podzielona na kontrolery, serwisy i warstwę danych. Logika jest w serwisach, a na zewnątrz trafiają modele DTO zamiast encji bazy. Dane są przechowywane w SQL Server i obsługiwane przez Entity Framework Core z migracjami.

Dostęp zabezpieczają tokeny JWT z odświeżaniem i rolami. Dane wejściowe sprawdza FluentValidation, a pozostałe błędy przechwytuje wspólny middleware, który zamienia je na odpowiednie kody HTTP.`,
      diagrams: [
        "/projects/kwiatki-beatki-api/kwiatki-beatki-api-architecture.svg",
        "/projects/kwiatki-beatki-api/kwiatki-beatki-api-database.svg",
      ],
    },
    {
      slug: "battle-city-clone",
      name: "Battle City Clone",
      summary:
        "Klon klasycznej gry Battle City z konsoli NES, stworzony w Pythonie i Pygame. Projekt obejmuje mechanikę poruszania się i niszczenia przeszkód oraz przeciwnika sterowanego przez komputer.",
      description: `Battle City Clone to uproszczona wersja znanej gry z czołgami. Gracz jeździ po planszy pełnej ceglanych murów, strzela i walczy z przeciwnikiem, który porusza się samodzielnie.

Mury można niszczyć pociskami, a stalowa ramka planszy jest nie do przebicia. Ruch czołgów jest animowany, a przy skręcaniu gra delikatnie pomaga trafić w wąskie przejście.`,
      image: "/projects/battle-city-clone/battle-city-clone-cover.webp",
      category: "other" as const,
      linkSource: "https://github.com/ArturGubala/Battle-City-Clone",
      screenshots: [
        "/projects/battle-city-clone/01-stage.webp",
        "/projects/battle-city-clone/02-shots.webp",
        "/projects/battle-city-clone/03-base.webp",
        "/projects/battle-city-clone/04-ruins.webp",
      ],
      techStack: ["Python 3.10", "Pygame 2", "Tiled"],
      architecture: `Kod jest podzielony w duchu MVC. Klasa Game prowadzi główną pętlę gry, ScreenHandler przechowuje i rysuje obiekty, a MoveController odpowiada za ruch, strzały i kolizje.

Plansza składa się z warstw przygotowanych w edytorze Tiled i wczytywanych z plików CSV, więc jej układ można zmienić bez ruszania kodu. Przeciwnik wykrywa przeszkody wokół siebie i na tej podstawie losuje dalszy kierunek jazdy.`,
      diagrams: [
        "/projects/battle-city-clone/battle-city-clone-architecture.svg",
      ],
    },
  ],
  about: {
    description: `Cześć, jestem Artur. Od 2021 roku zawodowo tworzę oprogramowanie dla firm i na co dzień mam styczność z każdą warstwą aplikacji: od bazy danych, przez backend, po interfejs użytkownika. Dzięki temu widzę całe rozwiązanie, a nie tylko jego fragment. Najwięcej satysfakcji daje mi zamienianie ręcznej, czasochłonnej pracy w kilka kliknięć.

Zanim zacznę programować, chcę dobrze poznać proces, który mam usprawnić, i ludzi, którzy będą korzystać z gotowego rozwiązania. Cenię prostotę, przewidywalne działanie i kod, do którego za rok łatwo wrócić.

Poza projektami komercyjnymi rozwijam się w natywnym Androidzie — Kotlin i Jetpack Compose. Efekty znajdziesz wyżej, w zakładce Mobile.`,
    image: "/artur-big.jpeg",
  },
};
