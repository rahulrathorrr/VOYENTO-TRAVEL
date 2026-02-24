import React from "react";
import { motion } from "framer-motion";
import { User, Compass, Map, Lightbulb, Share2, Server, ShieldCheck } from "lucide-react";

const HowItWorks = () => {
  // Animation Variants
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const steps = [
    { 
      num: "1", 
      icon: User, 
      title: "Step 1: Tell Us About You", 
      text: "Create your traveler profile by sharing your interests, travel style, preferred destinations, typical budget, and the kinds of experiences you love. This takes less than two minutes and transforms every recommendation you receive." 
    },
    { 
      num: "2", 
      icon: Compass, 
      title: "Step 2: Discover Your Next Adventure", 
      text: "Browse personalized destination recommendations, curated collections, and trending experiences - all filtered and ranked specifically for you. Not what's popular. What's perfect for you." 
    },
    { 
      num: "3", 
      icon: Map, 
      title: "Step 3: Build Your Itinerary", 
      text: "Select the destinations and experiences you love, and let the Voyento Itinerary Builder do the heavy lifting. It accounts for travel time, opening hours, optimal visit sequences, and your personal pace to create a plan that actually works." 
    },
    { 
      num: "4", 
      icon: Lightbulb, 
      title: "Step 4: Dive Into Local Intelligence", 
      text: "Before and during your trip, access our rich library of local insights - the best local restaurant you'd never find on a search engine, the viewpoint that isn't on any tourist map, the cultural festival happening next weekend. This is where Voyento is different." 
    },
    { 
      num: "5", 
      icon: Share2, 
      title: "Step 5: Travel and Share", 
      text: "Use the Voyento app during your trip to navigate your itinerary, discover nearby experiences, and adapt your plans in real-time. After your trip, share your experiences and contribute to our growing community of travelers." 
    }
  ];

  return (
    <div className="bg-zinc-950 text-zinc-100 font-sans min-h-screen pt-24 pb-20 overflow-hidden">
      
      {/* 1. PAGE HERO (Journey Background) */}
      <section className="relative px-4 md:px-12 py-32 max-w-screen-2xl mx-auto mb-32 border-b border-zinc-900 overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* Abstract Path/Journey Image */}
          <img 
            src="https://images.unsplash.com/photo-1493246507139-91e8fad9978e?q=80&w=2070&auto=format&fit=crop" 
            alt="Journey Path" 
            className="w-full h-full object-cover opacity-40 grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent"></div>
        </div>
        
        <motion.div 
          initial="hidden" animate="visible" variants={staggerContainer}
          className="relative z-10 max-w-4xl"
        >
          <motion.h1 
            variants={fadeUp}
            className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-[1.1] text-zinc-100 mb-8"
          >
            From Dream to <br />
            <span className="text-emerald-500">Destination - In Minutes.</span>
          </motion.h1>
          <motion.p 
            variants={fadeUp}
            className="text-xl md:text-3xl font-light text-zinc-300 leading-relaxed border-l-4 border-emerald-500 pl-6"
          >
            Voyento simplifies the entire travel planning process into a few clear, intuitive steps. Here's how our platform works.
          </motion.p>
        </motion.div>
      </section>

      {/* 2. THE VOYENTO JOURNEY (Vertical Stepper Layout) */}
      <section className="px-4 md:px-12 max-w-screen-lg mx-auto mb-40">
        <motion.h2 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
          className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-24 text-center text-zinc-100"
        >
          The Voyento Journey - Step by Step
        </motion.h2>

        <div className="relative">
          {/* Central Vertical Line for Desktop */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[2px] bg-zinc-800 -translate-x-1/2"></div>

          <div className="flex flex-col gap-20 md:gap-32">
            {steps.map((step, idx) => {
              const isEven = idx % 2 !== 0;
              return (
                <motion.div 
                  key={idx}
                  initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
                  className={`relative flex flex-col md:flex-row items-center gap-8 md:gap-16 ${isEven ? 'md:flex-row-reverse' : ''}`}
                >
                  {/* Timeline Dot (Desktop) */}
                  <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-zinc-950 border-4 border-emerald-500 rounded-full items-center justify-center z-10 shadow-[0_0_20px_rgba(16,185,129,0.4)]">
                    <span className="text-zinc-100 font-bold">{step.num}</span>
                  </div>

                  {/* Content Box */}
                  <div className={`w-full md:w-1/2 flex ${isEven ? 'md:justify-start' : 'md:justify-end'}`}>
                    <div className="bg-zinc-900/40 p-8 md:p-12 border border-zinc-800 hover:border-emerald-500/50 transition-colors relative overflow-hidden group w-full max-w-lg">
                      {/* Giant Background Number */}
                      <span className="absolute -bottom-4 -right-4 text-[150px] font-black text-zinc-800/20 leading-none group-hover:text-zinc-800/40 transition-colors select-none">
                        {step.num}
                      </span>
                      
                      <div className="relative z-10">
                        <step.icon className="w-12 h-12 text-emerald-500 mb-6" />
                        <h3 className="text-2xl font-bold uppercase tracking-wide mb-4 text-zinc-100">{step.title}</h3>
                        <p className="text-zinc-400 leading-relaxed text-lg">{step.text}</p>
                      </div>
                    </div>
                  </div>

                  {/* Empty space for alternating layout */}
                  <div className="hidden md:block w-1/2"></div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. TECHNOLOGY BEHIND THE PLATFORM */}
      <section className="px-4 md:px-12 max-w-screen-xl mx-auto mb-32">
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
          className="relative bg-zinc-900 border border-zinc-800 p-8 md:p-16 overflow-hidden flex flex-col lg:flex-row gap-12 items-center"
        >
          {/* Tech Background Image */}
          <div className="absolute inset-0 z-0 opacity-20">
            <img 
              src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2034&auto=format&fit=crop" 
              alt="Servers" 
              className="w-full h-full object-cover grayscale"
            />
            <div className="absolute inset-0 bg-zinc-950/60 mix-blend-multiply"></div>
          </div>

          <div className="relative z-10 lg:w-1/3">
            <Server className="w-20 h-20 text-emerald-500 mb-6" />
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-zinc-100 leading-tight">
              Technology Behind the Platform
            </h2>
          </div>

          <div className="relative z-10 lg:w-2/3 flex flex-col gap-6 text-lg text-zinc-300 font-light leading-relaxed">
            <p className="bg-zinc-950/50 p-6 border-l-2 border-emerald-500 backdrop-blur-sm">
              Voyento is built on a modern, cloud-native technology stack designed for speed, scale, and reliability. Our platform processes vast amounts of travel data to deliver personalized, real-time recommendations that improve with every interaction.
            </p>
            <p className="bg-zinc-950/50 p-6 border-l-2 border-emerald-500 backdrop-blur-sm">
              We have invested deeply in our data infrastructure to ensure that the insights we deliver to travelers are always accurate, current, and genuinely useful. Scalable cloud infrastructure allows us to serve travelers wherever they are, with minimal latency and maximum reliability.
            </p>
          </div>
        </motion.div>
      </section>

      {/* 4. PRIVACY & DATA COMMITMENT */}
      <section className="px-4 md:px-12 max-w-screen-md mx-auto">
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
          className="bg-emerald-950/20 border border-emerald-900/50 p-10 md:p-16 text-center flex flex-col items-center shadow-lg"
        >
          <ShieldCheck className="w-16 h-16 text-emerald-500 mb-6" />
          <h2 className="text-3xl md:text-4xl font-black uppercase tracking-widest mb-6 text-zinc-100">
            Privacy & Data Commitment
          </h2>
          <p className="text-xl text-zinc-300 font-light leading-relaxed">
            We take user data seriously. Your travel preferences and personal information are used exclusively to improve your Voyento experience - never sold, never shared without your explicit consent. We are building a product we would trust with our own data, and we hold ourselves to that standard.
          </p>
        </motion.div>
      </section>

    </div>
  );
};

export default HowItWorks;