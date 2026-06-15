import React from 'react';
import AntiGravityWrapper from './AntiGravityWrapper';

const Hero = () => {
  return (
    <section className="relative w-full h-screen overflow-hidden bg-[#161722] flex items-center justify-center font-sans">
      
      {/* Background Layer: Dreamy Sky & Circular Window */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
        {/* The Circular Window Frame */}
        <div className="relative w-[90vw] h-[90vw] max-w-[700px] max-h-[700px] rounded-full overflow-hidden border-[12px] border-[#3e2723] shadow-[0_0_80px_rgba(0,0,0,0.8)] flex-shrink-0">
          
          {/* Gradient Sky (Dusk/Night Ghibli vibe) */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1c4b] via-[#4a4e8a] to-[#e29587]" />
          
          {/* Moon */}
          <div className="absolute top-[12%] right-[15%] w-24 h-24 md:w-32 md:h-32 rounded-full bg-[#fffae3] shadow-[0_0_60px_#fffae3] opacity-95">
            {/* Subtle moon craters */}
            <div className="absolute top-[20%] left-[20%] w-5 h-5 md:w-6 md:h-6 rounded-full bg-[#e6dbb5] opacity-30" />
            <div className="absolute bottom-[30%] right-[25%] w-6 h-6 md:w-8 md:h-8 rounded-full bg-[#e6dbb5] opacity-20" />
          </div>
          
          {/* Stars */}
          <div className="absolute top-[20%] left-[20%] w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
          <div className="absolute top-[15%] left-[45%] w-2 h-2 bg-[#fffae3] rounded-full animate-[pulse_2s_ease-in-out_infinite_0.5s] shadow-[0_0_10px_white]" />
          <div className="absolute top-[35%] right-[40%] w-1 h-1 bg-white rounded-full animate-[pulse_3s_ease-in-out_infinite_1s]" />
          <div className="absolute top-[50%] left-[30%] w-2 h-2 bg-white rounded-full animate-[pulse_2.5s_ease-in-out_infinite] opacity-80" />
          <div className="absolute top-[25%] right-[10%] w-1.5 h-1.5 bg-white rounded-full animate-[pulse_4s_ease-in-out_infinite_0.2s] opacity-60" />
          
          {/* Subtle clouds at the bottom of the window */}
          <div className="absolute bottom-0 left-[-10%] w-[120%] h-[35%] bg-gradient-to-t from-[#e29587] to-transparent opacity-90 blur-sm" />
          <div className="absolute bottom-[-10%] right-[-5%] w-[80%] h-[40%] bg-gradient-to-t from-[#f4a261] to-transparent opacity-60 blur-md rounded-full" />
        </div>
      </div>

      {/* Midground Layer: Cozy Desk Elements */}
      <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[1000px] h-full flex items-center justify-center pointer-events-auto">
          
          {/* Floating Monitor (Left side) */}
          <div className="absolute top-[15%] md:top-[22%] left-[2%] md:left-[12%] z-20">
            <AntiGravityWrapper floatSpeed={5.5} floatIntensity={20}>
              <div className="relative w-36 md:w-56 h-32 md:h-44 bg-[#ded6c9] rounded-xl border-b-[8px] border-[#c0b6a5] shadow-[10px_20px_30px_rgba(0,0,0,0.5)] flex items-center justify-center p-2">
                <div className="w-full h-full bg-[#1b2b34] rounded shadow-inner relative overflow-hidden flex flex-col p-2 md:p-3">
                  {/* Screen Content - Green Code Lines */}
                  <div className="space-y-1.5 md:space-y-2 w-full opacity-90">
                    <div className="h-1.5 md:h-2 w-3/4 bg-[#99c794] rounded animate-pulse" />
                    <div className="h-1.5 md:h-2 w-1/2 bg-[#99c794] rounded animate-[pulse_2s_ease-in-out_infinite_0.3s]" />
                    <div className="h-1.5 md:h-2 w-5/6 bg-[#99c794] rounded animate-[pulse_1.5s_ease-in-out_infinite_0.6s]" />
                    <div className="h-1.5 md:h-2 w-2/3 bg-[#5fb3b3] rounded animate-[pulse_2.5s_ease-in-out_infinite_0.9s]" />
                    <div className="h-1.5 md:h-2 w-1/3 bg-[#99c794] rounded animate-[pulse_3s_ease-in-out_infinite_1.2s]" />
                  </div>
                  {/* Screen Glare */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[rgba(255,255,255,0.15)] via-transparent to-transparent pointer-events-none" />
                </div>
              </div>
            </AntiGravityWrapper>
          </div>

          {/* Floating Coffee Mug (Right side) */}
          <div className="absolute top-[40%] md:top-[45%] right-[5%] md:right-[15%] z-30">
            <AntiGravityWrapper floatSpeed={4} floatIntensity={12}>
              <div className="relative">
                {/* Steam animations */}
                <div className="absolute -top-10 left-3 md:-top-14 md:left-4 flex gap-1.5 md:gap-2 opacity-60">
                  <div className="w-1 md:w-1.5 h-8 md:h-10 bg-[#e0e0e0] rounded-full blur-[1px] animate-[pulse_2.5s_ease-in-out_infinite]" />
                  <div className="w-1.5 md:w-2 h-10 md:h-12 bg-[#e0e0e0] rounded-full blur-[2px] animate-[pulse_3s_ease-in-out_infinite_0.5s] -translate-y-2" />
                  <div className="w-1 md:w-1.5 h-6 md:h-8 bg-[#e0e0e0] rounded-full blur-[1px] animate-[pulse_2s_ease-in-out_infinite_1s]" />
                </div>
                {/* Mug Body */}
                <div className="w-12 h-14 md:w-16 md:h-20 bg-[#f28482] rounded-b-xl rounded-t-sm shadow-[8px_15px_20px_rgba(0,0,0,0.3)] relative border-r-4 border-b-4 border-[#c75e5b]">
                  {/* Mug Handle */}
                  <div className="absolute -right-4 md:-right-5 top-2 md:top-3 w-5 h-8 md:w-6 md:h-10 border-[4px] md:border-[5px] border-[#c75e5b] rounded-full -z-10" />
                </div>
              </div>
            </AntiGravityWrapper>
          </div>

          {/* Drifting Books (Bottom Left) */}
          <div className="absolute bottom-[25%] md:bottom-[20%] left-[10%] md:left-[28%] z-20">
            <AntiGravityWrapper floatSpeed={6.5} floatIntensity={15}>
              <div className="relative group hover:scale-105 transition-transform duration-300 cursor-pointer">
                {/* Top Book */}
                <div className="w-24 h-4 md:w-36 md:h-7 bg-[#264653] rounded-sm shadow-[5px_5px_15px_rgba(0,0,0,0.4)] transform -rotate-6 absolute bottom-[30px] md:bottom-[50px] left-2 border-l-4 border-b-2 border-[#1d3540] flex items-center px-2">
                  <div className="w-1/2 h-0.5 md:h-1 bg-[#2a9d8f] rounded-full opacity-50" />
                </div>
                {/* Middle Book */}
                <div className="w-28 h-5 md:w-40 md:h-8 bg-[#e9c46a] rounded-sm shadow-[5px_10px_15px_rgba(0,0,0,0.4)] transform rotate-3 absolute bottom-[15px] md:bottom-[25px] -left-1 border-l-4 border-b-2 border-[#c29c47] flex items-center px-2">
                  <div className="w-2/3 h-0.5 md:h-1 bg-[#f4a261] rounded-full opacity-50" />
                </div>
                {/* Bottom Book */}
                <div className="w-32 h-5 md:w-44 md:h-8 bg-[#e76f51] rounded-sm shadow-[5px_15px_20px_rgba(0,0,0,0.4)] transform -rotate-2 absolute bottom-0 border-l-4 border-b-2 border-[#b84a2f] flex items-center px-2">
                  <div className="w-full h-0.5 md:h-1 bg-[#f4a261] rounded-full opacity-50" />
                </div>
              </div>
            </AntiGravityWrapper>
          </div>

        </div>
      </div>

      {/* Foreground Layer: Typography & Navigation */}
      <div className="absolute inset-0 z-40 flex flex-col items-center justify-end md:justify-center pb-16 md:pb-0 pointer-events-none">
        <div className="text-center mt-0 md:mt-48 pointer-events-auto px-6 max-w-4xl bg-gradient-to-t from-[#161722] via-[#161722]/80 to-transparent md:bg-none pt-20 md:pt-0">
          <h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#ffe0b2] via-[#ffb7b2] to-[#e284a3] drop-shadow-[0_0_25px_rgba(255,183,178,0.5)] mb-4 md:mb-6 tracking-tight leading-tight">
            Hi, I'm Hima Kalyan Ram 👋
          </h1>
          <h2 className="text-2xl md:text-3xl text-[#e284a3] font-bold mb-4 drop-shadow-md">
            Computer Science Student | AI Engineer | Systems Programmer
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-[#e5d5e0] font-medium mb-8 md:mb-10 max-w-2xl mx-auto drop-shadow-lg leading-relaxed">
            Building impactful software while mastering AI, Operating Systems, Linux, Networking, Backend Engineering, and Performance-Oriented Development.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6">
            <AntiGravityWrapper floatSpeed={4} floatIntensity={5}>
              <a href="#projects" className="w-full sm:w-auto px-8 py-3 md:px-10 md:py-4 rounded-full bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.2)] text-white font-semibold backdrop-blur-md hover:bg-[rgba(255,255,255,0.15)] hover:border-white transition-all duration-300 shadow-[0_8px_32px_rgba(0,0,0,0.3)] hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] text-center block">
                View Projects
              </a>
            </AntiGravityWrapper>
            <AntiGravityWrapper floatSpeed={5} floatIntensity={6}>
              <a href="#resume" className="w-full sm:w-auto px-8 py-3 md:px-10 md:py-4 rounded-full bg-gradient-to-r from-[#e76f51] to-[#e284a3] text-white font-semibold hover:-translate-y-1 hover:scale-105 transition-all duration-300 shadow-[0_10px_20px_rgba(231,111,81,0.4)] hover:shadow-[0_15px_30px_rgba(231,111,81,0.6)] text-center block">
                Download Resume
              </a>
            </AntiGravityWrapper>
          </div>
        </div>
      </div>

    </section>
  );
};

export default Hero;
