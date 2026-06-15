import React from 'react';
import AntiGravityWrapper from './AntiGravityWrapper';

const Experience = () => {
  return (
    <section id="experience" className="py-24 bg-[#11131c] relative flex flex-col items-center overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 relative z-10 w-full">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#ffe0b2] to-[#ffb7b2] mb-6 drop-shadow-[0_0_15px_rgba(255,183,178,0.2)]">
            [ Experience ]
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-[#e76f51] to-[#e284a3] mx-auto rounded-full"></div>
        </div>

        <div className="space-y-10">
          {[1, 2].map((slot) => (
            <AntiGravityWrapper key={slot} floatSpeed={5 + slot * 0.5} floatIntensity={12} className="w-full">
              <div className="p-8 md:p-10 rounded-3xl backdrop-blur-md bg-white/5 border-2 border-white/10 border-dashed shadow-[0_8px_32px_rgba(0,0,0,0.2)] hover:border-[#ffb7b2]/50 transition-colors">
                <div className="flex flex-col md:flex-row justify-between mb-6">
                  <div>
                    <div className="w-48 md:w-64 h-8 bg-white/10 rounded-lg animate-[pulse_2s_ease-in-out_infinite] mb-3"></div>
                    <div className="w-32 h-5 bg-white/5 rounded-md animate-[pulse_2s_ease-in-out_infinite_0.5s]"></div>
                  </div>
                  <div className="w-24 h-5 bg-white/5 rounded-md animate-[pulse_2s_ease-in-out_infinite_1s] mt-4 md:mt-0"></div>
                </div>
                <div className="space-y-4 mt-8">
                  <div className="w-full h-3 bg-white/5 rounded-full animate-[pulse_2s_ease-in-out_infinite_0.2s]"></div>
                  <div className="w-5/6 h-3 bg-white/5 rounded-full animate-[pulse_2s_ease-in-out_infinite_0.4s]"></div>
                  <div className="w-4/6 h-3 bg-white/5 rounded-full animate-[pulse_2s_ease-in-out_infinite_0.6s]"></div>
                </div>
              </div>
            </AntiGravityWrapper>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
