import React from 'react';
import { motion } from 'motion/react';
import mm from '../../assets/brand-logo/mindtrix-media.png';
import tph from '../../assets/brand-logo/the-photographer-house.png';
import gconnect from '../../assets/brand-logo/g-connect.png';
import gold from '../../assets/brand-logo/rajkiya-jewellers.png';
import charu from '../../assets/brand-logo/charu-enterprises.png';
import crh from '../../assets/brand-logo/camera-rental-house.png';
import r1 from '../../assets/brand-logo/rentalone.png';
import qba from '../../assets/brand-logo/qba.png';
import openhome from '../../assets/brand-logo/openhome.png';
import logix from '../../assets/brand-logo/logixtech-solutions.png';

export const BrandMarquee: React.FC = () => {
  const brandLogos = [qba, logix, openhome, tph, charu, mm, gold, crh, r1, gconnect];

  const marqueeList = [...brandLogos, ...brandLogos, ...brandLogos];

  return (
    <section className="py-8 sm:py-12 bg-[#f5f5f5] text-[#0d130d] overflow-hidden relative">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="max-w-[1085px] mx-auto px-4 sm:px-6 mb-6 text-center"
      >
        <p className="font-mono-tag text-xs sm:text-sm font-bold uppercase tracking-widest text-neutral-500 flex items-center justify-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#f2512d]" />
          Trusted by brands & teams around the world
          <span className="w-1.5 h-1.5 rounded-full bg-[#f2512d]" />
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
        className="max-w-[1085px] mx-auto px-4 sm:px-6"
      >
        <div className="relative w-full overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-40 bg-gradient-to-r from-[#f5f5f5] via-[#f5f5f5]/90 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-40 bg-gradient-to-l from-[#f5f5f5] via-[#f5f5f5]/90 to-transparent z-10 pointer-events-none" />

          <div className="animate-marquee flex items-center gap-8 sm:gap-14 py-2">
            {marqueeList.map((logo, idx) => (
              <div
                key={`${logo}-${idx}`}
                className="shrink-0 group cursor-default"
              >
                <img
                  src={logo}
                  alt="Brand logo"
                  className="h-9 sm:h-12 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};