import React, { useState } from 'react';
import AntiGravityWrapper from './AntiGravityWrapper';

const Navbar = () => {
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [terminalOutput, setTerminalOutput] = useState(['Welcome to HimaOS v1.0.0', 'Type a command...']);
  const [input, setInput] = useState('');

  const handleCommand = (e) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    let response = '';

    if (cmd === 'whoami') {
      response = 'Hima Kalyan Ram - Computer Science Student & Systems Programmer.';
    } else if (cmd === 'skills') {
      response = 'Loading weapons: C, Python, Go, React, FastAPI, Kafka, PyTorch...';
    } else if (cmd === 'clear') {
      setTerminalOutput([]);
      setInput('');
      return;
    } else if (cmd !== '') {
      response = `Command not found: ${cmd}`;
    }

    if (cmd) {
      setTerminalOutput((prev) => [...prev, `> ${cmd}`, response].filter(Boolean));
    }
    setInput('');
  };

  const links = ['Home', 'About', 'Skills', 'Projects', 'Systems', 'Experience', 'Contact'];

  return (
    <>
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-6xl">
        <AntiGravityWrapper floatSpeed={6} floatIntensity={5} className="w-full">
          <div className="backdrop-blur-xl bg-[#161722]/70 border border-white/10 rounded-2xl px-6 py-4 flex items-center justify-between shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
            <div className="hidden md:flex gap-6 items-center">
              {links.map(link => (
                <a key={link} href={`#${link.toLowerCase()}`} className="text-[#e5d5e0] hover:text-[#ffb7b2] transition-colors text-sm font-semibold tracking-wide drop-shadow-sm">
                  {link}
                </a>
              ))}
            </div>

            <button 
              onClick={() => setTerminalOpen(true)}
              className="px-4 py-2 bg-black/40 border border-[#99c794]/50 rounded-lg text-[#99c794] text-sm font-mono hover:bg-[#99c794]/20 transition-colors shadow-[0_0_15px_rgba(153,199,148,0.2)]"
            >
              &gt;_ Terminal
            </button>
          </div>
        </AntiGravityWrapper>
      </nav>

      {/* Terminal Overlay */}
      {terminalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <AntiGravityWrapper floatSpeed={5} floatIntensity={12} className="w-full max-w-2xl">
            <div className="bg-[#1b2b34] border border-[#3a3d50] rounded-xl overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.8)] font-mono text-sm">
              <div className="bg-[#2a2d40] px-4 py-3 flex justify-between items-center border-b border-[#3a3d50]">
                <span className="text-white/70 font-semibold tracking-wider text-xs">hima@portfolio:~</span>
                <button onClick={() => setTerminalOpen(false)} className="text-[#ff595e] hover:text-[#ffca3a] text-lg leading-none">✕</button>
              </div>
              <div className="p-6 h-72 overflow-y-auto text-[#99c794] flex flex-col gap-2">
                {terminalOutput.map((line, i) => (
                  <div key={i}>{line}</div>
                ))}
                <form onSubmit={handleCommand} className="flex gap-2 mt-2">
                  <span className="text-[#ffb7b2]">&gt;</span>
                  <input 
                    type="text" 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    className="bg-transparent border-none outline-none flex-grow text-[#fac863] placeholder-[#fac863]/30"
                    placeholder="try 'whoami'..."
                    autoFocus
                  />
                </form>
              </div>
            </div>
          </AntiGravityWrapper>
        </div>
      )}
    </>
  );
};

export default Navbar;
