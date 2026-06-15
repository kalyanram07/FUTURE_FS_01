import React from 'react';
import ContactForm from './ContactForm';
import AntiGravityWrapper from './AntiGravityWrapper';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-[#11131c] relative flex items-center justify-center min-h-[80vh] overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-t from-[#2a1b3d]/40 to-transparent rounded-full blur-[80px]"></div>
      </div>

      <div className="max-w-5xl mx-auto px-6 relative z-10 w-full flex flex-col items-center">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#ffe0b2] to-[#e284a3] mb-6 drop-shadow-[0_0_15px_rgba(255,183,178,0.3)]">
            Let's Connect
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-[#e76f51] to-[#e284a3] mx-auto rounded-full mb-8 shadow-[0_0_10px_rgba(226,132,163,0.5)]"></div>
          <p className="text-[#e5d5e0] text-lg max-w-xl mx-auto leading-relaxed drop-shadow-md">
            Whether you have a question about a project, want to discuss machine learning, or just say hi, feel free to drop a message into the cosmos.
          </p>
        </div>

        <div className="w-full flex flex-col md:flex-row gap-10 items-stretch justify-center">
          
          <AntiGravityWrapper floatSpeed={6} floatIntensity={8} className="w-full md:w-1/3">
            <div className="p-8 rounded-3xl backdrop-blur-md bg-white/5 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.3)] text-center h-full flex flex-col justify-center items-center">
              <div className="text-4xl mb-4 drop-shadow-[0_0_10px_rgba(255,183,178,0.5)]">📍</div>
              <h3 className="text-xl font-bold text-[#e284a3] mb-2">Location Details</h3>
              <p className="text-[#e5d5e0] font-medium font-mono text-sm leading-loose">
                Andhra Pradesh, India <br/>
                <span className="text-[#99c794]">[ 15.9129° N, 79.7400° E ]</span>
              </p>
            </div>
          </AntiGravityWrapper>

          <AntiGravityWrapper floatSpeed={5} floatIntensity={6} className="w-full md:w-2/3 max-w-xl">
            <ContactForm />
          </AntiGravityWrapper>

        </div>
      </div>
    </section>
  );
};

export default Contact;
