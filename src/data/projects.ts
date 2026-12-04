export type ProjectStatus = 'done' | 'in-progress';

export interface Project {
  slug: string;
  title: string;
  description: string;
  stack: string[];
  status: ProjectStatus;
  sourceUrl: string | null;
  sourcePublic: boolean;
  liveUrl: string | null;
  videoUrl: string | null;
  featured?: boolean;
}

export const featuredProjects: Project[] = [
  {
    slug: 'masi-forecast',
    title: 'MASI Forecast',
    description: 'Full-stack platform around an XGBoost model that predicts the 3-day direction (up / down) of MASI and MASI 20 and turns it into a buy / sell / neutral signal using a confidence threshold. My part: system design, Spring Boot API, React dashboard, Keycloak authentication (OAuth2 + PKCE, roles), integration of the Python prediction API, Gemini chatbot and market news feed. Model and data pipeline: built by my teammate Hassen. Educational project, not financial advice.',
    stack: ['Spring Boot', 'React', 'Chart.js', 'MySQL', 'Keycloak', 'Python', 'XGBoost'],
    status: 'done',
    sourceUrl: 'https://github.com/ELKHALAbdessamad/masi-forecast',
    sourcePublic: false,
    liveUrl: null,
    videoUrl: null,
    featured: true,
  },
  {
    slug: 'ticketflow',
    title: 'TicketFlow',
    description: 'Ticketing and event management platform. Spring Boot / Spring Cloud microservices (API Gateway, Eureka, Config Server, OpenFeign) covering event catalog, booking with atomic capacity handling to avoid overselling, simulated payment and unique ticket issuing. Asynchronous messaging with Apache Kafka, security with Keycloak (OIDC/JWT, roles), Angular web app, and a Telegram assistant connected to the business services through an MCP tool server and a cloud LLM. Containerized with Docker Compose.',
    stack: ['Spring Boot', 'Spring Cloud', 'Kafka', 'Angular', 'Keycloak', 'PostgreSQL', 'Docker'],
    status: 'in-progress',
    sourceUrl: null,
    sourcePublic: false,
    liveUrl: null,
    videoUrl: null,
    featured: true,
  },
  {
    slug: 'ard-alkhair',
    title: 'ARD ALKHAIR',
    description: 'Smart irrigation and plant disease classification, built as a pair project. Microservices architecture (users, disease detection, soil moisture tracking, irrigation prediction, weather data, notifications) behind an API Gateway, containerized with Docker. I built both machine-learning models: plant disease classification from real images (CNN, EfficientNetB0) and irrigation prediction, using soil moisture data from NASA SMAP.',
    stack: ['Python', 'CNN', 'EfficientNet', 'Random Forest', 'XGBoost', 'Kafka', 'Docker', 'Angular'],
    status: 'done',
    sourceUrl: 'https://github.com/Mohamed-Amine-NIHMATOUALLAH/Ard-Al-Khair',
    sourcePublic: false,
    liveUrl: null,
    videoUrl: null,
    featured: true,
  },
  {
    slug: 'perfume-shop',
    title: 'Perfume Shop Mobile',
    description: 'Mobile app for managing and selling perfumes.',
    stack: ['React Native', 'Next.js (API)'],
    status: 'done',
    sourceUrl: 'https://github.com/ELKHALAbdessamad/perfume-shop-mobile',
    sourcePublic: false,
    liveUrl: null,
    videoUrl: null,
    featured: true,
  },
];

export const moreProjects: Project[] = [
  {
    slug: 'hospital-management',
    title: 'Hospital Management System',
    description: 'Patient management, appointments and medical records.',
    stack: ['.NET', 'C#', 'SQL Server'],
    status: 'done',
    sourceUrl: 'https://github.com/ELKHALAbdessamad/Gestion-hopital',
    sourcePublic: false,
    liveUrl: null,
    videoUrl: null,
  },
  {
    slug: 'student-portal',
    title: 'Student Portal',
    description: 'Academic management platform.',
    stack: ['Django', 'MySQL'],
    status: 'done',
    sourceUrl: null,
    sourcePublic: false,
    liveUrl: null,
    videoUrl: null,
  },
  {
    slug: 'hr-projects',
    title: 'HR and Projects Management',
    description: 'Human resources and project tracking system.',
    stack: ['Django', 'Neo4j'],
    status: 'done',
    sourceUrl: null,
    sourcePublic: false,
    liveUrl: null,
    videoUrl: null,
  },
  {
    slug: 'world-cup-2030',
    title: 'World Cup 2030 Management',
    description: 'Tournament management application.',
    stack: ['JavaFX', 'MySQL'],
    status: 'done',
    sourceUrl: null,
    sourcePublic: false,
    liveUrl: null,
    videoUrl: null,
  },
  {
    slug: 'events-platform',
    title: 'Events Management Platform',
    description: 'Event planning and coordination system.',
    stack: ['JavaScript', 'MySQL'],
    status: 'done',
    sourceUrl: null,
    sourcePublic: false,
    liveUrl: null,
    videoUrl: null,
  },
];

export const allProjects = [...featuredProjects, ...moreProjects];
