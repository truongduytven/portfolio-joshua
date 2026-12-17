export type Locale = "en" | "vi";

export interface LocalizedText {
  en: string;
  vi: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  year: string;
  category: "fullstack" | "finance" | "product";
  tagline: LocalizedText;
  summary: LocalizedText;
  highlights: {
    en: string[];
    vi: string[];
  };
  tech: string[];
  githubUrl: string;
  liveUrl: string;
  screenshot: string;
  domainLabel: string;
  demoNote?: LocalizedText;
  accent: string;
  metricsLabel: LocalizedText;
}

export interface ExperiencePillar {
  title: LocalizedText;
  description: LocalizedText;
  tags: string[];
}

export interface TechItem {
  name: string;
  icon?: string;
  focus?: boolean;
}

export interface TechGroup {
  id: string;
  label: LocalizedText;
  description: LocalizedText;
  items: TechItem[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
}

export const PROFILE = {
  fullName: "Võ Nhật Trường Duy",
  monogram: "TD",
  handle: "truongduytven",
  role: {
    en: "Software Engineer (Full-Stack & Mobile)",
    vi: "Kỹ sư Phần mềm (Full-Stack & Mobile)",
  },
  domain: "InsurTech",
  email: "duyvo1066@gmail.com",
  githubUrl: "https://github.com/truongduytven",
  // Seamless wider-shoulder executive studio cutout portrait
  avatarUrl: "/avatar-portrait-final.png",
  // Optional: set to "/cv.pdf" after placing your CV in /public/cv.pdf
  cvUrl: null as string | null,
  // Optional: add your LinkedIn URL here when ready
  linkedinUrl: null as string | null,
  education: {
    school: "FPT University",
    degree: {
      en: "B.Eng. in Software Engineering",
      vi: "Kỹ sư Kỹ thuật Phần mềm",
    },
  },
  quote: {
    en: "Code with purpose, not just passion.",
    vi: "Viết mã nguồn có mục đích, không chỉ bằng cảm hứng.",
  },
  bioShort: {
    en: "Building scalable enterprise web portals, cross-platform mobile apps, Zalo Mini Apps, and event-driven backend services.",
    vi: "Xây dựng các cổng thông tin web doanh nghiệp, ứng dụng di động đa nền tảng, Zalo Mini App và hệ thống backend hướng sự kiện.",
  },
  aboutParagraphs: {
    en: [
      "Software Engineering graduate from FPT University, currently working as a Software Engineer in the InsurTech domain.",
      "My work spans the full delivery stack: multi-product insurance web portals and pnpm monorepo frontends, production React Native apps (iOS & Android), Zalo Mini Apps, and .NET microservices backed by Kafka, PostgreSQL, and Redis.",
      "I focus on clean architecture, reliable developer tooling, automated testing, and practical AI-assisted engineering workflows.",
    ],
    vi: [
      "Tốt nghiệp chuyên ngành Kỹ thuật Phần mềm tại Đại học FPT, hiện đang làm việc ở vị trí Kỹ sư Phần mềm trong lĩnh vực InsurTech.",
      "Công việc bao phủ toàn bộ quy trình phát triển sản phẩm: cổng web bảo hiểm đa sản phẩm và monorepo frontend (pnpm), ứng dụng React Native cho iOS & Android, Zalo Mini App, cùng các dịch vụ backend .NET kết hợp Kafka, PostgreSQL và Redis.",
      "Tôi chú trọng vào kiến trúc gọn gàng, công cụ phát triển tin cậy, kiểm thử tự động và các quy trình kỹ thuật có hỗ trợ AI thực tiễn.",
    ],
  },
  stats: [
    {
      value: "29+",
      label: { en: "Public Repositories", vi: "Kho mã nguồn công khai" },
    },
    {
      value: "Full-Stack",
      label: { en: "Web · Mobile · Backend", vi: "Web · Di động · Backend" },
    },
    {
      value: "6+ Live",
      label: { en: "Deployed Web Apps", vi: "Ứng dụng đang vận hành" },
    },
  ],
};

export const EXPERIENCE = {
  role: {
    en: "Software Engineer — InsurTech",
    vi: "Kỹ sư Phần mềm — Lĩnh vực InsurTech",
  },
  period: {
    en: "2025 – Present",
    vi: "2025 – Hiện tại",
  },
  summary: {
    en: "Delivering end-to-end digital insurance products across enterprise web portals, mobile apps, mini-app ecosystems, and backend services.",
    vi: "Phát triển và vận hành các sản phẩm bảo hiểm số xuyên suốt từ cổng web doanh nghiệp, ứng dụng di động, hệ sinh thái Mini App đến hạ tầng backend.",
  },
  pillars: [
    {
      title: {
        en: "Web Portals & Enterprise Systems",
        vi: "Cổng Web & Hệ thống Doanh nghiệp",
      },
      description: {
        en: "Develop and maintain multi-product insurance web portals, CRM dashboards, and pnpm monorepo frontends with strict runtime schema validation.",
        vi: "Phát triển và bảo trì các cổng web bảo hiểm đa sản phẩm, bảng điều khiển CRM và monorepo frontend với kiểm tra dữ liệu chặt chẽ.",
      },
      tags: [
        "React",
        "Next.js",
        "UmiJS",
        "TypeScript",
        "Ant Design",
        "Material UI",
        "TanStack Query",
        "Zod",
      ],
    },
    {
      title: {
        en: "Mobile & Zalo Mini Apps",
        vi: "Ứng dụng Di động & Zalo Mini App",
      },
      description: {
        en: "Build and ship production React Native applications for iOS and Android—handling native build pipelines, push notifications, store releases—and Zalo Mini Apps.",
        vi: "Xây dựng và phát hành ứng dụng React Native cho iOS và Android (quy trình build native, Firebase Cloud Messaging, phát hành lên store) cùng Zalo Mini App.",
      },
      tags: ["React Native", "iOS & Android", "Firebase FCM", "Zalo Mini App", "zmp-sdk"],
    },
    {
      title: {
        en: "Backend & Partner Integrations",
        vi: "Backend & Tích hợp Đối tác",
      },
      description: {
        en: "Contribute to .NET (C#) microservices, Kafka event-driven workflows, PostgreSQL/Redis data layers, payment gateways, and e-signature integrations.",
        vi: "Tham gia xây dựng các microservices .NET (C#), luồng sự kiện Kafka, tầng dữ liệu PostgreSQL/Redis, cổng thanh toán và tích hợp chữ ký số.",
      },
      tags: [".NET (C#)", "EF Core", "Kafka", "PostgreSQL", "Redis", "E-Signature"],
    },
    {
      title: {
        en: "Engineering Quality & Automation",
        vi: "Chất lượng Mã nguồn & Tự động hóa",
      },
      description: {
        en: "Maintain reliability and fast feedback loops using containerized environments, automated unit/E2E suites, and static code analysis.",
        vi: "Duy trì độ ổn định và vòng phản hồi nhanh thông qua môi trường container, bộ kiểm thử tự động unit/E2E và phân tích chất lượng mã nguồn.",
      },
      tags: ["Docker", "Vitest", "Playwright", "xUnit", "Testcontainers", "Biome", "SonarQube"],
    },
  ] as ExperiencePillar[],
};

export const TECH_GROUPS: TechGroup[] = [
  {
    id: "frontend",
    label: { en: "Frontend & Web", vi: "Frontend & Web" },
    description: {
      en: "Modern React/Next.js architecture, spatial WebGL graphics, and design-system engineering.",
      vi: "Kiến trúc React/Next.js hiện đại, đồ họa không gian WebGL và xây dựng hệ thống thiết kế.",
    },
    items: [
      { name: "TypeScript", icon: "/icons/tech/typescript.svg", focus: true },
      { name: "React", icon: "/icons/tech/react.svg", focus: true },
      { name: "Next.js", icon: "/icons/tech/nextjs.svg", focus: true },
      { name: "Three.js", icon: "/icons/tech/threejs.svg", focus: true },
      { name: "Tailwind CSS", icon: "/icons/tech/tailwindcss.svg", focus: true },
      { name: "Vite", icon: "/icons/tech/vite.svg" },
      { name: "Material UI", icon: "/icons/tech/mui.svg" },
      { name: "shadcn/ui", icon: "/icons/tech/shadcn.svg" },
      { name: "TanStack Query", icon: "/icons/tech/tanstack.svg" },
      { name: "Redux", icon: "/icons/tech/redux.svg" },
      { name: "Zod", icon: "/icons/tech/zod.svg" },
      { name: "UmiJS" },
      { name: "Ant Design" },
      { name: "Zustand" },
    ],
  },
  {
    id: "mobile",
    label: { en: "Mobile & Mini App", vi: "Di động & Mini App" },
    description: {
      en: "Cross-platform native delivery for iOS, Android, and Vietnam's Zalo Mini App ecosystem.",
      vi: "Phát triển đa nền tảng cho iOS, Android và hệ sinh thái Zalo Mini App.",
    },
    items: [
      { name: "React Native", icon: "/icons/tech/react.svg", focus: true },
      { name: "Flutter", icon: "/icons/tech/flutter.svg", focus: true },
      { name: "Dart", icon: "/icons/tech/dart.svg" },
      { name: "iOS / Xcode", icon: "/icons/tech/apple.svg" },
      { name: "Android", icon: "/icons/tech/android.svg" },
      { name: "Firebase / FCM", icon: "/icons/tech/firebase.svg" },
      { name: "Zalo Mini App (zmp-sdk)", focus: true },
    ],
  },
  {
    id: "backend",
    label: { en: "Backend & Messaging", vi: "Backend & Hàng đợi" },
    description: {
      en: "Enterprise .NET microservices, Node.js APIs, real-time sockets, and event streaming.",
      vi: "Microservices .NET doanh nghiệp, Node.js API, kết nối thời gian thực và xử lý sự kiện.",
    },
    items: [
      { name: "C#", icon: "/icons/tech/csharp.svg", focus: true },
      { name: ".NET / EF Core", icon: "/icons/tech/dotnet.svg", focus: true },
      { name: "Node.js", icon: "/icons/tech/nodejs.svg", focus: true },
      { name: "Express", icon: "/icons/tech/express.svg" },
      { name: "Prisma", icon: "/icons/tech/prisma.svg" },
      { name: "Drizzle ORM", icon: "/icons/tech/drizzle.svg" },
      { name: "Socket.IO", icon: "/icons/tech/socketio.svg" },
      { name: "Kafka", focus: true },
      { name: "Objection.js / Knex.js" },
    ],
  },
  {
    id: "databases",
    label: { en: "Databases & Storage", vi: "Cơ sở Dữ liệu" },
    description: {
      en: "Relational modeling, serverless Postgres, caching layers, and offline-first client storage.",
      vi: "Thiết kế dữ liệu quan hệ, Postgres serverless, tầng bộ nhớ đệm và lưu trữ phía client.",
    },
    items: [
      { name: "PostgreSQL", icon: "/icons/tech/postgresql.svg", focus: true },
      { name: "Neon Postgres", icon: "/icons/tech/neon.svg", focus: true },
      { name: "Redis", icon: "/icons/tech/redis.svg", focus: true },
      { name: "SQL Server", icon: "/icons/tech/sqlserver.svg" },
      { name: "MongoDB", icon: "/icons/tech/mongodb.svg" },
      { name: "Dexie (IndexedDB)" },
    ],
  },
  {
    id: "devops",
    label: { en: "DevOps, Testing & Tooling", vi: "DevOps, Kiểm thử & Công cụ" },
    description: {
      en: "Containerized testing, CI/CD automation, linting, and API workflows.",
      vi: "Kiểm thử với container, tự động hóa CI/CD, chuẩn hóa mã nguồn và quy trình API.",
    },
    items: [
      { name: "Docker", icon: "/icons/tech/docker.svg", focus: true },
      { name: "Playwright", icon: "/icons/tech/playwright.svg", focus: true },
      { name: "Vitest", icon: "/icons/tech/vitest.svg", focus: true },
      { name: "GitHub Actions", icon: "/icons/tech/github.svg" },
      { name: "pnpm Workspaces", icon: "/icons/tech/pnpm.svg" },
      { name: "Biome", icon: "/icons/tech/biome.svg" },
      { name: "Postman / Bruno", icon: "/icons/tech/postman.svg" },
      { name: "Figma", icon: "/icons/tech/figma.svg" },
      { name: "SonarQube" },
    ],
  },
];

// Curated & health-checked live projects with real captured screenshots
export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "mock-forge-api",
    title: "MockForge API",
    year: "2026",
    category: "fullstack",
    tagline: {
      en: "HTTP Mock API workbench for frontend, mobile, and QA teams. Eliminates waiting on backend APIs by letting clients share live URLs with switchable scenarios, status codes, latency, and stateful PostgreSQL CRUD.",
      vi: "Công cụ tạo Mock HTTP API cho đội Frontend, Mobile và QA. Giải quyết tình trạng chờ backend bằng URL dùng chung hỗ trợ đổi kịch bản, mã lỗi, độ trễ và đọc ghi dữ liệu trực tiếp trên PostgreSQL.",
    },
    summary: {
      en: "Developer workbench for spinning up instant HTTP endpoints for Web, React Native, Bruno, and Postman. Supports dynamic scenarios, configurable latency/status codes, and live stateful CRUD backed by PostgreSQL.",
      vi: "Công cụ cho lập trình viên tạo nhanh endpoint HTTP phục vụ Web, React Native, Bruno và Postman. Hỗ trợ chuyển đổi kịch bản, cấu hình độ trễ/mã trạng thái và đọc ghi dữ liệu trực tiếp trên PostgreSQL.",
    },
    highlights: {
      en: [
        "Instant live HTTP endpoints shared across Web, Mobile, Bruno, and Postman clients",
        "Switch response scenarios, HTTP status codes, and artificial delay with immediate propagation",
        "Stateful mock data persistence powered by PostgreSQL with API key & public access controls",
      ],
      vi: [
        "Tạo URL HTTP dùng ngay cho Web, React Native, Bruno và Postman",
        "Thay đổi kịch bản trả về, HTTP status và độ trễ với cập nhật tức thì cho mọi client",
        "Đọc ghi dữ liệu giả có trạng thái trên PostgreSQL kèm quản lý khóa API",
      ],
    },
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS", "REST API"],
    githubUrl: "https://github.com/truongduytven/Mock-Forge-API",
    liveUrl: "https://mock-forge-api.vercel.app",
    screenshot: "/projects/mock-forge-api.png",
    domainLabel: "mock-forge-api.vercel.app",
    accent: "#38bdf8",
    metricsLabel: { en: "Developer Tool · Full-Stack", vi: "Công cụ Dev · Full-Stack" },
  },
  {
    id: "life-os",
    title: "LifeOS",
    year: "2026",
    category: "fullstack",
    tagline: {
      en: "Personal Operating System with interactive 3D WebGL for knowledge workers. Solves tool fragmentation by unifying tasks, timelines, notes, documents, and a PIN-protected personal vault in one workspace.",
      vi: "Hệ thống quản trị cá nhân tích hợp 3D WebGL dành cho người làm việc đa tác vụ. Giải quyết sự phân mảnh công cụ bằng cách gom công việc, dòng thời gian, ghi chú, tài liệu và két bảo mật PIN về một nơi.",
    },
    summary: {
      en: "An all-in-one personal operating system combining task management, timelines, notes, knowledge library, documents, and an encrypted personal vault inside a spatial 3D WebGL interface.",
      vi: "Hệ thống quản trị cá nhân hợp nhất quản lý công việc, dòng thời gian, ghi chú, thư viện tri thức, tài liệu và két bảo mật cá nhân trong không gian đồ họa 3D WebGL.",
    },
    highlights: {
      en: [
        "Unified workspace for tasks, timelines, knowledge base, documents, and protected vault",
        "Interactive 3D WebGL layer built with Three.js and Framer Motion transitions",
        "Full-stack Next.js App Router architecture backed by PostgreSQL and JWT authentication",
      ],
      vi: [
        "Không gian hợp nhất cho công việc, dòng thời gian, thư viện tri thức và két bảo mật",
        "Lớp giao diện 3D WebGL tương tác xây dựng bằng Three.js và Framer Motion",
        "Kiến trúc Full-stack Next.js App Router với PostgreSQL và xác thực JWT",
      ],
    },
    tech: ["Next.js", "TypeScript", "Three.js", "PostgreSQL", "Framer Motion", "JWT"],
    githubUrl: "https://github.com/truongduytven/LifeOS",
    liveUrl: "https://life-os-joshua.vercel.app",
    screenshot: "/projects/life-os-v3.png",
    domainLabel: "life-os-joshua.vercel.app",
    demoNote: {
      en: "Protected personal OS (opens to vault login screen)",
      vi: "Hệ thống cá nhân có bảo mật (mở tới màn hình đăng nhập Vault)",
    },
    accent: "#818cf8",
    metricsLabel: { en: "Personal OS · 3D Full-Stack", vi: "Hệ thống Cá nhân · 3D Full-Stack" },
  },
  {
    id: "aura-finance",
    title: "Aura Finance",
    year: "2026",
    category: "finance",
    tagline: {
      en: "Minimalist wealth and cash-flow forecasting app for individuals planning long-term finances. Helps set spending limits, automate savings allocations from income, and project future account balances clearly.",
      vi: "Ứng dụng quản trị và dự báo dòng tiền phong cách Quiet Luxury cho cá nhân lập kế hoạch tài chính. Giúp đặt hạn mức chi tiêu, tự động trích quỹ tích lũy từ thu nhập và dự báo số dư tương lai.",
    },
    summary: {
      en: "A minimalist personal finance and cash-flow forecasting application designed around spending limits, automated savings allocations from income streams, and future balance projections.",
      vi: "Ứng dụng quản lý và dự báo tài chính cá nhân tối giản, hỗ trợ thiết lập hạn mức chi tiêu, tự động trích nạp mục tiêu tích lũy từ thu nhập và dự báo số dư tương lai trực quan.",
    },
    highlights: {
      en: [
        "Visual cash-flow forecasting dashboard to project future account balances",
        "Automated savings goal allocations tied to recurring income streams",
        "Refined minimalist UI focused on low-noise financial clarity",
      ],
      vi: [
        "Bảng điều khiển dự báo dòng tiền giúp theo dõi số dư tương lai trực quan",
        "Cơ chế tự động trích nạp cho các mục tiêu tích lũy từ nguồn thu nhập",
        "Giao diện tối giản, tinh gọn giúp tập trung hoàn toàn vào số liệu tài chính",
      ],
    },
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    githubUrl: "https://github.com/truongduytven/Aura_Finance",
    liveUrl: "https://aura-finance-ten.vercel.app",
    screenshot: "/projects/aura-finance-v2.png",
    domainLabel: "aura-finance-ten.vercel.app",
    accent: "#fbbf24",
    metricsLabel: { en: "Personal Finance · Full-Stack", vi: "Tài chính Cá nhân · Full-Stack" },
  },
  {
    id: "cozy-money",
    title: "Cozy Money",
    year: "2026",
    category: "finance",
    tagline: {
      en: "Mobile-first personal expense tracker for everyday budgeters. Solves budget overspending through a Locked Weekly Budget model with zero rollover, answering 'How much can I spend this week?' at a glance.",
      vi: "Ứng dụng ghi chép chi tiêu ưu tiên di động cho người muốn kiểm soát tiền hằng ngày. Giải quyết tình trạng vung tay quá trán bằng nguyên tắc Ngân sách Tuần Cố định không dồn tiền, nhìn là biết ngay tuần này còn bao nhiêu.",
    },
    summary: {
      en: "Designed to answer one daily question effortlessly: 'How much can I spend this week?' Uses independent weekly budgets with zero rollover friction for sustainable everyday tracking.",
      vi: "Được thiết kế để trả lời nhanh câu hỏi mỗi ngày: 'Tuần này mình còn bao nhiêu tiền để tiêu?' Áp dụng nguyên tắc ngân sách tuần độc lập, giảm tối đa ma sát khi ghi chép hằng ngày.",
    },
    highlights: {
      en: [
        "Locked Weekly Budget model prevents debt/surplus distortion across weeks",
        "Mobile-first, low-friction daily logging flow paired with a friendly assistant feel",
        "Full-stack persistence using Next.js App Router and PostgreSQL",
      ],
      vi: [
        "Mô hình ngân sách tuần cố định độc lập giúp kiểm soát chi tiêu thực tế hơn",
        "Trải nghiệm nhập chi tiêu hằng ngày tối ưu cho điện thoại với thao tác tối giản",
        "Lưu trữ Full-stack bằng Next.js App Router và PostgreSQL",
      ],
    },
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"],
    githubUrl: "https://github.com/truongduytven/piggy_balance",
    liveUrl: "https://cozy-balance.vercel.app",
    screenshot: "/projects/cozy-money-v2.png",
    domainLabel: "cozy-balance.vercel.app",
    accent: "#34d399",
    metricsLabel: { en: "Budget Tracker · Mobile-First", vi: "Quản lý Chi tiêu · Mobile-First" },
  },
  {
    id: "menu-joshua",
    title: "Menu Joshua",
    year: "2026",
    category: "product",
    tagline: {
      en: "Interactive restaurant picker for friend groups, couples, and families. Solves the daily 'What should we eat?' debate with a slot-machine randomizer, Web Audio effects, flashcard swiping, and saved favorites.",
      vi: "Ứng dụng chọn quán ăn tương tác cho nhóm bạn, cặp đôi và gia đình. Giải quyết câu hỏi 'Hôm nay ăn gì?' qua vòng quay ngẫu nhiên kèm âm thanh Web Audio, lướt thẻ flashcard và lưu danh sách quán yêu thích.",
    },
    summary: {
      en: "Solves the daily 'What should we eat today?' dilemma for friends and couples using an interactive slot-machine randomizer, synthesized Web Audio API feedback, flashcard swiping, and saved favorites.",
      vi: "Giải quyết câu hỏi 'Hôm nay ăn gì?' cho nhóm bạn và cặp đôi thông qua vòng quay tương tác, hiệu ứng âm thanh Web Audio API, chế độ lướt thẻ flashcard và quản lý địa điểm yêu thích.",
    },
    highlights: {
      en: [
        "Interactive slot-machine randomizer with tactile Web Audio API sound effects",
        "Flashcard swipe mode for fast group consensus and restaurant discovery",
        "Cloud-backed venue library powered by Neon PostgreSQL and Cloudinary",
      ],
      vi: [
        "Vòng quay chọn món tương tác kết hợp hiệu ứng âm thanh từ Web Audio API",
        "Chế độ lướt thẻ flashcard trực quan giúp chốt địa điểm nhanh chóng",
        "Kho dữ liệu quán ăn vận hành trên Neon PostgreSQL và Cloudinary",
      ],
    },
    tech: ["Next.js", "TypeScript", "Neon Postgres", "Cloudinary", "Web Audio API"],
    githubUrl: "https://github.com/truongduytven/MenuJoshua",
    liveUrl: "https://menu-joshua.vercel.app",
    screenshot: "/projects/menu-joshua-live.png",
    domainLabel: "menu-joshua.vercel.app",
    accent: "#fb7185",
    metricsLabel: { en: "Food Discovery · Full-Stack", vi: "Khám phá Ẩm thực · Full-Stack" },
  },
  {
    id: "2re-fashion",
    title: "2RE Fashion",
    year: "2025",
    category: "product",
    tagline: {
      en: "Secondhand fashion e-commerce platform for vintage shoppers and store operators. Pairs a responsive customer storefront (collections, search, wishlist, cart) with a dedicated Admin management portal.",
      vi: "Nền tảng thương mại điện tử thời trang secondhand cho người mua đồ tuyển chọn và chủ cửa hàng. Kết hợp trang mua sắm (bộ sưu tập, tìm kiếm, yêu thích, giỏ hàng) cùng cổng quản trị Admin riêng biệt.",
    },
    summary: {
      en: "A modern responsive e-commerce storefront for curated secondhand fashion featuring brand showcases, product browsing, wishlist, shopping cart, and a companion Admin management web application.",
      vi: "Nền tảng thương mại điện tử thời trang secondhand hiện đại với trang trưng bày thương hiệu, tìm kiếm sản phẩm, danh sách yêu thích, giỏ hàng và hệ thống Admin quản trị riêng.",
    },
    highlights: {
      en: [
        "Editorial storefront UX with brand collections, search, wishlist, and cart workflows",
        "Dual-app architecture: customer-facing storefront + separate Admin web dashboard",
        "Built with React, TypeScript, Vite, and Tailwind CSS for fast client interactions",
      ],
      vi: [
        "Giao diện cửa hàng trực quan với bộ sưu tập thương hiệu, tìm kiếm, yêu thích và giỏ hàng",
        "Kiến trúc 2 ứng dụng: trang mua sắm khách hàng và cổng quản trị Admin tách biệt",
        "Xây dựng với React, TypeScript, Vite và Tailwind CSS cho tốc độ phản hồi nhanh",
      ],
    },
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    githubUrl: "https://github.com/truongduytven/2RE-Project",
    liveUrl: "https://2re-secondhand.vercel.app",
    screenshot: "/projects/2re-fashion.png",
    domainLabel: "2re-secondhand.vercel.app",
    accent: "#d6b89c",
    metricsLabel: { en: "E-Commerce · Web & Admin", vi: "Thương mại Điện tử · Web & Admin" },
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "User Experience Research and Design",
    issuer: "Coursera",
    year: "2024",
  },
  {
    title: "Project Management Principles and Practices",
    issuer: "Coursera",
    year: "2024",
  },
  {
    title: "Web Design for Everybody",
    issuer: "Coursera",
    year: "2023",
  },
  {
    title: "Software Development Lifecycle",
    issuer: "Coursera",
    year: "2023",
  },
];

