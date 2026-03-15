import { motion } from 'framer-motion';

const skills = [
  { name: "JavaScript", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
  { name: "React.js", url: "https://react.dev/" },
  { name: "Next.js", url: "https://nextjs.org/" },
  { name: "Node.js", url: "https://nodejs.org/" },
  { name: "Python", url: "https://www.python.org/" },
  { name: "Java", url: "https://www.java.com/" },
  { name: "C", url: "https://en.wikipedia.org/wiki/C_(programming_language)" },
  { name: "Rust", url: "https://www.rust-lang.org/" },
  { name: "SQL", url: "https://en.wikipedia.org/wiki/SQL" },
  { name: "Express.js", url: "https://expressjs.com/" },
  { name: "Django", url: "https://www.djangoproject.com/" },
  { name: "Flask", url: "https://flask.palletsprojects.com/" },
  { name: "Streamlit", url: "https://streamlit.io/" },
  { name: "AI Chatbots & NLP", url: "https://en.wikipedia.org/wiki/Natural_language_processing" },
  { name: "Web Development", url: "https://developer.mozilla.org/en-US/docs/Learn" }
];

export default function Skills() {
  return (
    <section id="skills" className="py-32 relative z-10 pointer-events-none min-h-screen flex items-center">
      <div className="container mx-auto px-6 pointer-events-auto h-full flex flex-col items-center">
        <motion.h2 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-black text-center mb-16 text-transparent bg-clip-text bg-gradient-to-br from-gray-900 to-gray-400 dark:from-white dark:to-gray-500 uppercase tracking-widest relative z-50 drop-shadow-[0_4px_10px_rgba(0,0,0,0.1)] dark:drop-shadow-[0_0_15px_rgba(255,255,255,0.2)] transition-all"
        >
          My Arsenal
        </motion.h2>
        
        {/* Symmetric Grid Layout: 3 Columns. Left Skills, Empty Center, Right Skills. */}
        <div className="w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4 items-center relative z-40">
          
          {/* Left Column Skills */}
          <div className="flex flex-col gap-6 items-center md:items-end w-full">
            {skills.slice(0, Math.ceil(skills.length / 2)).map((skill, index) => (
              <motion.a
                key={skill.name}
                href={skill.url}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                animate={{ y: [0, -8, 0] }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity,
                  delay: index * 0.2,
                  ease: "easeInOut"
                }}
                whileHover={{ 
                  scale: 1.15, 
                  backgroundColor: "rgba(220, 38, 38, 0.4)",
                  borderColor: "rgba(220, 38, 38, 0.8)",
                  boxShadow: "0 0 25px rgba(220, 38, 38, 0.6)",
                  transition: { duration: 0.2 }
                }}
                className="px-6 py-4 glass-panel text-gray-800 dark:text-gray-200 font-bold cursor-pointer border-gray-200 dark:border-white/10 transition-colors uppercase text-sm tracking-widest w-full max-w-[260px] text-center"
              >
                {skill.name}
              </motion.a>
            ))}
          </div>

          {/* Empty Center Column for the 3D Avatar */}
          <div className="hidden md:block w-full min-h-[500px]"></div>

          {/* Right Column Skills */}
          <div className="flex flex-col gap-6 items-center md:items-start w-full">
            {skills.slice(Math.ceil(skills.length / 2)).map((skill, index) => (
              <motion.a
                key={skill.name}
                href={skill.url}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                animate={{ y: [0, -8, 0] }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity,
                  delay: (index + 8) * 0.2,
                  ease: "easeInOut"
                }}
                whileHover={{ 
                  scale: 1.15, 
                  backgroundColor: "rgba(220, 38, 38, 0.4)",
                  borderColor: "rgba(220, 38, 38, 0.8)",
                  boxShadow: "0 0 25px rgba(220, 38, 38, 0.6)",
                  transition: { duration: 0.2 }
                }}
                className="px-6 py-4 glass-panel text-gray-800 dark:text-gray-200 font-bold cursor-pointer border-gray-200 dark:border-white/10 transition-colors uppercase text-sm tracking-widest w-full max-w-[260px] text-center"
              >
                {skill.name}
              </motion.a>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
