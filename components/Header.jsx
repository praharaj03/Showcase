"use client";

export default function Header() {
  return (
    <header className="fixed top-0 w-full backdrop-blur-md bg-black/40 border-b border-white/10 z-40">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        <a href="https://praharajdev.vercel.app/" target="_blank" className="text-white font-bold text-xl hover:text-gray-300 transition">
          Abhisek.dev
        </a>

        <nav className="hidden md:flex gap-8 text-gray-300">
          <a href="#projects" className="hover:text-white transition">
            Projects
          </a>
          <a href="#contact" className="hover:text-white transition">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}