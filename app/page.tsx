'use client';

export const dynamic = 'force-dynamic';

import { motion } from 'framer-motion';
import { Download, Github, Linkedin, Mail, Phone, MapPin, ExternalLink, Moon, Sun, Play } from 'lucide-react';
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

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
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
    Languages: ['Java', 'Python', 'JavaScript/TypeScript', 'C#'],
    Frameworks: ['Spring Boot', 'Spring Cloud', 'Angular', 'React.js', 'Next.js', 'Vite.js', 'Node.js', 'React Native', 'Django', '.NET', 'Chart.js'],
    'Architecture / Integration': ['Microservices', 'REST API', 'API Gateway', 'Eureka (Service Discovery)', 'OpenFeign', 'Apache Kafka'],
    'Security / Methods': ['Keycloak (OIDC/JWT, role management)', 'Scrum'],
    Databases: ['PostgreSQL', 'MongoDB', 'MySQL', 'SQL Server'],
    'Data & AI': ['Pandas', 'NumPy', 'Scikit-learn', 'TensorFlow', 'XGBoost', 'CNN / EfficientNet', 'Random Forest'],
    'Systems / DevOps': ['Docker', 'Docker Compose', 'Git', 'Linux (Ubuntu, RedHat)'],
    ERP: ['Odoo'],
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

    // Show Source button only if URL exists AND sourcePublic is true
    if (project.sourceUrl && project.sourcePublic) {
      buttons.push(
        <a
          key="source"
          href={project.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 border-2 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors font-medium focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 dark:focus:ring-offset-slate-950"
        >
          <Github size={18} />
          Source
        </a>
      );
    }

    // Show Live Demo if liveUrl exists, else Demo video if videoUrl exists
    if (project.liveUrl) {
      buttons.push(
        <a
          key="live"
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-lg transition-colors font-medium focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 dark:focus:ring-offset-slate-950"
        >
          <ExternalLink size={18} />
          Live Demo
        </a>
      );
    } else if (project.videoUrl) {
      buttons.push(
        <a
          key="video"
          href={project.videoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-lg transition-colors font-medium focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 dark:focus:ring-offset-slate-950"
        >
          <Play size={18} />
          Demo video
        </a>
      );
    }

    return buttons;
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors duration-300">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-950/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <motion.a 
            href="#hero"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-slate-900 dark:text-white font-bold text-xl tracking-tight"
          >
            ELKHAL Abdessamad
          </motion.a>
          <div className="flex items-center gap-6">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500"
              aria-label="Toggle theme"
            >
              {darkMode ? (
                <Sun className="w-5 h-5 text-amber-400" />
              ) : (
                <Moon className="w-5 h-5 text-slate-700" />
              )}
            </button>
            <div className="hidden md:flex gap-6">
              <a href="#projects" className="text-slate-500 dark:text-slate-500 hover:text-teal-600 dark:hover:text-teal-400 transition-colors focus:outline-none focus:text-teal-600 dark:focus:text-teal-400">Projects</a>
              <a href="#experience" className="text-slate-500 dark:text-slate-500 hover:text-teal-600 dark:hover:text-teal-400 transition-colors focus:outline-none focus:text-teal-600 dark:focus:text-teal-400">Experience</a>
              <a href="#about" className="text-slate-500 dark:text-slate-500 hover:text-teal-600 dark:hover:text-teal-400 transition-colors focus:outline-none focus:text-teal-600 dark:focus:text-teal-400">About</a>
              <a href="#contact" className="text-slate-500 dark:text-slate-500 hover:text-teal-600 dark:hover:text-teal-400 transition-colors focus:outline-none focus:text-teal-600 dark:focus:text-teal-400">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-5xl md:text-7xl font-bold text-slate-900 dark:text-white mb-8 tracking-tight"
          >
            ELKHAL Abdessamad
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 mb-6 leading-relaxed max-w-3xl"
          >
            I build full-stack and microservices applications with Spring Boot, React and Angular, secured with Keycloak, and I train machine-learning models when a project needs them.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mb-10"
          >
            <span className="inline-flex items-center px-4 py-2 bg-teal-50 dark:bg-teal-950/30 text-teal-700 dark:text-teal-300 rounded-full text-sm font-medium border border-teal-200 dark:border-teal-800">
              Open to a 6-month PFE internship from February 2027
            </span>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a 
              href="#projects"
              className="inline-flex items-center justify-center px-8 py-4 bg-teal-600 hover:bg-teal-700 text-white rounded-lg transition-colors font-semibold text-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 dark:focus:ring-offset-slate-950"
            >
              View projects
            </a>
            <a 
              href="/CV_ELKHAL_ABDESSAMAD.pdf" 
              download="CV_ELKHAL_ABDESSAMAD.pdf"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-slate-900 dark:border-white text-slate-900 dark:text-white rounded-lg hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors font-semibold text-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 dark:focus:ring-offset-slate-950"
            >
              <Download size={20} />
              Download CV
            </a>
          </motion.div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section id="projects" className="bg-slate-50 dark:bg-slate-900/50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-16 tracking-tight">Featured Projects</h2>
            
            <div className="space-y-32">
              {featuredProjects.map((project, index) => {
                // Varied layouts for each project
                const layouts = [
                  'grid lg:grid-cols-5 gap-12 items-start',
                  'grid lg:grid-cols-2 gap-8 items-center p-8 border-2 border-slate-200 dark:border-slate-800 rounded-2xl',
                  'space-y-6',
                  'grid lg:grid-cols-3 gap-10 items-start',
                ];
                
                return (
                  <motion.article
                    key={project.slug}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: index * 0.1 }}
                    className={layouts[index]}
                  >
                    {index === 0 && (
                      <>
                        <div className="lg:col-span-3">
                          <div className="relative aspect-[16/10] bg-slate-200 dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 shadow-lg shadow-slate-900/5 dark:shadow-none">
                            <Image
                              src={`/projects/${project.slug}.png`}
                              alt={`${project.title} screenshot`}
                              fill
                              className="object-cover"
                              onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                target.style.display = 'none';
                                const parent = target.parentElement;
                                if (parent && !parent.querySelector('.placeholder')) {
                                  const placeholder = document.createElement('div');
                                  placeholder.className = 'absolute inset-0 flex items-center justify-center placeholder';
                                  placeholder.innerHTML = '<svg class="w-20 h-20 text-slate-400 dark:text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>';
                                  parent.appendChild(placeholder);
                                }
                              }}
                            />
                          </div>
                        </div>
                        <div className="lg:col-span-2 space-y-5">
                          <div className="flex items-center gap-3">
                            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
                              {project.title}
                            </h3>
                            {project.status === 'in-progress' && (
                              <span className="px-3 py-1 text-xs font-medium bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-300 rounded-full border border-amber-200 dark:border-amber-800">
                                In development
                              </span>
                            )}
                          </div>
                          <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg">
                            {project.description}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {project.stack.map((tech) => (
                              <span key={tech} className="px-3 py-1.5 text-sm font-mono bg-teal-50 dark:bg-teal-950/30 text-teal-700 dark:text-teal-300 rounded-lg border border-teal-200 dark:border-teal-800">
                                {tech}
                              </span>
                            ))}
                          </div>
                          <div className="flex gap-3 pt-2">
                            {renderProjectButtons(project)}
                          </div>
                        </div>
                      </>
                    )}

                    {index === 1 && (
                      <>
                        <div className="space-y-5">
                          <div className="flex items-center gap-3">
                            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
                              {project.title}
                            </h3>
                            {project.status === 'in-progress' && (
                              <span className="px-3 py-1 text-xs font-medium bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-300 rounded-full border border-amber-200 dark:border-amber-800">
                                In development
                              </span>
                            )}
                          </div>
                          <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg">
                            {project.description}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {project.stack.map((tech) => (
                              <span key={tech} className="px-3 py-1.5 text-sm font-mono bg-teal-50 dark:bg-teal-950/30 text-teal-700 dark:text-teal-300 rounded-lg border border-teal-200 dark:border-teal-800">
                                {tech}
                              </span>
                            ))}
                          </div>
                          <div className="flex gap-3 pt-2">
                            {renderProjectButtons(project)}
                          </div>
                        </div>
                        <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 rounded-xl overflow-hidden border border-slate-300 dark:border-slate-700">
                          <Image
                            src={`/projects/${project.slug}.png`}
                            alt={`${project.title} screenshot`}
                            fill
                            className="object-cover"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.style.display = 'none';
                              const parent = target.parentElement;
                              if (parent && !parent.querySelector('.placeholder')) {
                                const placeholder = document.createElement('div');
                                placeholder.className = 'absolute inset-0 flex items-center justify-center placeholder';
                                placeholder.innerHTML = '<svg class="w-20 h-20 text-slate-400 dark:text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>';
                                parent.appendChild(placeholder);
                              }
                            }}
                          />
                        </div>
                      </>
                    )}

                    {index === 2 && (
                      <>
                        <div className="relative aspect-[21/9] bg-slate-200 dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 shadow-xl shadow-slate-900/10 dark:shadow-none">
                          <Image
                            src={`/projects/${project.slug}.png`}
                            alt={`${project.title} screenshot`}
                            fill
                            className="object-cover"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.style.display = 'none';
                              const parent = target.parentElement;
                              if (parent && !parent.querySelector('.placeholder')) {
                                const placeholder = document.createElement('div');
                                placeholder.className = 'absolute inset-0 flex items-center justify-center placeholder';
                                placeholder.innerHTML = '<svg class="w-20 h-20 text-slate-400 dark:text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>';
                                parent.appendChild(placeholder);
                              }
                            }}
                          />
                        </div>
                        <div className="max-w-3xl space-y-5">
                          <div className="flex items-center gap-3">
                            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
                              {project.title}
                            </h3>
                            {project.status === 'in-progress' && (
                              <span className="px-3 py-1 text-xs font-medium bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-300 rounded-full border border-amber-200 dark:border-amber-800">
                                In development
                              </span>
                            )}
                          </div>
                          <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg">
                            {project.description}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {project.stack.map((tech) => (
                              <span key={tech} className="px-3 py-1.5 text-sm font-mono bg-teal-50 dark:bg-teal-950/30 text-teal-700 dark:text-teal-300 rounded-lg border border-teal-200 dark:border-teal-800">
                                {tech}
                              </span>
                            ))}
                          </div>
                          <div className="flex gap-3 pt-2">
                            {renderProjectButtons(project)}
                          </div>
                        </div>
                      </>
                    )}

                    {index === 3 && (
                      <>
                        <div className="lg:col-span-2 space-y-5">
                          <div className="flex items-center gap-3">
                            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
                              {project.title}
                            </h3>
                            {project.status === 'in-progress' && (
                              <span className="px-3 py-1 text-xs font-medium bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-300 rounded-full border border-amber-200 dark:border-amber-800">
                                In development
                              </span>
                            )}
                          </div>
                          <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg">
                            {project.description}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {project.stack.map((tech) => (
                              <span key={tech} className="px-3 py-1.5 text-sm font-mono bg-teal-50 dark:bg-teal-950/30 text-teal-700 dark:text-teal-300 rounded-lg border border-teal-200 dark:border-teal-800">
                                {tech}
                              </span>
                            ))}
                          </div>
                          <div className="flex gap-3 pt-2">
                            {renderProjectButtons(project)}
                          </div>
                        </div>
                        <div className="lg:col-span-1">
                          <div className="relative aspect-[4/5] bg-slate-200 dark:bg-slate-800 rounded-xl overflow-hidden border border-slate-300 dark:border-slate-700">
                            <Image
                              src={`/projects/${project.slug}.png`}
                              alt={`${project.title} screenshot`}
                              fill
                              className="object-cover"
                              onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                target.style.display = 'none';
                                const parent = target.parentElement;
                                if (parent && !parent.querySelector('.placeholder')) {
                                  const placeholder = document.createElement('div');
                                  placeholder.className = 'absolute inset-0 flex items-center justify-center placeholder';
                                  placeholder.innerHTML = '<svg class="w-20 h-20 text-slate-400 dark:text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>';
                                  placeholder.appendChild(placeholder);
                                }
                              }}
                            />
                          </div>
                        </div>
                      </>
                    )}
                  </motion.article>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* More Projects Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-10 tracking-tight">More Projects</h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {moreProjects.map((project, index) => (
                <motion.div
                  key={project.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl hover:border-teal-300 dark:hover:border-teal-700 transition-colors"
                >
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.stack.map((tech) => (
                      <span key={tech} className="px-2 py-1 text-xs font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded">
                        {tech}
                      </span>
                    ))}
                  </div>
                  {project.sourceUrl && project.sourcePublic && (
                    <a
                      href={project.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm text-teal-600 dark:text-teal-400 hover:underline focus:outline-none focus:underline"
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

      {/* Experience Section */}
      <section id="experience" className="bg-slate-50 dark:bg-slate-900/50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-16 tracking-tight">Experience</h2>
            
            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative pl-8 border-l-2 border-teal-200 dark:border-teal-800"
                >
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-teal-600 dark:bg-teal-500 border-2 border-white dark:border-slate-950"></div>
                  <div className="mb-3">
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{exp.title}</h3>
                    <p className="text-xl text-teal-600 dark:text-teal-400 font-semibold">{exp.company}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-500 mt-1">{exp.period} • {exp.location}</p>
                  </div>
                  <ul className="space-y-2">
                    {exp.highlights.map((highlight, idx) => (
                      <li key={idx} className="text-slate-600 dark:text-slate-400 flex gap-3">
                        <span className="text-teal-500 dark:text-teal-400 mt-1.5 flex-shrink-0">•</span>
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

      {/* Skills Section */}
      <section id="skills" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-16 tracking-tight">Skills</h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {Object.entries(skills).map(([category, items], index) => (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl"
                >
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">{category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {items.map((skill) => (
                      <span key={skill} className="px-3 py-1 text-sm font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded">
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

      {/* Certifications Section */}
      <section className="bg-slate-50 dark:bg-slate-900/50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-12 tracking-tight">Certifications</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl"
                >
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">{cert.title}</h3>
                  <p className="text-teal-600 dark:text-teal-400 font-medium">{cert.issuer}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-500 mt-1">{cert.year}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Education Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-12 tracking-tight">Education</h2>
            
            <div className="space-y-8">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative pl-8 border-l-2 border-teal-200 dark:border-teal-800"
                >
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-teal-600 dark:bg-teal-500 border-2 border-white dark:border-slate-950"></div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">{edu.degree}</h3>
                  <p className="text-lg text-teal-600 dark:text-teal-400 font-semibold">{edu.school}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-500 mt-1">{edu.period}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-10 tracking-tight">About</h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
              I'm a final-year engineering student at EMSI Casablanca. I like building the parts of an app that connect everything: the API, the login, the dashboard. During my PFA at BMCE Capital, I designed and built the web platform around a MASI forecasting model made by a teammate.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Languages & Interests Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="grid md:grid-cols-2 gap-8"
          >
            <div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight">Languages</h3>
              <ul className="space-y-2">
                <li className="text-lg text-slate-600 dark:text-slate-400">
                  <span className="font-semibold text-slate-900 dark:text-white">French</span> - Fluent
                </li>
                <li className="text-lg text-slate-600 dark:text-slate-400">
                  <span className="font-semibold text-slate-900 dark:text-white">English</span> - Professional
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight">Interests</h3>
              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg">Social entrepreneurship (Yom association, EMSI)</span>
                <span className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg">Creativity</span>
                <span className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg">Sport</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-slate-50 dark:bg-slate-900/50 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6 tracking-tight">Get In Touch</h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 mb-10">
              Have a project in mind or want to discuss opportunities?
            </p>
            <div className="flex flex-wrap justify-center gap-6 mb-10">
              <a
                href={`mailto:${CONTACT.email}`}
                className="inline-flex items-center gap-2 px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white rounded-lg transition-colors font-medium focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <Mail size={20} />
                {CONTACT.email}
              </a>
              <a
                href={`tel:${CONTACT.phone}`}
                className="inline-flex items-center gap-2 px-6 py-3 border-2 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors font-medium focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <Phone size={20} />
                {CONTACT.phone}
              </a>
            </div>
            <div className="flex justify-center items-center gap-2 text-slate-600 dark:text-slate-400 mb-8">
              <MapPin size={20} />
              <span>{CONTACT.location}</span>
            </div>
            <div className="flex justify-center gap-6">
              <a
                href={CONTACT.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-600 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500 rounded"
                aria-label="GitHub"
              >
                <Github size={28} />
              </a>
              <a
                href={CONTACT.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-600 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500 rounded"
                aria-label="LinkedIn"
              >
                <Linkedin size={28} />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 py-12 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-slate-600 dark:text-slate-400">&copy; 2026 ELKHAL Abdessamad. All rights reserved.</p>
          <p className="text-sm text-slate-500 dark:text-slate-500 mt-2">Final-year Engineering Student • EMSI Casablanca</p>
        </div>
      </footer>
    </div>
  );
}
