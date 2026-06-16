import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import FadeIn from '../ui/FadeIn';
import LiveProjectButton from '../ui/LiveProjectButton';

const projects = [
  {
    num: '01',
    name: 'Gravity-Zero ML',
    category: 'Open-Source Core Library',
    details: 'An open-source Machine Learning framework developed and trained inside Google Colab, engineered to simulate anti-gravity environments and anomalous kinetic fields. It bridges real-time neural network predictions with fluid, interactive 3D frontend canvas physics.',
    images: {
      col1_1: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85',
      col1_2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85',
      col2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85'
    }
  },
  {
    num: '02',
    name: 'Nebula-Colab',
    category: 'Machine Learning Web App',
    details: 'A comprehensive visual dashboard that streams predictive model analytics straight from Google Colab environments into a striking 3D interface. Features interactive data clusters and real-time ML optimization graphs that respond directly to user control.',
    images: {
      col1_1: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85',
      col1_2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85',
      col2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85'
    }
  },
  {
    num: '03',
    name: 'Vector-Field',
    category: 'Immersive Web Experience',
    details: 'An experimental web experience highlighting complex particle structures and anti-gravity physics loops. Built to showcase how complex mathematical training sets can be transformed into high-framerate, aesthetically jaw-dropping user interactions.',
    images: {
      col1_1: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85',
      col1_2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85',
      col2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85'
    }
  }
];

function ProjectCard({ project, index, total }: { project: any, index: number, total: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress: stickyProgress } = useScroll({
    target: cardRef,
    offset: ['start start', 'end start']
  });

  const targetScale = 1 - (total - 1 - index) * 0.03;
  const scale = useTransform(stickyProgress, [0, 1], [1, targetScale]);

  return (
    <div ref={cardRef} className="sticky top-0 flex min-h-screen items-center justify-center pt-20 sm:pt-24 md:pt-32">
      <motion.div
        style={{ scale }}
        className="w-full max-w-7xl origin-top rounded-[30px] bg-[#1A1C20] p-6 shadow-[0_-10px_40px_rgba(0,0,0,0.5)] sm:p-8 md:rounded-[40px] md:p-12"
      >
        <div className="flex flex-col gap-8 md:flex-row md:gap-12 lg:gap-16">
          <div className="flex flex-1 flex-col justify-between gap-8">
            <div className="flex flex-col gap-4">
              <span className="text-xl font-bold text-[#D7E2EA]/50 sm:text-2xl">{project.num}</span>
              <h3 className="text-3xl font-black uppercase tracking-tight text-[#D7E2EA] sm:text-4xl md:text-5xl lg:text-6xl">
                {project.name}
              </h3>
              <p className="text-sm font-medium uppercase tracking-wider text-[#646973] sm:text-base">
                {project.category}
              </p>
              <p className="mt-4 text-base font-light text-[#D7E2EA]/80 sm:text-lg">
                {project.details}
              </p>
            </div>
            <div>
              <LiveProjectButton />
            </div>
          </div>
          
          <div className="flex flex-1 gap-4 md:gap-6">
            <div className="flex flex-1 flex-col gap-4 md:gap-6">
              <div className="h-48 overflow-hidden rounded-xl bg-black/20 sm:h-64">
                <img src={project.images.col1_1} alt={`${project.name} 1`} className="h-full w-full object-cover" />
              </div>
              <div className="h-48 overflow-hidden rounded-xl bg-black/20 sm:h-64">
                <img src={project.images.col1_2} alt={`${project.name} 2`} className="h-full w-full object-cover" />
              </div>
            </div>
            <div className="flex-1 overflow-hidden rounded-xl bg-black/20">
              <img src={project.images.col2} alt={`${project.name} 3`} className="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="relative z-10 -mt-10 rounded-t-[40px] bg-[#0C0C0C] px-5 pb-32 pt-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 md:-mt-14 md:rounded-t-[60px] md:px-10">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-12 sm:gap-16 md:gap-20">
        <FadeIn>
          <h2 className="hero-heading text-center text-[clamp(3rem,12vw,160px)] font-black uppercase leading-none tracking-tight">
            Project
          </h2>
        </FadeIn>

        <div className="relative mt-10">
          {projects.map((project, index) => (
            <ProjectCard key={project.num} project={project} index={index} total={projects.length} />
          ))}
        </div>
      </div>
    </section>
  );
}
