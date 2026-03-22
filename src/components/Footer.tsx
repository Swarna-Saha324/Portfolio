import React from "react";
import { Github, Linkedin, Twitter, Mail, Heart } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 px-6 border-t border-white/5 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />
      
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex flex-col items-center md:items-start gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-emerald-500 flex items-center justify-center font-bold text-lg shadow-lg shadow-indigo-500/20">
              S
            </div>
            <span className="font-display font-bold text-lg tracking-tight">
              Swarna Saha
            </span>
          </div>
          <p className="text-white/40 text-sm max-w-xs text-center md:text-left">
            Crafting intelligent digital experiences at the intersection of NLP and Full-Stack Development.
          </p>
        </div>

        <div className="flex flex-col items-center gap-6">
          <div className="flex items-center gap-6">
            <a href="https://github.com/Swarna-Saha324" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-white transition-colors"><Github size={20} /></a>
            <a href="https://www.linkedin.com/in/swarnasaha12/" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-white transition-colors"><Linkedin size={20} /></a>
            <a href="mailto:mumusaha85841@gmail.com" className="text-white/40 hover:text-white transition-colors"><Mail size={20} /></a>
          </div>
          <div className="text-white/30 text-xs font-medium uppercase tracking-widest flex items-center gap-2">
            Made with <Heart size={12} className="text-red-500 fill-red-500" /> by Swarna Saha &copy; {currentYear}
          </div>
        </div>

        <div className="flex flex-col items-center md:items-end gap-2">
          <div className="text-sm font-medium text-white/60">Dhaka, Bangladesh</div>
          <div className="text-xs text-white/30 uppercase tracking-widest">GMT +6:00</div>
        </div>
      </div>
    </footer>
  );
}
