# PRODUCT.md

## What it is

Personal portfolio website for ELKHAL Abdessamad, a Full-Stack Software Engineer specializing in Spring Boot microservices, React/Angular frontends, and AI/ML integration.

## Who uses it

- **Primary**: Recruiters and engineering managers in Morocco and France evaluating Abdessamad for a 6-month PFE internship (February 2027)
- **Secondary**: Fellow developers, potential collaborators, university contacts

## Purpose

Convert professional interest into interview requests by demonstrating:
- Technical breadth across full-stack + AI/ML
- Real production experience (BMCE Capital, Royal Air Maroc)
- System design skills (microservices, authentication, data pipelines)
- Clear communication and professional polish

## Success looks like

1. Recruiter completes "Explore Work → Featured Project → Contact" in under 2 minutes
2. Reader remembers "the MASI forecast engineer" or "the smart agriculture project" days later
3. Download CV action converts to interview request within 1 week

## Facts

**Domain**: https://abdessamad-elkhal.vercel.app (live production)

**Contact**:
- Email: Abdessamad.elkhal2@gmail.com
- Phone: +212 623 661 586
- Location: Casablanca, Morocco
- GitHub: https://github.com/ELKHALAbdessamad
- LinkedIn: https://www.linkedin.com/in/abdessamad-elkhal/

**Featured Projects** (3 only, in order of prominence):
1. **MASI Forecast** (BMCE Capital PFA 2026)
   - Financial platform: MASI/MASI 20 prediction + buy/sell signals
   - Spring Boot API, React dashboard, Keycloak auth, MySQL, XGBoost model (by teammate Hassen)
   - Screenshot: `public/projects/masi-forecast.png` (real capture)
   - Source: https://github.com/ELKHALAbdessamad/masi-forecast (private)

2. **TicketFlow** (In Progress)
   - Event & ticketing platform: microservices (Gateway, Eureka, Config Server)
   - Spring Boot/Cloud, Kafka, Angular, Keycloak, PostgreSQL, Docker
   - Screenshot: `public/projects/ticketflow.png` (real capture)
   - No live demo yet, source private

3. **ARD AL KHAIR** (Completed)
   - Smart agriculture: irrigation prediction, disease detection, satellite data
   - Microservices, Angular, Python, TensorFlow, CNN/EfficientNet, Random Forest
   - Screenshot: `public/projects/ard-alkhair.png` (real dashboard capture)
   - Source: https://github.com/Mohamed-Amine-NIHMATOUALLAH/Ard-Al-Khair (private, teammate's repo)

**More Projects** (compact cards, no large visuals):
- Perfume Shop Mobile (React Native, Node.js, MySQL)
- Hospital Management (.NET, C#, SQL Server)
- Student Portal (Django, MySQL)
- HR & Projects Management (Django, Neo4j)
- World Cup 2030 Management (JavaFX, MySQL)
- Events Platform (JavaScript, MySQL)

**Experience**:
1. BMCE Capital — Full Stack Intern (July–August 2026, Casablanca)
2. Royal Air Maroc — Initiation Intern (July 2025, Nouaceur)
3. Multicérame — Observation Intern (July 2023, Berrechid)

**Education**:
- Engineering cycle (2DSI) — EMSI Casablanca (Oct 2024–present)
- Integrated preparatory classes — EMSI Casablanca (Oct 2022–Jul 2024)
- Baccalaureate Physical Sciences — Lycée Pépinière Berrechid (Jun 2022)

**Certifications**:
- Java SE 17 Developer (Oracle, 2026)
- IBM Back-End Certification (IBM, 2026)
- React Native Mobile (Meta, 2025)
- Programming with Python (University of Michigan, 2024)

**Languages**: French (Fluent), English (Professional), Arabic (Native)

**Profile Photo**: `public/profile.png` (real photo, professional quality, 800px optimized)

**CV**: `public/CV_ELKHAL_ABDESSAMAD.pdf` (contains https://abdessamad-elkhal.vercel.app)

## What cannot change

- All project descriptions must reflect Abdessamad's actual contributions
- No invented metrics, fake testimonials, or fabricated live demos
- MASI Forecast: XGBoost model was built by teammate Hassen (not by Abdessamad)
- ARD AL KHAIR: teammate Mohamed-Amine's repo
- Domain: https://abdessamad-elkhal.vercel.app (never the old domain)
- Real GitHub URLs only where they exist and are accessible
- Profile photo: real photo from `public/profile.png`, never replaced by generated avatar

## Technical constraints

- Next.js 15.1.6, React 19, TypeScript
- Tailwind CSS (existing config)
- Framer Motion (existing animations)
- Lucide React (React 19 compatible)
- next/image for optimized images
- Mobile-first responsive
- Dark/light theme toggle
- No new heavy dependencies
- Build must pass: `npm run build`
- Deploy target: Vercel

## Avoided patterns

- Generic template look (the problem this redesign solves)
- Fake project screenshots from other portfolios (Spotifu, Shopp, ClonTagram are NOT Abdessamad's)
- Glassmorphism everywhere
- Over-animated interfaces
- Fake statistics or testimonials
- Broken links or 404 images
- Poor mobile experience
- Inaccessible color contrast

## Content language

English throughout, except official names (EMSI Casablanca, BMCE Capital, Royal Air Maroc)
