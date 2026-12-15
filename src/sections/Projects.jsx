import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Code, Sparkles, CheckCircle2 } from 'lucide-react';

const projectsData = [
  {
    id: 1,
    featured: true,
    title: "JiraPilot AI",
    subtitle: "Autonomous Incident Investigation & RCA Platform",
    category: "AI & Full-Stack Architecture",
    image: "/jirapilot-ai.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
    shortDescription: "Autonomous Jira triage, log intelligence, and root cause analysis platform built with Java 21, Spring Boot, Python/FastAPI, React 18, and NVIDIA NIM.",
    description: "An enterprise-grade autonomous engineering operations, log intelligence, and incident triage platform. When a Jira issue is created or server logs (.log, .txt, .json, .jsonl, .log.gz) are attached, JiraPilot AI automatically ingests diagnostic context, redacts credentials, extracts line-referenced evidence, matches approved GitHub repositories with copyable git clone commands, generates root cause hypotheses via NVIDIA NIM (with deterministic fallback), posts structured 7-section reports back to Jira Cloud, and dispatches incident alerts via EmailJS.",
    highlights: [
      "Full-Stack Microservices: React 18 & Tailwind CSS operations dashboard integrated with a Java 21 / Spring Boot 3.2.5 backend and Python 3.12 / FastAPI AI service.",
      "Safe Log Ingestion & Quarantine: Supports .log, .json, .jsonl, and .log.gz with 10MB/20MB gzip bomb defenses, SHA-256 idempotency, credential redaction, and secret quarantine.",
      "NVIDIA NIM & Prompt Defense: Hardened LLM adapter with system prompt isolation, strict JSON schema validation, and deterministic fallback for offline reliability.",
      "Jira Cloud & EmailJS Automation: Publishes standardized 7-section markdown RCA reports via Jira REST API v3 & webhooks and sends allowlisted EmailJS alerts."
    ],
    tech: ["Java 21", "Spring Boot", "Python", "FastAPI", "React 18", "Tailwind CSS", "NVIDIA NIM", "Docker", "Jira REST API", "EmailJS"],
    links: {
      github: "https://github.com/Runtime-Terrors-Hackathon-2026/JiraPilot-AI",
      live: "https://jira-pilot-ai.vercel.app"
    }
  },
  {
    id: 2,
    title: "Chennai Metro Ticket Booking",
    category: "Full Stack Development",
    image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?q=80&w=2071&auto=format&fit=crop",
    shortDescription: "Comprehensive metro ticket booking portal with dynamic QR code generation.",
    description: "Developed a comprehensive metro ticket booking portal allowing users to book tickets based on passenger destination, count, and ticket fare. The system features dynamic QR code generation for valid tickets.",
    tech: ["Java", "Hibernate", "HTTP Servlets", "MySQL", "HTML/CSS/JS"],
    links: { github: "https://github.com/skmahe07/Chennai_Metro" }
  },
  {
    id: 3,
    title: "Portfolio Website",
    category: "Frontend Development",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2070&auto=format&fit=crop",
    shortDescription: "My personal portfolio website showcasing my projects, tech stack, and professional journey.",
    description: "An immersive, Awwwards-style portfolio website built to showcase my backend and full-stack engineering experience using modern frontend tools. Features 3D WebGL backgrounds, smooth scrolling, and Framer Motion animations.",
    tech: ["React", "Vite", "Tailwind CSS", "GSAP", "Framer Motion", "Three.js"],
    links: { github: "https://github.com/skmahe07/Portfolio" }
  }
];

