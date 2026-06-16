import React from 'react';
import FadeIn from '../ui/FadeIn';

export default function ServicesSection() {
  const services = [
    { num: '01', title: '3D Modeling' },
    { num: '02', title: 'Photorealistic Rendering' },
    { num: '03', title: 'Motion Design' },
    { num: '04', title: 'Branding' },
    { num: '05', title: 'Creative Web UI Development' },
  ];

  return (
    <section id="services" className="relative z-0 rounded-t-[40px] bg-white px-5 py-20 sm:rounded-t-[50px] sm:px-8 md:rounded-t-[60px] md:px-10">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-12 sm:gap-16 md:gap-20">
        <FadeIn>
          <h2 className="text-center text-[clamp(3rem,12vw,160px)] font-black uppercase leading-none tracking-tight text-[#0C0C0C]">
            Services
          </h2>
        </FadeIn>

        <div className="flex flex-col border-t border-[#0C0C0C]/10">
          {services.map((service, idx) => (
            <FadeIn key={service.num} delay={idx * 0.1}>
              <div className="group flex cursor-pointer items-center justify-between border-b border-[#0C0C0C]/10 py-6 transition-colors hover:bg-[#0C0C0C]/5 sm:py-8 md:py-10">
                <div className="flex items-center gap-6 sm:gap-10 md:gap-16">
                  <span className="text-sm font-medium text-[#0C0C0C]/40 sm:text-lg md:text-xl">{service.num}</span>
                  <h3 className="text-2xl font-bold uppercase tracking-tight text-[#0C0C0C] sm:text-4xl md:text-5xl lg:text-6xl">{service.title}</h3>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
