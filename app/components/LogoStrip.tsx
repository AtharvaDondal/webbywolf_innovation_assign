'use client';
import Image from 'next/image';
import { motion, Variants } from 'framer-motion';

const logoVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: 'easeOut' },
  }),
};

export default function LogoStrip() {
  const logos = [
    'bajaj.png','tvs.png','hero.png','honda.png','royal-enfield.png',
    'yamaha.png','ather.jpg','ktm.png','tork.jpg','ola.png','ultra.jpg','revalt.png'
  ];

  return (
    <section className="w-full bg-white px-6 py-16 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="max-w-7xl mx-auto text-center"
      >
        {/* heading */}
        <motion.h3
          className="font-roboto-condensed text-[42px] font-bold text-[#222222] -tracking-[0.02em] leading-tight mb-12"
        >
          LOREM IPSUM DOLOR SIT AMET
          <br />
          CONSECTETUR. COMMODO LEO AMET.
        </motion.h3>

        {/* logo grid */}
        <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-8">
          {logos.map((file, i) => (
            <motion.div
              key={file}
              custom={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={logoVariants}
              whileHover={{ scale: 1.08, y: -4 }}
              className="relative w-32 h-16 rounded-lg p-2 hover:shadow-md transition"
            >
              <Image
                src={`/${file}`}
                alt={file.replace(/\.[^/.]+$/, '')}
                fill
                className="object-contain"
              />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}