import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import logo from "../assets/logo.png";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about-us" },
    { name: "Solutions", path: "/our-solutions" },
    { name: "How It Works", path: "/how-it-works" },
    { name: "Why Voyento", path: "/why-voyento" },
    { name: "Team", path: "/our-team" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact-us" },
  ];

  const handleNavClick = () => {
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="fixed top-0 w-full z-50 py-4 px-4 md:px-12 pointer-events-none">
      <div className="max-w-screen-2xl mx-auto flex items-center justify-between pointer-events-auto">
        
        {/* Logo Section - Slimmer Capsule */}
        <Link 
          to="/" 
          onClick={handleNavClick}
          className="relative z-50 bg-zinc-900/90 backdrop-blur-lg border border-zinc-800 px-4 py-2 md:px-5 md:py-2.5 rounded-full shadow-2xl flex items-center gap-4 group transition-all hover:border-emerald-500/50 hover:scale-[1.02]"
        >
          <motion.img 
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            src={logo} 
            alt="Voyento Logo" 
            className="w-10 h-10 md:w-14 md:h-14 object-contain" 
          />
          <div className="flex flex-col">
            <motion.h1 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-xs md:text-base lg:text-lg font-black tracking-[0.15em] text-zinc-100 uppercase leading-none"
            >
              VOYENTO TRAVEL
            </motion.h1>
            <motion.span 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="text-[9px] md:text-[10px] font-bold tracking-[0.25em] text-emerald-400 uppercase mt-0.5"
            >
              PRIVATE LIMITED
            </motion.span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8 bg-zinc-900/80 backdrop-blur-md border border-zinc-800 px-8 py-3 rounded-full shadow-2xl">
          {navLinks.map((link, index) => (
            <Link 
              key={index} 
              to={link.path} 
              onClick={handleNavClick}
              className="relative group"
            >
              <span className={`text-sm font-semibold tracking-wide transition-colors ${location.pathname === link.path ? "text-emerald-400" : "text-zinc-400 hover:text-zinc-100"}`}>
                {link.name}
              </span>
              {location.pathname === link.path && (
                <motion.div layoutId="navDot" className="absolute -bottom-2 left-1/2 -translate-x-1/2 h-1 w-1 bg-emerald-400 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
              )}
            </Link>
          ))}
        </nav>

        {/* Mobile Toggle Button */}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="relative z-50 lg:hidden text-zinc-100 p-3 bg-zinc-900/90 backdrop-blur-md border border-zinc-800 rounded-full shadow-2xl"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, clipPath: "circle(0% at 100% 0)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at 100% 0)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at 100% 0)" }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="fixed inset-0 bg-zinc-950 flex flex-col justify-center px-8 z-40 lg:hidden pointer-events-auto"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 + 0.2 }}
                >
                  <Link 
                    to={link.path} 
                    onClick={handleNavClick}
                    className={`text-4xl font-black uppercase tracking-tighter ${location.pathname === link.path ? "text-emerald-400" : "text-zinc-500 hover:text-zinc-100"}`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;