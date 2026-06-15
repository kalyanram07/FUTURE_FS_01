import React from 'react';
import AntiGravityWrapper from './AntiGravityWrapper';

const About = () => {
  return (
    <section id="about" className="py-24 bg-[#11131c] text-white relative flex justify-center items-center overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 relative z-10 w-full">
        <div className="mb-20 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#ffe0b2] to-[#ffb7b2] mb-6 drop-shadow-[0_0_15px_rgba(255,183,178,0.3)]">
            About Me & Education
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-[#e76f51] to-[#e284a3] mx-auto rounded-full mb-8 shadow-[0_0_10px_rgba(226,132,163,0.5)]"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-stretch">
          
          {/* Narrative Panel */}
          <AntiGravityWrapper floatSpeed={6} floatIntensity={12} className="h-full">
            <div className="p-8 md:p-10 rounded-3xl backdrop-blur-md bg-white/5 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] h-full flex flex-col justify-center">
              <h3 className="text-2xl font-bold text-[#e284a3] mb-6 drop-shadow-sm">The Narrative</h3>
              <p className="text-lg text-[#e5d5e0] leading-relaxed mb-6">
                My computer science study at <strong className="text-[#ffe0b2]">Andhra University</strong> has instilled in me a deep appreciation for both the theoretical foundations of computing and the practical magic of modern software engineering.
              </p>
              <p className="text-lg text-[#e5d5e0] leading-relaxed mb-6">
                My engineering philosophy is simple: <strong className="text-[#ffb7b2]">Build systems that are robust at their core, and beautiful on their surface.</strong> I believe that mastering the lowest levels of computation—like memory management and concurrency—unlocks the true potential of high-level AI applications.
              </p>
              <p className="text-lg text-[#e5d5e0] leading-relaxed">
                My long-term mission is to architect intelligent, scalable infrastructures that seamlessly bridge the gap between heavy machine learning models and fluid, human-centric user experiences.
              </p>
            </div>
          </AntiGravityWrapper>

          {/* Education Metrics Panel */}
          <AntiGravityWrapper floatSpeed={5} floatIntensity={10} className="h-full">
            <div className="p-8 md:p-10 rounded-3xl backdrop-blur-md bg-white/5 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] h-full flex flex-col justify-between relative overflow-hidden">
              
              <div className="z-10">
                <h3 className="text-2xl font-bold text-[#ffca3a] mb-8 drop-shadow-sm">Academic Metrics</h3>
                
                <div className="space-y-6">
                  <div className="flex items-center gap-4 p-4 rounded-2xl bg-black/30 border border-white/5">
                    <div className="w-12 h-12 rounded-full bg-[#1982c4]/20 flex items-center justify-center text-2xl">🏛️</div>
                    <div>
                      <div className="text-sm text-gray-400 font-bold uppercase tracking-wider">University</div>
                      <div className="text-xl font-bold text-white drop-shadow-sm">Andhra University</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 rounded-2xl bg-black/30 border border-white/5">
                    <div className="w-12 h-12 rounded-full bg-[#8ac926]/20 flex items-center justify-center text-2xl">🎓</div>
                    <div>
                      <div className="text-sm text-gray-400 font-bold uppercase tracking-wider">Degree</div>
                      <div className="text-xl font-bold text-white drop-shadow-sm">B.Tech Computer Science</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 rounded-2xl bg-black/30 border border-white/5">
                    <div className="w-12 h-12 rounded-full bg-[#ff595e]/20 flex items-center justify-center text-2xl">⏳</div>
                    <div>
                      <div className="text-sm text-gray-400 font-bold uppercase tracking-wider">Timeline</div>
                      <div className="text-xl font-bold text-white drop-shadow-sm">3rd Year</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Status Marquee */}
              <div className="mt-10 overflow-hidden w-full relative h-14 flex items-center rounded-xl bg-black/50 border border-white/10">
                <div className="absolute whitespace-nowrap animate-[marquee_20s_linear_infinite] flex gap-12 items-center">
                  <span className="text-[#99c794] font-mono font-bold tracking-widest text-sm flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#99c794] animate-pulse"></span> CURRENTLY BUILDING: TCP CHAT SERVER
                  </span>
                  <span className="text-[#fac863] font-mono font-bold tracking-widest text-sm flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#fac863] animate-pulse"></span> CURRENTLY STUDYING: DISTRIBUTED SYSTEMS
                  </span>
                  <span className="text-[#ffb7b2] font-mono font-bold tracking-widest text-sm flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#ffb7b2] animate-pulse"></span> CURRENTLY OPTIMIZING: LOCAL RAG
                  </span>
                </div>
                {/* Embedded Keyframes for Marquee */}
                <style>
                  {`
                    @keyframes marquee {
                      0% { transform: translateX(100%); }
                      100% { transform: translateX(-100%); }
                    }
                  `}
                </style>
              </div>

            </div>
          </AntiGravityWrapper>

        </div>
      </div>
      
      {/* Background soft lighting */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#2a1b3d]/30 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#1a2c4b]/30 rounded-full blur-[100px] pointer-events-none"></div>
    </section>
  );
};

export default About;
