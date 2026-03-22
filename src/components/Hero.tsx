import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { ArrowRight, Download, Sparkles } from "lucide-react";

const typewriterWords = [
  "Full-Stack Developer",
  "NLP Researcher",
  "Problem Solver",
];

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const handleType = () => {
      const currentWord = typewriterWords[wordIndex];
      const shouldDelete = isDeleting;

      setText((prev) =>
        shouldDelete
          ? currentWord.substring(0, prev.length - 1)
          : currentWord.substring(0, prev.length + 1)
      );

      setTypingSpeed(shouldDelete ? 75 : 150);

      if (!shouldDelete && text === currentWord) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (shouldDelete && text === "") {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % typewriterWords.length);
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, wordIndex, typingSpeed]);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px] animate-pulse delay-1000" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative w-32 h-32 md:w-40 md:h-40 mx-auto mb-8 mt-10"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500 to-emerald-500 rounded-full blur-2xl opacity-20 animate-pulse" />
          <div className="relative w-full h-full rounded-full border-2 border-white/10 p-1 bg-white/5 backdrop-blur-sm">
            <img
              src="https://i.ibb.co.com/BVwCZgvB/Chat-GPT-Image-Jan-5-2026-11-02-51-PM.jpg"
              alt="Swarna Saha"
              className="w-full h-full rounded-full object-cover object-top transition-all duration-500"
              referrerPolicy="no-referrer"
            />
          </div>
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 }}
            className="absolute -bottom-2 -right-2 bg-emerald-500 w-6 h-6 rounded-full border-4 border-[#0f0d0c] z-20"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-white/10 text-sm font-medium text-white/80 mb-8"
        >
          <Sparkles size={16} className="text-emerald-400" />
          <span>Available for new opportunities</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-8xl font-display font-extrabold tracking-tight mb-6 leading-[1.1]"
        >
          Building the <span className="text-gradient-indigo">Future</span> of <br />
          <span className="text-gradient-emerald">Intelligent</span> Experiences
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-xl md:text-3xl font-medium text-white/60 mb-12 h-10"
        >
          I am a <span className="text-white border-r-2 border-white/40 pr-1">{text}</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <a
            href="https://wa.me/8801885514556"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative px-8 py-4 rounded-full bg-indigo-500 text-white font-bold text-lg overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-lg shadow-indigo-500/20"
          >
            <span className="relative z-10 flex items-center gap-2">
              Let's Talk <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </a>
          <button
            className="group px-8 py-4 rounded-full glass border-white/10 text-white font-bold text-lg flex items-center gap-2 transition-all hover:bg-white/10 active:scale-95"
          >
            <Download size={20} className="group-hover:translate-y-0.5 transition-transform" />
            Download CV
          </button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs font-medium text-white/30 uppercase tracking-widest">Scroll to explore</span>
          <div className="w-px h-12 bg-gradient-to-b from-white/20 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
