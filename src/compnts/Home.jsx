import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";

function Home() {
  return (
    <div className="relative min-h-screen bg-[#F0F0F0] overflow-hidden font-sans text-black">
      
      {/* 1. TOP CORNER HEADERS */}
      <div className="absolute top-8 left-8 z-20">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500">
          Based in India
        </p>
        <h2 className="text-3xl font-black leading-none">PAVAN</h2>
      </div>

      <div className="absolute top-8 right-8 z-20 text-right">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500">
          Full Stack Developer
        </p>
        <h2 className="text-3xl font-black leading-none">SARAN</h2>
      </div>

      {/* 2. HUGE BACKGROUND TYPOGRAPHY (The "Split" Name) */}
      <div className="absolute inset-0 flex items-center justify-between px-4 md:px-12 pointer-events-none">
        <h1 className="text-[22vw] font-black leading-none text-white tracking-tighter select-none">
          PAV
        </h1>
        <h1 className="text-[22vw] font-black leading-none text-white tracking-tighter select-none">
          AN_
        </h1>
      </div>

      {/* 3. CENTRAL FLOATING IMAGE CARD */}
      <div className="relative z-10 flex items-center justify-center min-h-screen">
        <motion.div
          initial={{ y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-[300px] md:w-[420px] aspect-[3/4] bg-[#E5E5E5] rounded-[2rem] overflow-hidden shadow-2xl"
        >
          {/* Your Image */}
          <img
            src="https://res.cloudinary.com/dwmpdbsej/image/upload/v1754761720/sad-minecraft-steve-4og50ydu6voqlnry-removebg-preview_nqh43x.png"
            alt="Pavan Sharan"
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 scale-110"
          />
          
          {/* Card Label */}
          <div className="absolute bottom-8 left-8 text-white">
            <p className="text-[10px] uppercase tracking-widest opacity-70 mb-1">Status</p>
            <h3 className="text-xl font-bold italic">Available for Work</h3>
          </div>
        </motion.div>
      </div>

      {/* 4. BOTTOM FLOATING NAV PILL */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30">
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex items-center gap-1 bg-white/80 backdrop-blur-md p-1.5 rounded-full shadow-lg border border-white/50"
        >
          <button className="px-6 py-2.5 text-xs font-bold uppercase tracking-wider hover:bg-black/5 rounded-full transition">
            Work
          </button>
          <button className="px-6 py-2.5 text-xs font-bold uppercase tracking-wider hover:bg-black/5 rounded-full transition">
            About
          </button>
          <a 
            href="mailto:pavansharan1316@gmail.com"
            className="bg-[#FF4D00] text-white px-8 py-2.5 rounded-full text-xs font-black uppercase tracking-wider hover:bg-black transition shadow-md"
          >
            Let's Talk
          </a>
        </motion.div>
      </div>

      {/* 5. SIDE SOCIAL LINKS (Vertical) */}
      <div className="absolute bottom-8 left-8 hidden md:flex flex-col gap-6 z-20">
        <a href="https://github.com/pavansharan007" target="_blank" className="hover:opacity-50 transition"><Github size={18}/></a>
        <a href="https://www.linkedin.com/in/pavan-sharan-117b23262" target="_blank" className="hover:opacity-50 transition"><Linkedin size={18}/></a>
      </div>
    </div>
  );
}

export default Home;