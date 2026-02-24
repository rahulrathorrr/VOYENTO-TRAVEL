import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const Blog = () => {
  // Animation Variants
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const categories = [
    "[ All Posts ]", 
    "[ Travel Tech ]", 
    "[ Destination Guides ]", 
    "[ Startup Journey ]", 
    "[ Travel Tips ]"
  ];

  const otherPosts = [
    "The Hidden Valleys of Himachal Pradesh No One Talks About",
    "How We're Using Data to Surface India's Undiscovered Travel Gems",
    "Building a Travel Startup From a Small Town: Our First Month",
    "The Art of the Perfect Itinerary: How Technology Gets It Right",
    "5 Things We Learned From Talking to 100 Travelers"
  ];

  return (
    <div className="bg-zinc-950 text-zinc-100 font-sans min-h-screen pt-24 pb-20 overflow-hidden">
      
      {/* 1. PAGE HERO */}
      <section className="px-4 md:px-12 pt-16 pb-12 max-w-screen-2xl mx-auto border-b border-zinc-900">
        <motion.div 
          initial="hidden" animate="visible" variants={staggerContainer}
          className="max-w-4xl"
        >
          <motion.h1 
            variants={fadeUp}
            className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter uppercase leading-[1]"
          >
            Travel Smarter <br />
            <span className="text-zinc-500 block mt-2">- Stories, Insights & Ideas from Voyento.</span>
          </motion.h1>
          <motion.p 
            variants={fadeUp}
            className="text-xl md:text-2xl font-light text-zinc-400 mt-8 border-l-2 border-emerald-500 pl-6 leading-relaxed"
          >
            We write about travel technology, destination discoveries, startup building, and the future of exploration. Pull up a chair.
          </motion.p>
        </motion.div>
      </section>

      {/* 2. BLOG CATEGORIES (Pure Normal Text, No Boxes) */}
      <section className="px-4 md:px-12 py-8 max-w-screen-2xl mx-auto border-b border-zinc-900 overflow-x-auto no-scrollbar">
        <motion.div 
          initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}
          className="flex flex-wrap items-center gap-6 min-w-max"
        >
          {categories.map((tab, index) => (
            <span
              key={index}
              className={`text-sm font-semibold uppercase tracking-widest select-none ${
                index === 0 ? "text-emerald-500" : "text-zinc-500"
              }`}
            >
              {tab}
            </span>
          ))}
        </motion.div>
      </section>

      {/* 3. MAIN CONTENT */}
      <section className="px-4 md:px-12 py-16 max-w-screen-2xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          <motion.article 
            initial="hidden" animate="visible" variants={staggerContainer}
            className="lg:w-2/3"
          >
            <motion.div variants={fadeUp} className="mb-10">
              <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-500 mb-4">
                FEATURED POST - Full Sample
              </h2>
              <h3 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-tight text-zinc-100 mb-8">
                Why Travel Planning Is Broken - And How Technology Can Fix It
              </h3>
              <div className="flex flex-wrap gap-x-8 gap-y-4 text-zinc-500 font-medium tracking-wide uppercase text-sm border-t border-b border-zinc-900 py-4">
                <p>Category: <span className="text-zinc-300">Travel Tech</span></p>
                <p>Published: <span className="text-zinc-300">February 2026</span></p>
                <p>Author: <span className="text-zinc-300">Arjun Rana, CEO - Voyento Travel</span></p>
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="prose prose-invert prose-lg md:prose-xl max-w-none text-zinc-300 font-serif leading-relaxed">
              <p className="text-2xl text-zinc-100 font-light mb-8 italic">
                Travel is one of the greatest joys of human life. Yet somehow, the process of planning a trip has become one of the most stressful, time-consuming, and confusing things a person can do online. We believe that's a solvable problem - and it's exactly why we started Voyento.
              </p>

              <h4 className="text-2xl font-bold font-sans uppercase tracking-wide text-zinc-100 mt-12 mb-6">The Planning Problem</h4>
              <p>
                Let's say you want to plan a 7-day trip to Himachal Pradesh. Where do you start? Maybe a Google search - which returns 47 million results. You open ten tabs. Some have blog posts from 2018. Some have paid recommendations you can't fully trust. Some have beautiful itineraries that don't account for road conditions, seasonal closures, or the fact that three of those destinations are five hours apart.
              </p>
              <p>
                By the time you've done three hours of research, you're more confused than when you started. You've bookmarked sixteen things, created a rough Google Doc that already feels out of date, and you're still not sure if you have enough time to see what you really want to see.
              </p>

              <h4 className="text-2xl font-bold font-sans uppercase tracking-wide text-zinc-100 mt-12 mb-6">Why Existing Platforms Don't Solve It</h4>
              <p>
                Most large travel platforms are fundamentally booking engines dressed up as discovery tools. They have enormous databases of hotels, flights, and packages - and they are excellent at facilitating transactions. But discovery? Personalization? Helping you find the waterfall that isn't in any guidebook but is only 45 minutes from your hotel? That's not what they were built for.
              </p>
              <p>
                Travel blogs come closer to the spirit of discovery - but they're static, personal, and rarely scalable. What worked for one blogger in October 2022 may have changed entirely. And no single blogger can know every destination well enough to help every traveler.
              </p>

              <h4 className="text-2xl font-bold font-sans uppercase tracking-wide text-zinc-100 mt-12 mb-6">What the Future of Travel Planning Looks Like</h4>
              <p>
                At Voyento, we believe the future of travel planning looks like this: You open one platform. You tell it a little about yourself - your budget, your travel style, how long you have, and what kind of experiences make you come alive. It builds you a smart, flexible itinerary, populated with genuine local insights, real-time data, and personalized recommendations that evolve as your trip approaches.
              </p>
              <p>
                It connects you with experiences you'd never have found on your own - the kind you tell stories about for years. And it does all of this in minutes, not hours.
              </p>
              <p className="text-emerald-400 font-medium">
                That's what we're building. That's what travel technology should have been doing all along.
              </p>

              <h4 className="text-2xl font-bold font-sans uppercase tracking-wide text-zinc-100 mt-12 mb-6">Why We're Starting From Himachal Pradesh</h4>
              <p>
                Our home state is one of the most spectacular travel destinations in India - and one of the most misrepresented. Most travelers who visit Himachal go to the same five places, stay on the same two roads, and miss 95% of what makes this region extraordinary. We know, because we live here.
              </p>
              <p>
                That experience - of watching a place you love be misunderstood by the very people who came to appreciate it - is part of what drives us. Voyento will change that, one smart recommendation at a time.
              </p>
              <p>
                We're just getting started. Follow our journey, sign up for early access, and tell us what travel problems you most want us to solve. We're building this for you.
              </p>
              
              <p className="mt-12 font-bold font-sans uppercase tracking-widest text-zinc-500">
                - The Voyento Team
              </p>
            </motion.div>
          </motion.article>

          <motion.aside 
            initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
            className="lg:w-1/3"
          >
            <div className="sticky top-32">
              <h3 className="text-xl font-black uppercase tracking-widest text-zinc-100 mb-8 pb-4 border-b border-zinc-900">
                Other Blog Post Titles (Placeholders)
              </h3>
              
              <div className="flex flex-col gap-6">
                {otherPosts.map((post, idx) => (
                  <motion.div 
                    key={idx}
                    whileHover={{ x: 5 }}
                    className="group cursor-pointer block"
                  >
                    <div className="flex items-start gap-4">
                      <ArrowUpRight className="w-5 h-5 text-zinc-600 group-hover:text-emerald-500 shrink-0 mt-1 transition-colors" />
                      <h4 className="text-lg text-zinc-400 font-medium leading-snug group-hover:text-zinc-100 transition-colors">
                        {post}
                      </h4>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.aside>

        </div>
      </section>

    </div>
  );
};

export default Blog;