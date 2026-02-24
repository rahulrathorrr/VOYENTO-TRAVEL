import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import logo from "../assets/logo.png";

const Footer = () => {
  // Function to scroll to the top of the page when a link is clicked
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const footerLinks = [
    { name: "[ Solutions ]", path: "/our-solutions" },
    { name: "[ Team ]", path: "/our-team" },
    { name: "[ How It Works ]", path: "/how-it-works" },
    { name: "[ About ]", path: "/about-us" },
    { name: "[ Blog ]", path: "/blog" },
    { name: "[ Contact ]", path: "/contact-us" },
    { name: "[ Home ]", path: "/" },
  ];

  return (
    <footer className="bg-zinc-950 pt-32 pb-12 px-4 md:px-12 border-t border-zinc-900 relative overflow-hidden font-sans">
      
      {/* Subtle Background Glow */}
      <div className="absolute bottom-0 right-0 w-[50vw] h-[50vw] bg-emerald-900/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-screen-2xl mx-auto relative z-10 flex flex-col gap-20">
        
        {/* Top Section: Logo & Quick Links */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-12">
          {/* Logo Branding */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4"
          >
            <img src={logo} alt="Voyento Logo" className="w-12 h-12 md:w-16 md:h-16 object-contain" />
            <div className="flex flex-col">
              <h2 className="text-xl md:text-2xl font-black tracking-tighter text-zinc-100 uppercase leading-none">
                VOYENTO TRAVEL
              </h2>
              <span className="text-xs md:text-sm font-bold tracking-[0.2em] text-emerald-500 uppercase mt-1">
                PRIVATE LIMITED
              </span>
            </div>
          </motion.div>

          {/* Quick Links Arrangement */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap gap-4 md:gap-6"
          >
            {footerLinks.map((link, index) => (
              <Link 
                key={index} 
                to={link.path}
                onClick={scrollToTop}
                className="px-6 py-4 border border-zinc-800 text-zinc-400 hover:text-zinc-950 hover:bg-emerald-500 hover:border-emerald-500 transition-all duration-300 font-bold tracking-widest uppercase text-sm"
              >
                {link.name}
              </Link>
            ))}
          </motion.div>
        </div>

        {/* Middle Section: Brutalist Information Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <motion.div 
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.1 }} viewport={{ once: true }}
            className="col-span-1 lg:col-span-2 bg-zinc-900/40 p-8 md:p-10 border-l-4 border-emerald-500 group hover:bg-zinc-900/60 transition-colors"
          >
            <h3 className="text-2xl md:text-3xl font-black text-zinc-100 uppercase tracking-tighter">
              Company: Voyento Travel Private Limited
            </h3>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.2 }} viewport={{ once: true }}
            className="bg-zinc-900/20 p-8 border border-zinc-800 flex flex-col justify-center group hover:border-emerald-500/50 transition-colors"
          >
            <p className="text-zinc-400 font-light text-lg">
              Website: <br/>
              <a href="https://voyentotechtravel.in" className="text-emerald-400 font-bold hover:text-emerald-300 transition-colors mt-1 block">voyentotechtravel.in</a>
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.3 }} viewport={{ once: true }}
            className="bg-zinc-900/20 p-8 border border-zinc-800 flex flex-col justify-center group hover:border-emerald-500/50 transition-colors"
          >
            <p className="text-zinc-400 font-light text-lg">
              Incorporated: <br/>
              <span className="text-zinc-100 font-bold mt-1 block">19th February, 2026</span>
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.4 }} viewport={{ once: true }}
            className="col-span-1 md:col-span-2 lg:col-span-4 bg-zinc-900/30 p-8 md:p-10 border border-zinc-800"
          >
            <p className="text-zinc-400 font-light text-lg leading-relaxed md:w-3/4">
              Address: <br/>
              <span className="text-zinc-100 font-medium block mt-2">C/o Kushal Singh Rana, Upper Kotla Kalan, Kotla Kalan, Una, Una(t), Himachal Pradesh, India – 174303</span>
            </p>
          </motion.div>

        </div>

        {/* Bottom Section: Copyright and Legal Links */}
        <motion.div 
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.5 }} viewport={{ once: true }}
          className="pt-6 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p className="text-zinc-600 text-sm font-semibold tracking-widest uppercase text-center md:text-left">
            © 2026 Voyento Travel Private Limited. All Rights Reserved.
          </p>
          
          <div className="flex gap-6">
            <Link 
              to="/privacy-policy" 
              onClick={scrollToTop}
              className="text-zinc-500 hover:text-emerald-400 text-sm font-semibold tracking-widest uppercase transition-colors"
            >
              Privacy Policy
            </Link>
            <Link 
              to="/terms" 
              onClick={scrollToTop}
              className="text-zinc-500 hover:text-emerald-400 text-sm font-semibold tracking-widest uppercase transition-colors"
            >
              Terms & Conditions
            </Link>
          </div>
        </motion.div>

      </div>
    </footer>
  );
};

export default Footer;