import type { SiteConfig, SiteContent } from "@types";

export const CONFIG_EN: SiteConfig = {
  title: "Artur Gubała — Fullstack Developer",
  author: "Artur Gubała",
  description:
    "I build business applications in C# and develop solutions based on ERP systems (PCBiznes, Comarch). I specialize in mobile (Android & iOS) applications that streamline daily business operations and automate processes.",
  lang: "en",
  siteLogo: "/artur-small.jpeg",
  navLinks: [
    { text: "Experience", href: "#experience" },
    { text: "Projects", href: "#projects" },
    { text: "About", href: "#about" },
    { text: "Contact", href: "#contact" },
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

export const CONTENT_EN: SiteContent = {
  hero: {
    name: "Artur Gubała",
    specialty: "Fullstack Developer",
    summary:
      "I build business applications in C# and develop solutions based on ERP systems (PCBiznes, Comarch). I specialize in mobile (Android & iOS) applications that streamline daily business operations and automate processes.",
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
        "Design and optimization of reports based on data from various PCBiznes system modules, using the Firebird database (advanced SQL queries, stored procedures, triggers) to ensure accurate and up-to-date business insights.",
        "Development of custom extensions for the PCBiznes system, including dedicated modules and integrations. Maintenance and further development of a REST API used by mobile applications. Integration with e-commerce platforms to enable data synchronization (orders, products, inventory levels).",
        "Development and maintenance of mobile applications supporting daily work with the PCBiznes system, including implementation of new features, performance optimization, and integration with APIs and backend systems.",
      ],
    },
  ],
  projects: [
    {
      name: "Spotifu Music",
      summary: "A music streaming app that emulates Spotify's core features.",
      linkPreview: "/",
      linkSource: "https://github.com/immois/astro-zen",
      image: "/spotifu.png",
      category: "frontend" as const,
      slug: "spotifu-music",
    },
    {
      name: "Shopp App",
      summary: "An e-commerce platform that replicates Shopify's key features.",
      linkPreview: "/",
      linkSource: "https://github.com/immois/astro-zen",
      image: "/shopify-clon.png",
      category: "frontend" as const,
      slug: "shopp-app",
    },
    {
      name: "ClonTagram",
      summary: "A social network that replicates the features of Instagram",
      linkPreview: "/",
      linkSource: "https://github.com/immois/astro-zen",
      image: "/clone-ig.png",
      category: "frontend" as const,
      slug: "clontagram",
    },
    {
      name: "Tasky",
      summary:
        "An Android app for planning your day — events, tasks and reminders in one place, even without internet.",
      linkSource: "https://github.com/ArturGubala/Tasky",
      image: "/projects/tasky/tasky-card.webp",
      category: "mobile" as const,
      slug: "tasky",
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
    projectTabFrontend: "Frontend",
    projectTabBackend: "Backend",
    projectTabMobile: "Mobile",
    projectTabOther: "Other",
    projectsEmptyState: "No projects available yet. Stay tuned!",
    contactTitle: "Get in Touch",
    contactDescription:
      "Have a question or want to work together? Send me a message and I'll get back to you as soon as possible.",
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
  },
  projectDetails: [
    {
      slug: "spotifu-music",
      name: "Spotifu Music",
      summary: "A music streaming app that emulates Spotify's core features.",
      description: `Spotifu Music is a modern music streaming application built as a clone of Spotify's functionality. The project was created with the goal of providing users with an intuitive interface for discovering, playing, and managing music.

The application offers full music player functionality, including playlist creation, song and artist search, and personalized recommendations. The project was built using the latest web technologies, ensuring smooth performance and responsive design.

Key features include user authentication system, integration with music APIs, advanced application state management, and optimization for performance and UX.`,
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
      architecture: `The application was built using a component-based architecture with React and Next.js. Global state management is handled through Redux Toolkit and Zustand for different data layers.

The presentation layer is fully responsive thanks to Tailwind CSS, and communication with music APIs is handled by React Query, which provides efficient caching and data synchronization.

The application routing uses App Router from Next.js 13+, which enables server-side rendering for better SEO and performance. The music player was implemented using React Player with custom controls.

The project follows the atomic design pattern for component organization and implements lazy loading and code splitting for performance optimization.`,
    },
    {
      slug: "shopp-app",
      name: "Shopp App",
      summary: "An e-commerce platform that replicates Shopify's key features.",
      description: `Shopp App is an advanced e-commerce platform designed as an alternative to popular online sales solutions. The application enables creating and managing an online store with a full range of functionality.

The system offers comprehensive product management, categories, orders, and payments. An advanced shopping cart, discount system, and integration with popular payment gateways have been implemented.

The project places great emphasis on user experience, offering an intuitive admin panel and responsive interface for end customers. All key operations are optimized for performance and transaction security.`,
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
      architecture: `The application was built using a full-stack architecture with Next.js 14 and API Routes. The backend uses Prisma ORM to communicate with PostgreSQL database, ensuring type-safety at every level of the application.

The payment system was integrated with Stripe, guaranteeing secure transaction processing according to the highest security standards (PCI DSS). All forms are validated using React Hook Form and Zod.

Application state management is handled through Redux Toolkit using RTK Query for efficient product data caching. Server-Side Rendering was implemented for better SEO and product image optimization.

The project uses middleware for authorization, rate limiting, and CSRF protection. Session data is stored in secure cookies with httpOnly and secure flags.`,
    },
    {
      slug: "clontagram",
      name: "ClonTagram",
      summary: "A social network that replicates the features of Instagram",
      description: `ClonTagram is a comprehensive social platform inspired by Instagram, offering users the ability to share photos, videos, and connect with other users.

The application enables publishing posts with multiple photos, adding filters, geolocation, and tagging other users. The system also includes a stories feature that disappears after 24 hours, and a private messaging section with real-time chat capability.

The project was designed with scalability and performance in mind, handling large volumes of multimedia content and ensuring fast feed loading using infinite scroll and optimistic UI updates.`,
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
      architecture: `The application uses a hybrid architecture with Next.js, combining Server-Side Rendering for public profiles with Client-Side Rendering for dynamic feeds. MongoDB as a NoSQL database provides flexibility in storing various types of posts.

Real-time chat was implemented using Socket.io, enabling instant message exchange. All media is uploaded to Cloudinary with automatic size and format optimization (WebP/AVIF).

The notification system works in real-time, informing users about new likes, comments, and followers. The feed is generated algorithmically taking into account the popularity and publication time of posts.

Infinite scroll was implemented using the Intersection Observer API and prefetching of next pages. Optimistic UI updates make interactions (likes, comments) instant, while synchronization with the server happens in the background.`,
    },
    {
      slug: "tasky",
      name: "Tasky",
      summary:
        "An Android app for planning your day — events, tasks and reminders in one place, even without internet.",
      description: `Tasky is a native Android agenda app that brings events, tasks and reminders together in a single day view. It was built during a 12-week, one-on-one mentorship with Philipp Lackner and covers the full user journey — from sign-up and login, through the daily plan, to editing details and notifications.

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
  ],
  about: {
    description: `Hi, I'm Artur — a developer who has been building software for businesses since 2021. I work mainly in C#, connecting ERP systems with applications that make everyday work genuinely easier: from reports and extensions, through integrations and REST APIs, to mobile apps for Android and iOS.

During more than four years at ArtexIT, I built solutions around the PCBiznes system — writing advanced queries, stored procedures and triggers in Firebird, developing dedicated modules and e-commerce integrations, and building mobile apps powered by the company's API. Today at Prospeo, I work with Comarch ERP and Microsoft SQL Server, creating reports, add-ons and dedicated applications.

What I enjoy most is the moment a manual, time-consuming process turns into a few clicks. That's why, before writing any code, I make sure I understand how the business works and what its people actually need. I focus on solutions that are easy to use, perform well and are simple to extend.`,
    image: "/artur-big.jpeg",
  },
};
