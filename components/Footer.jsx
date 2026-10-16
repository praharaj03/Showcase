export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-transparent py-10 text-center text-gray-500">
      <p>© 2026 Abhisek Praharaj. All rights reserved.</p>

      <div className="flex justify-center gap-6 mt-4">
        <a href="https://github.com/praharaj03" className="hover:text-white">
          GitHub
        </a>
        <a href="https://linkedin.com/in/praharajabhisek" className="hover:text-white">
          LinkedIn
        </a>
      </div>
    </footer>
  );
}