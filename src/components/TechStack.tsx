import React from "react";
import { motion } from "motion/react";
import { Code2, Database, Globe, Layout, Server, Cpu, Layers, Terminal } from "lucide-react";
import { cn } from "../lib/utils";

const skills = [
  {
    category: "Frontend",
    icon: <Layout className="text-indigo-400" size={24} />,
    items: ["Next.js", "React", "Tailwind CSS", "TypeScript", "Framer Motion"],
    className: "md:col-span-2 lg:col-span-2",
    color: "from-indigo-500/20 to-transparent",
  },
  {
    category: "Backend",
    icon: <Server className="text-emerald-400" size={24} />,
    items: ["Node.js", "Flask", "Express", "PostgreSQL", "MongoDB"],
    className: "md:col-span-1 lg:col-span-1",
    color: "from-emerald-500/20 to-transparent",
  },
  {
    category: "NLP & AI",
    icon: <Cpu className="text-purple-400" size={24} />,
    items: ["XLM-RoBERTa", "NLP Pipelines", "Deep Learning", "PyTorch", "HuggingFace"],
    className: "md:col-span-1 lg:col-span-1",
    color: "from-purple-500/20 to-transparent",
  },
  {
    category: "Tools & DevOps",
    icon: <Terminal className="text-orange-400" size={24} />,
    items: ["Git", "Docker", "Vercel", "Postman", "Linux"],
    className: "md:col-span-2 lg:col-span-2",
    color: "from-orange-500/20 to-transparent",
  },
];

export default function TechStack() {
  return (
    <section id="skills" className="py-16 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold mb-4"
          >
            The <span className="text-gradient-indigo">Tech</span> Stack
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/50 text-lg max-w-2xl mx-auto"
          >
            A carefully curated set of tools and technologies I use to bring ideas to life.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={cn(
                "bento-card group relative overflow-hidden",
                skill.className
              )}
            >
              {/* Hover Gradient */}
              <div className={cn(
                "absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500",
                skill.color
              )} />

              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 rounded-2xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform duration-500">
                    {skill.icon}
                  </div>
                  <h3 className="text-2xl font-bold tracking-tight">{skill.category}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <span
                      key={item}
                      className="px-4 py-1.5 rounded-full glass-darker border-white/5 text-sm font-medium text-white/60 group-hover:text-white group-hover:border-white/20 transition-all duration-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
