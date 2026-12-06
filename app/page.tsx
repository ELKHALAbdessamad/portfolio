'use client';

export const dynamic = 'force-dynamic';

import { motion, useScroll, useTransform } from 'framer-motion';
import { Download, Github, Linkedin, Mail, Phone, MapPin, ExternalLink, Moon, Sun, Award, Building2 } from 'lucide-react';
import Image from 'next/image';
import { useState, useEffect, useRef } from 'react';
import { featuredProjects, moreProjects, type Project } from '../src/data/projects';

const CONTACT = {
  email: 'Abdessamad.elkhal2@gmail.com',
  phone: '+212 623 661 586',
  location: 'Casablanca, Morocco',
  github: 'https://github.com/ELKHALAbdessamad',
  linkedin: 'https://www.linkedin.com/in/abdessamad-elkhal/',
};

// Tech icons mapping using simple-icons CDN
const getTechIcon = (tech: string) => {
  const iconMap: Record<string, { slug: string; color: string }> = {
    'Java': { slug: 'openjdk', color: 'FFFFFF' },
    'Spring Boot': { slug: 'springboot', color: '6DB33F' },
    'Spring Cloud': { slug: 'spring', color: '6DB33F' },
    'Python': { slug: 'python', color: '3776AB' },
    'Django': { slug: 'django', color: '092E20' },
    'Node.js': { slug: 'nodedotjs', color: '339933' },
    '.NET': { slug: 'dotnet', color: '512BD4' },
    'C#': { slug: 'csharp', color: '239120' },
    'React.js': { slug: 'react', color: '61DAFB' },
    'React': { slug: 'react', color: '61DAFB' },
    'Next.js': { slug: 'nextdotjs', color: '000000' },
    'Angular': { slug: 'angular', color: 'DD0031' },
    'React Native': { slug: 'react', color: '61DAFB' },
    'TypeScript': { slug: 'typescript', color: '3178C6' },
    'Tailwind CSS': { slug: 'tailwindcss', color: '06B6D4' },
    'TensorFlow': { slug: 'tensorflow', color: 'FF6F00' },
    'XGBoost': { slug: 'xgboost', color: 'FF6600' },
    'Scikit-learn': { slug: 'scikitlearn', color: 'F7931E' },
    'Pandas': { slug: 'pandas', color: '150458' },
    'NumPy': { slug: 'numpy', color: '013243' },
    'PostgreSQL': { slug: 'postgresql', color: '4169E1' },
    'MongoDB': { slug: 'mongodb', color: '47A248' },
    'MySQL': { slug: 'mysql', color: '4479A1' },
    'SQL Server': { slug: 'microsoftsqlserver', color: 'CC2927' },
    'Neo4j': { slug: 'neo4j', color: '008CC1' },
    'Docker': { slug: 'docker', color: '2496ED' },
    'Docker Compose': { slug: 'docker', color: '2496ED' },
    'Git': { slug: 'git', color: 'F05032' },
    'Linux': { slug: 'linux', color: 'FCC624' },
    'Kafka': { slug: 'apachekafka', color: '231F20' },
    'Keycloak': { slug: 'keycloak', color: '4D4D4D' },
    'OAuth2': { slug: 'oauth', color: '3C873A' },
    'JWT': { slug: 'jsonwebtokens', color: '000000' },
    'Chart.js': { slug: 'chartdotjs', color: 'FF6384' },
    'Vite.js': { slug: 'vite', color: '646CFF' },
  };

  const icon = iconMap[tech];
  if (!icon) return null;
  
  return `https://cdn.simpleicons.org/${icon.slug}/${icon.color}`;
};

// Company logos - Local files
const COMPANY_LOGOS: Record<string, string> = {
  'BMCE Capital': '/logos/companies/bmce-capital.jpg',
  'Royal Air Maroc': '/logos/companies/royal-air-maroc.jpeg',
  'Multicérame': '/logos/companies/multicerame.jpeg',
};

