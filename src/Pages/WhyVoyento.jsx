import React from "react";
import { motion } from "framer-motion";
import { AlertTriangle, User, Layers, MapPin, Zap, Clock, X, Check } from "lucide-react";

const WhyVoyento = () => {
  // Animation Variants
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  return (
    <div className="bg-zinc-950 text-zinc-100 font-sans min-h-screen pt-24 pb-20 overflow-hidden">
      
      {/* 1. PAGE HERO (Manifesto Style) */}
      <section className="px-4 md:px-12 py-20 md:py-32 max-w-screen-2xl mx-auto mb-16 relative">
        <div className="absolute top-0 right-0 w-[40vw] h-[40vw] bg-emerald-900/10 blur-[150px] rounded-full pointer-events-none" />
        
        <motion.div 
          initial="hidden" animate="visible" variants={staggerContainer}
          className="relative z-10"
        >
          <motion.h1 
            variants={fadeUp}
            className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter uppercase leading-[0.9] text-zinc-100"
          >
            We're Building <br />
            <span className="text-zinc-500">Something Different</span> <br />
            <span className="text-emerald-500">- and Here's Why It Matters.</span>
          </motion.h1>
        </motion.div>
      </section>

      {/* 2. THE PROBLEM (Warning Block) */}
      <section className="px-4 md:px-12 max-w-screen-xl mx-auto mb-32">
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
          className="bg-zinc-900/40 border-l-4 border-amber-500 p-8 md:p-16 relative overflow-hidden group"
        >
          {/* Subtle warning pattern background */}
          <div className="absolute inset-0 opacity-[0.03] bg-[repeating-linear-gradient(45deg,#000_0,#000_10px,#f59e0b_10px,#f59e0b_20px)] pointer-events-none" />
          
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-8">
              <AlertTriangle className="w-10 h-10 text-amber-500" />
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-zinc-100">
                The Problem With Travel Tech Today
              </h2>
            </div>
            
            <div className="space-y-6 text-xl md:text-2xl text-zinc-300 font-light leading-relaxed max-w-4xl">
              <p>
                Most travel platforms were built around one thing: transactions. They want you to book, click, and buy - as quickly as possible. Discovery, inspiration, and personalization are afterthoughts.
              </p>
              <p className="text-amber-500 font-medium">
                The result? A travel planning experience that feels more like online shopping than dreaming. Travelers deserve better.
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 3. WHAT MAKES VOYENTO DIFFERENT (Asymmetrical Grid) */}
      <section className="px-4 md:px-12 max-w-screen-2xl mx-auto mb-40">
        <motion.h2 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
          className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-16 text-zinc-100"
        >
          What Makes Voyento Different
        </motion.h2>

        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {[
            { 
              icon: User, 
              title: "We Put the Traveler First - Not the Transaction", 
              text: "Our platform is built around the traveler's journey, not the booking funnel. We measure success by how well our users discover and experience the places they visit - not by how quickly we can push them to a checkout page.",
              colSpan: "lg:col-span-2"
            },
            { 
              icon: Layers, 
              title: "We're Built for Depth, Not Just Width", 
              text: "We don't just aggregate information that already exists everywhere else. We go deep - uncovering local experiences, regional insights, and authentic gems that mass-market platforms simply miss.",
              colSpan: "lg:col-span-1"
            },
            { 
              icon: MapPin, 
              title: "We Understand the Indian Travel Landscape", 
              text: "India is one of the world's most exciting and diverse travel markets - yet it remains deeply underserved by existing travel technology. Voyento is being built from within India, by people who understand its complexity, its culture, and its incredible untapped potential.",
              colSpan: "lg:col-span-1"
            },
            { 
              icon: Zap, 
              title: "We're a Startup - Which Means We're Hungry", 
              text: "We don't have bureaucracy. We don't have legacy systems slowing us down. We have a team of passionate builders who care about this problem and are moving fast to solve it. That agility is our advantage.",
              colSpan: "lg:col-span-1"
            },
            { 
              icon: Clock, 
              title: "We're Building for the Long Term", 
              text: "Our focus is not on quick wins or growth hacks. We are investing in building a platform with genuine depth, a community of real users, and technology that creates lasting value. We are in this for the long haul.",
              colSpan: "lg:col-span-1"
            }
          ].map((item, idx) => (
            <motion.div 
              key={idx} variants={fadeUp}
              className={`bg-zinc-900/30 p-10 border border-zinc-800 hover:bg-zinc-900 hover:border-emerald-500/50 transition-all duration-300 ${item.colSpan}`}
            >
              <item.icon className="w-12 h-12 text-emerald-500 mb-8" />
              <h3 className="text-2xl font-bold uppercase tracking-wide mb-4 text-zinc-100 leading-tight">{item.title}</h3>
              <p className="text-zinc-400 leading-relaxed text-lg">{item.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 4. VOYENTO VS THE ALTERNATIVES (Comparison Matrix) */}
      <section className="px-4 md:px-12 max-w-screen-xl mx-auto mb-40">
        <motion.h2 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
          className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-16 text-center text-zinc-100"
        >
          Voyento vs. The Alternatives
        </motion.h2>

        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
          className="flex flex-col gap-6"
        >
          {/* Competitors (Dimmed/Flawed look) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div variants={fadeUp} className="bg-zinc-900/20 p-8 border border-zinc-800/50 grayscale opacity-80 hover:opacity-100 hover:grayscale-0 transition-all">
              <div className="flex items-center gap-3 mb-4 text-zinc-500">
                <X className="w-6 h-6" />
                <h3 className="text-xl font-bold uppercase tracking-widest">Traditional Travel Portals:</h3>
              </div>
              <p className="text-zinc-500 text-lg">Good at bookings. Bad at inspiration, personalization, and local discovery. Voyento fills the gap.</p>
            </motion.div>

            <motion.div variants={fadeUp} className="bg-zinc-900/20 p-8 border border-zinc-800/50 grayscale opacity-80 hover:opacity-100 hover:grayscale-0 transition-all">
              <div className="flex items-center gap-3 mb-4 text-zinc-500">
                <X className="w-6 h-6" />
                <h3 className="text-xl font-bold uppercase tracking-widest">Search Engines:</h3>
              </div>
              <p className="text-zinc-500 text-lg">Powerful, but overwhelming. Too many results, too little curation. Voyento curates and contextualizes.</p>
            </motion.div>

            <motion.div variants={fadeUp} className="bg-zinc-900/20 p-8 border border-zinc-800/50 grayscale opacity-80 hover:opacity-100 hover:grayscale-0 transition-all">
              <div className="flex items-center gap-3 mb-4 text-zinc-500">
                <X className="w-6 h-6" />
                <h3 className="text-xl font-bold uppercase tracking-widest">Travel Blogs:</h3>
              </div>
              <p className="text-zinc-500 text-lg">Great for stories, but static and not personalized. Voyento makes it dynamic and relevant to you.</p>
            </motion.div>
          </div>

          {/* Voyento (Highlighted/Glowing look) */}
          <motion.div variants={fadeUp} className="mt-4 bg-emerald-950/30 p-10 md:p-12 border-2 border-emerald-500 shadow-[0_0_30px_rgba(16,185,129,0.15)] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/20 blur-[80px] rounded-full pointer-events-none" />
            
            <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start gap-6">
              <div className="bg-emerald-500 p-4 rounded-none shrink-0">
                <Check className="w-10 h-10 text-zinc-950" />
              </div>
              <div>
                <h3 className="text-3xl font-black uppercase tracking-widest mb-4 text-emerald-400">Voyento:</h3>
                <p className="text-zinc-100 text-2xl font-light leading-relaxed">
                  Intelligent. Personalized. Built for the modern traveler. Designed to make discovery as exciting as the journey itself.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* 5. OUR COMMITMENT (Minimalist Closing Block) */}
      <section className="px-4 md:px-12 max-w-screen-md mx-auto">
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
          className="text-center"
        >
          <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-zinc-500 mb-8">
            Our Commitment
          </h2>
          <p className="text-2xl md:text-4xl font-serif italic text-zinc-300 leading-relaxed border-t border-b border-zinc-800 py-12">
            "We are committed to building technology that is transparent, user-first, and genuinely useful. We will always be honest about where we are in our journey, and we will always keep the traveler's best interest at the heart of every product decision we make."
          </p>
        </motion.div>
      </section>

    </div>
  );
};

export default WhyVoyento;