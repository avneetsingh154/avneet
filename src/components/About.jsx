import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-32 relative z-10">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="glass-panel p-10 md:p-16 relative overflow-hidden"
        >
          {/* Decorative background blur */}
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-brand-100 dark:bg-brand-500 rounded-full mix-blend-multiply filter blur-[128px] opacity-40 dark:opacity-20 transition-colors"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-brand-500 dark:bg-brand-900 rounded-full mix-blend-multiply filter blur-[128px] opacity-40 dark:opacity-20 transition-colors"></div>
          
          <h2 className="text-4xl md:text-5xl font-black mb-8 text-gray-900 dark:text-white uppercase tracking-wider relative inline-block transition-colors">
            The Path
            <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-brand-500 rounded-full"></span>
          </h2>
          <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 leading-relaxed font-light mt-6 transition-colors">
            I am a coding enthusiast mastering the arts of development, NLP, and multipurpose websites using React, Streamlit, and JavaScript. My journey is accompanied by hardcore backend development and automated AI models. I am excited to apply my disciplined skills and code-craft to contribute to new projects and make valuable, sharp contributions.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
