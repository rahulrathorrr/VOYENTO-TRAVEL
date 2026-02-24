import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Users, Globe } from "lucide-react";

const OurTeam = () => {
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

  const teamMembers = [
    {
      name: "Arjun Rana",
      role: "Co-Founder & Chief Executive Officer",
      desc: "Arjun leads Voyento's vision, strategy, and overall direction. A passionate traveler who has explored over 20 Indian states, he built Voyento because he believed the travel technology landscape needed a product built with genuine love for the traveler - not just the transaction. He oversees product strategy, stakeholder relationships, and company growth."
    },
    {
      name: "Priya Mehta",
      role: "Co-Founder & Chief Technology Officer",
      desc: "Priya is the architect of Voyento's technology platform. With deep expertise in cloud infrastructure, data engineering, and full-stack development, she leads the engineering team in building a system that is fast, reliable, and built to scale. She believes great technology should feel invisible - you just arrive at the right answer without knowing how you got there."
    },
    {
      name: "Rohan Sharma",
      role: "Head of Product",
      desc: "Rohan bridges the gap between user needs and technical reality. His background in UX research and product design means Voyento is being built with relentless focus on what travelers actually need - not what looks good on a spec sheet. He leads user research, feature prioritization, and the overall product experience."
    },
    {
      name: "Kavya Nair",
      role: "Head of Content & Travel Intelligence",
      desc: "Kavya leads Voyento's content strategy and the curation of our local travel intelligence layer. With a background in travel writing and destination research, she ensures that the insights surfaced by our platform are authentic, accurate, and genuinely valuable. She is the reason our recommendations feel human, not algorithmic."
    },
    {
      name: "Nikhil Verma",
      role: "Growth & Partnerships Lead",
      desc: "Nikhil is responsible for building Voyento's user community, managing early-stage partnerships, and driving awareness of our platform. With a background in digital marketing and startup growth, he is building the foundation of a loyal, engaged user base before we launch to the public."
    }
  ];

  return (
    <div className="bg-zinc-950 text-zinc-100 font-sans min-h-screen pt-24 pb-20 overflow-hidden">
      
      {/* 1. PAGE HERO (Typography Heavy) */}
      <section className="px-4 md:px-12 py-20 md:py-32 max-w-screen-2xl mx-auto border-b border-zinc-900 relative">
        <div className="absolute top-0 left-0 w-[50vw] h-[50vw] bg-emerald-900/10 blur-[150px] rounded-full pointer-events-none" />
        
        <motion.div 
          initial="hidden" animate="visible" variants={staggerContainer}
          className="relative z-10 max-w-5xl"
        >
          <motion.h1 
            variants={fadeUp}
            className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter uppercase leading-[0.9] text-zinc-100 mb-8"
          >
            Meet the <br />
            <span className="text-emerald-500">People Building</span> <br />
            Voyento.
          </motion.h1>
          <motion.p 
            variants={fadeUp}
            className="text-2xl md:text-3xl font-light text-zinc-400 leading-relaxed max-w-3xl border-l-4 border-emerald-500 pl-6"
          >
            We're a small team with big ambitions, a shared obsession with travel, and the technical chops to build something worth caring about.
          </motion.p>
        </motion.div>
      </section>

      {/* 2. TEAM MEMBERS (Typographic Brutalist Grid - No Photos) */}
      <section className="px-4 md:px-12 py-20 max-w-screen-2xl mx-auto">
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
          className="flex flex-col gap-6"
        >
          {teamMembers.map((member, idx) => (
            <motion.div 
              key={idx} variants={fadeUp}
              className="bg-zinc-900/20 border-t border-b border-zinc-800 p-8 md:p-12 hover:bg-zinc-900/50 hover:border-emerald-500/30 transition-all duration-300 group flex flex-col lg:flex-row gap-8 lg:gap-16 items-start lg:items-center"
            >
              <div className="lg:w-1/3 shrink-0">
                <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-zinc-100 group-hover:text-emerald-400 transition-colors">
                  {member.name}
                </h2>
                <p className="text-emerald-500 font-bold tracking-widest uppercase text-sm mt-3">
                  - {member.role}
                </p>
              </div>
              <div className="lg:w-2/3">
                <p className="text-zinc-400 text-lg md:text-xl font-light leading-relaxed group-hover:text-zinc-300 transition-colors">
                  {member.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 3. WE'RE GROWING (CTA Block) */}
      <section className="px-4 md:px-12 py-20 max-w-screen-xl mx-auto">
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
          className="bg-emerald-950/20 border border-emerald-900/50 p-10 md:p-20 relative overflow-hidden"
        >
          <div className="absolute -right-20 -top-20 opacity-10">
            <Users className="w-96 h-96 text-emerald-500" />
          </div>
          
          <div className="relative z-10 max-w-3xl">
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-8 text-zinc-100">
              We're Growing
            </h2>
            <p className="text-xl md:text-2xl text-zinc-300 font-light leading-relaxed mb-12">
              Voyento is actively looking for curious, driven, and travel-passionate individuals to join our early team. If you believe technology can make the world more explorable and connected - we'd love to hear from you.
            </p>
            
            <div className="flex flex-wrap gap-6">
              <Link to="/contact-us">
                <button className="px-8 py-4 bg-emerald-500 text-zinc-950 font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-emerald-400 transition-colors">
                  [ View Open Roles ] <ArrowUpRight className="w-5 h-5" />
                </button>
              </Link>
              
              <Link to="/contact-us">
                <button className="px-8 py-4 bg-transparent border border-zinc-500 text-zinc-100 font-bold uppercase tracking-widest flex items-center gap-2 hover:border-emerald-400 hover:text-emerald-400 transition-colors">
                  [ Get in Touch ] <ArrowUpRight className="w-5 h-5" />
                </button>
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 4. OUR CULTURE (Manifesto Strip) */}
      <section className="px-4 md:px-12 pb-32 max-w-screen-2xl mx-auto">
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
          className="bg-zinc-900 p-10 md:p-16 border-l-4 border-amber-500 flex flex-col md:flex-row gap-12 items-center"
        >
          <div className="md:w-1/4 flex justify-center md:justify-start">
            <Globe className="w-24 h-24 text-amber-500 opacity-50" />
          </div>
          <div className="md:w-3/4">
            <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-zinc-500 mb-6">
              Our Culture
            </h2>
            <p className="text-2xl md:text-3xl font-serif italic text-zinc-200 leading-relaxed">
              We work with urgency, but not at the cost of quality. We debate ideas openly, move fast when we need to, and always come back to the same question: does this genuinely help the traveler? We're remote-friendly, outcome-focused, and deeply committed to building something we're proud of.
            </p>
          </div>
        </motion.div>
      </section>

    </div>
  );
};

export default OurTeam;