export default function Projects() {
  const [selectedId, setSelectedId] = useState(null);
  const selectedProject = projectsData.find(p => p.id === selectedId);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (selectedId) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [selectedId]);

  return (
    <section id="projects" className="py-32 bg-slate-50 dark:bg-slate-900/50">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <h2 className="text-sm uppercase tracking-widest text-accent font-semibold mb-12 text-center">Featured Projects</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {projectsData.map((project, index) => (
            <motion.div 
              key={project.id}
              onClick={() => setSelectedId(project.id)}
              className={`group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-md hoverable ${
                project.featured ? 'md:col-span-2 flex flex-col md:flex-row border border-accent/20 dark:border-accent/30' : ''
              }`}
              style={{ cursor: 'none' }}
              whileHover={{ y: -10, scale: 1.015, boxShadow: "0 20px 40px -12px rgba(0, 0, 0, 0.25)" }}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
            >
              {/* Image with parallax-like hover */}
              <div className={`relative overflow-hidden ${project.featured ? 'h-64 md:h-auto md:w-1/2' : 'h-64'}`}>
                <motion.img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.6 }}
                  onError={(e) => {
                    if (project.fallbackImage && e.target.src !== project.fallbackImage) {
                      e.target.src = project.fallbackImage;
                    }
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Floating category badge */}
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 bg-accent/90 text-white rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-sm">
                  {project.featured && <Sparkles size={12} />}
                  {project.category}
                </span>
              </div>

              <div className={`p-6 ${project.featured ? 'md:w-1/2 md:p-8 flex flex-col justify-between' : ''}`}>
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white mb-1">
                    {project.title}
                  </h3>
                  {project.subtitle && (
                    <p className="text-xs font-semibold uppercase tracking-wider text-accent mb-3">
                      {project.subtitle}
                    </p>
                  )}
                  <p className={`text-slate-600 dark:text-slate-400 text-sm mb-4 ${project.featured ? 'line-clamp-3 md:text-base' : 'line-clamp-2'}`}>
                    {project.shortDescription}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.slice(0, project.featured ? 5 : 3).map((t, i) => (
                      <span key={i} className="px-2.5 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-full text-xs font-medium">
                        {t}
                      </span>
                    ))}
                    {project.tech.length > (project.featured ? 5 : 3) && (
                      <span className="px-2.5 py-1 bg-accent/10 text-accent rounded-full text-xs font-medium">
                        +{project.tech.length - (project.featured ? 5 : 3)} more
                      </span>
                    )}
                  </div>

                  {project.featured && (
                    <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-100 dark:border-slate-700/60">
                      {project.links.live && (
                        <a
                          href={project.links.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 px-4 py-2 bg-accent text-white rounded-lg text-xs font-semibold hover:bg-accent/90 transition-colors hoverable"
                          style={{ cursor: 'none' }}
                        >
                          <ExternalLink size={14} /> Live Demo
                        </a>
                      )}
                      {project.links.github && (
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 px-4 py-2 bg-slate-900 dark:bg-slate-700 text-white rounded-lg text-xs font-semibold hover:bg-slate-800 dark:hover:bg-slate-600 transition-colors hoverable"
                          style={{ cursor: 'none' }}
                        >
                          <Code size={14} /> View Code
                        </a>
                      )}
                      <span className="text-xs text-slate-400 dark:text-slate-500 ml-auto font-medium">
                        Click card for details →
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedId && selectedProject && (
          <>
            {/* Backdrop — clicking this closes the modal */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setSelectedId(null)}
              className="fixed inset-0 bg-black/70 backdrop-blur-md"
              style={{ zIndex: 9990, cursor: 'none' }}
            />

            {/* Modal Content — clicking inside does NOT close */}
            <div 
              className="fixed inset-0 flex items-center justify-center px-4 md:px-8"
              style={{ zIndex: 9995, cursor: 'none' }}
              onClick={() => setSelectedId(null)}
            >
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 40 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white dark:bg-slate-800 rounded-2xl shadow-2xl"
                style={{ cursor: 'none' }}
                data-lenis-prevent="true"
              >
                {/* Close button */}
                <button 
                  onClick={() => setSelectedId(null)}
                  className="absolute top-4 right-4 p-2 bg-black/30 hover:bg-black/50 backdrop-blur-md rounded-full text-white z-20 transition-colors hoverable"
                  style={{ cursor: 'none' }}
                >
                  <X size={20} />
                </button>
                
                {/* Modal Image */}
                <div className="relative h-64 md:h-80 overflow-hidden rounded-t-2xl">
                  <img 
                    src={selectedProject.image} 
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
                
                {/* Modal Body */}
                <div className="p-8 md:p-12">
                  <span className="text-xs font-bold uppercase tracking-wider text-accent mb-2 block">{selectedProject.category}</span>
                  <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                    {selectedProject.title}
                  </h3>
                  {selectedProject.subtitle && (
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-6">
                      {selectedProject.subtitle}
                    </p>
                  )}
                  <p className={`text-slate-600 dark:text-slate-300 text-lg leading-relaxed ${selectedProject.highlights ? 'mb-6' : 'mb-8'}`}>
                    {selectedProject.description}
                  </p>

                  {selectedProject.highlights && (
                    <div className="mb-8">
                      <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">Key Architecture & Engineering Highlights</h4>
                      <ul className="space-y-2.5">
                        {selectedProject.highlights.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-sm md:text-base text-slate-600 dark:text-slate-300">
                            <CheckCircle2 size={18} className="text-accent shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  <div className="mb-8">
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">Technologies Used</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tech.map((t, i) => (
                        <span key={i} className="px-3 py-1.5 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg text-sm font-medium">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4 flex-wrap">
                    {selectedProject.links.github && (
                      <a 
                        href={selectedProject.links.github} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        onClick={(e) => e.stopPropagation()} 
                        className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl font-semibold hover:bg-slate-800 dark:hover:bg-slate-100 active:scale-95 transition-all hoverable shadow-lg hover:shadow-xl"
                        style={{ cursor: 'none' }}
                      >
                        <Code size={18} /> View Code
                      </a>
                    )}
                    {selectedProject.links.live && (
                      <a 
                        href={selectedProject.links.live} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        onClick={(e) => e.stopPropagation()} 
                        className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-white rounded-xl font-semibold hover:bg-accent/90 active:scale-95 transition-all hoverable shadow-lg shadow-accent/30 hover:shadow-xl hover:shadow-accent/40"
                        style={{ cursor: 'none' }}
                      >
                        <ExternalLink size={18} /> Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
