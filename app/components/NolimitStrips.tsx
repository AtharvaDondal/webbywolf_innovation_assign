"use client";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { motion, Variants } from "framer-motion";
import { useRef } from "react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};
const imageKen: Variants = {
  hidden: { scale: 1.1, opacity: 0 },
  show: {
    scale: 1,
    opacity: 1,
    transition: { duration: 1.2, ease: "easeOut" },
  },
};

export default function NoLimitsStrip() {
  const ref = useRef(null);

  return (
    <section
      ref={ref}
      className="relative w-full h-[500px] md:h-[600px] overflow-hidden"
    >
      <motion.div
        variants={imageKen}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="absolute inset-0 -z-10"
      >
        <Image
          src="/Section6-images.png"
          alt="No Limits"
          fill
          className="object-cover"
        />
      </motion.div>

      {/* dark overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* content – staggered reveal */}
      <div className="relative h-full flex flex-col items-start justify-start pt-20 pl-4 md:pl-9">
        <motion.h3
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="font-inter text-[18px] text-white/80 mb-2"
        >
          NOLIMITS
        </motion.h3>

        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="font-roboto-condensed text-[42px] md:text-[52px] font-bold text-white -tracking-[0.02em] leading-tight mb-6"
        >
          LOREMIPSUM DOLORSIT
          <br />
          AMET
        </motion.h2>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="max-w-2xl font-inter text-[20px] text-white/90 -tracking-[0.02em] mb-8"
        >
          Lorem ipsum dolor sit amet consectetur. Nisl faucibus vitae porttitor
          pharetra tempor quis arcu. Ipsum nullam.
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Button className="bg-white text-[#1959AC] hover:bg-gray-100">
            LoerumIpsum→
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
