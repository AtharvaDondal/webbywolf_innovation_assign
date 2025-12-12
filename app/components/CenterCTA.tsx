'use client';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { motion, Variants } from 'framer-motion';
import { useRef } from 'react';

const fadeUp: Variants = { hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } } };
const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } } };

export default function CenterCTA() {
  const ref = useRef(null);

  return (
    <motion.section
      ref={ref}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-100px' }}
      variants={container}
      className="relative w-full py-20 px-6 text-center overflow-hidden"
    >
      {/* animated gradient background */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="absolute inset-0 bg-gradient-to-br from-slate-50 to-slate-100 -z-10"
      />

      <div className="relative max-w-4xl mx-auto flex flex-col items-center gap-6">
        {/* logo */}
        <motion.div variants={fadeUp} whileHover={{ scale: 1.05 }}>
          <span className="text-[#1959AC] font-bold text-3xl">LOGO</span>
        </motion.div>

        {/* heading */}
        <motion.h2
          variants={fadeUp}
          className="font-roboto-condensed text-[42px] md:text-[52px] font-bold text-[#222222] -tracking-[0.02em] leading-tight"
        >
          LOREM IPSUM DOLOR SIT AMET<br />CONSECTETUR. DUI.
        </motion.h2>

        {/* paragraph */}
        <motion.p variants={fadeUp} className="font-inter text-[20px] text-[#222222] -tracking-[0.02em]">
          Lorem ipsum dolor sit amet consectetur. Nisl faucibus vitae porttitor pharetra tempor quis arcu. Ipsum nullam.
        </motion.p>

        {/* CTA */}
        <motion.div
          variants={fadeUp}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Button className="bg-[#1959AC] hover:bg-[#0546D2] text-white">
            LoerumIpsum→
          </Button>
        </motion.div>
      </div>
    </motion.section>
  );
}