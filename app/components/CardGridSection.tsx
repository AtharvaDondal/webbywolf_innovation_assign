'use client';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { motion, Variants } from 'framer-motion';
import { useRef } from 'react';

const fadeUp: Variants = { hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } } };
const cardPop: Variants = { hidden: { opacity: 0, scale: 0.9 }, show: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: 'easeOut' } } };
const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } } };

export default function CardGridSection() {
  const ref = useRef(null);
  const cards = [
    { img: '/grid-1.jpg', text: 'Lorem ipsum dolor sit amet consectetur.' },
    { img: '/grid-2.jpeg', text: 'Lorem ipsum dolor sit amet consectetur.' },
    { img: '/grid-3.jpeg', text: 'Lorem ipsum dolor sit amet consectetur. Nunc gravida consequat faucibus cursus nisi.' },
    { img: '/grid-4.jpeg', text: 'Lorem ipsum dolor sit amet consectetur. Nunc gravida consequat faucibus cursus nisi.' },
  ];

  return (
    <motion.section
      ref={ref}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-100px' }}
      variants={container}
      className="w-full bg-white px-6 py-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* header */}
        <motion.p variants={fadeUp} className="font-inter text-[20px] text-[#1959AC] mb-2">Lorem ipsum dolor sit amet</motion.p>
        <motion.h2 variants={fadeUp} className="font-roboto-condensed text-[42px] font-bold text-[#222222] -tracking-[0.02em] leading-tight mb-6">LOREM IPSUM DOLORSIT</motion.h2>
        <motion.p variants={fadeUp} className="font-inter text-[20px] text-[#222222] -tracking-[0.02em] max-w-4xl mb-10">
          Lorem ipsum dolor sit amet consectetur. Amet sodales socis facilisis donec dui. Mi porttitor ut aliquam mattis maecenas eget integer in nam. Non nisl iaculis at felis aliquet. Hendrerit tellus at purus lectus.
        </motion.p>

        {/* 2×2 grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {cards.map((c, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={cardPop}
              whileHover={{ y: -6, scale: 1.02 }}
              className="border border-gray-200 rounded-xl p-4 flex flex-col gap-3 shadow-sm hover:shadow-lg transition"
            >
              <div className="relative w-full h-64 rounded-lg overflow-hidden">
                <Image src={c.img} alt={`Grid ${i + 1}`} fill className="object-cover" />
              </div>
              <p className="font-inter text-[17px] text-[#222222] -tracking-[0.02em]">{c.text}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA row */}
        <motion.div variants={fadeUp} className="mt-12 flex items-center gap-4">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button className="bg-[#1959AC] hover:bg-[#0546D2] text-white">LearnMore</Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button className="bg-[#1959AC] hover:bg-[#0546D2] text-white">LearnMore</Button>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}