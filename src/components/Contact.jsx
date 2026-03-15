import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Github } from 'lucide-react';

const contactInfo = [
  { icon: Phone, text: "8728893514", href: "tel:+918728893514" },
  { icon: Mail, text: "avn0singh@gmail.com", href: "mailto:avn0singh@gmail.com" },
  { icon: MapPin, text: "V.P.O-Bhanam, Teh-Nangal, Dist-Ropar(Punjab)", href: "#" },
  { icon: Github, text: "github.com/avneetsingh154", href: "https://github.com/avneetsingh154" }
];

export default function Contact() {
  return (
    <section id="contact" className="py-32 relative z-10 min-h-[80vh] flex items-center">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass-panel p-10 md:p-16 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500 rounded-full mix-blend-multiply filter blur-[100px] opacity-10 dark:opacity-20 transition-opacity"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-gray-300 dark:bg-black rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] opacity-30 dark:opacity-50 transition-all"></div>

          <h2 className="text-4xl md:text-6xl font-black mb-12 text-gray-900 dark:text-white uppercase tracking-wider transition-colors">Summon Me</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
            {contactInfo.map((info, index) => (
              <motion.a
                key={index}
                href={info.href}
                target={info.href.startsWith('http') ? '_blank' : '_self'}
                rel="noreferrer"
                whileHover={{ scale: 1.05, x: 10 }}
                className="flex items-center gap-6 p-6 rounded-2xl bg-white/50 dark:bg-black/40 hover:bg-gray-50 dark:hover:bg-black/60 border border-gray-200 dark:border-white/5 hover:border-brand-500/30 dark:hover:border-brand-500/30 transition-all group shadow-sm dark:shadow-[0_4px_20px_rgba(0,0,0,0.5)]"
              >
                <div className="w-14 h-14 rounded-full bg-brand-100 dark:bg-brand-900/30 flex items-center justify-center text-brand-500 group-hover:bg-brand-500 group-hover:text-white transition-colors border border-brand-500/20 group-hover:border-transparent">
                  <info.icon size={24} />
                </div>
                <span className="text-lg text-gray-700 dark:text-gray-300 group-hover:text-brand-900 dark:group-hover:text-white transition-colors break-words font-medium">
                  {info.text}
                </span>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
