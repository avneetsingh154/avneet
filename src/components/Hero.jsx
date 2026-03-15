import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-end justify-center pb-32 relative pointer-events-none">
      {/* Allow pointer events only on the interactive overlay content so the 3D canvas behind it can be hovered/interacted if needed, though threejs billboard handles most */}
      <div className="container mx-auto px-6 text-center z-10 pointer-events-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.5 }}
          className="bg-white/40 dark:bg-black/40 backdrop-blur-md p-8 rounded-3xl border border-gray-200 dark:border-white/10 inline-block transition-colors"
        >
          <h1 className="text-5xl md:text-7xl font-black mb-2 tracking-tighter text-gray-900 dark:text-white uppercase transition-colors">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-900 to-gray-600 dark:from-brand-500 dark:to-white">Avneet Singh</span>
          </h1>
          <h2 className="text-xl md:text-2xl font-light text-gray-600 dark:text-gray-300 mb-8 tracking-widest uppercase transition-colors">
            Master Developer & AI Ronin
          </h2>
          <div className="flex flex-col md:flex-row gap-6 justify-center">
            <a href="#projects" className="px-8 py-4 bg-brand-500 hover:bg-brand-900 text-white font-bold rounded-full transition-all shadow-[0_4px_10px_rgba(220,38,38,0.2)] dark:shadow-[0_0_20px_rgba(220,38,38,0.4)] dark:hover:shadow-[0_0_40px_rgba(220,38,38,0.8)] uppercase tracking-wider text-sm">
              View Scroll
            </a>
            <a href="#contact" className="px-8 py-4 glass-panel hover:bg-gray-100 dark:hover:bg-white/10 text-brand-900 dark:text-white font-bold rounded-full transition-all uppercase tracking-wider text-sm border-gray-200 dark:border-white/20">
              Summon Me
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
