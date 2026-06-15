import React from 'react';
import AntiGravityWrapper from './AntiGravityWrapper';

const skillCategories = [
  {
    title: 'Languages',
    skills: ['C', 'C++', 'Python', 'Java', 'JavaScript', 'Go', 'SQL'],
  },
  {
    title: 'AI / ML',
    skills: ['PyTorch', 'TensorFlow', 'Transformers', 'LangChain', 'RAG', 'LLMs', 'Isolation Forest'],
  },
  {
    title: 'Backend & Infrastructure',
    skills: ['FastAPI', 'Kafka', 'Flask', 'Node.js', 'Express'],
  },
  {
    title: 'Frontend & Tools',
    skills: ['React', 'HTML', 'CSS', 'Tailwind CSS', 'TypeScript', 'Docker', 'Git', 'GitHub', 'Linux', 'Bash'],
  },
  {
    title: 'Systems & Networking',
    skills: ['Memory Management', 'Multithreading', 'Concurrency', 'Process Scheduling', 'TCP/IP', 'Sockets'],
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 bg-[#11131c] relative flex flex-col items-center overflow-hidden">
      <div className="absolute top-40 left-0 w-[500px] h-[500px] bg-[#1982c4]/10 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="max-w-6xl mx-auto px-6 relative z-10 w-full">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#ffe0b2] to-[#e284a3] mb-6 drop-shadow-lg">
            Technical Stack
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-[#e76f51] to-[#e284a3] mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((cat, i) => (
            <AntiGravityWrapper key={i} floatSpeed={4 + i * 0.5} floatIntensity={10 + i * 2} className={i === 4 ? "md:col-span-2" : ""}>
              <div className="p-8 md:p-10 rounded-3xl backdrop-blur-md bg-white/5 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.3)] h-full">
                <h3 className="text-2xl font-bold text-[#e284a3] mb-8 drop-shadow-md">{cat.title}</h3>
                <div className="flex flex-wrap gap-4">
                  {cat.skills.map((skill, j) => (
                    <AntiGravityWrapper key={j} floatSpeed={3 + (j % 4)} floatIntensity={5 + (j % 3)}>
                      <span className="px-5 py-2.5 bg-black/40 border border-white/15 rounded-xl text-[#e5d5e0] text-sm font-bold shadow-lg hover:bg-white/15 hover:text-white transition-all cursor-default">
                        {skill}
                      </span>
                    </AntiGravityWrapper>
                  ))}
                </div>
              </div>
            </AntiGravityWrapper>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
