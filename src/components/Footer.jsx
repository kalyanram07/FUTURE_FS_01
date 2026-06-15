import React from 'react';
import AntiGravityWrapper from './AntiGravityWrapper';

const Footer = () => {
  return (
    <footer className="bg-[#0a0b12] py-12 border-t border-white/10 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
        
        <div className="text-center md:text-left">
          <h3 className="text-xl md:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#ffe0b2] to-[#ffb7b2] tracking-wide">
            Hima Kalyan Ram
          </h3>
          <p className="text-[#8c8d9e] text-sm mt-3 font-medium">
            Built with ❤️ by Hima Kalyan Ram | React • TypeScript • Tailwind CSS <br/> © {new Date().getFullYear()} All Rights Reserved.
          </p>
        </div>

        <div className="flex gap-8">
          <AntiGravityWrapper floatSpeed={4} floatIntensity={5}>
            <a href="https://github.com/kalyanram07" target="_blank" rel="noreferrer" className="text-[#e5d5e0] hover:text-[#ffb7b2] transition-colors text-lg font-semibold drop-shadow-md">
              GitHub
            </a>
          </AntiGravityWrapper>
          <AntiGravityWrapper floatSpeed={5} floatIntensity={5}>
            <a href="https://www.linkedin.com/in/hima-kalyan-ram-kandana-230231380/" target="_blank" rel="noreferrer" className="text-[#e5d5e0] hover:text-[#ffe0b2] transition-colors text-lg font-semibold drop-shadow-md">
              LinkedIn
            </a>
          </AntiGravityWrapper>
        </div>
      </div>

      {/* Decorative subtle glow line at the bottom */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#e284a3]/30 to-transparent"></div>
    </footer>
  );
};

export default Footer;
