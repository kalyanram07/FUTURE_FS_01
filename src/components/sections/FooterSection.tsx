import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import FadeIn from '../ui/FadeIn';

export default function FooterSection() {
  const socials = [
    { name: 'Email', href: 'mailto:himakalyanram@gmail.com' },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/in/hima-kalyan-ram-kandana-230231380/' },
    { name: 'GitHub', href: 'https://github.com/kalyanram07' },
  ];

  return (
    <footer id="contact" className="bg-[#0C0C0C] px-5 py-20 sm:px-8 md:px-10">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-20">
        <FadeIn>
          <h2 className="hero-heading text-center text-[clamp(2.5rem,8vw,120px)] font-black uppercase leading-none tracking-tight">
            Let&apos;s build together
          </h2>
        </FadeIn>

        <div className="flex flex-col items-center justify-between gap-10 border-t border-[#D7E2EA]/10 pt-10 md:flex-row">
          <p className="text-sm font-light uppercase tracking-wider text-[#D7E2EA]/60">
            &copy; {new Date().getFullYear()} RAM. All rights reserved.
          </p>

          <div className="flex gap-6 sm:gap-8">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target={social.name !== 'Email' ? "_blank" : undefined}
                rel={social.name !== 'Email' ? "noopener noreferrer" : undefined}
                className="group flex items-center gap-1 text-sm font-medium uppercase tracking-wider text-[#D7E2EA] transition-opacity hover:opacity-70 sm:text-base"
              >
                {social.name}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
