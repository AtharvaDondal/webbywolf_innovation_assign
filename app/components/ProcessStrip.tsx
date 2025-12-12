'use client';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { useState } from 'react';

const tabs = ['Research', 'Plan', 'Design'];
const content = [
  { title: 'Research', text: 'Egestas fringilla aliquam leo, habitasse arcu varius lorem elit. Neque pellentesque donec et tellus ac varius tortor, bibendum. Nulla felis ac turpis at amet. Purus malesuada placerat arcu at enim elit in accumsan.' },
  { title: 'Plan', text: 'Egestas fringilla aliquam leo, habitasse arcu varius lorem elit. Neque pellentesque donec et tellus ac varius tortor, bibendum. Nulla felis ac turpis at amet. Purus malesuada placerat arcu at enim elit in accumsan.' },
  { title: 'Design', text: 'Egestas fringilla aliquam leo, habitasse arcu varius lorem elit. Neque pellentesque donec et tellus ac varius tortor, bibendum. Nulla felis ac turpis at amet. Purus malesuada placerat arcu at enim elit in accumsan.' },
];

const lineAnim: Variants = { active: { width: '100%' }, inactive: { width: 0 } };
const textAnim: Variants = { enter: { opacity: 0, y: 20 }, exit: { opacity: 0, y: -20 }, show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } } };

export default function ProcessStrip() {
  const [active, setActive] = useState(0);

  return (
    <section className="w-full bg-white px-6 py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        {/* LEFT: heading + tabs + copy + CTA */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="flex flex-col gap-6"
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6, ease: 'easeOut' }}
            className="font-roboto-condensed text-[42px] font-bold text-[#222222] -tracking-[0.02em] leading-tight"
          >
            LOREMIPSUM DOLORSIT AMET
          </motion.h2>

          {/* tabs */}
          <div className="flex gap-4 border-b border-gray-200">
            {tabs.map((t, i) => (
              <button
                key={t}
                onClick={() => setActive(i)}
                className="relative pb-2 px-1 font-inter text-[17px] -tracking-[0.02em] text-[#222222]/60 hover:text-[#1959AC] transition"
              >
                {t}
                {active === i && (
                  <motion.div
                    layoutId="underline"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#1959AC]"
                    initial={false}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* animated text block */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              variants={textAnim}
              initial="enter"
              animate="show"
              exit="exit"
              className="font-inter text-[20px] text-[#222222] -tracking-[0.02em]"
            >
              {content[active].text}
            </motion.div>
          </AnimatePresence>

          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-max"
          >
            <Button className="bg-[#1959AC] hover:bg-[#0546D2] text-white">
              Checktools
            </Button>
          </motion.div>
        </motion.div>

        {/* RIGHT: hand-shake image */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          whileHover={{ scale: 1.03 }}
          className="relative w-full h-[480px] rounded-2xl overflow-hidden"
        >
          <Image src="/hand-shake.jpeg" alt="hand shake" fill className="object-cover" />
        </motion.div>
      </div>
    </section>
  );
}