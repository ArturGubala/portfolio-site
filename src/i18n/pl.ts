import type { SiteConfig, SiteContent } from "@types";

export const CONFIG_PL: SiteConfig = {
  title: "Artur Gubała — Fullstack Developer",
  author: "Artur Gubała",
  description:
    "Tworzę aplikacje biznesowe w C# oraz rozwiązania oparte o systemy ERP (PCBiznes, Comarch). Specjalizuję się w aplikacjach mobilnych (Android & iOS), które usprawniają codzienną pracę firm i automatyzują procesy.",
  lang: "pl",
  siteLogo: "/artur-small.jpeg",
  navLinks: [
    { text: "Doświadczenie", href: "#experience" },
    { text: "Projekty", href: "#projects" },
    { text: "O mnie", href: "#about" },
    { text: "Kontakt", href: "#contact" },
  ],
  socialLinks: [
    { text: "Twitter", href: "https://github.com/immois/astro-zen" },
    { text: "LinkedIn", href: "https://github.com/immois/astro-zen" },
    { text: "Github", href: "https://github.com/immois/astro-zen" },
    { text: "Youtube", href: "https://github.com/immois/astro-zen" },
    { text: "Dribbble", href: "https://github.com/immois/astro-zen" },
  ],
  socialImage: "/zen-og.png",
  canonicalURL: "https://astro-zen.vercel.app",
};

