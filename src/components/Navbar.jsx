import { Moon, Sun } from 'lucide-react';

export default function Navbar({ isDark, toggleTheme }) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 glass-panel m-4">
      <div className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-brand-500 dark:from-white dark:to-brand-500 uppercase tracking-widest transition-all">
        Avneet<span className="text-brand-500">.</span>
      </div>
      <div className="flex items-center gap-4">
        <ul className="hidden md:flex gap-8 text-sm font-bold tracking-widest uppercase items-center">
          <li><a href="#about" className="hover:text-brand-500 transition-colors">The Path</a></li>
          <li><a href="#skills" className="hover:text-brand-500 transition-colors">Arsenal</a></li>
          <li><a href="#projects" className="hover:text-brand-500 transition-colors">Feats</a></li>
          <li><a href="#contact" className="hover:text-brand-500 transition-colors">Summon</a></li>
        </ul>
        <button 
          onClick={toggleTheme}
          className="p-2 rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition-colors flex items-center justify-center text-gray-800 dark:text-gray-200"
          aria-label="Toggle Theme"
        >
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </div>
    </nav>
  );
}
