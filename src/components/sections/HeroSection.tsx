import React from 'react';
import { motion } from 'framer-motion';
import Magnet from '../ui/Magnet';
import ContactButton from '../ui/ContactButton';
import FadeIn from '../ui/FadeIn';

export default function HeroSection() {
  const links = ['About', 'Price', 'Projects', 'Contact'];

  return (
    <section className="relative flex h-screen flex-col overflow-x-clip px-6 md:px-10">
      <FadeIn delay={0} y={-20} duration={0.6}>
        <nav className="flex items-center justify-between pt-6 md:pt-8">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-sm font-medium uppercase tracking-wider text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70 md:text-lg lg:text-[1.4rem]"
            >
              {link}
            </a>
          ))}
        </nav>
      </FadeIn>

      <div className="flex flex-1 flex-col justify-center">
        <div className="overflow-hidden">
          <FadeIn delay={0.15} y={40} duration={0.8}>
            <h1 className="hero-heading mt-6 w-full whitespace-nowrap text-[14vw] font-black uppercase leading-none tracking-tight sm:mt-4 sm:text-[15vw] md:-mt-5 md:text-[16vw] lg:text-[17.5vw]">
              Hi, i&apos;m RAM
            </h1>
          </FadeIn>
        </div>
      </div>

      <div className="flex items-end justify-between pb-7 sm:pb-8 md:pb-10 z-20">
        <FadeIn delay={0.35} y={20} duration={0.6}>
          <p className="max-w-[160px] text-[clamp(0.75rem,1.4vw,1.5rem)] font-light uppercase leading-snug tracking-wide text-[#D7E2EA] sm:max-w-[220px] md:max-w-[260px]">
            a 3d creator and developer driven by crafting striking, unforgettable digital projects
          </p>
        </FadeIn>
        <FadeIn delay={0.5} y={20} duration={0.6}>
          <ContactButton />
        </FadeIn>
      </div>

      <FadeIn delay={0.6} y={30} duration={0.8} className="absolute left-1/2 top-1/2 z-10 w-[280px] -translate-x-1/2 -translate-y-1/2 sm:bottom-0 sm:top-auto sm:w-[360px] sm:translate-y-0 md:w-[440px] lg:w-[520px]">
        <Magnet padding={150} strength={3}>
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png"
            alt="RAM Portrait"
            className="h-auto w-full object-contain pointer-events-none"
          />
        </Magnet>
      </FadeIn>
    </section>
  );
}
