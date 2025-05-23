// src/components/Hero.js
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const words = ["Developer", "Designer", "Dreamer", "Builder"];

const Hero = () => {
  const [currentWord, setCurrentWord] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWord(prev => (prev + 1) % words.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden bg-gradient-to-b from-white to-zinc-200 dark:from-[#0f201a] dark:to-black"
    >
      {/* Yeşil soft glow */}
      <motion.div
        initial={{ opacity: 0.3 }}
        animate={{ opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-1/2 top-1/2 w-[120vw] h-[120vw] -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none z-[1] blur-3xl"
        style={{
          background: "radial-gradient(circle, rgba(0,255,157,0.25) 0%, rgba(0,255,157,0.1) 50%, rgba(0,0,0,0) 90%)",
        }}
      />

      <div className="flex flex-col justify-center items-center text-center px-4 min-h-screen relative z-10">
        {/* Başlık */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative z-10 text-4xl sm:text-6xl font-extrabold mb-6 tracking-tight text-zinc-900 dark:text-white drop-shadow-lg"
        >
          Merhaba, ben Sait Yağız
        </motion.h1>

        {/* Kelime Döngüsü */}
        <motion.p
          key={currentWord}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-emerald-700 dark:text-emerald-300 text-xl sm:text-2xl font-medium mb-10 tracking-wide"
        >
          {words[currentWord]}
        </motion.p>
        <div className="h-1 w-24 bg-emerald-300 opacity-25 mt-[-2rem] rounded-full" />

        {/* Scroll Indicator */}
        <motion.div
          onClick={() => {
            const el = document.getElementById("about");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="relative z-10 mt-6 cursor-pointer text-emerald-700 dark:text-emerald-600 text-sm animate-bounce"
        >
          ↓ Aşağı kaydır
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
