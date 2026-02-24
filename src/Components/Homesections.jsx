import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Map, MapPin, Navigation, Rocket, CheckCircle2, ArrowRight } from "lucide-react";

const Homesections = () => {
  // Waitlist submission state
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Reusable animation variants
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

  const handleJoinWaitlist = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="bg-zinc-950 text-zinc-100 font-sans overflow-hidden">
      
      {/* 1. INTRODUCTION STRIP */}
      <section className="relative py-24 px-4 md:px-12 border-b border-zinc-900">
        <div className="max-w-screen-xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
            className="w-full md:w-1/2"
          >
            <div className="relative h-[400px] w-full rounded-2xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
              {/* Changed image URL here */}
              <img 
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2070&auto=format&fit=crop" 
                alt="Mountains and Travel" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent"></div>
            </div>
          </motion.div>
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
            className="w-full md:w-1/2"
          >
            <p className="text-xl md:text-2xl lg:text-3xl font-light leading-relaxed text-zinc-300">
              We are Voyento Travel Private Limited - a travel technology startup founded in February 2026, headquartered in Una, Himachal Pradesh. We are on a mission to reimagine how people discover, plan, and experience travel in the digital age. From the mountains of Himachal to destinations around the globe, we believe every journey deserves a smarter start.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. WHAT WE'RE BUILDING */}
      <section className="py-32 px-4 md:px-12 relative">
        <div className="absolute top-0 right-0 w-[40vw] h-[40vw] bg-emerald-900/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-screen-xl mx-auto">
          <motion.h2 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-20 text-center"
          >
            What We're Building - <span className="text-emerald-500">Feature Highlights</span>
          </motion.h2>

          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            <motion.div variants={fadeUp} className="bg-zinc-900/50 border border-zinc-800 p-10 hover:border-emerald-500/50 transition-colors group">
              <Map className="w-12 h-12 text-emerald-500 mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-2xl font-bold mb-4">Smart Travel Discovery</h3>
              <p className="text-zinc-400 leading-relaxed text-lg">
                Our platform helps travelers find destinations, experiences, and itineraries tailored specifically to their interests, budget, and travel style - not just what's trending.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="bg-zinc-900/50 border border-zinc-800 p-10 hover:border-emerald-500/50 transition-colors group">
              <Navigation className="w-12 h-12 text-emerald-500 mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-2xl font-bold mb-4">Seamless Trip Planning</h3>
              <p className="text-zinc-400 leading-relaxed text-lg">
                From the first search to the final booking, we are creating tools that make trip planning intuitive, fast, and genuinely enjoyable - no more juggling ten different tabs.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="bg-zinc-900/50 border border-zinc-800 p-10 hover:border-emerald-500/50 transition-colors group">
              <MapPin className="w-12 h-12 text-emerald-500 mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-2xl font-bold mb-4">Local Intelligence</h3>
              <p className="text-zinc-400 leading-relaxed text-lg">
                We integrate local insights, real-time data, and regional expertise to surface experiences that go beyond the typical tourist trail.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="bg-zinc-900/50 border border-zinc-800 p-10 hover:border-emerald-500/50 transition-colors group">
              <Rocket className="w-12 h-12 text-emerald-500 mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-2xl font-bold mb-4">Built for the Modern Traveler</h3>
              <p className="text-zinc-400 leading-relaxed text-lg">
                Mobile-first, data-driven, and designed with real travelers in mind - Voyento is technology that actually understands how people travel today.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 3. MISSION STATEMENT BANNER */}
      <section className="py-32 px-4 md:px-12 bg-emerald-950/20 border-y border-emerald-900/30 relative overflow-hidden">
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }} viewport={{ once: true }}
            className="text-3xl md:text-5xl lg:text-6xl font-serif italic text-emerald-400 leading-tight"
          >
            "Our mission is to use technology to make meaningful travel accessible to everyone - and to put the joy of discovery back at the center of every trip."
          </motion.h2>
        </div>
      </section>

      {/* 4. PROBLEM WE'RE SOLVING */}
      <section className="py-32 px-4 md:px-12">
        <div className="max-w-screen-xl mx-auto flex flex-col lg:flex-row gap-16">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="lg:w-1/2"
          >
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-8">
              Problem We're Solving <span className="block text-2xl text-zinc-500 mt-2 font-light tracking-normal lowercase">(Stats/Impact Section)</span>
            </h2>
            <div className="space-y-6 text-lg text-zinc-400 font-light leading-relaxed">
              <p>
                Travel planning today is broken. Travelers spend an average of 10+ hours researching a single trip across dozens of websites, apps, and blogs. Recommendations are generic, information is scattered, and the process feels more like a second job than the beginning of an adventure.
              </p>
              <p className="text-zinc-100 font-normal">
                Voyento is changing that. We are building a unified, intelligent platform that brings together everything a traveler needs - in one place, powered by technology that learns and adapts.
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
            className="lg:w-1/2 bg-zinc-900/30 p-8 md:p-12 border border-zinc-800"
          >
            <h3 className="text-2xl font-bold mb-8 text-emerald-500">Key Pain Points We Address:</h3>
            <ul className="space-y-6">
              {[
                "Information overload - too many sources, too little clarity",
                "Generic recommendations that don't match individual preferences",
                "Difficulty discovering authentic, off-the-beaten-path experiences",
                "Lack of tools built specifically for the Indian travel market"
              ].map((point, index) => (
                <motion.li key={index} variants={fadeUp} className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0 mt-1" />
                  <span className="text-lg text-zinc-300">{point}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* 5. STARTUP JOURNEY SECTION */}
      <section className="py-32 px-4 md:px-12 border-t border-zinc-900 relative">
        <div className="max-w-screen-xl mx-auto flex flex-col md:flex-row-reverse items-center gap-16">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="w-full md:w-1/2"
          >
             <div className="relative h-[500px] w-full border border-zinc-800 p-2">
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop" 
                alt="Startup Journey" 
                className="w-full h-full object-cover grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
              />
            </div>
          </motion.div>
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="w-full md:w-1/2"
          >
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-8">Startup Journey Section</h2>
            <div className="space-y-6 text-lg text-zinc-400 font-light leading-relaxed">
              <p>
                Voyento was born out of a simple frustration - the founders, avid travelers themselves, kept running into the same wall: despite all the technology around us, travel planning still felt unnecessarily hard. So in February 2026, we decided to build the solution we always wished existed.
              </p>
              <p>
                We are early in our journey, but we are building with purpose, passion, and a clear vision of where we want to take the world of travel technology.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 6. NEWSLETTER / STAY UPDATED */}
      <section className="py-32 px-4 md:px-12 bg-zinc-900 border-t border-zinc-800 text-center">
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
          className="max-w-3xl mx-auto flex flex-col items-center min-h-[250px]"
        >
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-6">Be Part of the Journey</h2>
          <p className="text-xl text-zinc-400 font-light mb-12">
            We're just getting started, and the best is yet to come. Sign up to get early access to our platform, receive travel tech insights, and follow our story as we build.
          </p>
          
          <div className="w-full max-w-lg h-16 relative flex justify-center">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  onSubmit={handleJoinWaitlist}
                  className="w-full flex flex-col sm:flex-row gap-4"
                >
                  <input 
                    type="email" 
                    required
                    placeholder="Enter your email address" 
                    className="w-full px-6 py-4 bg-zinc-950 border border-zinc-700 text-zinc-100 focus:outline-none focus:border-emerald-500 transition-colors placeholder:text-zinc-600"
                  />
                  <button 
                    type="submit"
                    className="px-8 py-4 bg-emerald-500 text-zinc-950 font-bold uppercase tracking-wider hover:bg-emerald-400 transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                  >
                    Join the Waitlist
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.8, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  className="flex items-center justify-center gap-3 w-full max-w-md py-4 px-6 bg-emerald-500/10 border border-emerald-500 text-emerald-400 font-bold text-lg rounded-none"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                  >
                    <CheckCircle2 className="w-7 h-7" />
                  </motion.div>
                  <span>Request Submitted</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </section>

    </div>
  );
};

export default Homesections;