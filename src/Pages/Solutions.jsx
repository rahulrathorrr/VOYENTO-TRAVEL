import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  Cpu, Sparkles, Map, 
  Activity, Users, Smartphone, 
  Compass, Navigation, MapPin, Briefcase 
} from "lucide-react";

const Solutions = () => {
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

  return (
    <div className="bg-zinc-950 text-zinc-100 font-sans min-h-screen pt-24 pb-20 overflow-hidden">
      
      {/* 1. PAGE HERO (Tech & Space Background) */}
      <section className="relative px-4 md:px-12 py-32 max-w-screen-2xl mx-auto mb-32 border-b border-zinc-900 overflow-hidden">
        {/* Background Image with Dark Gradient Mask */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop" 
            alt="Tech Network Background" 
            className="w-full h-full object-cover opacity-30 grayscale mix-blend-screen"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/50 via-zinc-950/80 to-zinc-950"></div>
          {/* Tech Grid Overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
        </div>
        
        <motion.div 
          initial="hidden" animate="visible" variants={staggerContainer}
          className="relative z-10 max-w-5xl mx-auto text-center"
        >
          <motion.h1 
            variants={fadeUp}
            className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter uppercase leading-[1.1] text-zinc-100 mb-8 drop-shadow-2xl"
          >
            Technology <br className="hidden md:block" />
            <span className="text-emerald-500">That Understands How You Travel.</span>
          </motion.h1>
          <motion.p 
            variants={fadeUp}
            className="text-xl md:text-2xl font-light text-zinc-300 leading-relaxed max-w-3xl mx-auto drop-shadow-md"
          >
            We're building a suite of intelligent, data-powered travel tools designed to remove friction, surface the right information, and make every journey more meaningful.
          </motion.p>
        </motion.div>
      </section>

      {/* 2. CORE PRODUCT */}
      <section className="px-4 md:px-12 max-w-screen-xl mx-auto mb-32">
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
          className="relative bg-zinc-900/80 border border-emerald-500/30 p-8 md:p-16 overflow-hidden group shadow-2xl"
        >
          {/* Abstract Data Background Image for this specific card */}
          <div className="absolute inset-0 z-0 opacity-10 group-hover:opacity-20 transition-opacity duration-700">
            <img 
              src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop" 
              alt="Data Matrix" 
              className="w-full h-full object-cover grayscale"
            />
          </div>
          
          <div className="relative z-10 flex flex-col md:flex-row gap-12 items-center">
            <div className="w-full md:w-1/3">
              <Cpu className="w-24 h-24 text-emerald-500 mb-6 drop-shadow-[0_0_15px_rgba(16,185,129,0.5)]" />
              <h2 className="text-3xl md:text-4xl font-black uppercase tracking-widest text-zinc-100">
                Core Product: <br/> Voyento Travel Intelligence Platform
              </h2>
            </div>
            <div className="w-full md:w-2/3 space-y-6 text-lg text-zinc-300 font-light leading-relaxed border-l border-zinc-700 pl-0 md:pl-10">
              <p>
                The Voyento platform is our flagship product - a travel technology solution that connects travelers with personalized destination insights, smart itinerary tools, and curated local experiences, all in one seamless interface.
              </p>
              <p>
                We are currently in active development, building the foundation for a product that will fundamentally change how travelers discover, plan, and experience their journeys.
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 3. KEY FEATURES (Data Cards Layout) */}
      <section className="px-4 md:px-12 max-w-screen-2xl mx-auto mb-32">
        <motion.h2 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
          className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-16 text-center text-zinc-100"
        >
          Key Features
        </motion.h2>

        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {[
            { icon: Sparkles, title: "1. Personalized Discovery Engine", text: "Our smart discovery system learns from user preferences, travel history, and behavioral signals to recommend destinations, experiences, and itineraries that are genuinely relevant - not just popular. The more you use it, the better it gets." },
            { icon: Map, title: "2. Intelligent Itinerary Builder", text: "Tell us where you want to go, how long you have, and what you love - and Voyento will generate a complete, optimized itinerary that accounts for distance, timing, budget, and experience type. No more manual research puzzles." },
            { icon: Compass, title: "3. Local Experience Layer", text: "Beyond hotels and flights, Voyento surfaces the hidden gems, local food spots, cultural events, and off-beat experiences that define a truly memorable trip. We go deep where other platforms go broad." },
            { icon: Activity, title: "4. Real-Time Travel Intelligence", text: "Powered by live data integrations, our platform provides up-to-date information on destinations, seasonal conditions, crowd levels, and local happenings - so travelers can make informed decisions at every stage of their trip." },
            { icon: Users, title: "5. Collaborative Trip Planning", text: "Planning with friends or family? Our platform makes it easy to share itineraries, collect input, and co-build the perfect trip - no messy spreadsheets or endless group chats required." },
            { icon: Smartphone, title: "6. Mobile-First Interface", text: "Designed from the ground up for mobile, our interface is fast, intuitive, and built for use on the go - whether you're planning from home or navigating in the field." }
          ].map((feature, idx) => (
            <motion.div 
              key={idx} variants={fadeUp}
              className="bg-zinc-900/40 p-8 border border-zinc-800 hover:border-emerald-500/50 hover:bg-zinc-800/60 backdrop-blur-sm transition-all duration-300 shadow-lg"
            >
              <feature.icon className="w-10 h-10 text-emerald-500 mb-6" />
              <h3 className="text-xl font-bold uppercase tracking-wide mb-4 text-zinc-100">{feature.title}</h3>
              <p className="text-zinc-400 leading-relaxed text-base">{feature.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 4. WHO IS THIS FOR? (Minimalist List) */}
      <section className="px-4 md:px-12 max-w-screen-xl mx-auto mb-32">
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
          className="flex flex-col md:flex-row gap-16"
        >
          <div className="w-full md:w-1/3">
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-zinc-100 sticky top-32">
              Who Is <br/> This For?
            </h2>
          </div>
          
          <div className="w-full md:w-2/3 flex flex-col gap-10">
            {[
              { icon: Navigation, title: "Independent Travelers", text: "People who prefer to plan their own adventures rather than rely on packaged tours - curious, resourceful, and always looking for something more authentic." },
              { icon: MapPin, title: "First-Time Travelers", text: "Those who want the excitement of travel without the confusion of where to start. Voyento removes the learning curve." },
              { icon: Compass, title: "Domestic Explorers", text: "India is vast and breathtaking - yet many of its most incredible destinations remain undiscovered. We are building the tools to change that." },
              { icon: Briefcase, title: "Digital Nomads & Remote Workers", text: "The new generation of travelers who need smart, reliable information to move efficiently and live fully in the places they visit." }
            ].map((audience, idx) => (
              <motion.div key={idx} variants={fadeUp} className="flex gap-6 items-start group">
                <div className="p-4 bg-zinc-900 border border-zinc-800 group-hover:border-emerald-500 transition-colors">
                  <audience.icon className="w-6 h-6 text-emerald-500" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold tracking-wide mb-2 text-zinc-100">{audience.title}</h3>
                  <p className="text-zinc-400 leading-relaxed text-lg">{audience.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 5. ROADMAP (Vertical Timeline) */}
      <section className="px-4 md:px-12 max-w-screen-md mx-auto mb-32 relative">
        <motion.h2 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
          className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-16 text-center text-zinc-100"
        >
          Platform Roadmap Snapshot
        </motion.h2>

        <div className="relative border-l-2 border-zinc-800 ml-4 md:ml-0">
          {[
            { phase: "Phase 1 - Foundation (2026)", text: "Core platform development, data architecture, user research, and MVP testing with early adopters." },
            { phase: "Phase 2 - Beta Launch (2026)", text: "Controlled launch to a limited user base, feedback collection, and rapid iteration based on real-world usage." },
            { phase: "Phase 3 - Growth (2026–2027)", text: "Full public launch, feature expansion, partnership integrations, and scaling across key Indian travel markets." }
          ].map((item, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, x: -20 }} 
              whileInView={{ opacity: 1, x: 0 }} 
              viewport={{ once: true }} 
              transition={{ delay: idx * 0.2, duration: 0.6 }}
              className="mb-12 pl-8 relative"
            >
              {/* Timeline Dot */}
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 bg-emerald-500 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
              
              <h3 className="text-2xl font-bold tracking-wide mb-3 text-emerald-400">{item.phase}</h3>
              <p className="text-zinc-400 leading-relaxed text-lg">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 6. EARLY ACCESS CTA */}
      <section className="px-4 md:px-12 max-w-screen-xl mx-auto">
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
          className="relative bg-zinc-900 border border-emerald-900/50 p-10 md:p-20 text-center flex flex-col items-center overflow-hidden"
        >
          {/* Background image for CTA */}
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop" 
              alt="Network" 
              className="w-full h-full object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent"></div>
          </div>

          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-6 text-zinc-100">
              Early Access
            </h2>
            <p className="text-xl text-zinc-300 font-light max-w-2xl mx-auto mb-10 leading-relaxed">
              We are currently building - and we'd love to bring curious, passionate travelers along for the ride. Sign up for early access and be among the first to experience what Voyento is creating.
            </p>
            
            {/* Redirecting to Contact Us Page */}
            <Link to="/contact-us">
              <button className="px-10 py-5 bg-emerald-500 text-zinc-950 font-bold text-lg rounded-none uppercase tracking-widest hover:bg-emerald-400 hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.6)]">
                [ Request Early Access ]
              </button>
            </Link>
          </div>
        </motion.div>
      </section>

    </div>
  );
};

export default Solutions;