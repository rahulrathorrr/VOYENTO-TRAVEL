import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Search, Globe2, Target, Flame, MapPin } from "lucide-react";

const About = () => {
  // Animation variants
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
    <div className="bg-zinc-950 text-zinc-100 font-sans min-h-screen pt-32 pb-20 overflow-hidden">
      
      {/* 1. PAGE HERO */}
      <section className="px-4 md:px-12 max-w-screen-2xl mx-auto mb-32 relative">
        <div className="absolute top-0 right-10 w-[30vw] h-[30vw] bg-emerald-900/10 blur-[120px] rounded-full pointer-events-none" />
        
        <motion.div 
          initial="hidden" animate="visible" variants={staggerContainer}
          className="max-w-5xl"
        >
          <motion.h1 
            variants={fadeUp}
            className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter uppercase leading-[0.9] text-zinc-100 mb-8"
          >
            We're Voyento <br />
            <span className="text-emerald-500">- and We're Just Getting Started.</span>
          </motion.h1>
          <motion.p 
            variants={fadeUp}
            className="text-2xl md:text-3xl lg:text-4xl font-light text-zinc-400 leading-tight max-w-4xl border-l-4 border-emerald-500 pl-6"
          >
            A travel technology startup from the hills of Himachal Pradesh, building smarter ways to explore the world.
          </motion.p>
        </motion.div>
      </section>

      {/* 2. OUR STORY & WHO WE ARE (Asymmetrical Layout) */}
      <section className="px-4 md:px-12 max-w-screen-2xl mx-auto mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Our Story */}
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
            className="flex flex-col"
          >
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-8 text-zinc-100 border-b border-zinc-800 pb-4">
              Our Story
            </h2>
            <div className="space-y-6 text-lg text-zinc-400 font-light leading-relaxed">
              <p>
                Voyento Travel Private Limited was incorporated on 19th February 2026 - a date that marks not just a legal registration, but the beginning of a genuine commitment to change how travel technology works in India and beyond.
              </p>
              <p>
                The idea was simple: travel should be about wonder, not paperwork. It should feel like the beginning of something exciting - not an hours-long research project. The founders of Voyento, passionate travelers and technologists, saw a massive gap between the travel experiences people dreamed of and the tools available to help them get there.
              </p>
              <p>
                We started in Una, a small town in Himachal Pradesh - a place that itself represents the kind of overlooked, underappreciated gem that travelers miss when they only follow the mainstream. That perspective shapes everything we build.
              </p>
            </div>
          </motion.div>

          {/* Who We Are */}
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
            className="flex flex-col"
          >
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-8 text-emerald-500 border-b border-zinc-800 pb-4">
              Who We Are
            </h2>
            <div className="space-y-6 text-lg text-zinc-400 font-light leading-relaxed">
              <p>
                We are a small, focused, and fiercely motivated startup team. We combine a love of travel with deep curiosity about technology - and we believe these two passions, when brought together with the right intent, can create something genuinely useful and beautiful.
              </p>
              <p>
                Our team brings together skills in product thinking, software development, data intelligence, and user experience design. We are builders at heart, and we are building for travelers - real people with real dreams, limited budgets, and a deep desire to see the world on their own terms.
              </p>
            </div>
          </motion.div>

        </div>
      </section>

      {/* 3. MISSION & VISION (Brutalist Blocks) */}
      <section className="px-4 md:px-12 max-w-screen-2xl mx-auto mb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="bg-zinc-900/40 p-10 md:p-16 border border-zinc-800 hover:border-emerald-500/50 transition-colors group"
          >
            <h2 className="text-2xl md:text-3xl font-black uppercase tracking-widest mb-6 text-zinc-500 group-hover:text-emerald-500 transition-colors">Our Mission</h2>
            <p className="text-2xl md:text-4xl font-serif italic text-zinc-200 leading-tight">
              To harness the power of technology to make meaningful, personalized, and joyful travel accessible to every person - regardless of where they come from or how much they know.
            </p>
          </motion.div>

          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="bg-zinc-900/40 p-10 md:p-16 border border-zinc-800 hover:border-amber-500/50 transition-colors group"
          >
            <h2 className="text-2xl md:text-3xl font-black uppercase tracking-widest mb-6 text-zinc-500 group-hover:text-amber-500 transition-colors">Our Vision</h2>
            <p className="text-2xl md:text-4xl font-serif italic text-zinc-200 leading-tight">
              A world where every traveler feels like they have a knowledgeable, trusted friend in every destination - and where technology enables, rather than complicates, the joy of exploration.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 4. OUR VALUES (Bento Grid) */}
      <section className="px-4 md:px-12 max-w-screen-2xl mx-auto mb-32">
        <motion.h2 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
          className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-12 text-center"
        >
          Our Values
        </motion.h2>

        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {/* Value 1 */}
          <motion.div variants={fadeUp} className="bg-zinc-900/30 p-10 border border-zinc-800 hover:bg-zinc-900/60 transition-colors">
            <ShieldCheck className="w-10 h-10 text-emerald-500 mb-6" />
            <h3 className="text-2xl font-bold uppercase tracking-widest mb-4">Authenticity</h3>
            <p className="text-zinc-400 leading-relaxed text-lg">
              We build real solutions for real problems. No hype, no fluff - just technology designed to genuinely help travelers.
            </p>
          </motion.div>

          {/* Value 2 */}
          <motion.div variants={fadeUp} className="bg-zinc-900/30 p-10 border border-zinc-800 hover:bg-zinc-900/60 transition-colors">
            <Search className="w-10 h-10 text-emerald-500 mb-6" />
            <h3 className="text-2xl font-bold uppercase tracking-widest mb-4">Curiosity</h3>
            <p className="text-zinc-400 leading-relaxed text-lg">
              We approach every challenge - in tech and in travel - with openness and a desire to understand it deeply before we try to solve it.
            </p>
          </motion.div>

          {/* Value 3 */}
          <motion.div variants={fadeUp} className="bg-zinc-900/30 p-10 border border-zinc-800 hover:bg-zinc-900/60 transition-colors">
            <Globe2 className="w-10 h-10 text-emerald-500 mb-6" />
            <h3 className="text-2xl font-bold uppercase tracking-widest mb-4">Accessibility</h3>
            <p className="text-zinc-400 leading-relaxed text-lg">
              Great travel technology should not be a luxury. We are committed to building tools that work for travelers across all income levels and geographies.
            </p>
          </motion.div>

          {/* Value 4 */}
          <motion.div variants={fadeUp} className="bg-zinc-900/30 p-10 border border-zinc-800 hover:bg-zinc-900/60 transition-colors lg:col-span-1 md:col-span-2">
            <Target className="w-10 h-10 text-emerald-500 mb-6" />
            <h3 className="text-2xl font-bold uppercase tracking-widest mb-4">Ownership</h3>
            <p className="text-zinc-400 leading-relaxed text-lg">
              We own our work, our decisions, and our results. As a startup, we move fast - but we are also thoughtful, intentional, and accountable.
            </p>
          </motion.div>

          {/* Value 5 */}
          <motion.div variants={fadeUp} className="bg-zinc-900/30 p-10 border border-zinc-800 hover:bg-zinc-900/60 transition-colors lg:col-span-2 md:col-span-2 bg-[url('https://images.unsplash.com/photo-1516483638261-f4085ee6bd0f?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center bg-blend-overlay">
            <div className="relative z-10">
              <Flame className="w-10 h-10 text-emerald-500 mb-6" />
              <h3 className="text-2xl font-bold uppercase tracking-widest mb-4">Passion</h3>
              <p className="text-zinc-200 font-medium leading-relaxed text-lg max-w-xl">
                We love travel. We love building. That combination is not common - and we consider it our greatest strength.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* 5. OUR LOCATION */}
      <section className="px-4 md:px-12 max-w-screen-2xl mx-auto">
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
          className="bg-emerald-950/20 border-l-4 border-emerald-500 p-8 md:p-12 flex flex-col md:flex-row gap-8 items-start"
        >
          <MapPin className="w-12 h-12 text-emerald-500 shrink-0" />
          <div className="space-y-4">
            <h2 className="text-3xl font-black uppercase tracking-widest text-zinc-100">Our Location</h2>
            <p className="text-lg text-zinc-300 font-light leading-relaxed max-w-3xl">
              Based in Una, Himachal Pradesh - at the foothills of the Shivalik Range - Voyento reflects the spirit of its home: underestimated, full of potential, and ready to show the world what it's made of. We believe great technology companies can be built from anywhere, and we're proving it.
            </p>
            <p className="text-lg text-zinc-400 font-medium pt-4">
              Registered Address: <span className="text-zinc-100">C/o Kushal Singh Rana, Upper Kotla Kalan, Kotla Kalan, Una, Una(t), Himachal Pradesh, India – 174303</span>
            </p>
          </div>
        </motion.div>
      </section>

    </div>
  );
};

export default About;