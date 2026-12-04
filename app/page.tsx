'use client';

export const dynamic = 'force-dynamic';

import { motion, useScroll, useTransform } from 'framer-motion';
import { Download, Github, Linkedin, Mail, Phone, MapPin, ExternalLink, Moon, Sun } from 'lucide-react';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { featuredProjects, moreProjects, type Project } from '../src/data/projects';

const CONTACT = {
  email: 'Abdessamad.elkhal2@gmail.com',
  phone: '+212 623 661 586',
  location: 'Casablanca, Morocco',
  github: 'https://github.com/ELKHALAbdessamad',
  linkedin: 'https://www.linkedin.com/in/abdessamad-elkhal/',
};

export default function Home() {
  const [darkMode, setDarkMode] = useState(true);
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

  const experiences = [
    {
      title: 'Full Stack Intern (PFA)',
      company: 'BMCE Capital',
      period: 'July – August 2026',
      location: 'Casablanca',
      highlights: [
        'Designed and delivered end to end a financial decision-support platform (MASI and MASI 20): MySQL database and Spring Boot REST API exposing market data, predictions and buy / sell / neutral signals',
        'Built the React, Vite.js and Chart.js interface: interactive charts to follow the indices and their predictions',
        'Secured access with Keycloak (OAuth2 + PKCE): centralized authentication and 2 roles (admin, analyst) with distinct rights',
        'Integrated a teammate\'s XGBoost model through a Python API: 3-day direction prediction converted into a signal using a confidence threshold',
        'Added a Gemini chatbot and a market news feed to give context to the signals',
      ],
    },
    {
      title: 'Initiation Intern',
      company: 'Royal Air Maroc',
      period: 'July 2025',
      location: 'Nouaceur, Morocco',
      highlights: [
        'Contributed to a web platform (Django, MongoDB) managing flights, tickets, aircraft, bookings and airport staff',
        'Integrated a chatbot that explains the booking procedure to customers and shows available tickets',
        'Spent one month in the engineering department following computerized operations and data management',
      ],
    },
    {
      title: 'Observation Intern',
      company: 'Multicérame',
      period: 'July 2023',
      location: 'Berrechid, Morocco',
      highlights: [
        'Discovered manufacturing processes and the SAGE ERP',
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
    { title: 'Become a Java SE 17 Developer', issuer: 'Oracle', year: '2026' },
    { title: 'IBM Professional Back-End Certification', issuer: 'IBM', year: '2026' },
    { title: 'React Native Mobile', issuer: 'Meta', year: '2025' },
    { title: 'Programming with Python', issuer: 'University of Michigan', year: '2024' },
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
            className="text-midnight dark:text-white font-bold text-xl tracking-tight"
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
              <a href="#projects" className="text-slate-700 dark:text-slate-400 hover:text-violet-700 dark:hover:text-violet-400 transition-colors font-medium focus:outline-none focus:text-violet-700 dark:focus:text-violet-400">Projects</a>
              <a href="#experience" className="text-slate-700 dark:text-slate-400 hover:text-violet-700 dark:hover:text-violet-400 transition-colors font-medium focus:outline-none focus:text-violet-700 dark:focus:text-violet-400">Experience</a>
              <a href="#skills" className="text-slate-700 dark:text-slate-400 hover:text-violet-700 dark:hover:text-violet-400 transition-colors font-medium focus:outline-none focus:text-violet-700 dark:focus:text-violet-400">Skills</a>
              <a href="#contact" className="text-slate-700 dark:text-slate-400 hover:text-violet-700 dark:hover:text-violet-400 transition-colors font-medium focus:outline-none focus:text-violet-700 dark:focus:text-violet-400">Contact</a>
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
                I build full-stack and microservices applications with Spring Boot, React and Angular, secured with Keycloak, and I train machine-learning models when a project needs them.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="inline-flex items-center px-6 py-3 bg-teal-500 dark:bg-teal-600 text-midnight dark:text-white rounded-full text-sm font-semibold shadow-lg shadow-teal-500/25">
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
                    Full-stack platform around an XGBoost model that predicts the 3-day direction (up / down) of MASI and MASI 20 and turns it into a buy / sell / neutral signal using a confidence threshold. My part: system design, Spring Boot API, React dashboard, Keycloak authentication (OAuth2 + PKCE, roles), integration of the Python prediction API, Gemini chatbot and market news feed. Model and data pipeline: built by my teammate Hassen. Educational project, not financial advice.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['Spring Boot', 'React', 'Chart.js', 'MySQL', 'Keycloak', 'Python', 'XGBoost'].map((tech) => (
                      <span key={tech} className="px-3 py-1.5 text-sm font-mono bg-violet-50 dark:bg-violet-950/30 text-violet-700 dark:text-violet-300 rounded-lg border border-violet-200 dark:border-violet-800">
                        {tech}
                      </span>
                    ))}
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
                    Ticketing and event management platform. Spring Boot / Spring Cloud microservices (API Gateway, Eureka, Config Server, OpenFeign) covering event catalog, booking with atomic capacity handling to avoid overselling, simulated payment and unique ticket issuing. Asynchronous messaging with Apache Kafka, security with Keycloak (OIDC/JWT, roles), Angular web app, and a Telegram assistant connected to the business services through an MCP tool server and a cloud LLM. Containerized with Docker Compose.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['Spring Boot', 'Spring Cloud', 'Kafka', 'Angular', 'Keycloak', 'PostgreSQL', 'Docker'].map((tech) => (
                      <span key={tech} className="px-3 py-1.5 text-sm font-mono bg-teal-50 dark:bg-teal-950/30 text-teal-700 dark:text-teal-300 rounded-lg border border-teal-200 dark:border-teal-800">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="relative aspect-video bg-slate-200 dark:bg-slate-light rounded-xl overflow-hidden border border-slate-900/10 dark:border-white/10">
                  <Image
                    src="/projects/ticketflow.png"
                    alt="TicketFlow platform screenshot"
                    fill
                    className="object-cover"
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
                  />
                </div>
                <div className="max-w-3xl space-y-6">
                  <h3 className="text-3xl md:text-4xl font-black text-violet-700 dark:text-violet-400 tracking-tight">
                    ARD AL KHAIR
                  </h3>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-lg">
                    Smart irrigation and plant disease classification system. Microservices architecture (users, disease detection, soil moisture tracking, irrigation prediction, weather data, notifications) behind an API Gateway, containerized with Docker. Plant disease detection model built from real images (CNN, EfficientNetB0) and soil moisture analysis from NASA SMAP satellite data.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['Python', 'CNN', 'EfficientNet', 'Random Forest', 'XGBoost', 'Kafka', 'Docker', 'Angular'].map((tech) => (
                      <span key={tech} className="px-3 py-1.5 text-sm font-mono bg-violet-50 dark:bg-violet-950/30 text-violet-700 dark:text-violet-300 rounded-lg border border-violet-200 dark:border-violet-800">
                        {tech}
                      </span>
                    ))}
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
                  <div className="space-y-3">
                    <h3 className="text-2xl font-bold text-midnight dark:text-white">{exp.title}</h3>
                    <p className="text-xl text-violet-700 dark:text-violet-400 font-bold">{exp.company}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">{exp.period} • {exp.location}</p>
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
                  className="p-6 bg-white dark:bg-slate-light border border-slate-200 dark:border-slate rounded-xl"
                >
                  <h3 className="text-lg font-black text-violet-700 dark:text-violet-400 mb-4">{category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {items.map((skill) => (
                      <span key={skill} className="px-3 py-1.5 text-sm font-mono bg-slate-100 dark:bg-midnight text-slate-700 dark:text-slate-300 rounded">
                        {skill}
                      </span>
                    ))}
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
                    className="p-6 bg-ivory dark:bg-slate-light border border-slate-200 dark:border-slate rounded-xl"
                  >
                    <h3 className="text-lg font-bold text-midnight dark:text-white mb-2">{cert.title}</h3>
                    <p className="text-sm text-violet-700 dark:text-violet-400 font-semibold">{cert.issuer}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{cert.year}</p>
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
                    className="p-6 bg-ivory dark:bg-slate-light border border-slate-200 dark:border-slate rounded-xl"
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
              <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-2 hover:text-teal-400 transition-colors">
                <Mail size={20} />
                {CONTACT.email}
              </a>
              <a href={`tel:${CONTACT.phone}`} className="inline-flex items-center gap-2 hover:text-teal-400 transition-colors">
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
              © 2024 Abdessamad ELKHAL. Built with Next.js, React, and Tailwind CSS.
            </p>
          </motion.div>
        </div>
      </footer>
    </div>
  );
}
