import { motion } from 'framer-motion';
import { profile } from '../../data/profile';
import { SectionTitle } from '../ui/SectionTitle';
import { TechPill } from '../ui/TechPill';

export function About() {
  return (
    <section id="about" className="py-12 md:py-16 relative">
      <div className="container mx-auto px-6 md:px-12">
        <SectionTitle title="About Me" subtitle="01. Introduction" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative rounded-xl border border-white/10 bg-black/20 backdrop-blur-md shadow-xl p-8 md:p-10 text-gray-300 font-sans text-lg leading-relaxed space-y-6 z-20"
          >
            <p>
              I am an AI Engineer and Software Developer focused on building intelligent, scalable, and production-ready software systems that transform complex data into practical business solutions. Currently pursuing a Bachelor of Technology in Computer Science & Business Systems at {profile.education.university}, I combine strong software engineering principles with modern Artificial Intelligence to develop applications that are reliable, efficient, and built for real-world use.
            </p>
            <p>
              My primary expertise lies in designing and developing Retrieval-Augmented Generation (RAG) systems, Large Language Model (LLM) applications, AI agents, backend APIs, and intelligent automation platforms. I enjoy solving engineering challenges that require a combination of backend architecture, semantic search, machine learning, and user-focused product development.
            </p>
            <p>
              Over the course of my internships and personal projects, I have built enterprise-grade AI solutions including automotive document intelligence systems, multi-agent AI workflows, intelligent information retrieval platforms, AI-powered fraud detection applications, and computer vision solutions. These projects have strengthened my understanding of scalable system design, API development, vector databases, prompt engineering, workflow orchestration, and deploying AI-powered applications from concept to production.
            </p>
            <p>
              Beyond writing code, I enjoy understanding business problems and engineering solutions that deliver measurable value. I believe that successful AI products are not defined solely by advanced models but by thoughtful system architecture, reliability, scalability, and an exceptional user experience.
            </p>
            <p>
              As I begin my professional career, my goal is to contribute to engineering teams building next-generation AI products, enterprise automation platforms, and intelligent software systems. I am committed to continuous learning, solving challenging technical problems, and delivering solutions that create meaningful impact through technology.
            </p>

          </motion.div>

          <div className="flex flex-col gap-6 lg:sticky lg:top-32 h-fit z-20">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative rounded-xl overflow-hidden border border-neonCyan/20 bg-black/20 backdrop-blur-md shadow-[0_0_30px_rgba(6,182,212,0.1)] p-8 md:p-10"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neonCyan via-blue-500 to-purple-600"></div>

              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-neonCyan/10 flex items-center justify-center text-neonCyan">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>
                  </div>
                  <h3 className="text-white font-bold tracking-widest uppercase text-sm">Education</h3>
                </div>
                <div className="text-neonCyan font-mono text-xs px-3 py-1 bg-neonCyan/10 rounded-full border border-neonCyan/20 whitespace-nowrap">
                  Final Year (Class of {profile.education.graduationYear})
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-white mb-2 leading-tight">
                    {profile.education.degree}
                  </h2>
                  <p className="text-gray-400 font-mono text-sm leading-relaxed">
                    {profile.education.university}
                  </p>
                </div>

                <div className="bg-white/5 rounded-lg p-5 border border-white/10 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-r from-neonCyan/0 via-neonCyan/5 to-neonCyan/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>

                  <div className="flex justify-between items-end mb-3">
                    <span className="text-gray-400 font-mono uppercase tracking-widest text-xs">Current CGPA</span>
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-bold text-neonCyan">{profile.education.cgpa.split(' ')[0]}</span>
                      <span className="text-gray-500 font-mono text-sm">/ 10</span>
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div className="w-full h-1.5 bg-black rounded-full overflow-hidden border border-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: '81.2%' }}
                      transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-neonCyan to-blue-500"
                    ></motion.div>
                  </div>
                </div>
              </div>

              {/* Decorative grids */}
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSJub25lIi8+CjxjaXJjbGUgY3g9IjQiIGN5PSI0IiByPSIwLjUiIGZpbGw9InJnYmEoNiwgMTgyLCAyMTIsIDAuMykiLz4KPC9zdmc+')] opacity-50 pointer-events-none"></div>
            </motion.div>

            {/* NEW TECH STACK CARD */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="relative rounded-xl overflow-hidden border border-white/10 bg-black/60 backdrop-blur-xl shadow-2xl p-8 md:p-10"
            >
              {/* Subtle inner glow */}
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-neonCyan/5 to-transparent pointer-events-none"></div>

              <div className="flex items-center gap-3 mb-8 relative z-10">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 16 4-4-4-4" /><path d="m6 8-4 4 4 4" /><path d="m14.5 4-5 16" /></svg>
                </div>
                <h3 className="text-white font-bold tracking-widest uppercase text-sm drop-shadow-md">Core Tech Stack</h3>
              </div>

              <div className="space-y-8 relative z-10">
                {Object.entries(profile.skills).map(([category, skills]) => (
                  <div key={category}>
                    <div className="flex items-center gap-4 mb-4">
                      <h4 className="text-sm font-bold font-sans text-white uppercase tracking-widest drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">{category}</h4>
                      <div className="flex-grow h-[1px] bg-gradient-to-r from-white/20 to-transparent"></div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {skills.map(skill => <TechPill key={skill} tech={skill} />)}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
