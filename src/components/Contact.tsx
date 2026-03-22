import React, { useState } from "react";
import { motion } from "framer-motion"; // 'motion/react' এর বদলে 'framer-motion' ব্যবহার করা নিরাপদ
import { Send, Mail, Phone, MapPin, Github, Linkedin } from "lucide-react";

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

  const encode = (data: any) => {
    return Object.keys(data)
      .map(key => encodeURIComponent(key) + "=" + encodeURIComponent(data[key]))
      .join("&");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // Netlify-তে ডাটা পাঠানোর আসল পদ্ধতি
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode({ 
          "form-name": "contact", // index.html এর ফর্ম নামের সাথে মিল থাকতে হবে
          ...formData 
        }),
      });

      if (response.ok) {
        setSubmitStatus({ 
          type: 'success', 
          message: 'Message sent successfully! I will get back to you soon.' 
        });
        setFormData({ name: "", email: "", subject: "", message: "", "bot-field": "" });
      } else {
        throw new Error("Failed to send message. Please try again.");
      }
    } catch (error) {
      console.error('Submission error:', error);
      setSubmitStatus({ 
        type: 'error', 
        message: 'Something went wrong. Please check your connection and try again.' 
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
              Let's <span className="text-indigo-400">Connect</span> and <br />
              <span className="text-emerald-400">Collaborate</span>
            </h2>
            <p className="text-lg text-white/60 mb-12 max-w-md leading-relaxed">
              Whether you have a question, a project idea, or just want to say hi, 
              my inbox is always open.
            </p>

            <div className="space-y-8 mb-12">
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-indigo-500/20 transition-all">
                  <Mail className="text-indigo-400" size={24} />
                </div>
                <div>
                  <div className="text-sm font-medium text-white/40 uppercase mb-1">Email Me</div>
                  <a href="mailto:mumusaha85841@gmail.com" className="text-xl font-bold hover:text-indigo-400">mumusaha85841@gmail.com</a>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
                <a href="https://github.com/Swarna-Saha324" target="_blank" className="p-3 bg-white/5 rounded-xl hover:bg-white/10"><Github size={20}/></a>
                <a href="https://www.linkedin.com/in/swarnasaha12/" target="_blank" className="p-3 bg-white/5 rounded-xl hover:bg-white/10"><Linkedin size={20}/></a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white/5 backdrop-blur-lg rounded-3xl p-8 md:p-12 border border-white/10"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <p className="hidden">
                <label>Don't fill this: <input name="bot-field" onChange={(e) => setFormData({...formData, "bot-field": e.target.value})} /></label>
              </p>

              {submitStatus && (
                <div className={`p-4 rounded-xl text-sm ${submitStatus.type === 'success' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
                  {submitStatus.message}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  name="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 outline-none focus:border-indigo-500"
                />
                <input
                  type="email"
                  required
                  placeholder="Email Address"
                  name="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 outline-none focus:border-indigo-500"
                />
              </div>
              <input
                type="text"
                required
                placeholder="Subject"
                name="subject"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 outline-none focus:border-indigo-500"
              />
              <textarea
                required
                rows={5}
                name="message"
                placeholder="Your Message..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 outline-none focus:border-indigo-500 resize-none"
              />
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-5 rounded-2xl bg-gradient-to-r from-indigo-500 to-emerald-500 text-white font-bold disabled:opacity-50 hover:shadow-lg hover:shadow-indigo-500/20 transition-all"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}