import React from "react";

const Skills = () => {
  const skills = [
    {
      title: "PyQt5 & SQLite",
      text: "PyQt5 ile kullanıcı arayüzü ve SQLite ile görev verisi yönetimi uygulamalarında kullanıldı. Özellikle Görev Takip ve Kelime İşlemci projelerinde uygulandı."
    },
    {
      title: "Python",
      text: "Video indirme, metin işleme ve backend geliştirme dahil olmak üzere çeşitli projelerde ana programlama dili olarak kullanıldı."
    },
    {
      title: "Flask",
      text: "RESTful API mimarisiyle backend oluşturmak için kullanıldı. Türkiye Yazılım Deneme Projesi'nin çekirdek teknolojisidir."
    },
    {
      title: "React & Tailwind CSS",
      text: "Bileşen tabanlı yapılar ve modern stil sistemi kullanılarak bu portfolyo sitesi geliştirildi. Responsive, animasyonlu ve tema destekli bir arayüz sağlandı."
    },
    {
      title: "Git & GitHub",
      text: "Tüm projeler Git ile versiyonlandı, GitHub üzerinden açık kaynak olarak yayınlandı ve sürekli güncellenebilir hale getirildi."
    },
    {
      title: "HTML & CSS",
      text: "Web projelerinde temel yapıları oluşturmak için HTML ve stillendirme için CSS kullanıldı. Sayfa düzeni ve responsive tasarımlar oluşturuldu."
    },
    {
      title: "JavaScript",
      text: "React projeleri başta olmak üzere etkileşimli kullanıcı arayüzleri ve veri işleme işlevlerinde JavaScript aktif olarak kullanıldı."
    },
    {
      title: "Versiyon Kontrol",
      text: "Projelerde işbirliği ve kod takibi için Git ile versiyon kontrolü yapıldı, GitHub üzerinden yönetildi."
    },
    {
      title: "UI/UX Tasarımı",
      text: "Projelerde kullanıcı deneyimini ön planda tutarak sade, erişilebilir ve etkileyici arayüzler tasarlamaya özen gösterildi. Tailwind CSS ve Framer Motion ile desteklenen geçişler ve responsive yapılar kullanıldı."
    }
  ];

  return (
    <section
      id="skills"
      className="min-h-screen px-6 py-24 bg-gradient-to-b from-white to-zinc-100 dark:from-black dark:via-zinc-900 dark:to-black text-zinc-900 dark:text-zinc-100"
    >
      <h2 className="text-4xl font-bold text-center mb-12">Yetenekler</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto px-4">
        {skills.map(({ title, text }) => (
          <div
            key={title}
            className="relative bg-white dark:bg-zinc-900 rounded-lg border border-emerald-500/20 p-6 shadow-lg transition-all duration-300 overflow-hidden"
          >
            <h3 className="text-emerald-500 font-bold text-xl uppercase tracking-wide mb-3">
              {title}
            </h3>
            <p className="text-zinc-700 dark:text-zinc-300 text-sm whitespace-pre-line leading-relaxed">
              {text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;