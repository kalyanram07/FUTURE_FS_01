import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function MarqueeSection() {
  const { scrollY } = useScroll();
  
  const x1 = useTransform(scrollY, [0, 2000], [-800, 200]);
  const x2 = useTransform(scrollY, [0, 2000], [0, -1000]);

  const row1Images = Array.from({ length: 11 }, (_, i) => `https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=400&h=300&auto=format&fit=crop&sig=${i}`);
  const row2Images = Array.from({ length: 10 }, (_, i) => `https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=400&h=300&auto=format&fit=crop&sig=${i + 11}`);

  const tripleRow1 = [...row1Images, ...row1Images, ...row1Images];
  const tripleRow2 = [...row2Images, ...row2Images, ...row2Images];

  return (
    <section className="bg-[#0C0C0C] overflow-hidden pt-24 pb-10 sm:pt-32 md:pt-40">
      <div className="flex flex-col gap-4 sm:gap-6 md:gap-8">
        <motion.div style={{ x: x1 }} className="flex gap-4 sm:gap-6 md:gap-8 w-max">
          {tripleRow1.map((src, idx) => (
            <div key={idx} className="h-[150px] w-[200px] shrink-0 overflow-hidden rounded-xl sm:h-[200px] sm:w-[280px] md:h-[250px] md:w-[350px]">
              <img src={src} alt="Visual placeholder" className="h-full w-full object-cover" />
            </div>
          ))}
        </motion.div>
        <motion.div style={{ x: x2 }} className="flex gap-4 sm:gap-6 md:gap-8 w-max">
          {tripleRow2.map((src, idx) => (
            <div key={idx} className="h-[150px] w-[200px] shrink-0 overflow-hidden rounded-xl sm:h-[200px] sm:w-[280px] md:h-[250px] md:w-[350px]">
              <img src={src} alt="Visual placeholder" className="h-full w-full object-cover" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
