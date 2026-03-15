import { motion } from 'framer-motion';

const projects = [
  {
    title: "Multilingual Voice Assistant",
    category: "MAJOR FEAT",
    description: "A voice-activated assistant trained on ISRO Bhuvan Data using RASA and Selenium.",
    color: "from-brand-500 to-red-900"
  },
  {
    title: "Automatic Drug Dispenser",
    category: "MINOR FEAT",
    description: "An IoT project designed to automatically dispense drugs based on a schedule.",
    color: "from-gray-400 to-gray-700"
  },
  {
    title: "Multipurpose Web Apps",
    category: "WEB MASTERY",
    description: "Various complex websites built with React, Javascript, Streamlit, Django, and Flask, deployed on Vercel.",
    color: "from-red-600 to-black"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-32 relative z-10">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-6xl font-black text-center mb-20 text-gray-900 dark:text-white uppercase tracking-widest relative inline-block left-1/2 -translate-x-1/2 transition-colors">
          Feats of Glory
          <span className="absolute -bottom-4 left-1/4 w-1/2 h-1 bg-brand-500 rounded-full"></span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto mt-12">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -10, rotateY: 5 }}
              className="glass-panel p-8 group relative overflow-hidden flex flex-col h-full transform-gpu border-t-4 border-t-brand-500 bg-white/40 dark:bg-black/40 hover:bg-white/60 dark:hover:bg-black/60 transition-colors"
            >
              <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${project.color}`}></div>
              <div className="text-xs font-black tracking-[0.2em] text-gray-500 dark:text-gray-400 mb-4">{project.category}</div>
              <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-4 group-hover:text-brand-500 dark:group-hover:text-brand-500 transition-colors tracking-wide">{project.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed flex-grow font-light">{project.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
