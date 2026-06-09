export interface Technology {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  features: string[];
  useCases: string[];
  icon: string;
  highlights: { title: string; description: string }[];
}

export const technologies: Technology[] = [
  {
    slug: "react-nextjs",
    title: "React & Next.js",
    tagline: "Modern Frontend Excellence",
    description:
      "We specialize in building blazing-fast, SEO-optimized web applications using React and Next.js. Our team leverages the full power of the React ecosystem to deliver exceptional, scalable user experiences that perform at the highest level.",
    features: [
      "Server-Side Rendering (SSR)",
      "Static Site Generation (SSG)",
      "API Routes & Middleware",
      "React Server Components",
      "App Router Architecture",
      "Edge Runtime Deployment",
    ],
    useCases: ["Corporate Websites", "E-Commerce Platforms", "SaaS Dashboards", "Content Portals", "Landing Pages"],
    icon: "Layers",
    highlights: [
      { title: "SEO Optimized", description: "Server-side rendering for maximum search engine visibility." },
      { title: "Lightning Fast", description: "Automatic code splitting, prefetching, and image optimization." },
      { title: "Full Stack", description: "Frontend and backend in one unified, powerful framework." },
      { title: "TypeScript First", description: "Type-safe codebases for long-term maintainability." },
    ],
  },
  {
    slug: "python-ai",
    title: "Python & AI/ML",
    tagline: "Intelligence-Powered Solutions",
    description:
      "From data science pipelines to production AI systems, we harness Python and the latest machine learning frameworks to build intelligent solutions that automate, predict, and optimize your business processes at scale.",
    features: [
      "Machine Learning Model Development",
      "Deep Learning & Neural Networks",
      "Natural Language Processing (NLP)",
      "Computer Vision Systems",
      "Automated Data Pipelines",
      "Model Deployment & MLOps",
    ],
    useCases: [
      "Predictive Analytics",
      "Chatbots & Virtual Assistants",
      "Image Recognition",
      "Recommendation Engines",
      "Process Automation",
    ],
    icon: "Brain",
    highlights: [
      { title: "Production Ready", description: "Models deployed at scale using MLOps best practices." },
      { title: "Cutting Edge", description: "Using the latest frameworks like PyTorch and TensorFlow." },
      { title: "Explainable AI", description: "Transparent models you can trust and understand." },
      { title: "Continuous Learning", description: "Models that improve automatically over time with new data." },
    ],
  },
  {
    slug: "java-dotnet",
    title: "Java & .NET",
    tagline: "Enterprise-Grade Reliability",
    description:
      "For mission-critical enterprise applications, we rely on the proven power of Java and .NET. Our senior developers build robust, highly scalable backend systems and microservices that stand the test of time.",
    features: [
      "Spring Boot & Spring Cloud APIs",
      "Microservices Architecture",
      ".NET Core & ASP.NET Applications",
      "Enterprise System Integration",
      "High-Performance Backend Systems",
      "Legacy System Modernization",
    ],
    useCases: [
      "Banking & Finance Systems",
      "Healthcare Applications",
      "ERP & CRM Platforms",
      "Government Portals",
      "Supply Chain Management",
    ],
    icon: "Server",
    highlights: [
      { title: "Battle-Tested", description: "Technologies powering Fortune 500 companies worldwide." },
      { title: "High Performance", description: "Optimized for throughput and ultra-low latency at scale." },
      { title: "Enterprise Security", description: "Built-in security features for regulated industries." },
      { title: "Long-Term Support", description: "Stable platforms with long-term vendor and community support." },
    ],
  },
  {
    slug: "devops-cloud",
    title: "DevOps & Cloud",
    tagline: "Automate, Deploy, Scale",
    description:
      "We streamline your entire development lifecycle with modern DevOps practices and cloud infrastructure. Faster releases, greater reliability, and infrastructure as code — all managed by our certified cloud engineers.",
    features: [
      "CI/CD Pipeline Design & Automation",
      "Infrastructure as Code (Terraform)",
      "Container Orchestration (Kubernetes)",
      "Monitoring, Logging & Alerting",
      "Auto Scaling & Load Balancing",
      "Disaster Recovery Planning",
    ],
    useCases: [
      "Startup MVP Infrastructure",
      "Enterprise Cloud Migration",
      "Microservices Deployment",
      "Multi-Cloud Architecture",
      "Cost Optimization Projects",
    ],
    icon: "GitBranch",
    highlights: [
      { title: "Faster Releases", description: "Automated pipelines for continuous, reliable delivery." },
      { title: "Zero Downtime", description: "Blue-green deployments and rolling updates for stability." },
      { title: "Full Observability", description: "Logs, metrics, and distributed traces for every service." },
      { title: "IaC First", description: "Reproducible, version-controlled, auditable infrastructure." },
    ],
  },
  {
    slug: "nodejs-apis",
    title: "Node.js & APIs",
    tagline: "Fast, Scalable Backend Systems",
    description:
      "Our Node.js engineers build high-performance REST and GraphQL APIs that power modern applications. From microservices to real-time communication systems, we deliver backend solutions that are built to scale effortlessly.",
    features: [
      "RESTful API Development",
      "GraphQL API Design",
      "WebSocket & Real-Time Systems",
      "Microservices Architecture",
      "API Gateway & Rate Limiting",
      "OAuth2 Authentication & Authorization",
    ],
    useCases: [
      "Mobile App Backends",
      "SaaS Platform APIs",
      "Real-Time Applications",
      "Third-Party Integrations",
      "IoT Backend Systems",
    ],
    icon: "Zap",
    highlights: [
      { title: "Non-Blocking I/O", description: "Event-driven architecture for maximum concurrency and speed." },
      { title: "Real-Time Ready", description: "WebSockets and Server-Sent Events built in from day one." },
      { title: "NPM Ecosystem", description: "Leverage millions of battle-tested packages to build faster." },
      { title: "Full JS Stack", description: "Same language frontend to backend for seamless team efficiency." },
    ],
  },
  {
    slug: "flutter-react-native",
    title: "Flutter & React Native",
    tagline: "One Codebase, Every Platform",
    description:
      "Build stunning mobile apps that run natively on iOS and Android from a single, shared codebase. Our cross-platform experts deliver beautiful, performant apps in half the time and cost of traditional native development.",
    features: [
      "iOS & Android from One Codebase",
      "Native-Level Performance",
      "Custom UI Component Libraries",
      "Advanced State Management",
      "Firebase & Backend Integration",
      "Offline Mode & Data Sync",
    ],
    useCases: [
      "Consumer-Facing Apps",
      "B2B Enterprise Mobile Tools",
      "E-Commerce Mobile Apps",
      "Healthcare & Telemedicine",
      "Field Service Applications",
    ],
    icon: "Smartphone",
    highlights: [
      { title: "60fps Smooth", description: "Native rendering engine for silky smooth animations." },
      { title: "Faster TTM", description: "Half the cost and development time of native apps." },
      { title: "Hot Reload", description: "Instant code change previews during active development." },
      { title: "Rich UI Library", description: "Beautiful, platform-adaptive UI components out of the box." },
    ],
  },
  {
    slug: "other-technologies",
    title: "Other Technologies",
    tagline: "Beyond the Core Stack",
    description:
      "Beyond our primary technology platforms, we work with a broad range of tools, platforms, and frameworks to deliver complete end-to-end solutions. From database systems and ERP platforms to networking hardware and productivity suites, our team brings versatile expertise across the full technology landscape.",
    features: [
      "Microsoft 365 & Office Suite",
      "MySQL, PostgreSQL & SQL Server",
      "SAP & ERP Platforms",
      "Salesforce CRM",
      "WordPress & CMS Platforms",
      "Cisco, MikroTik & Network Hardware",
      "VMware & Virtualisation",
      "Linux & Windows Server Administration",
    ],
    useCases: [
      "Enterprise Productivity Setup",
      "Database Design & Management",
      "ERP Implementation & Support",
      "CRM Customisation",
      "Server Virtualisation",
    ],
    icon: "LayoutGrid",
    highlights: [
      { title: "Broad Coverage", description: "Expertise spanning hardware, software, and cloud platforms." },
      { title: "Vendor Agnostic", description: "We recommend the right tool for the job, not just what we know." },
      { title: "End-to-End", description: "From infrastructure to applications — one partner for everything." },
      { title: "Certified Team", description: "Multiple vendor certifications across our engineering team." },
    ],
  },
  {
    slug: "aws-azure",
    title: "AWS & Azure",
    tagline: "World-Class Cloud Platforms",
    description:
      "We are certified practitioners on both Amazon Web Services (AWS) and Microsoft Azure — the two leading cloud platforms powering the world's most demanding workloads. Whether you're migrating to the cloud, building cloud-native applications, or optimizing existing infrastructure, our cloud engineers deliver reliable, secure, and cost-efficient solutions.",
    features: [
      "AWS EC2, S3, RDS, Lambda",
      "Azure Virtual Machines & App Services",
      "Cloud Migration & Lift-and-Shift",
      "Auto Scaling & Load Balancers",
      "Managed Kubernetes (EKS / AKS)",
      "Serverless Functions (Lambda / Azure Functions)",
      "IAM, Security Groups & Policy Management",
      "CloudWatch / Azure Monitor & Alerting",
    ],
    useCases: [
      "Enterprise Cloud Migration",
      "Scalable SaaS Platforms",
      "Disaster Recovery & Backup",
      "Big Data & Analytics Workloads",
      "DevOps & CI/CD Pipelines",
    ],
    icon: "Cloud",
    highlights: [
      { title: "Dual-Certified", description: "AWS and Azure certified engineers on every project." },
      { title: "Cost Optimized", description: "Right-sized resources and reserved instances to cut cloud spend." },
      { title: "Highly Available", description: "Multi-AZ and geo-redundant architectures for 99.99% uptime." },
      { title: "Secure by Default", description: "IAM, encryption, and compliance baked into every deployment." },
    ],
  },
];
