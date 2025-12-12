'use client';
import Image from 'next/image';
import { motion, useInView, Variants } from 'framer-motion';
import { useRef } from 'react';

export default function BulletImageSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  /* ---------- typed variants ---------- */
  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  const imageSlide: Variants = {
    hidden: { opacity: 0, x: 60 },
    show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: 'easeOut' } },
  };

  const bulletPop: Variants = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
  };

  return (
    <motion.section
      ref={ref}
      initial="hidden"
      animate={isInView ? 'show' : 'hidden'}
      variants={container}
      className="w-full bg-white px-6 py-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-start">
        {/* LEFT */}
        <motion.div variants={container} className="flex flex-col">
          <motion.p variants={fadeUp} className="font-inter text-[20px] text-[#1959AC] mb-2">
            Lorem ipsumdolorsitamet
          </motion.p>

          <motion.h2 variants={fadeUp} className="font-roboto-condensed text-[42px] font-bold text-[#222222] -tracking-[0.02em] leading-tight mb-6">
            LOREM IPSUM DOLOR SIT<br />AMET CONSECTETUR. EU<br />ELIT.
          </motion.h2>

          <motion.p variants={fadeUp} className="font-inter text-[20px] text-[#222222] -tracking-[0.02em] mb-10">
            Lorem ipsum dolor sit amet consectetur. Mauris ullamcorper etiam leo eleifend condimentum in vitae faucibus. Amet massa malesuada sit pretium. Donec pharetra erat lacus suspendisse ornare.
          </motion.p>

          <motion.ul variants={container} className="font-inter text-[20px] text-[#222222] -tracking-[0.02em] list-disc pl-6 space-y-4">
            {[0, 1, 2].map((i) => (
              <motion.li
                key={i}
                variants={bulletPop}
                whileHover={{ x: 4 }}
                className="transition"
              >
                {i === 0 && 'Lorem ipsum dolor sit amet consectetur. Volutpat hac morbi egestas.'}
                {i === 1 && 'Lorem ipsum dolor sit amet consectetur. Eros egestas et arcu eu non viverra. Risus quam mattis senectus vitae interdum odio ornare gravida vestibulum. Donec turpis nulla felis mauris eu donec. Ipsum sit ut tortor.'}
                {i === 2 && 'Lorem ipsumdolor sit amet consectetur.Volutpat hacmorbiegestas.'}
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          variants={imageSlide}
          whileHover={{ scale: 1.03 }}
          transition={{ type: 'spring', stiffness: 300 }}
          className="relative w-full h-[600px] rounded-2xl overflow-hidden"
        >
          <Image src="/bullet-image.png" alt="Bullet side image" fill className="object-cover" />
        </motion.div>
      </div>

      {/* separator line */}
      <motion.div variants={fadeUp} className="w-full h-3 mt-16" style={{ background: 'linear-gradient(90deg, #043898 0%, #079902 45.96%, #170041 91.18%)' }} />
    </motion.section>
  );
}