export const UI_COPY = {
  skipToContent: { en: "Skip to main content", vi: "Chuyển tới nội dung chính" },
  nav: {
    about: { en: "About", vi: "Giới thiệu" },
    experience: { en: "Experience", vi: "Kinh nghiệm" },
    stack: { en: "Stack", vi: "Công nghệ" },
    projects: { en: "Projects", vi: "Dự án" },
    credentials: { en: "Credentials", vi: "Chứng chỉ" },
    contact: { en: "Contact", vi: "Liên hệ" },
  },
  motion: {
    pause: { en: "Pause 3D", vi: "Dừng 3D" },
    play: { en: "Play 3D", vi: "Bật 3D" },
  },
  hero: {
    badge: {
      en: "Software Engineer · Full-Stack & Mobile",
      vi: "Kỹ sư Phần mềm · Full-Stack & Mobile",
    },
    exploreProjects: { en: "Explore Projects", vi: "Xem dự án nổi bật" },
    contactMe: { en: "Get in Touch", vi: "Liên hệ trực tiếp" },
    spatialHint: {
      en: "Move cursor to interact with 3D sculpture",
      vi: "Di chuyển chuột để tương tác chiều sâu 3D",
    },
  },
  sections: {
    aboutKicker: { en: "01 / Profile", vi: "01 / Hồ sơ" },
    aboutTitle: {
      en: "Engineering across the full product surface",
      vi: "Kỹ thuật xuyên suốt toàn bộ vòng đời sản phẩm",
    },
    expKicker: { en: "02 / Experience", vi: "02 / Kinh nghiệm" },
    expTitle: { en: "Professional Experience", vi: "Kinh nghiệm Làm việc" },
    stackKicker: { en: "03 / Architecture", vi: "03 / Năng lực Kỹ thuật" },
    stackTitle: { en: "Technical Stack", vi: "Hệ sinh thái Công nghệ" },
    projectsKicker: { en: "04 / Selected Work", vi: "04 / Dự án Tiêu biểu" },
    projectsTitle: { en: "Featured Projects", vi: "Các Dự án Nổi bật" },
    projectsSubtitle: {
      en: "Curated public projects with verified live deployments. Each card previews the real application and links directly to its live demo and GitHub source.",
      vi: "Các dự án công khai được chọn lọc và kiểm tra hoạt động thực tế. Mỗi thẻ hiển thị ảnh chụp giao diện thật kèm liên kết trực tiếp tới bản chạy thử và mã nguồn GitHub.",
    },
    allReposLink: {
      en: "View all 29 repositories on GitHub",
      vi: "Xem toàn bộ 29 kho mã nguồn trên GitHub",
    },
    credentialsKicker: { en: "05 / Credentials", vi: "05 / Học vấn & Chứng chỉ" },
    credentialsTitle: {
      en: "Education & Certifications",
      vi: "Học vấn & Chứng chỉ",
    },
    contactKicker: { en: "06 / Contact", vi: "06 / Kết nối" },
    contactTitle: {
      en: "Let's build something reliable together",
      vi: "Cùng xây dựng những sản phẩm bền vững",
    },
    contactSubtitle: {
      en: "Open to discussing software engineering roles, full-stack architecture, mobile products, or technical collaborations.",
      vi: "Sẵn sàng trao đổi về cơ hội kỹ sư phần mềm, kiến trúc full-stack, sản phẩm di động hoặc hợp tác kỹ thuật.",
    },
  },
  filters: {
    all: { en: "All", vi: "Tất cả" },
    fullstack: { en: "Full-Stack & DevTools", vi: "Full-Stack & Công cụ" },
    finance: { en: "Personal Finance", vi: "Tài chính Cá nhân" },
    product: { en: "Consumer & Multi-Platform", vi: "Sản phẩm & Đa nền tảng" },
  },
  projectActions: {
    liveDemo: { en: "Live Demo", vi: "Xem Demo" },
    source: { en: "GitHub", vi: "Mã nguồn" },
    details: { en: "Details", vi: "Chi tiết" },
    close: { en: "Close dialog", vi: "Đóng hộp thoại" },
    highlightsTitle: { en: "Key Architecture & Highlights", vi: "Điểm nhấn Kiến trúc & Tính năng" },
    techTitle: { en: "Technologies Used", vi: "Công nghệ sử dụng" },
  },
  contactActions: {
    sendEmail: { en: "Send Email", vi: "Gửi Email" },
    copyEmail: { en: "Copy Email", vi: "Sao chép Email" },
    copied: { en: "Email copied to clipboard", vi: "Đã sao chép địa chỉ email" },
    viewGithub: { en: "GitHub Profile", vi: "Trang GitHub" },
  },
};
