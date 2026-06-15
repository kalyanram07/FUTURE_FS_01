import React from 'react';
import AntiGravityWrapper from './AntiGravityWrapper';

const SystemsDashboard = () => {
  return (
    <section id="systems" className="py-24 bg-[#0a0b12] relative overflow-hidden">
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-[#ffca3a]/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10 w-full">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#ffe0b2] to-[#ffb7b2] mb-6 drop-shadow-lg">
            Experiments & Systems
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-[#e76f51] to-[#e284a3] mx-auto rounded-full shadow-[0_0_10px_rgba(226,132,163,0.5)]"></div>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          
          {/* Engineering Hub */}
          <div className="lg:col-span-1 flex flex-col gap-6">
            <h3 className="text-2xl font-bold text-white mb-2 ml-2 drop-shadow-md">Engineering Hub</h3>
            {['Local RAG', 'Voice Agent', 'Custom Shell in C', 'Memory Allocator', 'TCP Chat Server'].map((item, i) => (
              <AntiGravityWrapper key={item} floatSpeed={4 + i * 0.5} floatIntensity={8}>
                <div className="p-5 rounded-2xl backdrop-blur-md bg-white/5 border border-white/10 flex items-center justify-between group hover:bg-white/10 transition-colors cursor-pointer shadow-lg hover:shadow-[0_0_15px_rgba(255,255,255,0.1)]">
                  <span className="font-semibold text-[#e5d5e0] group-hover:text-[#ffe0b2] transition-colors">{item}</span>
                  <span className="text-[#e284a3] font-bold group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </AntiGravityWrapper>
            ))}
          </div>

          {/* DSA Journey & Timeline */}
          <div className="lg:col-span-2 flex flex-col gap-10">
            
            <AntiGravityWrapper floatSpeed={6} floatIntensity={10} className="w-full">
              <div className="p-8 rounded-3xl backdrop-blur-md bg-white/5 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.3)] h-full">
                <h3 className="text-2xl font-bold text-white mb-6 drop-shadow-md">DSA Journey</h3>
                <div className="grid grid-cols-3 gap-4 mb-8">
                  <div className="text-center p-4 bg-black/40 rounded-xl border border-[#99c794]/20 shadow-inner">
                    <div className="text-[#99c794] text-3xl font-bold mb-1 drop-shadow-[0_0_5px_rgba(153,199,148,0.5)]">150+</div>
                    <div className="text-sm text-gray-400 font-semibold uppercase tracking-wider">Easy</div>
                  </div>
                  <div className="text-center p-4 bg-black/40 rounded-xl border border-[#fac863]/20 shadow-inner">
                    <div className="text-[#fac863] text-3xl font-bold mb-1 drop-shadow-[0_0_5px_rgba(250,200,99,0.5)]">200+</div>
                    <div className="text-sm text-gray-400 font-semibold uppercase tracking-wider">Medium</div>
                  </div>
                  <div className="text-center p-4 bg-black/40 rounded-xl border border-[#ff595e]/20 shadow-inner">
                    <div className="text-[#ff595e] text-3xl font-bold mb-1 drop-shadow-[0_0_5px_rgba(255,89,94,0.5)]">45+</div>
                    <div className="text-sm text-gray-400 font-semibold uppercase tracking-wider">Hard</div>
                  </div>
                </div>
                
                <div className="mb-8 bg-black/20 p-5 rounded-2xl border border-white/5">
                  <div className="flex justify-between text-sm text-gray-400 font-mono mb-3">
                    <span className="font-bold text-[#e5d5e0]">Overall Progress</span>
                    <span className="text-[#ffb7b2]">78%</span>
                  </div>
                  <div className="text-[#ffb7b2] font-mono tracking-widest text-lg md:text-xl overflow-hidden whitespace-nowrap drop-shadow-[0_0_8px_rgba(255,183,178,0.6)]">
                    █████████████████░░░░░
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  {['Arrays', 'Hash Maps', 'Trees', 'Graphs', 'Dynamic Programming'].map(topic => (
                    <span key={topic} className="px-4 py-1.5 bg-[#1b2b34] text-[#5fb3b3] text-xs font-bold rounded-lg border border-[#5fb3b3]/30 shadow-md">
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            </AntiGravityWrapper>

            <AntiGravityWrapper floatSpeed={5} floatIntensity={12} className="w-full">
              <div className="p-8 rounded-3xl backdrop-blur-md bg-white/5 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.3)] h-full">
                <h3 className="text-2xl font-bold text-white mb-8 drop-shadow-md">Learning & Blogs</h3>
                <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-[#e284a3]/30 before:to-transparent">
                  
                  <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border border-[#ffb7b2]/50 bg-[#0a0b12] text-[#ffb7b2] shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_15px_rgba(255,183,178,0.5)] z-10">
                      💡
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-5 rounded-2xl border border-white/10 bg-black/40 shadow-lg hover:bg-black/60 transition-colors cursor-pointer">
                      <div className="mb-1 text-[#e284a3] font-bold text-xs uppercase tracking-widest">Blog Post</div>
                      <h4 className="text-lg font-bold text-white drop-shadow-sm">Building a Shell in C</h4>
                    </div>
                  </div>

                  <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border border-[#ffca3a]/50 bg-[#0a0b12] text-[#ffca3a] shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_15px_rgba(255,202,58,0.5)] z-10">
                      🧠
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-5 rounded-2xl border border-white/10 bg-black/40 shadow-lg hover:bg-black/60 transition-colors cursor-pointer">
                      <div className="mb-1 text-[#e284a3] font-bold text-xs uppercase tracking-widest">Deep Dive</div>
                      <h4 className="text-lg font-bold text-white drop-shadow-sm">Understanding Virtual Memory</h4>
                    </div>
                  </div>

                </div>
              </div>
            </AntiGravityWrapper>

          </div>
        </div>
      </div>
    </section>
  );
};

export default SystemsDashboard;
