import React from 'react';
import AntiGravityWrapper from './AntiGravityWrapper';

const projects = [
  {
    title: 'Fair AI Inspector',
    description: 'A fairness auditing system designed to detect and mitigate demographic biases in machine learning models.',
    tech: ['Python', 'FastAPI', 'ML Fairness'],
    color: 'from-[#6a4c93] to-[#1982c4]',
    link: '#',
  },
  {
    title: 'Real-Time Anomaly Detection',
    description: 'A streaming data infrastructure using Isolation Forest models to analyze and flag fraudulent behaviors instantaneously.',
    tech: ['Python', 'Kafka', 'Isolation Forest'],
    color: 'from-[#8ac926] to-[#1982c4]',
    link: '#',
  },
  {
    title: 'AI-Powered Code Analyzer',
    description: 'An advanced developer tool integrating LLM APIs and static analysis to map architectures and identify code bugs within massive repositories.',
    tech: ['LLM APIs', 'Static Analysis', 'React'],
    color: 'from-[#ffca3a] to-[#ff595e]',
    link: '#',
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-[#0a0b12] text-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-40 left-10 w-96 h-96 bg-[#1982c4]/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-40 right-10 w-96 h-96 bg-[#ff595e]/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#ffe0b2] to-[#e284a3] mb-6 drop-shadow-[0_0_15px_rgba(226,132,163,0.3)]">
            Featured Projects
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-[#e76f51] to-[#e284a3] mx-auto rounded-full shadow-[0_0_10px_rgba(226,132,163,0.5)]"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, idx) => (
            <div key={idx} className="flex flex-col h-full rounded-3xl backdrop-blur-md bg-white/5 border border-white/10 p-8 shadow-[0_8px_32px_rgba(0,0,0,0.3)] hover:bg-white/10 transition-colors relative group overflow-hidden">
              {/* Hover Gradient Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
              
              <h3 className="text-2xl font-bold text-white mb-4 z-10 tracking-wide drop-shadow-md">{project.title}</h3>
              <p className="text-[#e5d5e0] mb-8 flex-grow z-10 leading-relaxed">{project.description}</p>
              
              <div className="flex flex-wrap gap-3 mb-8 z-10">
                {project.tech.map((t, i) => (
                  <AntiGravityWrapper key={i} floatSpeed={3 + i} floatIntensity={5}>
                    <span className="px-4 py-1.5 text-xs font-bold bg-black/40 border border-white/15 rounded-full text-[#ffe0b2] shadow-[0_4px_12px_rgba(0,0,0,0.5)]">
                      {t}
                    </span>
                  </AntiGravityWrapper>
                ))}
              </div>

              <div className="mt-auto z-10">
                <AntiGravityWrapper floatSpeed={4} floatIntensity={8} className="inline-block">
                  <a href={project.link} className="inline-flex items-center gap-2 text-sm font-bold text-[#ffb7b2] hover:text-[#ffe0b2] transition-colors bg-white/5 px-5 py-2.5 rounded-xl border border-white/10 hover:bg-white/15">
                    Explore Project <span className="text-lg transition-transform group-hover:translate-x-1">→</span>
                  </a>
                </AntiGravityWrapper>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
