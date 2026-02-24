import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center bg-zinc-950 overflow-hidden px-4 md:px-12 pt-20">
      
      {/* Background Image with Dark Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          // Yahan apni local image ka path daal dena, jaise: src="/assets/hero-bg.jpg"
          src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2074&auto=format&fit=crop" 
          alt="Voyento Travel Background" 
          className="w-full h-full object-cover opacity-50"
        />
        {/* Gradient overlay to make text pop */}
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/80 to-zinc-950/30"></div>
      </div>

      {/* Abstract Glowing Gradients (Subtle mix with image) */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-[20%] -left-[10%] w-[50vw] h-[50vw] bg-emerald-600/30 rounded-full blur-[120px]" 
        />
        <motion.div 
          animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.3, 0.1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-[10%] -right-[10%] w-[40vw] h-[40vw] bg-amber-500/20 rounded-full blur-[100px]" 
        />
      </div>

      <div className="relative z-10 max-w-screen-2xl mx-auto w-full flex flex-col items-start mt-12 md:mt-0">
        
        {/* Massive Headline */}
        <div className="flex flex-col mb-8">
          {["Travel Smarter.", "Discover Better.", "Experience More."].map((text, index) => (
            <div key={index} className="overflow-hidden">
              <motion.h1 
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className={`text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-[0.9] ${index === 2 ? "text-emerald-400" : "text-zinc-100"}`}
              >
                {text}
              </motion.h1>
            </div>
          ))}
        </div>

        {/* Sub-headline */}
        <motion.p 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="max-w-2xl text-lg md:text-2xl text-zinc-300 font-light leading-relaxed mb-12 drop-shadow-md"
        >
          Voyento is building the next generation of intelligent travel technology - making exploration seamless, personalized, and accessible for everyone.
        </motion.p>

        {/* Action Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center gap-6"
        >
          <Link to="/our-solutions">
            <button className="relative group px-10 py-5 bg-emerald-500 text-zinc-950 font-bold text-lg rounded-none overflow-hidden transition-all hover:bg-emerald-400">
              <span className="relative z-10 uppercase tracking-widest">Explore Our Solutions</span>
              <div className="absolute inset-0 h-full w-full bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
            </button>
          </Link>

          <Link to="/about-us">
            <button className="px-10 py-5 bg-zinc-900/50 backdrop-blur-sm border border-zinc-500 text-zinc-100 font-bold text-lg rounded-none uppercase tracking-widest hover:border-emerald-400 hover:text-emerald-400 transition-colors duration-300">
              Learn About Us
            </button>
          </Link>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;