export const CONTENT_PL: SiteContent = {
  hero: {
    name: "Artur Gubała",
    specialty: "Fullstack Developer",
    summary:
      "Tworzę aplikacje biznesowe w C# oraz rozwiązania oparte o systemy ERP (PCBiznes, Comarch). Specjalizuję się w aplikacjach mobilnych (Android & iOS), które usprawniają codzienną pracę firm i automatyzują procesy.",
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
        "Tworzenie i optymalizacja raportów na podstawie danych z różnych modułów systemu PCBiznes, z wykorzystaniem bazy danych Firebird (zaawansowane zapytania SQL, procedury składowane, triggery), zapewniających dokładne i aktualne dane biznesowe.",
        "Projektowanie i rozwój rozszerzeń systemu PCBiznes, w tym tworzenie dedykowanych modułów i integracji. Utrzymywanie oraz rozwój REST API wykorzystywanego przez aplikacje mobilne. Integracja systemu z platformami e-commerce w celu synchronizacji danych (zamówienia, produkty, stany magazynowe).",
        "Rozwój i utrzymanie aplikacji mobilnych wspierających pracę z systemem PCBiznes, obejmujący implementację nowych funkcjonalności, optymalizację działania oraz integrację z API i systemami backendowymi.",
      ],
    },
  ],
  projects: [
    {
      name: "Spotifu Music",
      summary:
        "Aplikacja do strumieniowania muzyki naśladująca główne funkcje Spotify.",
      linkPreview: "/",
      linkSource: "https://github.com/immois/astro-zen",
      image: "/spotifu.png",
      category: "frontend" as const,
      slug: "spotifu-music",
    },
    {
      name: "Shopp App",
      summary: "Platforma e-commerce replikująca kluczowe funkcje Shopify.",
      linkPreview: "/",
      linkSource: "https://github.com/immois/astro-zen",
      image: "/shopify-clon.png",
      category: "frontend" as const,
      slug: "shopp-app",
    },
    {
      name: "ClonTagram",
      summary: "Sieć społecznościowa replikująca funkcje Instagrama.",
      linkPreview: "/",
      linkSource: "https://github.com/immois/astro-zen",
      image: "/clone-ig.png",
      category: "frontend" as const,
      slug: "clontagram",
    },
    {
      name: "Tasky",
      summary:
        "Aplikacja na Androida do planowania dnia — wydarzenia, zadania i przypomnienia w jednym miejscu, także bez internetu.",
      linkSource: "https://github.com/ArturGubala/Tasky",
      image: "/projects/tasky/tasky-card.webp",
      category: "mobile" as const,
      slug: "tasky",
    },
    {
      name: "ScribbleDash",
      summary:
        "Gra na Androida, w której przez 3 sekundy zapamiętujesz szkic, a potem rysujesz go z pamięci — z trzema trybami gry, punktacją i sklepem z nagrodami.",
      linkSource: "https://github.com/ArturGubala/ScribbleDash",
      image: "/projects/scribbledash/scribbledash-card.webp",
      category: "mobile" as const,
      slug: "scribbledash",
    },
    {
      name: "KwiatkiBeatkiAPI",
      summary:
        "REST API w ASP.NET Core do obsługi magazynu — z logowaniem JWT, rolami użytkowników i generowaniem dokumentów PDF.",
      linkSource: "https://github.com/ArturGubala/KwiatkiBeatkiAPI",
      image: "/projects/kwiatki-beatki-api/kwiatki-beatki-api-card.webp",
      category: "backend" as const,
      slug: "kwiatki-beatki-api",
    },
    {
      name: "Battle City Clone",
      summary:
        "Klon klasycznej gry Battle City z konsoli NES, napisany w Pythonie i Pygame — z niszczeniem murów i przeciwnikiem sterowanym przez komputer.",
      linkSource: "https://github.com/ArturGubala/Battle-City-Clone",
      image: "/projects/battle-city-clone/battle-city-clone-card.webp",
      category: "other" as const,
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
    projectTabFrontend: "Frontend",
    projectTabBackend: "Backend",
    projectTabMobile: "Mobile",
    projectTabOther: "Inne",
    projectsEmptyState: "Wkrótce coś tu wyląduje!",
    contactTitle: "Kontakt",
    contactDescription:
      "Masz pytanie lub chcesz nawiązać współpracę? Wyślij mi wiadomość, a odezwę się tak szybko, jak to możliwe.",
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
      slug: "spotifu-music",
      name: "Spotifu Music",
      summary:
        "Aplikacja do strumieniowania muzyki naśladująca główne funkcje Spotify.",
      description: `Spotifu Music to nowoczesna aplikacja do strumieniowania muzyki, zbudowana jako klon funkcjonalności Spotify. Projekt powstał z myślą o zapewnieniu użytkownikom intuicyjnego interfejsu do odkrywania, odtwarzania i zarządzania muzyką.

Aplikacja oferuje pełną funkcjonalność odtwarzacza muzycznego, w tym tworzenie playlist, wyszukiwanie utworów i artystów oraz personalizowane rekomendacje. Projekt został zrealizowany z wykorzystaniem najnowszych technologii webowych, zapewniając płynne działanie i responsywny design.

Kluczowe funkcjonalności obejmują system autentykacji użytkowników, integrację z API muzycznymi, zaawansowane zarządzanie stanem aplikacji oraz optymalizację pod kątem wydajności i UX.`,
      image: "/spotifu.png",
      category: "frontend" as const,
      liveLink: "https://spotifu-demo.vercel.app",
      linkSource: "https://github.com/immois/astro-zen",
      screenshots: ["/spotifu.png"],
      techStack: [
        "React",
        "TypeScript",
        "Next.js",
        "Tailwind CSS",
        "Redux Toolkit",
        "React Query",
        "Spotify Web API",
        "Axios",
        "React Player",
        "Zustand",
      ],
      architecture: `Aplikacja została zbudowana w architekturze komponentowej z wykorzystaniem React i Next.js. Zarządzanie stanem globalnym odbywa się poprzez Redux Toolkit i Zustand dla różnych warstw danych.

Warstwa prezentacji jest w pełni responsywna dzięki Tailwind CSS, a komunikacja z API muzycznymi jest obsługiwana przez React Query, co zapewnia efektywne cachowanie i synchronizację danych.

Routing aplikacji wykorzystuje App Router z Next.js 13+, co umożliwia server-side rendering dla lepszego SEO i wydajności. Odtwarzacz muzyczny został zaimplementowany z użyciem React Player z customowymi kontrolkami.

Projekt stosuje atomic design pattern dla organizacji komponentów oraz implementuje lazy loading i code splitting dla optymalizacji wydajności.`,
    },
    {
      slug: "shopp-app",
      name: "Shopp App",
      summary: "Platforma e-commerce replikująca kluczowe funkcje Shopify.",
      description: `Shopp App to zaawansowana platforma e-commerce, zaprojektowana jako alternatywa dla popularnych rozwiązań sprzedażowych online. Aplikacja umożliwia tworzenie i zarządzanie sklepem internetowym z pełnym zakresem funkcjonalności.

System oferuje kompleksowe zarządzanie produktami, kategoriami, zamówieniami oraz płatnościami. Zaimplementowano zaawansowany koszyk zakupowy, system rabatowy oraz integrację z popularnymi bramkami płatności.

Projekt kładzie duży nacisk na doświadczenie użytkownika, oferując intuicyjny panel administracyjny oraz responsywny interfejs dla klientów końcowych. Wszystkie kluczowe operacje są zoptymalizowane pod kątem wydajności i bezpieczeństwa transakcji.`,
      image: "/shopify-clon.png",
      category: "frontend" as const,
      liveLink: "https://shopp-demo.vercel.app",
      linkSource: "https://github.com/immois/astro-zen",
      screenshots: ["/shopify-clon.png"],
      techStack: [
        "React",
        "TypeScript",
        "Next.js",
        "Tailwind CSS",
        "Redux Toolkit",
        "Stripe API",
        "Prisma",
        "PostgreSQL",
        "React Hook Form",
        "Zod",
      ],
      architecture: `Aplikacja została zbudowana w architekturze full-stack z wykorzystaniem Next.js 14 i API Routes. Backend wykorzystuje Prisma ORM do komunikacji z bazą danych PostgreSQL, zapewniając type-safety na każdym poziomie aplikacji.

System płatności został zintegrowany z Stripe, co gwarantuje bezpieczne przetwarzanie transakcji zgodnie z najwyższymi standardami bezpieczeństwa (PCI DSS). Wszystkie formularze są walidowane za pomocą React Hook Form i Zod.

Zarządzanie stanem aplikacji odbywa się przez Redux Toolkit z wykorzystaniem RTK Query do efektywnego cachowania danych produktowych. Zaimplementowano Server-Side Rendering dla lepszego SEO oraz optymalizację obrazów produktów.

Projekt wykorzystuje middleware do autoryzacji, rate limiting oraz zabezpieczeń CSRF. Dane sesji są przechowywane w bezpiecznych cookie z flagami httpOnly i secure.`,
    },
    {
      slug: "clontagram",
      name: "ClonTagram",
      summary: "Sieć społecznościowa replikująca funkcje Instagrama.",
      description: `ClonTagram to kompleksowa platforma społecznościowa inspirowana Instagram, oferująca użytkownikom możliwość dzielenia się zdjęciami, filmami oraz nawiązywania kontaktów z innymi użytkownikami.

Aplikacja umożliwia publikowanie postów z wieloma zdjęciami, dodawanie filtrów, geolokalizacji oraz tagowanie innych użytkowników. System zawiera również funkcję stories, które znikają po 24 godzinach, oraz sekcję wiadomości prywatnych z możliwością czatu w czasie rzeczywistym.

Projekt został zaprojektowany z myślą o skalowalności i wydajności, obsługując duże wolumeny treści multimedialnych oraz zapewniając szybkie ładowanie feedu z wykorzystaniem infinite scroll i optymistycznych aktualizacji UI.`,
      image: "/clone-ig.png",
      category: "frontend" as const,
      liveLink: "https://clontagram-demo.vercel.app",
      linkSource: "https://github.com/immois/astro-zen",
      screenshots: ["/clone-ig.png"],
      techStack: [
        "React",
        "TypeScript",
        "Next.js",
        "Tailwind CSS",
        "Zustand",
        "Socket.io",
        "Cloudinary",
        "Prisma",
        "MongoDB",
        "React Query",
      ],
      architecture: `Aplikacja wykorzystuje architekturę hybrydową z Next.js, łącząc Server-Side Rendering dla publicznych profili z Client-Side Rendering dla dynamicznych feedów. MongoDB jako baza NoSQL zapewnia elastyczność w przechowywaniu różnorodnych typów postów.

Real-time chat został zaimplementowany przy użyciu Socket.io, umożliwiając natychmiastową wymianę wiadomości. Wszystkie media są przesyłane do Cloudinary z automatyczną optymalizacją rozmiaru i formatu (WebP/AVIF).

System powiadomień działa w czasie rzeczywistym, informując użytkowników o nowych polubeniach, komentarzach i obserwujących. Feed jest generowany algorytmicznie z uwzględnieniem popularności i czasu publikacji postów.

Zaimplementowano infinite scroll z wykorzystaniem Intersection Observer API oraz prefetching następnych stron. Optymistyczne aktualizacje UI sprawiają, że interakcje (polubienia, komentarze) są natychmiastowe, a synchronizacja z serwerem odbywa się w tle.`,
    },
    {
      slug: "tasky",
      name: "Tasky",
      summary:
        "Aplikacja na Androida do planowania dnia — wydarzenia, zadania i przypomnienia w jednym miejscu, także bez internetu.",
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
        "Gra na Androida, w której przez 3 sekundy zapamiętujesz szkic, a potem rysujesz go z pamięci — z trzema trybami gry, punktacją i sklepem z nagrodami.",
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
        "REST API w ASP.NET Core do obsługi magazynu — z logowaniem JWT, rolami użytkowników i generowaniem dokumentów PDF.",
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
        "Klon klasycznej gry Battle City z konsoli NES, napisany w Pythonie i Pygame — z niszczeniem murów i przeciwnikiem sterowanym przez komputer.",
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
    description: `Cześć, jestem Artur. Najwięcej satysfakcji daje mi moment, w którym ręczna, czasochłonna czynność zamienia się w kilka kliknięć — i właśnie takimi rzeczami zajmuję się zawodowo od 2021 roku. Na co dzień pracuję na każdej warstwie: od bazy danych, przez backend, po interfejs użytkownika. Dzięki temu widzę całe rozwiązanie, a nie tylko jego fragment.

Zanim zacznę programować, chcę dobrze poznać proces, który mam poprawić, i ludzi, którzy będą z tego korzystać. Cenię prostotę, przewidywalne działanie i kod, do którego za rok łatwo wrócić.

Poza projektami komercyjnymi rozwijam się w natywnym Androidzie — Kotlin i Jetpack Compose. Efekty znajdziesz wyżej, w zakładce Mobile.`,
    image: "/artur-big.jpeg",
  },
};
