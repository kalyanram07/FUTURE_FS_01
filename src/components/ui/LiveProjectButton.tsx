import React from 'react';
import { ExternalLink } from 'lucide-react';

interface Props {
  href?: string;
}

export default function LiveProjectButton({ href = "#" }: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center gap-2 rounded-full border border-[#D7E2EA]/30 px-4 py-2 text-sm text-[#D7E2EA] transition-all hover:border-[#D7E2EA] hover:bg-[#D7E2EA]/10 sm:px-6 sm:py-3 sm:text-base"
    >
      <span>Live Project</span>
      <ExternalLink className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  );
}
