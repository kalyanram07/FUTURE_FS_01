import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function ContactButton() {
  return (
    <a
      href="#contact"
      className="group relative inline-flex items-center justify-center gap-2 rounded-full bg-[#D7E2EA] px-6 py-3 text-sm font-medium text-[#0C0C0C] transition-all hover:bg-white sm:px-8 sm:py-4 sm:text-base"
    >
      <span>Contact Me</span>
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 sm:h-5 sm:w-5" />
    </a>
  );
}
