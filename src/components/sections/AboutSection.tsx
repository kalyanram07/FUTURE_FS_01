import React from 'react';
import AnimatedText from '../ui/AnimatedText';
import FadeIn from '../ui/FadeIn';

export default function AboutSection() {
  return (
    <section id="about" className="relative flex min-h-screen flex-col items-center justify-center px-5 py-20 sm:px-8 md:px-10">
      
      <FadeIn delay={0.1} className="absolute left-[10%] top-[10%] w-16 opacity-50 sm:w-24 md:w-32 lg:w-40 pointer-events-none">
        <div className="aspect-square rounded-full bg-gradient-to-br from-[#646973] to-[#BBCCD7] blur-3xl mix-blend-screen" />
      </FadeIn>
      <FadeIn delay={0.3} className="absolute right-[15%] top-[20%] w-20 opacity-40 sm:w-28 md:w-36 lg:w-48 pointer-events-none">
        <div className="aspect-square rounded-full bg-gradient-to-tr from-[#646973] to-[#BBCCD7] blur-3xl mix-blend-screen" />
      </FadeIn>
      <FadeIn delay={0.5} className="absolute bottom-[15%] left-[20%] w-16 opacity-60 sm:w-24 md:w-32 lg:w-40 pointer-events-none">
        <div className="aspect-square rounded-full bg-gradient-to-bl from-[#646973] to-[#BBCCD7] blur-3xl mix-blend-screen" />
      </FadeIn>
      <FadeIn delay={0.7} className="absolute bottom-[20%] right-[10%] w-24 opacity-50 sm:w-32 md:w-40 lg:w-48 pointer-events-none">
        <div className="aspect-square rounded-full bg-gradient-to-tl from-[#646973] to-[#BBCCD7] blur-3xl mix-blend-screen" />
      </FadeIn>

      <div className="z-10 flex w-full max-w-7xl flex-col items-center gap-12 sm:gap-16 md:gap-20">
        <FadeIn>
          <h2 className="hero-heading text-center text-[clamp(3rem,12vw,160px)] font-black uppercase leading-none tracking-tight">
            About me
          </h2>
        </FadeIn>
        
        <div className="max-w-5xl text-center">
          <AnimatedText 
            text="With a passion for combining bleeding-edge design with interactive technology, i focus on bringing dimensional concepts to life. Whether building tailored web design interfaces or complex digital visuals, i work to build something incredible. Let's make your brand unforgettable!"
            className="justify-center text-center text-[clamp(1.2rem,4vw,3.5rem)] font-light uppercase leading-tight tracking-wide text-[#D7E2EA]"
          />
        </div>
      </div>
    </section>
  );
}
