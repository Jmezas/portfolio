import type { SiteTranslation } from '@/types';

/**
 * Traducción al inglés de `content/site.ts`.
 *
 * Sólo textos. Experiencia y proyectos se enlazan por `id`; fechas, enlaces,
 * imágenes y tecnologías se toman del archivo base. Si agregas un puesto o un
 * proyecto allá y olvidas traducirlo aquí, el build falla y dice cuál falta.
 */
export const en: SiteTranslation = {
  meta: {
    description:
      'Systems Engineer with 8+ years building enterprise software: APIs with .NET, Node.js and Java, Angular frontends, Flutter mobile apps and AWS infrastructure with Docker.',
    keywords: [
      'Jhaser Meza',
      'systems engineer',
      'full stack developer',
      'software engineer',
      '.NET',
      'Node.js',
      'NestJS',
      'Angular',
      'Flutter',
      'AWS',
      'Docker',
      'Lima',
      'Peru',
      'remote',
    ],
  },

  person: {
    role: 'Systems Engineer · Full Stack, Flutter & Cloud',
    bio:
      'I design and build enterprise systems end to end: backend and database architecture, web interfaces, mobile apps with Flutter and Kotlin, and cloud deployment. I work with agile methods, care about clear documentation and ship software that can be maintained.',
    location: 'Lima, Peru',
    avatarCaption: 'Lima, Peru',
    availability: 'Available for consulting and freelance projects',
  },

  robotMessages: [
    'Flutter on the phone, NestJS on the server. Favorite combo.',
    'Seven Flutter apps in production and counting.',
    'Coffee, Docker and PostgreSQL. In that order.',
    'Lima, GMT-5. Online most of the time.',
  ],

  now: [
    'Building new modules of the ACID ERP for industrial clients.',
    'Automating deployments with GitHub Actions and Docker on AWS.',
    'Going deeper into Kubernetes and event-driven architectures with Kafka.',
  ],

  experience: {
    gorydata: {
      role: 'Full stack consultant and developer (freelance)',
      summary: 'Consulting and development of ERP systems and custom solutions for commercial and industrial clients.',
      highlights: [
        'Designed the full architecture of the ACID ERP: 15 web modules and a 14-module Flutter mobile app, with technical documentation covering use cases, flow diagrams and user manuals.',
        'Built the ERP Flutter app (sales, purchases, collections, transfers, dispatches, rentals, loans) with BLoC, geolocation and PDF receipts issued from the phone.',
        'Integrated the services of SUNAT, Peru’s tax authority (SIRE and PLE), to sync accounting and tax data automatically and comply with electronic invoicing.',
        'Set up continuous deployment pipelines with Docker on AWS (ECR) and manage Ubuntu servers with nginx, PostgreSQL and SSL certificates for several clients.',
        'Optimized SQL Server queries and stored procedures, cutting response times of financial and operational reports.',
      ],
    },
    gestyde: {
      role: 'Web application analyst programmer',
      summary: 'Web and mobile application development with Scrum for commercial operations.',
      highlights: [
        'Implemented REST APIs with .NET 5, Node.js and NestJS using hexagonal architecture and DDD, which improved code maintainability.',
        'Built reusable Angular components and cross-platform mobile apps with Flutter and Ionic.',
        'Automated business processes with scheduled Python jobs, reducing manual work.',
        'Continuous deployment with Docker on AWS, unit tests and service documentation with Swagger.',
      ],
    },
    inetum: {
      role: 'Analyst developer · project for Belcorp',
      highlights: [
        'Designed REST APIs with .NET 5 and NestJS under hexagonal architecture, reducing coupling between modules.',
        'Modeled PostgreSQL structures optimized for query response times.',
        'Established continuous deployment pipelines with Docker on AWS and IIS, with fewer errors in production.',
        'Documented the services with Swagger and covered the code with unit and functional tests.',
      ],
    },
    protiviti: {
      role: '.NET analyst programmer · project for SGS',
      highlights: [
        'Implemented a microservices architecture with Node.js that let each service scale independently.',
        'Built REST and SOAP APIs with .NET Core 2.1, documented with Swagger/OpenAPI, for integrations with external systems.',
        'Worked with SQL Server, MySQL, MongoDB and PostgreSQL, including stored procedures and functions in T-SQL.',
        'Built responsive interfaces with Angular and PrimeNG; testing with SOAP UI and Postman.',
      ],
    },
    sst: {
      role: 'Analyst programmer',
      highlights: [
        'Built REST and SOAP APIs with .NET Core 2.1, Node.js and Java (Spring Framework, JEE) applying MVC and aspect-oriented programming.',
        'Implemented the persistence layer with Hibernate (JPA), simplifying data access.',
        'Built microservices with Node.js and frontends with Angular, Bootstrap and PUG.',
        'Optimized database operations with stored procedures and functions in T-SQL.',
      ],
    },
    quanta: {
      role: 'Web application developer',
      highlights: [
        'Designed layered web applications combining Java (Spring, JEE, JPA) and .NET with Dapper as a micro-ORM.',
        'Modeled normalized SQL Server databases with optimized stored procedures.',
        'Built responsive interfaces with Bootstrap 3 and jQuery; deployment on IIS.',
      ],
    },
    'socios-en-salud': {
      role: 'Web and mobile developer',
      highlights: [
        'Developed web and mobile applications for Android and iOS with a layered architecture.',
        'Designed SQL Server databases with Dapper as the data access layer.',
        'Interfaces with Material Design, Bootstrap, jQuery and AJAX; SOAP and REST service testing with SOAP UI.',
      ],
    },
  },

  projects: {
    'control-votacion': {
      title: 'QR voting control',
      client: 'Assemblies and unions',
      description:
        'Flutter app that reads the QR code on each member’s credential and tells instantly whether they can vote. It records attendance with photo and signature, generates the PDF report and works offline.',
      details: {
        context:
          'At an assembly, hundreds of credentials must be verified in minutes, with a record of who attended. The app resolves the voting rule on the spot and keeps the evidence on the phone.',
        role: 'Full product: design, development, packaging and an update process that never loses data.',
        highlights: [
          'QR scan and a full-screen verdict in green or red with the reason, vibration and member details.',
          'Local member registry in SQLite with import from Excel or CSV, plus create, edit and search.',
          'Daily attendance without duplicates, with photo and on-screen signature; images compressed from several MB to about 200 KB.',
          'PDF report to print or share, and a full backup in a .zip file with restore.',
          'Light and dark theme, phone and tablet layouts, built-in help on every screen.',
        ],
      },
    },
    'erp-acid-app': {
      title: 'ACID ERP · Mobile app',
      description:
        'Flutter app for Android and iOS that brings the ERP to the phone: sales, purchases, collections, transfers, dispatches, rentals and loans, with PDF receipts and access based on the user’s role.',
      details: {
        context:
          'Salespeople, collectors and warehouse staff needed to work outside the office without depending on the web app. The app uses the same API as the ERP and shows only the modules enabled for each role.',
        role: 'App design, BLoC architecture, API integration and release.',
        highlights: [
          '14 modules: products, purchases, sales, accounts receivable and payable, advances, returns, transfers, dispatches, rentals, loans, collectors and security.',
          'Sales and purchase flows with a summary before saving, several payment methods and trade-ins.',
          'PDF receipts to view and share from the phone; secure session with encrypted storage.',
          'Geolocation of collections and dispatches in the field.',
          'Illustrated user manual to train staff.',
        ],
      },
    },
    'mini-erp-app': {
      title: 'Mini ERP · Flutter app',
      description:
        'Flutter app for Android, iOS and Windows that complements the Integra point of sale: sales, quotes, cash register, inventory, stock ledger, accounts receivable and reports with charts, with role permissions taken from the same API as the web app.',
      details: {
        context:
          'The web point of sale was already running; what was missing was operating from the phone and from Windows machines in the store without duplicating business rules. The app consumes the microservices API gateway and shows only the screens enabled for the role.',
        role: 'App architecture, modules, gateway integration and architecture documentation for the team.',
        highlights: [
          'More than 20 modules: sales, sales notes, returns, quotes, cash register, purchases, products, price lists, stock, stock ledger, transfers, dispatches, customers, suppliers and reports.',
          'Menu and action buttons are built from the role’s permissions, the same ones the server validates.',
          'Dashboard with figures, trends, categories and low stock using fl_chart.',
          'PDF and Excel downloads, sharing by WhatsApp and email from the device.',
          'Single HTTP client with session renewal, timeouts and user-ready error messages.',
        ],
      },
    },
    'sistema-cbp': {
      title: 'CBP system · College of Biologists',
      client: 'Colegio de Biólogos del Perú',
      description:
        'Web system for the procedures of the Peruvian College of Biologists: step-by-step pre-registration and membership, role-based dashboards, documents, payments and a public search to verify a member’s standing.',
      details: {
        context:
          'Applicants and members handled their admission and verified standing through separate channels. The College needed a single system with validations, documents and public lookup.',
        highlights: [
          'Three-step pre-registration and staged membership: personal data, education and professional qualification, with progress visible on the dashboard.',
          'Role-based dashboards: the administrator sees indicators, pending items and records; the applicant sees their progress and downloads their record as a PDF.',
          'Public search by membership number, national ID or name, with data masked under Peru’s data protection law (Law 29733) and anti-bot verification.',
          'Documents on AWS S3, email with nodemailer and Excel export for the administrative team.',
        ],
      },
    },
    'palace-hotel': {
      title: 'Palace Hotel · PMS',
      description:
        'Multi-company hotel management system (PMS): room board, front desk, housekeeping, maintenance, billing and occupancy reports, built on NestJS microservices and an Angular dashboard.',
      details: {
        context:
          'A hotel needs to see in real time which room is free, dirty or occupied, and coordinate front desk, housekeeping and billing from the same system, with several companies in a single installation.',
        highlights: [
          'Room board by floor with operational and housekeeping status, and walk-in guest registration.',
          'Home dashboard with occupancy, arrivals, departures and in-house guests, computed by the API.',
          'Microservices architecture: IAM, PMS, billing, notifications and gateway, with BullMQ queues.',
          'Role-based access and configurable menus, with user management and password change.',
        ],
      },
    },
    'facturacion-electronica': {
      title: 'GroupFac · Electronic invoicing API',
      description:
        'Multi-company API to issue electronic tax documents to SUNAT, Peru’s tax authority: invoices, sales receipts, credit and debit notes, dispatch guides, withholdings, perceptions, daily summaries and voids. Portal with interactive documentation and copy-ready examples.',
      details: {
        context:
          'Each company registers its tax ID (RUC), digital certificate and SUNAT credentials, receives a token and issues first in SUNAT’s beta environment. When moving to production, the token, the document numbering and the integration code stay the same.',
        role: 'Backend architecture and development, SOAP integration with SUNAT, documentation portal in React and deployment with Docker.',
        highlights: [
          'DDD architecture by context (Company, ElectronicDocument, Shared), each with Application, Domain, Infrastructure and Interface layers.',
          'CQRS with MediatR: one command per use case (CreateInvoice, CreateCreditNote, CreateDispatchGuide, VoidDocument, RetryDocument) and separate queries.',
          'Validation with FluentValidation injected as a pipeline behavior: no request reaches the handler without being validated.',
          'Idempotent issuing, OSE style: the document is saved as PENDING before it is sent, retries reuse the record and an already accepted number returns 409.',
          'Company-token authentication in middleware, with per-request company context; centralized error handling and request logging.',
          'XML signing with each company’s certificate, SOAP delivery to SUNAT (invoices, summaries and guides), stored CDR and PDF with QR generated with QuestPDF.',
          'Files on Cloudflare R2 through the S3-compatible API; multi-stage Docker deployment on Alpine with nginx as the single entry point.',
          'Swagger with a security scheme, a health endpoint for SUNAT services and Nubefact-compatible responses to migrate integrations.',
        ],
      },
    },
    kippu: {
      title: 'Kippu · Condominium management',
      description:
        'Flutter app for condominium managers and residents: units, fees and payments, visitors, packages, maintenance, announcements, documents and expenses, with roles and several condominiums per user.',
      details: {
        context:
          'The same user can manage or live in several condominiums. The app separates what each role sees and switches condominium without signing in again.',
        role: 'Flutter app development, modular architecture and per-module testing with reports.',
        highlights: [
          'More than 25 modules: fees, payments with reconciliation, payment gateway, visitors, packages, maintenance with ratings, amenity bookings and tasks.',
          'Condominium switching (tenant switch) and configurable roles with per-screen permissions.',
          'Sign-in with Google and Facebook, and onboarding to link a unit.',
          'Per-module test reports documented in the repository.',
        ],
      },
    },
    citatik: {
      title: 'Citatik · Booking app',
      description:
        'Online booking for salons, barbershops and spas. Flutter app for the business staff: the day’s schedule on the phone, WhatsApp confirmations, customers, time blocks and push notifications. Customers book from the web.',
      details: {
        context:
          'Own product: a beauty business publishes its booking link, customers pick service, professional and time from the web, and the staff manages everything from the app.',
        role: 'Full product: Flutter app, Angular web dashboard, Next.js landing page and NestJS microservices API.',
        highlights: [
          'Daily schedule with a summary (appointments, to confirm, served, collected), filter by branch and professional, and automatic refresh.',
          'Appointment detail with call or WhatsApp with the message already written; confirm, reschedule, mark as served or cancel with a reason.',
          'New appointment from the counter, customer profile and history, time blocks and vacations.',
          'Push notifications with Firebase: new bookings and changes open the appointment directly.',
          'Light and dark mode following the system; same account as the web dashboard.',
        ],
      },
    },
    'erp-acid': {
      title: 'ACID ERP · Web',
      description:
        'ERP for commercial and industrial companies: sales, purchases, inventory, accounting and electronic invoicing integrated with SUNAT, Peru’s tax authority.',
      details: {
        context:
          'Commercial and industrial clients needed to replace manual processes and spreadsheets with a single system that keeps them tax compliant.',
        role: 'Architecture, backend, infrastructure and technical documentation.',
        highlights: [
          '15 web modules on a single API that also serves the mobile app.',
          'Integration with SUNAT’s SIRE and PLE for automatic accounting sync.',
          'Deployment with Docker on AWS and Ubuntu servers with nginx and SSL.',
        ],
      },
    },
    'credysur-app': {
      title: 'Credysur · Field app',
      description:
        'Native Android app in Kotlin for field advisors and sales agents of a microfinance company: routes with map, visits, collections, installment sales, end-of-day closing and approvals, with offline work and automatic sync.',
      details: {
        context:
          'Advisors visited customers, collected payments and sold loans in areas with no signal. They needed to record each action on the spot and have it sync by itself when back online.',
        role: 'Android app development in Kotlin, API integration and offline data handling.',
        highlights: [
          'Routes and customer map with GPS location, and field visits with their details.',
          'Collections: installments, debtors, payment recording and payment reports by advisor.',
          'Installment sales with a simulator, application approval and commission tracking for sales agents.',
          'Offline work with Room and WorkManager: operations are queued and sent on reconnect.',
          'Push notifications with Firebase and an end-of-day closing with a summary of the day.',
        ],
      },
    },
    'aracne-3': {
      title: 'Aracne 3',
      description: 'Commercial campaign management app, published on Google Play.',
    },
    'encuesta-campo-limpio': {
      title: 'PUA survey · Campo Limpio',
      description:
        'Flutter app to run field surveys at stores that sell agricultural pesticides. Step-by-step form, automatic commitment scoring, project indicators and Excel export, all offline.',
      details: {
        context:
          'Surveyors visit stores in areas with poor signal and needed to record 12 questions per store, see the result instantly and hand the data to the project team in order.',
        role: 'Full design and development of the app, including the question catalog and the scoring rule.',
        highlights: [
          'Five-section form with 12 questions generated from a catalog: changing a question does not require touching the screens.',
          'Automatic scoring in four levels, from high commitment to training priority, based on the positive answers.',
          'Local SQLite database with search, and indicators such as the share that knows Triple Rinsing and the share that takes part in campaigns.',
          'Excel export to share by WhatsApp, email or Drive; light and dark mode for phone and tablet.',
        ],
      },
    },
    'carp-app': {
      title: 'CARP · Road sign traceability',
      description:
        'Flutter app that scans the QR code on each road sign or sheet and shows its technical data sheet: material, retroreflection, batch, manufacturing date and production order.',
      details: {
        context:
          'Every sign manufactured must prove its origin and specifications to the client and the authority. With the QR code, anyone in the field sees the data sheet without calling the factory.',
        role: 'App development: scanning, API lookup and data sheet screens.',
        highlights: [
          'QR scanning with guided focus and real-time data sheet lookup.',
          'Data sheet with general data, technical specifications, material, screen printing and verified performance.',
          'Lookup history and company and contact settings.',
        ],
      },
    },
    credysur: {
      title: 'Loans and collections · Web',
      description:
        'Platform for a microfinance company: credit assessment, payment schedules, collections and portfolio reports.',
      details: {
        role: 'Financial backend, frontend and go-live.',
        highlights: [
          'Installment and interest calculation engine with decimal precision.',
          'Delinquency tracking and collection alerts by portfolio.',
          'Operational reports for management.',
        ],
      },
    },
    'shop-integra': {
      title: 'Point of sale and inventory',
      description:
        'Point-of-sale system that connects sales, cash register and inventory in real time for small and medium businesses.',
      details: {
        role: 'Data model design, API and deployment.',
        highlights: [
          'Stock synced across several points of sale.',
          'Catalog and reports optimized with PostgreSQL indexes and views.',
          'Electronic receipt issuing.',
        ],
      },
    },
  },

  education: [
    {
      institution: 'Universidad Peruana de Ciencias Aplicadas (UPC)',
      degree: 'Information Systems Engineering',
      period: '2025',
      detail: 'Professional engineering degree (January 2025). Bachelor’s degree (December 2023).',
    },
    {
      institution: 'Cibertec',
      degree: 'Computing and Informatics',
      period: '2016 — 2018',
      detail: 'Technical degree focused on software development and databases.',
    },
  ],

  certifications: [
    { name: 'Cross-Platform Application Management', issuer: 'Cibertec', year: '2018' },
    { name: 'Software Development and Database Implementation', issuer: 'Cibertec', year: '2017' },
    { name: 'Technical Support and Information Technology', issuer: 'Cibertec', year: '2016' },
  ],

  languages: [
    { name: 'Spanish', level: 'Native' },
    { name: 'English', level: 'Technical' },
  ],

  terms: {
    // Ubicaciones de la experiencia
    'Lima, Perú': 'Lima, Peru',
    'Lima, Perú · Remoto': 'Lima, Peru · Remote',
    // Grupos de habilidades
    Móvil: 'Mobile',
    Datos: 'Data',
    'Cloud y DevOps': 'Cloud & DevOps',
    'Arquitectura y método': 'Architecture & method',
    // Habilidades y tecnologías
    Geolocalización: 'Geolocation',
    'Almacenamiento seguro': 'Secure storage',
    'PDF en el dispositivo': 'On-device PDF',
    'Publicación en Play Store y App Store': 'Play Store and App Store releases',
    'Arquitectura hexagonal': 'Hexagonal architecture',
    Microservicios: 'Microservices',
    'Pasarela de pagos': 'Payment gateway',
    'Notificaciones push': 'Push notifications',
    'API REST': 'REST API',
  },
};
