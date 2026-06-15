import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import SystemsDashboard from './components/SystemsDashboard';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-[#0a0b12] min-h-screen text-slate-100 font-sans selection:bg-[#ffb7b2] selection:text-[#11131c]">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <SystemsDashboard />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;