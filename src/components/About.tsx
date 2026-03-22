import React from "react";
import { motion } from "motion/react";
import { Brain, Code, Database, Globe } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-16 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight">
              The <span className="text-gradient-indigo">Journey</span> from <br />
              <span className="text-gradient-emerald">NLP</span> to <span className="text-white/60">Full-Stack</span>
            </h2>
            <div className="space-y-6 text-lg text-white/70 leading-relaxed">
              <p>
                I began my journey in technology with a focus on 
                <span className="text-white font-medium"> Natural Language Processing (NLP)</span>, 
                working on Banglish datasets and multi-label emotion detection. This experience 
                strengthened my foundation in data handling, machine learning, and problem-solving.
              </p>
              <p>
                As I explored further, I transitioned into 
                <span className="text-white font-medium"> full-stack development</span> to build 
                complete, scalable applications. I realized that combining intelligent backend systems 
                with efficient, user-centric frontends creates the most impactful solutions.
              </p>
              <p>
                I have since developed projects including 
                <span className="text-white font-medium"> secure banking systems</span> and 
                <span className="text-white font-medium"> interactive language learning platforms</span>, 
                applying modern web technologies alongside AI-driven features.
              </p>
              <p>
                I am currently seeking <span className="text-white font-medium">internship and entry-level opportunities</span> where 
                I can contribute to real-world projects, grow as a full-stack developer, and leverage 
                my background in NLP to build intelligent, user-focused applications.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 mt-12">
              <div className="p-6 rounded-2xl glass border-white/5">
                <div className="text-3xl font-bold text-indigo-400 mb-1">5+</div>
                <div className="text-sm text-white/50 uppercase tracking-widest">Major Projects</div>
              </div>
              <div className="p-6 rounded-2xl glass border-white/5">
                <div className="text-3xl font-bold text-emerald-400 mb-1">2+</div>
                <div className="text-sm text-white/50 uppercase tracking-widest">Research Papers</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden glass border-white/10 relative group">
              <img
                src="https://i.ibb.co.com/BVwCZgvB/Chat-GPT-Image-Jan-5-2026-11-02-51-PM.jpg"
                alt="Swarna Saha"
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
            </div>
            
            {/* Floating Badges */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 p-4 rounded-2xl glass border-white/20 shadow-2xl"
            >
              <Brain size={32} className="text-indigo-400" />
            </motion.div>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-6 -left-6 p-4 rounded-2xl glass border-white/20 shadow-2xl"
            >
              <Code size={32} className="text-emerald-400" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
