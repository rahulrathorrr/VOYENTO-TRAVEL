import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, MapPin, Building, Mail, Globe, Calendar, Briefcase, Megaphone, Handshake, Compass } from "lucide-react";

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Animation Variants
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="bg-zinc-950 text-zinc-100 font-sans min-h-screen pt-24 pb-20 overflow-hidden">
      
      {/* PAGE HERO */}
      <section className="px-4 md:px-12 py-16 md:py-24 max-w-screen-2xl mx-auto border-b border-zinc-900 relative">
        <div className="absolute top-0 right-0 w-[40vw] h-[40vw] bg-emerald-900/10 blur-[150px] rounded-full pointer-events-none" />
        
        <motion.div 
          initial="hidden" animate="visible" variants={staggerContainer}
          className="relative z-10 max-w-4xl"
        >
          <motion.h1 
            variants={fadeUp}
            className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter uppercase leading-[0.9] text-zinc-100 mb-8"
          >
            Let's <span className="text-emerald-500">Connect.</span>
          </motion.h1>
          <motion.p 
            variants={fadeUp}
            className="text-xl md:text-2xl font-light text-zinc-400 leading-relaxed border-l-4 border-emerald-500 pl-6"
          >
            Whether you're a traveler, a potential partner, a journalist, or just someone curious about what we're building - we'd love to hear from you. We're a startup, which means you're actually going to talk to real people.
          </motion.p>
        </motion.div>
      </section>

      {/* MAIN CONTENT SPLIT (Left: Details, Right: Form) */}
      <section className="px-4 md:px-12 py-20 max-w-screen-2xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* LEFT COLUMN: Contact Information */}
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
            className="lg:w-1/2 flex flex-col gap-16"
          >
            {/* Direct Contact Details */}
            <motion.div variants={fadeUp}>
              <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-500 mb-8">
                Direct Contact Details
              </h2>
              <div className="bg-zinc-900/30 p-8 border border-zinc-800 space-y-6">
                <div className="flex items-start gap-4">
                  <Building className="w-6 h-6 text-zinc-500 shrink-0" />
                  <p className="text-lg text-zinc-300"><span className="text-zinc-500 block text-sm uppercase tracking-widest font-bold mb-1">Company:</span> Voyento Travel Private Limited</p>
                </div>
                <div className="flex items-start gap-4">
                  <Mail className="w-6 h-6 text-zinc-500 shrink-0" />
                  <p className="text-lg text-zinc-300"><span className="text-zinc-500 block text-sm uppercase tracking-widest font-bold mb-1">Email:</span> hello@voyentotechtravel.in</p>
                </div>
                <div className="flex items-start gap-4">
                  <Globe className="w-6 h-6 text-zinc-500 shrink-0" />
                  <p className="text-lg text-zinc-300"><span className="text-zinc-500 block text-sm uppercase tracking-widest font-bold mb-1">Website:</span> voyentotechtravel.in</p>
                </div>
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-zinc-500 shrink-0" />
                  <p className="text-lg text-zinc-300"><span className="text-zinc-500 block text-sm uppercase tracking-widest font-bold mb-1">Registered Address:</span> C/o Kushal Singh Rana, Upper Kotla Kalan, Kotla Kalan, Una, Una(t), Himachal Pradesh, India – 174303</p>
                </div>
                <div className="flex items-start gap-4">
                  <Calendar className="w-6 h-6 text-zinc-500 shrink-0" />
                  <p className="text-lg text-zinc-300"><span className="text-zinc-500 block text-sm uppercase tracking-widest font-bold mb-1">Incorporated:</span> 19th February, 2026</p>
                </div>
              </div>
            </motion.div>

            {/* Contact by Purpose */}
            <motion.div variants={fadeUp}>
              <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-500 mb-8">
                Contact by Purpose
              </h2>
              <div className="space-y-6">
                
                <div className="p-6 border border-zinc-800 bg-zinc-900/20 hover:border-emerald-500/50 transition-colors">
                  <div className="flex items-center gap-3 mb-4">
                    <Compass className="w-5 h-5 text-emerald-500" />
                    <h3 className="text-xl font-bold uppercase tracking-wide text-zinc-100">Early Access & Product Inquiries</h3>
                  </div>
                  <p className="text-zinc-400 font-light leading-relaxed mb-4">Interested in getting early access to the Voyento platform? We're looking for passionate early adopters to help shape what we build. Reach out and tell us about yourself.</p>
                  <p className="text-emerald-400 font-medium tracking-wide">Email: product@voyentotechtravel.in</p>
                </div>

                <div className="p-6 border border-zinc-800 bg-zinc-900/20 hover:border-emerald-500/50 transition-colors">
                  <div className="flex items-center gap-3 mb-4">
                    <Handshake className="w-5 h-5 text-emerald-500" />
                    <h3 className="text-xl font-bold uppercase tracking-wide text-zinc-100">Partnership & Business Inquiries</h3>
                  </div>
                  <p className="text-zinc-400 font-light leading-relaxed mb-4">If you're a travel brand, destination board, hospitality provider, or technology company interested in partnering with Voyento, we'd love to explore what's possible together.</p>
                  <p className="text-emerald-400 font-medium tracking-wide">Email: partnerships@voyentotechtravel.in</p>
                </div>

                <div className="p-6 border border-zinc-800 bg-zinc-900/20 hover:border-emerald-500/50 transition-colors">
                  <div className="flex items-center gap-3 mb-4">
                    <Megaphone className="w-5 h-5 text-emerald-500" />
                    <h3 className="text-xl font-bold uppercase tracking-wide text-zinc-100">Press & Media</h3>
                  </div>
                  <p className="text-zinc-400 font-light leading-relaxed mb-4">For press inquiries, interviews, and media kit requests, please get in touch with our team directly.</p>
                  <p className="text-emerald-400 font-medium tracking-wide">Email: press@voyentotechtravel.in</p>
                </div>

                <div className="p-6 border border-zinc-800 bg-zinc-900/20 hover:border-emerald-500/50 transition-colors">
                  <div className="flex items-center gap-3 mb-4">
                    <Briefcase className="w-5 h-5 text-emerald-500" />
                    <h3 className="text-xl font-bold uppercase tracking-wide text-zinc-100">Careers</h3>
                  </div>
                  <p className="text-zinc-400 font-light leading-relaxed mb-4">We're always looking for talented, travel-passionate people to join our early team. Send us your background and tell us why you want to build with Voyento.</p>
                  <p className="text-emerald-400 font-medium tracking-wide">Email: careers@voyentotechtravel.in</p>
                </div>

              </div>
            </motion.div>

          </motion.div>

          {/* RIGHT COLUMN: Contact Form (Interactive) */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
            className="lg:w-1/2"
          >
            <div className="sticky top-32">
              <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-500 mb-8">
                Contact Form
              </h2>
              
              <div className="bg-zinc-900 border border-zinc-800 p-8 md:p-12 relative overflow-hidden shadow-2xl">
                
                {/* Form Background Accent */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 blur-[50px] pointer-events-none" />

                <AnimatePresence mode="wait">
                  {!isSubmitted ? (
                    <motion.form 
                      key="form"
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.3 }}
                      onSubmit={handleSendMessage}
                      className="flex flex-col gap-6 relative z-10"
                    >
                      <div className="flex flex-col gap-2">
                        <label className="text-zinc-500 text-sm font-bold uppercase tracking-widest">[ Full Name ]</label>
                        <input type="text" required className="bg-zinc-950 border border-zinc-800 p-4 text-zinc-100 focus:outline-none focus:border-emerald-500 transition-colors" />
                      </div>

                      <div className="flex flex-col gap-2">
                        <label className="text-zinc-500 text-sm font-bold uppercase tracking-widest">[ Email Address ]</label>
                        <input type="email" required className="bg-zinc-950 border border-zinc-800 p-4 text-zinc-100 focus:outline-none focus:border-emerald-500 transition-colors" />
                      </div>

                      <div className="flex flex-col gap-2">
                        <label className="text-zinc-500 text-sm font-bold uppercase tracking-widest">[ Subject ]</label>
                        <select required className="bg-zinc-950 border border-zinc-800 p-4 text-zinc-100 focus:outline-none focus:border-emerald-500 transition-colors appearance-none cursor-pointer">
                          <option value="" disabled selected>Select an option</option>
                          <option value="General Inquiry">General Inquiry</option>
                          <option value="Early Access">Early Access</option>
                          <option value="Partnership">Partnership</option>
                          <option value="Press & Media">Press & Media</option>
                          <option value="Careers">Careers</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>

                      <div className="flex flex-col gap-2">
                        <label className="text-zinc-500 text-sm font-bold uppercase tracking-widest">[ Your Message ]</label>
                        <textarea required rows="5" className="bg-zinc-950 border border-zinc-800 p-4 text-zinc-100 focus:outline-none focus:border-emerald-500 transition-colors resize-none"></textarea>
                      </div>

                      <button type="submit" className="mt-4 px-8 py-5 bg-emerald-500 text-zinc-950 font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-emerald-400 hover:scale-[1.02] transition-all duration-300">
                        [ Send Message ] <Send className="w-5 h-5" />
                      </button>
                    </motion.form>
                  ) : (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: "spring", stiffness: 200, damping: 20 }}
                      className="flex flex-col items-center justify-center py-20 text-center relative z-10"
                    >
                      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: "spring" }}>
                        <CheckCircle2 className="w-24 h-24 text-emerald-500 mb-6" />
                      </motion.div>
                      <h3 className="text-3xl font-black uppercase tracking-widest text-zinc-100 mb-4">Message Sent</h3>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* FIND US */}
      <section className="px-4 md:px-12 py-20 max-w-screen-2xl mx-auto border-t border-zinc-900">
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
          className="bg-zinc-900/40 border-l-4 border-emerald-500 p-10 md:p-16 flex flex-col md:flex-row gap-12 items-start"
        >
          <div className="bg-emerald-500/10 p-4 shrink-0">
            <MapPin className="w-12 h-12 text-emerald-500" />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter text-zinc-100 mb-6">
              Find Us
            </h2>
            <p className="text-xl text-zinc-300 font-light leading-relaxed max-w-4xl">
              We are based in Una, Himachal Pradesh - nestled at the gateway to some of India's most breathtaking mountain landscapes. While we work remotely across India, our registered office is right here in the hills.
            </p>
          </div>
        </motion.div>
      </section>

    </div>
  );
};

export default Contact;