export default function Home() {
  const [darkMode, setDarkMode] = useState(true);
  const [activeSection, setActiveSection] = useState('hero');
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);

  useEffect(() => {
    const stored = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const shouldBeDark = stored === 'dark' || (!stored && prefersDark);
    
    setDarkMode(shouldBeDark);
    if (shouldBeDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  // Active section detection
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'projects', 'experience', 'skills', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const experiences = [
    {
      title: 'Full Stack Intern',
      company: 'BMCE Capital',
      period: 'July – August 2026',
      location: 'Casablanca',
      logo: COMPANY_LOGOS['BMCE Capital'],
      highlights: [
        'Built a financial decision platform around MASI indices: MySQL database, Spring Boot REST API serving market data, predictions, and trading signals',
        'Created the React dashboard with Chart.js for interactive visualizations',
        'Secured the platform with Keycloak using OAuth2 + PKCE flow, implementing role-based access for admins and analysts',
        'Integrated my teammate\'s XGBoost model via Python API to generate 3-day forecasts and confidence-scored signals',
        'Added a Gemini chatbot and market news feed to provide context',
      ],
    },
    {
      title: 'Initiation Intern',
      company: 'Royal Air Maroc',
      period: 'July 2025',
      location: 'Nouaceur, Morocco',
      logo: COMPANY_LOGOS['Royal Air Maroc'],
      highlights: [
        'Worked on a Django/MongoDB platform managing flights, tickets, aircraft, bookings, and staff',
        'Built a chatbot to guide customers through the booking process and show available tickets',
        'Spent a month in engineering observing computerized operations and data workflows',
      ],
    },
    {
      title: 'Observation Intern',
      company: 'Multicérame',
      period: 'July 2023',
      location: 'Berrechid, Morocco',
      logo: COMPANY_LOGOS['Multicérame'],
      highlights: [
        'Learned manufacturing processes and explored the SAGE ERP system',
      ],
    },
  ];

  const skills = {
    Backend: ['Java', 'Spring Boot', 'Spring Cloud', 'Python', 'Django', 'Node.js', '.NET', 'C#'],
    Frontend: ['React.js', 'Next.js', 'Angular', 'React Native', 'TypeScript', 'Tailwind CSS'],
    'AI & Data': ['TensorFlow', 'XGBoost', 'Scikit-learn', 'Pandas', 'NumPy', 'CNN/EfficientNet'],
    Databases: ['PostgreSQL', 'MongoDB', 'MySQL', 'SQL Server', 'Neo4j'],
    DevOps: ['Docker', 'Docker Compose', 'Git', 'Linux', 'Kafka'],
    Security: ['Keycloak', 'OAuth2', 'JWT', 'Role-based Access Control'],
  };

  const certifications = [
    { 
      title: 'Become a Java SE 17 Developer', 
      issuer: 'Oracle', 
      year: '2026',
      logo: '/logos/tech/oracle.png'
    },
    { 
      title: 'IBM Professional Back-End Certification', 
      issuer: 'IBM', 
      year: '2026',
      logo: '/logos/tech/ibm.png'
    },
    { 
      title: 'React Native Mobile', 
      issuer: 'Meta', 
      year: '2025',
      logo: '/logos/tech/meta.jpg.avif'
    },
    { 
      title: 'Programming with Python', 
      issuer: 'University of Michigan', 
      year: '2024',
      logo: '/logos/tech/unversity.jpeg'
    },
  ];

  const education = [
    {
      degree: 'Engineering cycle in Computer Science and Networks (2DSI)',
      school: 'EMSI Casablanca',
      period: 'Oct 2024 – present',
    },
    {
      degree: 'Integrated preparatory classes',
      school: 'EMSI Casablanca',
      period: 'Oct 2022 – Jul 2024',
    },
    {
      degree: 'Baccalaureate in Physical Sciences',
      school: 'Lycée Pépinière, Berrechid',
      period: 'Jun 2022',
    },
  ];

  const renderProjectButtons = (project: Project) => {
    const buttons = [];

    if (project.sourceUrl && project.sourcePublic) {
      buttons.push(
        <a
          key="source"
          href={project.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 border-2 border-violet-500 dark:border-violet-400 text-violet-700 dark:text-violet-300 rounded-lg hover:bg-violet-50 dark:hover:bg-violet-950/30 transition-all duration-200 font-medium focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2 dark:focus:ring-offset-midnight group"
        >
          <Github size={18} className="group-hover:scale-110 transition-transform" />
          Source Code
        </a>
      );
    }

    if (project.liveUrl) {
      buttons.push(
        <a
          key="live"
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 bg-violet-600 hover:bg-violet-700 dark:bg-violet-500 dark:hover:bg-violet-600 text-white rounded-lg transition-all duration-200 font-semibold focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2 dark:focus:ring-offset-midnight shadow-lg shadow-violet-500/25 hover:shadow-xl hover:shadow-violet-500/40 hover:-translate-y-0.5 group"
        >
          <ExternalLink size={18} className="group-hover:rotate-12 transition-transform" />
          Live Demo
        </a>
      );
    }

    return buttons;
  };

  return (
    <div className="min-h-screen bg-ivory dark:bg-midnight transition-colors duration-300">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-ivory/90 dark:bg-midnight/90 border-b border-slate-900/10 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <motion.a 
            href="#hero"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-midnight dark:text-white font-bold text-xl tracking-tight hover:text-violet-700 dark:hover:text-violet-400 transition-colors"
          >
            Abdessamad ELKHAL
          </motion.a>
          <div className="flex items-center gap-6">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-lg hover:bg-slate-900/5 dark:hover:bg-white/5 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-violet-500"
              aria-label="Toggle theme"
            >
              {darkMode ? (
                <Sun className="w-5 h-5 text-teal-400" />
              ) : (
                <Moon className="w-5 h-5 text-violet-700" />
              )}
            </button>
            <div className="hidden md:flex gap-6">
              {[
                { id: 'projects', label: 'Projects' },
                { id: 'experience', label: 'Experience' },
                { id: 'skills', label: 'Skills' },
                { id: 'contact', label: 'Contact' },
              ].map((item) => (
                <a 
                  key={item.id}
                  href={`#${item.id}`} 
                  className={`relative text-slate-700 dark:text-slate-400 hover:text-violet-700 dark:hover:text-violet-400 transition-colors font-medium focus:outline-none focus:text-violet-700 dark:focus:text-violet-400 ${
                    activeSection === item.id ? 'text-violet-700 dark:text-violet-400' : ''
                  }`}
                >
                  {item.label}
                  {activeSection === item.id && (
                    <motion.div
                      layoutId="activeSection"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-violet-600 dark:bg-violet-400"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <motion.section 
        id="hero" 
        className="relative min-h-[85vh] flex items-center pt-20"
        style={{ opacity: heroOpacity }}
      >
        <div className="absolute inset-0 bg-gradient-radial from-midnight/80 via-midnight to-midnight dark:from-midnight dark:via-midnight dark:to-slate pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 via-transparent to-teal-500/5 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 w-full relative z-10">
          <div className="grid lg:grid-cols-5 gap-12 items-center">
            {/* Left: Text Content (60%) */}
            <div className="lg:col-span-3 space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-midnight dark:text-white mb-4 tracking-tight leading-[0.9]">
                  ELKHAL<br />Abdessamad
                </h1>
                <p className="text-xl md:text-2xl font-medium text-violet-700 dark:text-violet-400 mb-6">
                  Full-Stack Software Engineer · AI & Data
                </p>
              </motion.div>

              <motion.p 
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="text-lg md:text-xl text-slate-700 dark:text-slate-300 leading-relaxed max-w-2xl"
              >
                I build full-stack systems and microservices with Spring Boot, React, and Angular. I secure them with Keycloak, and when a project needs it, I train machine learning models.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="inline-flex items-center gap-2 px-6 py-3 bg-teal-500 dark:bg-teal-600 text-midnight dark:text-white rounded-full text-sm font-semibold shadow-lg shadow-teal-500/25">
                  <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
                  Open to 6-month PFE internship · February 2027
                </span>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col sm:flex-row gap-4 pt-4"
              >
                <a 
                  href="#projects"
                  className="inline-flex items-center justify-center px-8 py-4 bg-violet-600 hover:bg-violet-700 dark:bg-violet-500 dark:hover:bg-violet-600 text-white rounded-lg transition-all duration-200 font-bold text-lg focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2 dark:focus:ring-offset-midnight shadow-xl shadow-violet-500/30 hover:shadow-2xl hover:shadow-violet-500/50 hover:-translate-y-1"
                >
                  Explore My Work
                </a>
                <a 
                  href="/CV_ELKHAL_ABDESSAMAD.pdf" 
                  download="CV_ELKHAL_ABDESSAMAD.pdf"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-midnight dark:border-white text-midnight dark:text-white rounded-lg hover:bg-slate-900/5 dark:hover:bg-white/5 transition-all duration-200 font-bold text-lg focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2 dark:focus:ring-offset-midnight group"
                >
                  <Download size={20} className="group-hover:translate-y-0.5 transition-transform" />
                  Download CV
                </a>
              </motion.div>
            </div>
            
            {/* Right: Profile Image (40%) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-2 flex justify-center lg:justify-end"
            >
              <div className="relative w-80 h-80 md:w-96 md:h-96">
                {/* Gradient Halo */}
                <div className="absolute inset-0 bg-gradient-to-br from-violet-500 via-teal-500 to-violet-500 rounded-full opacity-30 blur-[48px] animate-pulse" />
                
                {/* Geometric Accent */}
                <svg className="absolute -top-8 -left-8 w-32 h-32 text-teal-500/20 dark:text-teal-400/10" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" fill="currentColor" />
                </svg>
                <svg className="absolute -bottom-6 -right-6 w-24 h-24 text-violet-500/20 dark:text-violet-400/10" viewBox="0 0 100 100">
                  <rect x="10" y="10" width="80" height="80" fill="currentColor" transform="rotate(45 50 50)" />
                </svg>
                
                {/* Profile Photo */}
                <div className="absolute inset-0 rounded-full overflow-hidden border-4 border-white/20 dark:border-white/10 shadow-2xl backdrop-blur-sm">
                  <Image
                    src="/profile.png"
                    alt="ELKHAL Abdessamad"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Featured Projects */}
      <section id="projects" className="py-24 bg-white dark:bg-slate">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="text-4xl md:text-6xl font-black text-midnight dark:text-white mb-20 tracking-tight">
              Featured Projects
            </h2>
            
            <div className="space-y-32">
              {/* MASI Forecast - Layout 1: Image left (3 cols), Content right (2 cols) */}
              <motion.article
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="grid lg:grid-cols-5 gap-12 items-start"
              >
                <div className="lg:col-span-3">
                  <div className="relative aspect-[16/10] bg-slate-200 dark:bg-slate-light rounded-2xl overflow-hidden border border-slate-900/10 dark:border-white/10 shadow-xl hover:shadow-2xl transition-shadow duration-300">
                    <Image
                      src="/projects/masi-forecast.png"
                      alt="MASI Forecast platform screenshot"
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 60vw"
                    />
                  </div>
                </div>
                <div className="lg:col-span-2 space-y-6">
                  <div className="flex items-center gap-3">
                    <h3 className="text-3xl md:text-4xl font-black text-violet-700 dark:text-violet-400 tracking-tight">
                      MASI Forecast
                    </h3>
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-lg">
                    Full-stack platform around an XGBoost model that predicts the 3-day direction of MASI indices and turns it into trading signals. I designed the system, built the Spring Boot API, created the React dashboard, secured it with Keycloak (OAuth2 + PKCE, role-based access), and integrated the Python prediction API. I also added a Gemini chatbot and market news feed. The model and data pipeline were built by my teammate Hassen. Educational project, not financial advice.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['Spring Boot', 'React', 'Chart.js', 'MySQL', 'Keycloak', 'Python', 'XGBoost'].map((tech) => {
                      const icon = getTechIcon(tech);
                      return (
                        <span key={tech} className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-mono bg-violet-50 dark:bg-violet-950/30 text-violet-700 dark:text-violet-300 rounded-lg border border-violet-200 dark:border-violet-800">
                          {icon && (
                            <Image 
                              src={icon} 
                              alt={tech} 
                              width={16} 
                              height={16} 
                              className="opacity-80"
                            />
                          )}
                          {tech}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </motion.article>

              {/* TicketFlow - Layout 2: Bordered card, Content left, Image right */}
              <motion.article
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                className="grid lg:grid-cols-2 gap-8 items-center p-8 border-2 border-slate-200 dark:border-slate-light rounded-2xl hover:border-teal-300 dark:hover:border-teal-700 transition-colors duration-300"
              >
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <h3 className="text-3xl md:text-4xl font-black text-violet-700 dark:text-violet-400 tracking-tight">
                      TicketFlow
                    </h3>
                    <span className="px-3 py-1 text-xs font-semibold bg-teal-500 dark:bg-teal-600 text-midnight dark:text-white rounded-full">
                      In Progress
                    </span>
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-lg">
                    Ticketing platform with Spring Boot/Spring Cloud microservices (Gateway, Eureka, Config Server, OpenFeign) handling event catalog, booking with atomic capacity checks to prevent overselling, simulated payments, and unique ticket generation. Uses Kafka for async messaging, Keycloak for security (OIDC/JWT, roles), Angular for the web app, and a Telegram assistant connected via MCP and cloud LLM. All containerized with Docker Compose.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['Spring Boot', 'Spring Cloud', 'Kafka', 'Angular', 'Keycloak', 'PostgreSQL', 'Docker'].map((tech) => {
                      const icon = getTechIcon(tech);
                      return (
                        <span key={tech} className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-mono bg-teal-50 dark:bg-teal-950/30 text-teal-700 dark:text-teal-300 rounded-lg border border-teal-200 dark:border-teal-800">
                          {icon && (
                            <Image 
                              src={icon} 
                              alt={tech} 
                              width={16} 
                              height={16} 
                              className="opacity-80"
                            />
                          )}
                          {tech}
                        </span>
                      );
                    })}
                  </div>
                </div>
                <div className="relative aspect-video bg-slate-200 dark:bg-slate-light rounded-xl overflow-hidden border border-slate-900/10 dark:border-white/10">
                  <Image
                    src="/projects/ticketflow.png"
                    alt="TicketFlow platform screenshot"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              </motion.article>

              {/* ARD AL KHAIR - Layout 3: Full-width image, Content below */}
              <motion.article
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                className="space-y-8"
              >
                <div className="relative aspect-[21/9] bg-slate-200 dark:bg-slate-light rounded-2xl overflow-hidden border border-slate-900/10 dark:border-white/10 shadow-2xl hover:shadow-3xl transition-shadow duration-300">
                  <Image
                    src="/projects/ard-alkhair.png"
                    alt="ARD AL KHAIR smart agriculture platform screenshot"
                    fill
                    className="object-cover"
                    sizes="100vw"
                  />
                </div>
                <div className="max-w-3xl space-y-6">
                  <h3 className="text-3xl md:text-4xl font-black text-violet-700 dark:text-violet-400 tracking-tight">
                    ARD AL KHAIR
                  </h3>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-lg">
                    Smart irrigation and plant disease detection system. Microservices architecture (users, disease detection, soil monitoring, irrigation prediction, weather data, notifications) behind an API Gateway, all containerized with Docker. The disease detection model uses CNN and EfficientNetB0 trained on real plant images, and soil moisture analysis pulls from NASA SMAP satellite data.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['Python', 'CNN', 'EfficientNet', 'Random Forest', 'XGBoost', 'Kafka', 'Docker', 'Angular'].map((tech) => {
                      const icon = getTechIcon(tech);
                      return (
                        <span key={tech} className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-mono bg-violet-50 dark:bg-violet-950/30 text-violet-700 dark:text-violet-300 rounded-lg border border-violet-200 dark:border-violet-800">
                          {icon && (
                            <Image 
                              src={icon} 
                              alt={tech} 
                              width={16} 
                              height={16} 
                              className="opacity-80"
                            />
                          )}
                          {tech}
                        </span>
                      );
                    })}
                  </div>
                  <div className="flex gap-3 pt-2">
                    {renderProjectButtons(featuredProjects[2])}
                  </div>
                </div>
              </motion.article>
            </div>
          </motion.div>
        </div>
      </section>

      {/* More Projects */}
      <section className="py-24 bg-ivory dark:bg-midnight">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="text-3xl md:text-5xl font-black text-midnight dark:text-white mb-12 tracking-tight">
              More Projects
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {moreProjects.map((project, index) => (
                <motion.div
                  key={project.slug}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className="p-6 bg-white dark:bg-slate-light border border-slate-200 dark:border-slate rounded-xl hover:border-teal-300 dark:hover:border-teal-700 transition-all duration-200 hover:-translate-y-1 group"
                >
                  <h3 className="text-lg font-bold text-midnight dark:text-white mb-2 group-hover:text-violet-700 dark:group-hover:text-violet-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-700 dark:text-slate-400 mb-4 leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.stack.map((tech) => (
                      <span key={tech} className="px-2 py-1 text-xs font-mono bg-slate-100 dark:bg-midnight text-slate-700 dark:text-slate-300 rounded">
                        {tech}
                      </span>
                    ))}
                  </div>
                  {project.sourceUrl && project.sourcePublic && (
                    <a
                      href={project.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-teal-600 dark:text-teal-400 hover:underline focus:outline-none focus:underline font-medium"
                    >
                      <Github size={14} />
                      View source
                    </a>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="py-24 bg-white dark:bg-slate">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="text-4xl md:text-6xl font-black text-midnight dark:text-white mb-16 tracking-tight">
              Experience
            </h2>
            
            <div className="space-y-16">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -32 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="relative pl-10 border-l-2 border-teal-500/30 dark:border-teal-400/20"
                >
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-teal-500 dark:bg-teal-400 border-4 border-white dark:border-slate"></div>
                  <div className="flex items-start gap-4 mb-6">
                    <div className="flex-1 space-y-3">
                      <h3 className="text-2xl font-bold text-midnight dark:text-white">{exp.title}</h3>
                      <div className="flex items-center gap-3">
                        {exp.logo && (
                          <div className="w-10 h-10 relative rounded bg-white dark:bg-slate-light border border-slate-200 dark:border-slate p-1.5 flex items-center justify-center">
                            <Image
                              src={exp.logo}
                              alt={`${exp.company} logo`}
                              width={32}
                              height={32}
                              className="object-contain"
                            />
                          </div>
                        )}
                        <p className="text-xl text-violet-700 dark:text-violet-400 font-bold">{exp.company}</p>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">{exp.period} • {exp.location}</p>
                    </div>
                  </div>
                  <ul className="mt-6 space-y-3">
                    {exp.highlights.map((highlight, idx) => (
                      <li key={idx} className="text-slate-700 dark:text-slate-300 flex gap-3 leading-relaxed">
                        <span className="text-teal-500 dark:text-teal-400 mt-1.5 flex-shrink-0 text-lg">•</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-24 bg-ivory dark:bg-midnight">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="text-4xl md:text-6xl font-black text-midnight dark:text-white mb-16 tracking-tight">
              Technical Skills
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Object.entries(skills).map(([category, items], index) => (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className="p-6 bg-white dark:bg-slate-light border border-slate-200 dark:border-slate rounded-xl hover:border-violet-300 dark:hover:border-violet-700 transition-colors duration-300"
                >
                  <h3 className="text-lg font-black text-violet-700 dark:text-violet-400 mb-4">{category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {items.map((skill) => {
                      const icon = getTechIcon(skill);
                      return (
                        <span 
                          key={skill} 
                          className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-mono bg-slate-100 dark:bg-midnight text-slate-700 dark:text-slate-300 rounded hover:bg-slate-200 dark:hover:bg-slate transition-colors"
                        >
                          {icon && (
                            <Image 
                              src={icon} 
                              alt={skill} 
                              width={16} 
                              height={16} 
                              className="opacity-70"
                              unoptimized
                            />
                          )}
                          {skill}
                        </span>
                      );
                    })}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Certifications & Education */}
      <section className="py-24 bg-white dark:bg-slate">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2 className="text-3xl md:text-5xl font-black text-midnight dark:text-white mb-12 tracking-tight">
                Certifications
              </h2>
              <div className="space-y-6">
                {certifications.map((cert, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -32 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                    className="p-6 bg-ivory dark:bg-slate-light border border-slate-200 dark:border-slate rounded-xl hover:border-violet-300 dark:hover:border-violet-700 transition-all duration-300 hover:-translate-y-1 group"
                  >
                    <div className="flex items-start gap-4">
                      {cert.logo && (
                        <div className="w-12 h-12 flex items-center justify-center bg-white dark:bg-midnight rounded-lg border border-slate-200 dark:border-slate p-2 flex-shrink-0">
                          <Image 
                            src={cert.logo} 
                            alt={cert.issuer} 
                            width={32} 
                            height={32} 
                            className="object-contain"
                          />
                        </div>
                      )}
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-midnight dark:text-white mb-2 group-hover:text-violet-700 dark:group-hover:text-violet-400 transition-colors">{cert.title}</h3>
                        <p className="text-sm text-violet-700 dark:text-violet-400 font-semibold">{cert.issuer}</p>
                        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{cert.year}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2 className="text-3xl md:text-5xl font-black text-midnight dark:text-white mb-12 tracking-tight">
                Education
              </h2>
              <div className="space-y-6">
                {education.map((edu, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 32 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                    className="p-6 bg-ivory dark:bg-slate-light border border-slate-200 dark:border-slate rounded-xl hover:border-teal-300 dark:hover:border-teal-700 transition-all duration-300 hover:-translate-y-1"
                  >
                    <h3 className="text-lg font-bold text-midnight dark:text-white mb-2">{edu.degree}</h3>
                    <p className="text-sm text-violet-700 dark:text-violet-400 font-semibold">{edu.school}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{edu.period}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Footer */}
      <footer id="contact" className="py-16 bg-midnight dark:bg-slate text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-center space-y-8"
          >
            <h2 className="text-3xl md:text-5xl font-black tracking-tight">Get In Touch</h2>
            <div className="flex flex-wrap justify-center gap-6 text-slate-300">
              <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-2 hover:text-teal-400 transition-colors focus:outline-none focus:text-teal-400">
                <Mail size={20} />
                {CONTACT.email}
              </a>
              <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`} className="inline-flex items-center gap-2 hover:text-teal-400 transition-colors focus:outline-none focus:text-teal-400">
                <Phone size={20} />
                {CONTACT.phone}
              </a>
              <span className="inline-flex items-center gap-2">
                <MapPin size={20} />
                {CONTACT.location}
              </span>
            </div>
            <div className="flex justify-center gap-4">
              <a 
                href={CONTACT.github} 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-teal-400/50 transition-all duration-200 hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-teal-500"
                aria-label="GitHub"
              >
                <Github size={24} />
              </a>
              <a 
                href={CONTACT.linkedin} 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-teal-400/50 transition-all duration-200 hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-teal-500"
                aria-label="LinkedIn"
              >
                <Linkedin size={24} />
              </a>
            </div>
            <p className="text-sm text-slate-400 pt-8">
              © 2025 Abdessamad ELKHAL
            </p>
          </motion.div>
        </div>
      </footer>
    </div>
  );
}
