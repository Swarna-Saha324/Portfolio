import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ExternalLink, Github, ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "English Janala",
    category: "Language Learning Platform",
    description: "A comprehensive platform for language learners with interactive lessons and progress tracking.",
    image: "https://i.ibb.co.com/N2Xv5tNr/Screenshot-2026-03-21-000730.png",
    tags: ["Next.js", "Tailwind", "Firebase"],
    link: "https://swarna-saha324.github.io/english-jounala/",
    github: "https://github.com/Swarna-Saha324/english-jounala",
    color: "from-blue-500/20 to-transparent",
  },
  {
    title: "Job Tracker",
    category: "Management Tool",
    description: "An efficient tool for tracking job applications, interviews, and follow-ups in one place.",
    image: "https://i.ibb.co.com/Jj12bmd2/Screenshot-2026-03-09-174648.png",
    tags: ["Next.js", "PostgreSQL", "Prisma"],
    link: "https://swarna-saha324.github.io/PH_Assignment4/",
    github: "https://github.com/Swarna-Saha324/PH_Assignment4",
    color: "from-amber-500/20 to-transparent",
  },
  {
    title: "Emotion Detection",
    category: "Deep Learning Research",
    description: "Multi-label emotion detection from text using XLM-RoBERTa and custom NLP pipelines.",
    image: "https://picsum.photos/seed/emotion/1200/800",
    tags: ["Python", "PyTorch", "HuggingFace"],
    link: null,
    github: "https://github.com/Swarna-Saha324/Banlish_Emotion_Detaction",
    color: "from-purple-500/20 to-transparent",
  },
];

export default function Projects() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-66%"]);

  return (
    <section id="projects" className="py-16 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto mb-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-bold mb-4"
        >
          Selected <span className="text-gradient-indigo">Works</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-white/50 text-lg max-w-2xl"
        >
          A glimpse into some of the projects I've built, ranging from research to production-ready apps.
        </motion.p>
      </div>

      <div ref={targetRef} className="relative h-[150vh] hidden lg:block">
        <div className="sticky top-0 h-screen flex items-center overflow-hidden">
          <motion.div style={{ x }} className="flex gap-8 px-6">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                className="w-[600px] h-[500px] glass rounded-3xl overflow-hidden group relative"
              >
                <div className="absolute inset-0 z-0">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80" />
                </div>

                <div className="absolute inset-0 z-10 p-10 flex flex-col justify-end">
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-4 py-1.5 rounded-full glass-darker border-white/10 text-xs font-bold uppercase tracking-widest text-white/60">
                      {project.category}
                    </span>
                    <div className="flex gap-4">
                      <a 
                        href={project.github} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="p-2 glass-darker rounded-full hover:bg-white/10 transition-colors"
                      >
                        <Github size={20} />
                      </a>
                      {project.link && (
                        <a 
                          href={project.link} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="p-2 glass-darker rounded-full hover:bg-white/10 transition-colors"
                        >
                          <ExternalLink size={20} />
                        </a>
                      )}
                    </div>
                  </div>
                  <h3 className="text-4xl font-bold mb-4 group-hover:text-indigo-400 transition-colors">{project.title}</h3>
                  <p className="text-white/60 mb-6 text-lg line-clamp-2">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="text-sm font-medium text-white/40">#{tag}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Mobile View */}
      <div className="lg:hidden space-y-8">
        {projects.map((project) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-3xl overflow-hidden"
          >
            <div className="aspect-video relative">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-60" />
            </div>
            <div className="p-8">
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 mb-2 block">
                {project.category}
              </span>
              <h3 className="text-3xl font-bold mb-4">{project.title}</h3>
              <p className="text-white/60 mb-6">{project.description}</p>
              <div className="flex gap-4">
                {project.link && (
                  <a 
                    href={project.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex-1 py-3 rounded-xl bg-white text-black font-bold text-center"
                  >
                    View Project
                  </a>
                )}
                <a 
                  href={project.github} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={project.link ? "p-3 rounded-xl glass border-white/10" : "flex-1 py-3 rounded-xl glass border-white/10 flex items-center justify-center gap-2 text-white font-bold"}
                >
                  <Github size={24} />
                  {!project.link && <span>Source Code</span>}
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
