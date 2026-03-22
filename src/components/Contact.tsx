import React, { useState } from "react";
import { motion } from "motion/react";
import { Send, Mail, Phone, MapPin, Github, Linkedin, Twitter } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    "bot-field": "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ type: 'success' | 'error', message: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    const isNetlify = window.location.hostname.includes('netlify.app');
    
    const encode = (data: any) => {
      return Object.keys(data)
        .map(key => encodeURIComponent(key) + "=" + encodeURIComponent(data[key]))
        .join("&");
    };

    const trySubmit = async (endpoint: string, isJson: boolean) => {
      const options: RequestInit = {
        method: 'POST',
      };

      if (isJson) {
        options.headers = { 'Content-Type': 'application/json' };
        options.body = JSON.stringify(formData);
      } else {
        options.headers = { 'Content-Type': 'application/x-www-form-urlencoded' };
        options.body = encode({ "form-name": "contact", ...formData });
      }

      return await fetch(endpoint, options);
    };

    try {
      // 1. Try Netlify way first if on netlify
      let response;
      if (isNetlify) {
        console.log("Attempting Netlify form submission...");
        response = await trySubmit('/', false);
        
        if (response.ok) {
          setSubmitStatus({ type: 'success', message: 'Message sent successfully! I will get back to you soon.' });
          setFormData({ name: "", email: "", subject: "", message: "", "bot-field": "" });
          return;
        }
        
        console.warn(`Netlify submission failed with ${response.status}. Falling back to API...`);
      }

      // 2. Fallback to API (AI Studio or Netlify Functions)
      response = await trySubmit('/api/contact', true);

      if (response.ok) {
        setSubmitStatus({ type: 'success', message: 'Message sent successfully! I will get back to you soon.' });
        setFormData({ name: "", email: "", subject: "", message: "", "bot-field": "" });
      } else {
        let errorMessage = 'Failed to send message';
        try {
          const data = await response.json();
          errorMessage = data.error || errorMessage;
        } catch (e) {
          errorMessage = `Server error: ${response.status}`;
          if (isNetlify && response.status === 404) {
            errorMessage = 'Netlify Form not found. Please ensure the form is registered in Netlify dashboard (check your build logs).';
          }
        }
        throw new Error(errorMessage);
      }
    } catch (error) {
      console.error('Submission error:', error);
      setSubmitStatus({ 
        type: 'error', 
        message: error instanceof Error ? error.message : 'Something went wrong. Please try again later.' 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight">
              Let's <span className="text-gradient-indigo">Connect</span> and <br />
              <span className="text-gradient-emerald">Collaborate</span>
            </h2>
            <p className="text-lg text-white/60 mb-12 max-w-md leading-relaxed">
              Whether you have a question, a project idea, or just want to say hi, 
              my inbox is always open. I'm always excited to discuss new 
              opportunities and innovative ideas.
            </p>

            <div className="space-y-8 mb-12">
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl glass border-white/10 flex items-center justify-center group-hover:bg-indigo-500/20 group-hover:border-indigo-500/40 transition-all duration-500">
                  <Mail className="text-indigo-400" size={24} />
                </div>
                <div>
                  <div className="text-sm font-medium text-white/40 uppercase tracking-widest mb-1">Email Me</div>
                  <a href="mailto:mumusaha85841@gmail.com" className="text-xl font-bold hover:text-indigo-400 transition-colors">mumusaha85841@gmail.com</a>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl glass border-white/10 flex items-center justify-center group-hover:bg-emerald-500/20 group-hover:border-emerald-500/40 transition-all duration-500">
                  <Phone className="text-emerald-400" size={24} />
                </div>
                <div>
                  <div className="text-sm font-medium text-white/40 uppercase tracking-widest mb-1">Call Me</div>
                  <a href="tel:01885514556" className="text-xl font-bold hover:text-emerald-400 transition-colors">01885514556</a>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl glass border-white/10 flex items-center justify-center group-hover:bg-purple-500/20 group-hover:border-purple-500/40 transition-all duration-500">
                  <MapPin className="text-purple-400" size={24} />
                </div>
                <div>
                  <div className="text-sm font-medium text-white/40 uppercase tracking-widest mb-1">Location</div>
                  <div className="text-xl font-bold">Dhaka, Bangladesh</div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              {[
                { Icon: Github, href: "https://github.com/Swarna-Saha324" },
                { Icon: Linkedin, href: "https://www.linkedin.com/in/swarnasaha12/" }
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-xl glass border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-white/20 transition-all duration-300"
                >
                  <Icon size={20} className="text-white/60 hover:text-white" />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass rounded-3xl p-8 md:p-12 relative overflow-hidden"
          >
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-[80px]" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-[80px]" />

            <form 
              onSubmit={handleSubmit} 
              className="relative z-10 space-y-6"
            >
              {/* Netlify Hidden Fields */}
              <input type="hidden" name="form-name" value="contact" />
              <p className="hidden">
                <label>Don't fill this out if you're human: <input name="bot-field" value={formData["bot-field"]} onChange={(e) => setFormData({ ...formData, "bot-field": e.target.value })} /></label>
              </p>

              {submitStatus && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-4 rounded-2xl text-sm font-medium ${
                    submitStatus.type === 'success' 
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                      : 'bg-red-500/10 text-red-400 border border-red-500/20'
                  }`}
                >
                  {submitStatus.message}
                </motion.div>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/60 ml-1">Full Name</label>
                  <input
                    type="text"
                    required
                    disabled={isSubmitting}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="John Doe"
                    className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 focus:border-indigo-500/50 focus:bg-white/10 outline-none transition-all duration-300 disabled:opacity-50"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/60 ml-1">Email Address</label>
                  <input
                    type="email"
                    required
                    disabled={isSubmitting}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john@example.com"
                    className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 focus:border-indigo-500/50 focus:bg-white/10 outline-none transition-all duration-300 disabled:opacity-50"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/60 ml-1">Subject</label>
                <input
                  type="text"
                  required
                  disabled={isSubmitting}
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Project Inquiry"
                  className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 focus:border-indigo-500/50 focus:bg-white/10 outline-none transition-all duration-300 disabled:opacity-50"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/60 ml-1">Message</label>
                <textarea
                  required
                  rows={5}
                  disabled={isSubmitting}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about your project..."
                  className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 focus:border-indigo-500/50 focus:bg-white/10 outline-none transition-all duration-300 resize-none disabled:opacity-50"
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-5 rounded-2xl bg-gradient-to-r from-indigo-500 to-emerald-500 text-white font-bold text-lg flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-xl shadow-indigo-500/20 disabled:opacity-50 disabled:hover:scale-100"
              >
                {isSubmitting ? "Sending..." : "Send Message"} <Send size={20} className={isSubmitting ? "animate-pulse" : ""} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
