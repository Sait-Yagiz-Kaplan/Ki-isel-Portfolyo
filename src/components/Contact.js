import React from "react";

const Contact = () => {
  return (
    <section id="contact" className="min-h-screen px-6 py-20 text-center bg-white text-zinc-900 dark:bg-black dark:text-white">
      <h2 className="text-4xl font-bold mb-8">İletişim</h2>
      <form className="max-w-md mx-auto flex flex-col gap-4 text-black dark:text-white">
        <input type="text" placeholder="Ad Soyad" className="p-2 rounded bg-zinc-100 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-600" />
        <input type="email" placeholder="E-posta" className="p-2 rounded bg-zinc-100 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-600" />
        <textarea placeholder="Mesaj" rows="5" className="p-2 rounded bg-zinc-100 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-600"></textarea>
        <button type="submit" className="bg-zinc-200 dark:bg-zinc-800 text-black dark:text-white py-2 rounded hover:bg-zinc-300 dark:hover:bg-zinc-700 transition">Gönder</button>
      </form>

      <div className="mt-8 text-zinc-600 dark:text-zinc-400">
        <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="mr-4 hover:text-emerald-400">X</a>
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="mr-4 hover:text-emerald-400">Instagram</a>
        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="mr-4 hover:text-emerald-400">Facebook</a>
        <a href="https://github.com/Sait-Yagiz-Kaplan" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400">GitHub</a>
      </div>
    </section>
  );
};

export default Contact;