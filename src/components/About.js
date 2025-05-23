import React from "react";
import { motion } from "framer-motion";

const About = () => {
  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: false }}
      className="min-h-screen px-6 py-24 bg-gradient-to-b from-white to-zinc-100 dark:from-black dark:via-[#0f0f0f] dark:to-black text-zinc-900 dark:text-zinc-100 flex items-center justify-center"
    >
      <div className="max-w-6xl w-full flex flex-col md:flex-row items-center gap-14">
        <div className="flex-1 space-y-6">
          <div className="relative w-full flex items-center justify-center">
            <div className="absolute left-0 h-24 w-[2px] bg-gradient-to-b from-transparent via-emerald-500 to-transparent opacity-40" />
            <motion.h2
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: false }}
              className="text-4xl font-bold text-zinc-900 dark:text-white tracking-tight"
            >
              Ben Kimim ve Ne Yapıyorum?
            </motion.h2>
            <div className="absolute right-0 h-24 w-[2px] bg-gradient-to-b from-transparent via-emerald-500 to-transparent opacity-40" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            viewport={{ once: false }}
            className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 space-y-4 leading-relaxed"
          >
            <p>
              Ben Sait Yağız Kaplan. Balıkesir Üniversitesi Bilgisayar Mühendisliği bölümünde 2. sınıf öğrencisiyim. Teknolojiyi yalnızca bir araç değil, aynı zamanda yaratıcı düşünceyi ifade etmenin bir yolu olarak görüyorum. Kod yazmak, düşüncelerimi somutlaştırabildiğim bir zemin ve her satırda yeni bir şey öğrenme fırsatı.
            </p>
            <p>
              Frontend geliştirme ve kullanıcı arayüzü tasarımı konularında özel bir ilgim var. React, TailwindCSS ve Git gibi araçlarla projeler geliştiriyorum. Geliştirdiğim projelerde sade ama işlevsel çözümler üretmeye, kullanıcı deneyimini merkeze koymaya özen gösteriyorum.
            </p>
            <p>
              Yalnızca bireysel değil, ekip içinde de etkin çalışabilen biriyim. Zaman yönetimi, iş bölümü ve ortak hedeflere ulaşma konusunda disiplinli ve uyumlu bir yaklaşım benimsiyorum. Her projede hem teknik hem kişisel anlamda gelişmeyi amaçlıyorum.
            </p>
            <p>
              Amacım; sürekli öğrenmek, teknolojiyi insan odaklı kullanmak ve üretim sürecinde estetik, işlevsellik ve verimlilik dengesini kurarak değerli işler ortaya koymak. Bu portfolyo da bu yaklaşımımın bir yansımasıdır.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: false }}
          className="relative w-full max-w-sm h-80 md:h-[400px] rounded-xl overflow-hidden border border-emerald-500/20 shadow-[0_0_80px_rgba(16,185,129,0.15)] backdrop-blur-sm bg-gradient-to-br from-zinc-100/40 to-zinc-200/20 dark:from-zinc-900/40 dark:to-zinc-800/20 flex items-center justify-center"
        >
          <img
            src="/IMG_6314.jpg"
            alt="Sait Yağız Kaplan"
            className="object-contain w-full h-full p-2"
          />
        </motion.div>
      </div>
    </motion.section>
  );
};

export default About;