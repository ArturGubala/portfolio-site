import type { SiteConfig, SiteContent } from "@types";

export const CONFIG_EN: SiteConfig = {
  title: "Artur Gubała — Software Developer",
  author: "Artur Gubała",
  description:
    "I build software that streamlines business processes and automates everyday work. I work with ERP systems, databases, and web and mobile applications, combining different technologies into cohesive solutions.",
  lang: "en",
  siteLogo: "/artur-small.jpeg",
  navLinks: [
    { text: "Experience", href: "#experience" },
    { text: "Projects", href: "#projects" },
    { text: "About", href: "#about" },
    { text: "Contact", href: "#contact" },
  ],
  socialLinks: [
    { text: "GitHub", href: "https://github.com/ArturGubala" },
    { text: "LinkedIn", href: "https://www.linkedin.com/in/artur-gubala" },
  ],
  socialImage: "/og-en.png",
};

export const CONTENT_EN: SiteContent = {
  hero: {
    name: "Artur Gubała",
    specialty: "Software Developer",
    summary:
      "I build software that streamlines business processes and automates everyday work. I work with ERP systems, databases, and web and mobile applications, combining different technologies into cohesive solutions.",
    email: "example@email.com",
  },
  experience: [
    {
      company: "Prospeo",
      position: "Developer",
      startDate: "Apr 2026",
      endDate: "Now",
      summary: [
        "Design and development of solutions for Comarch ERP systems, including reports, extensions, add-ons, and dedicated applications.",
        "Working with Microsoft SQL Server, including writing and optimizing SQL queries, designing stored procedures, and processing data for reporting, integrations, and business solutions.",
      ],
    },
    {
      company: "ArtexIT",
      position: "Backend & Mobile Developer",
      startDate: "Sep 2021",
      endDate: "Mar 2026",
      summary: [
        {
          title: "Reporting and databases",
          description:
            "Design and optimization of business reports based on data from various PCBiznes system modules. Development of advanced SQL queries, stored procedures and triggers in the Firebird database.",
        },
        {
          title: "System development and integrations",
          description:
            "Development of the PCBiznes system through dedicated modules, extensions and integrations. Design and maintenance of a REST API, as well as integration with e-commerce platforms to synchronize orders, products and inventory levels.",
        },
        {
          title: "Mobile applications",
          description:
            "Development and maintenance of mobile applications that work with the PCBiznes system. Implementation of new features, API integration and performance optimization.",
        },
      ],
    },
  ],
  projects: [
    {
      name: "Tasky",
      summary:
        "A day planner for Android that brings tasks, events and reminders together in one app. Designed for quick access to the most important information, even without an internet connection.",
      linkSource: "https://github.com/ArturGubala/Tasky",
      image: "/projects/tasky/tasky-card.webp",
      category: "mobile" as const,
      technologies: ["Kotlin", "Jetpack Compose", "Room", "MVI"],
      slug: "tasky",
    },
    {
      name: "ScribbleDash",
      summary:
        "A mobile game that tests memory and precision. Memorise the sketch on the screen, then redraw it from memory. Three game modes, a scoring system and a rewards shop keep things interesting.",
      linkSource: "https://github.com/ArturGubala/ScribbleDash",
      image: "/projects/scribbledash/scribbledash-card.webp",
      category: "mobile" as const,
      technologies: ["Kotlin", "Jetpack Compose", "Canvas", "Room", "MVI"],
      slug: "scribbledash",
    },
    {
      name: "KwiatkiBeatkiAPI",
      summary:
        "The backend of a stock management application, built with ASP.NET Core. It exposes a REST API, handles JWT authentication and user roles, and generates PDF documents.",
      linkSource: "https://github.com/ArturGubala/KwiatkiBeatkiAPI",
      image: "/projects/kwiatki-beatki-api/kwiatki-beatki-api-card.webp",
      category: "backend" as const,
      technologies: ["ASP.NET Core", "REST API", "JWT"],
      slug: "kwiatki-beatki-api",
    },
    {
      name: "Battle City Clone",
      summary:
        "A clone of the NES classic Battle City, built in Python with Pygame. It features tank movement, destructible obstacles and a computer-controlled enemy.",
      linkSource: "https://github.com/ArturGubala/Battle-City-Clone",
      image: "/projects/battle-city-clone/battle-city-clone-card.webp",
      category: "other" as const,
      technologies: ["Python", "Pygame"],
      slug: "battle-city-clone",
    },
  ],
  ui: {
    heroCtaButton: "Get in Touch",
    experienceTitle: "Work Experience",
    projectsTitle: "Featured Projects",
    aboutTitle: "About Me",
    projectSource: "Source",
    projectPreview: "Preview",
    projectViewDetails: "View Details",
    projectTechnologies: "Technologies",
    projectTabFrontend: "Frontend",
    projectTabBackend: "Backend",
    projectTabMobile: "Mobile",
    projectTabOther: "Other",
    projectsEmptyState: "No projects available yet. Stay tuned!",
    contactTitle: "Get in Touch",
    contactDescription:
      "Have a project idea, a question or a proposal to work together? Drop me a line. I'd be happy to talk about what we can create together.",
    contactNameLabel: "Name",
    contactNamePlaceholder: "Your name",
    contactEmailLabel: "Email",
    contactEmailPlaceholder: "your@email.com",
    contactMessageLabel: "Message",
    contactMessagePlaceholder: "Your message...",
    contactSubmitButton: "Send Message",
    contactSuccessMessage:
      "Thank you! Your message has been sent successfully.",
    contactErrorMessage: "Something went wrong. Please try again later.",
    contactCaptchaError: "Please complete the captcha verification.",
    // Project detail page
    projectDetailBack: "Back to Portfolio",
    projectDetailGeneral: "General Information",
    projectDetailTech: "Technical Details",
    projectDetailTechStack: "Tech Stack",
    projectDetailArchitecture: "Architecture",
    projectDetailLive: "View Live",
    projectDetailSource: "Source Code",
    projectDetailDownload: "Download",
    projectDetailScreenshots: "Screenshots",
    projectDetailDiagrams: "Diagrams",
    gallery: {
      close: "Close gallery",
      previous: "Previous image",
      next: "Next image",
      enterFullscreen: "Full screen",
      exitFullscreen: "Exit full screen",
    },
  },
  projectDetails: [
    {
      slug: "tasky",
      name: "Tasky",
      summary:
        "A day planner for Android that brings tasks, events and reminders together in one app. Designed for quick access to the most important information, even without an internet connection.",
      description: `Tasky is a native Android agenda app that brings events, tasks and reminders together in a single day view. It covers the full user journey — from sign-up and login, through the daily plan, to editing details and notifications.

The main screen shows the agenda for the selected day, with a horizontal date picker (±15 days), a calendar and a current-time indicator. New entries are added from the "+" button menu, and every item can be opened, edited or deleted from its context menu. Tasks can be marked as done right from the list.

Events have a start and end time, a reminder, up to 10 photos (automatically compressed to 1 MB max) and a list of attendees split into going and not going. Permissions depend on the role: the creator can edit the whole event, while attendees can only view it and set their own reminder.

The app is offline-first — after the first login it works without internet, and changes sync with the server in the background once the connection is back. Local notifications remind about upcoming entries, and tapping a notification opens the item's details. The UI supports light and dark mode and adapts its layout to phones and tablets in both orientations.`,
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
      architecture: `The app follows Clean Architecture, with presentation, domain and data layers grouped by feature (auth, agenda, core). The presentation layer uses the MVI pattern: every screen has a ViewModel that exposes immutable state via StateFlow, receives user actions and emits one-off events (navigation, messages) through a Channel. The UI is written entirely in Jetpack Compose, with a custom design system built on Material 3.

Repositories are offline-first: every change is written to the Room database first — the single source of truth for the UI — and only then sent to the API. If a request fails, the operation is stored in pending-sync tables and WorkManager retries it with exponential backoff once the device is back online. A separate periodic worker fetches the agenda from the server, and conflicts are resolved with a last-write-wins strategy.

Networking is handled by Ktor, with an API key and automatic Bearer token refresh. Session data is stored in DataStore and encrypted with AES using a key from the Android Keystore. Event photos are compressed on the device and uploaded in two steps: directly to S3 via a generated URL, then confirmed with the API. Notifications are scheduled with AlarmManager, and scheduled alarms and tokens are cleared on logout.

Dependencies are injected with Koin, and errors are modelled with a typed Result<T, DataError> wrapper that the UI maps to readable messages.`,
      diagrams: ["/projects/tasky/tasky-architecture.svg"],
    },
    {
      slug: "scribbledash",
      name: "ScribbleDash",
      summary:
        "A mobile game that tests memory and precision. Memorise the sketch on the screen, then redraw it from memory. Three game modes, a scoring system and a rewards shop keep things interesting.",
      description: `ScribbleDash is a native Android game that tests visual memory and drawing precision. At the start of each round the player sees a simple sketch for 3 seconds — one of 34 templates, such as a helicopter, a cat or a rocket — and once it disappears, redraws it from memory with a finger. The app compares the drawing with the template and immediately shows a percentage score, a rating from "Oops" to "Woohoo!" and both drawings side by side.

There are three game modes: One Round Wonder (a single round focused on accuracy), Speed Draw (as many drawings as possible in 45 seconds — only those scoring at least 40% count) and Endless Mode (keep drawing for as long as the score stays at 70% or more). Before starting, the player picks a difficulty level — Beginner, Challenging or Master — which decides how precisely the lines of the template have to be hit. The canvas supports undo and redo for the last 5 moves.

Every round earns coins — the better the score and the higher the difficulty, the more coins. They can be spent in the shop on pen colours (including a rainbow gradient) and canvas backgrounds (colours plus wood and paper textures) in Basic, Premium and Legendary tiers. Selected items immediately change how the canvas looks in the game. The statistics screen keeps records for Speed Draw and Endless — the highest accuracy and the most drawings — and a new record is highlighted on the game summary. All progress is stored locally on the device.`,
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
      architecture: `The app is organised by feature (home, gameplay, statistics, shop), with separate presentation, domain and data layers. The presentation layer uses the MVI pattern: every screen has a ViewModel that exposes immutable state via StateFlow, receives user actions and emits one-off events (such as navigation) through a Channel. The UI is written entirely in Jetpack Compose, with custom components, typography and colours built on Material 3. The gameplay, result and summary screens belong to a nested navigation graph and share a single ViewModel, and routes with arguments (game mode, difficulty level) are type-safe thanks to Kotlinx Serialization.

Drawing happens on a Compose Canvas: drag gestures are stored in the state as lists of points, and lines are smoothed with quadratic curves. Undo and redo work on two stacks capped at 5 steps. The templates are vector XML files that the app parses itself (XmlPullParser + PathParser) into Path objects and scales to the canvas size.

Scoring runs in the background on Dispatchers.Default. Both drawings are normalised to a shared 500 × 500 px space and rasterised into bitmaps: the template with a thick line whose width depends on the difficulty level, and the player's drawing with a thin one. The score is the share of the player's pixels that hit the template's outline (with a one-pixel tolerance) — thanks to normalisation it does not matter where on the canvas or at what scale the drawing was made. The rating and the coin reward (a 0.5 / 1 / 1.75 multiplier for the respective difficulty levels) are derived from that score.

Statistics, the coin wallet and shop items are stored in Room. The database is seeded on first launch (30 items, statistics records and an empty wallet), and the shop observes the balance and item lists as Flows, so a purchase refreshes the UI right away. Repositories are hidden behind domain interfaces, and dependencies are injected with Koin. The preview countdown and the Speed Draw time limit are handled by a custom coroutine-based timer that pauses while the next template is being previewed.`,
      diagrams: [
        "/projects/scribbledash/scribbledash-architecture.svg",
        "/projects/scribbledash/scribbledash-scoring.svg",
      ],
    },
    {
      slug: "kwiatki-beatki-api",
      name: "KwiatkiBeatkiAPI",
      summary:
        "The backend of a stock management application, built with ASP.NET Core. It exposes a REST API, handles JWT authentication and user roles, and generates PDF documents.",
      description: `KwiatkiBeatkiAPI is a backend for managing items and stock documents. It exposes a REST API that a web or mobile app can use.

It covers item and producer records, documents with automatic numbering and PDF printouts. Access is based on sign-in and user roles, and the whole API is documented in Swagger.`,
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
      architecture: `The application is split into controllers, services and a data layer. The logic lives in services, and clients receive DTOs instead of database entities. Data is stored in SQL Server and handled by Entity Framework Core with migrations.

Access is secured with JWTs, with token refresh and roles. Input is checked by FluentValidation, and all other errors are caught by a shared middleware that turns them into the right HTTP status codes.`,
      diagrams: [
        "/projects/kwiatki-beatki-api/kwiatki-beatki-api-architecture.svg",
        "/projects/kwiatki-beatki-api/kwiatki-beatki-api-database.svg",
      ],
    },
    {
      slug: "battle-city-clone",
      name: "Battle City Clone",
      summary:
        "A clone of the NES classic Battle City, built in Python with Pygame. It features tank movement, destructible obstacles and a computer-controlled enemy.",
      description: `Battle City Clone is a simplified version of the well-known tank game. The player drives around a stage full of brick walls, shoots and fights an enemy that moves on its own.

Walls can be destroyed with bullets, while the steel border of the stage is unbreakable. Tank movement is animated, and the game gently helps the player line up with narrow gaps when turning.`,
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
      architecture: `The code is split in the spirit of MVC. The Game class runs the main game loop, ScreenHandler holds and draws the objects, and MoveController handles movement, shots and collisions.

The stage is made of layers prepared in the Tiled editor and loaded from CSV files, so its layout can be changed without touching the code. The enemy detects obstacles around it and uses that to pick its next direction at random.`,
      diagrams: [
        "/projects/battle-city-clone/battle-city-clone-architecture.svg",
      ],
    },
  ],
  about: {
    description: `Hi, I'm Artur. I've been building business software professionally since 2021, and day to day I deal with every layer of an application: from the database, through the backend, to the user interface. That way I see the whole solution, not just one piece of it. What I enjoy most is turning manual, time-consuming work into a few clicks.

Before I start programming, I want to really understand the process I'm improving and the people who will use the result. I value simplicity, predictable behavior and code that's easy to come back to a year later.

Outside of commercial projects, I'm growing as a native Android developer with Kotlin and Jetpack Compose — you'll find the results above, in the Mobile tab.`,
    image: "/artur-big.jpeg",
  },
};
