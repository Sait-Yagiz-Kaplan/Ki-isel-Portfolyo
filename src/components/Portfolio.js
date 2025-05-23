import React from "react";
import { motion } from "framer-motion";

const Portfolio = () => {
  const projects = [
    {
      name: "Türkiye Yazılım Deneme Projesi",
      desc: "Flask ile geliştirilmiş backend uygulaması. REST API mimarisiyle temel backend işlevlerini barındırır.",
      url: "https://github.com/Sait-Yagiz-Kaplan/Turkiye-Yazilim-Deneme-Projesi"
    },
    {
      name: "Kelime İşlemci",
      desc: "PyQt5 kullanılarak geliştirilen metin düzenleyici. PDF ve Excel dışa aktarma gibi temel Word işlevleri içerir.",
      url: "https://github.com/Sait-Yagiz-Kaplan/kelime-islemci"
    },
    {
      name: "Video Downloader",
      desc: "Python ile YouTube videolarını indirmeye yarayan basit arayüzlü bir uygulama.",
      url: "https://github.com/Sait-Yagiz-Kaplan/video-downloader"
    },
    {
      name: "Görev Takip",
      desc: "PyQt5 ve SQLite ile yapılmış to-do list uygulaması. Görev ekleme, silme ve düzenleme işlevleri içerir.",
      url: "https://github.com/Sait-Yagiz-Kaplan/gorev-takip"
    },
    {
      name: "Kişisel Portfolyo",
      desc: "Bu sitenin kaynak kodları. React ve Tailwind CSS ile responsive ve tema geçişli olarak geliştirildi.",
      url: "https://github.com/Sait-Yagiz-Kaplan/Ki-isel-Portfolyo"
    }
  ];

  return (
    <section id="portfolio" className="min-h-screen px-6 py-20 text-center bg-white text-zinc-900 dark:bg-black dark:text-white">
      <h2 className="text-4xl font-bold mb-8">Portfolyo</h2>
      <p className="text-zinc-700 dark:text-zinc-400 max-w-xl mx-auto">
        Aşağıda geçmişte yaptığım projeler yer almakta. Her biri farklı becerilerimi yansıtıyor.
      </p>
      <div className="mt-12 relative overflow-hidden w-full">
        <div className="flex flex-nowrap w-max gap-8 px-4">
          <motion.div
            className="flex gap-8 w-max"
            animate={{ x: ["0%", "-100%"] }}
            transition={{ repeat: Infinity, duration: 60, ease: "linear" }}
          >
            {projects.map((project, idx) => (
              <a
                key={`first-${project.name}-${idx}`}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-72 h-48 shrink-0 bg-zinc-100 dark:bg-zinc-800 rounded-xl p-6 text-left transition-shadow duration-500 whitespace-normal break-words border border-emerald-400/10 shadow-[0_0_15px_1px_rgba(34,197,94,0.15)] hover:shadow-[0_0_25px_4px_rgba(34,197,94,0.4)]"
              >
                <h3 className="text-xl font-bold text-emerald-600 dark:text-emerald-400 mb-3">{project.name}</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-300 mb-4">{project.desc}</p>
                <p className="text-sm text-emerald-600 dark:text-emerald-400 font-medium">👉 Github linki</p>
              </a>
            ))}
          </motion.div>
          <motion.div
            className="flex gap-8 w-max"
            animate={{ x: ["0%", "-100%"] }}
            transition={{ repeat: Infinity, duration: 60, ease: "linear" }}
          >
            {projects.map((project, idx) => (
              <a
                key={`second-${project.name}-${idx}`}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-72 h-48 shrink-0 bg-zinc-100 dark:bg-zinc-800 rounded-xl p-6 text-left transition-shadow duration-500 whitespace-normal break-words border border-emerald-400/10 shadow-[0_0_15px_1px_rgba(34,197,94,0.15)] hover:shadow-[0_0_25px_4px_rgba(34,197,94,0.4)]"
              >
                <h3 className="text-xl font-bold text-emerald-600 dark:text-emerald-400 mb-3">{project.name}</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-300 mb-4">{project.desc}</p>
                <p className="text-sm text-emerald-600 dark:text-emerald-400 font-medium">👉 Github linki</p>
              </a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;