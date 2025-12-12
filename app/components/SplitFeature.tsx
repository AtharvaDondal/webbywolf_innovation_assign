"use client";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { motion, Variants } from "framer-motion";
import { useRef } from "react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};
const imageSlide: Variants = {
  hidden: { opacity: 0, x: -60 },
  show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" } },
};
const listItem: Variants = {
  hidden: { opacity: 0, x: -20 },
  show: { opacity: 1, x: 0, transition: { duration: 0.4, ease: "easeOut" } },
};
const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};

export default function SplitFeature() {
  const ref = useRef(null);
  const points = [
    "Lorem Ipsum",
    "LoremIpsum",
    "Lorem Ipsum",
    "Lorem Ipsum",
    "Lorem Ipsum",
    "LoremIpsum",
  ];

  return (
    <motion.section
      ref={ref}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-100px" }}
      variants={container}
      className="w-full bg-white px-6 py-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        {/* LEFT IMAGE */}
        <motion.div
          variants={imageSlide}
          whileHover={{ scale: 1.03 }}
          transition={{ type: "spring", stiffness: 300 }}
          className="relative w-full h-[480px] rounded-2xl overflow-hidden"
        >
          <Image
            src="/split-feature.jpeg"
            alt="Feature"
            fill
            className="object-cover"
          />
        </motion.div>

        {/* RIGHT CONTENT */}
        <motion.div variants={container} className="flex flex-col gap-5">
          <motion.p
            variants={fadeUp}
            className="font-inter text-[20px] text-[#1959AC]"
          >
            Loremipsum
          </motion.p>

          <motion.h2
            variants={fadeUp}
            className="font-roboto-condensed text-[42px] font-bold text-[#222222] -tracking-[0.02em] leading-tight"
          >
            <span className="text-[#1959AC]">LOREMIPSUM</span> DOLORSIT
            <br />
            AMET CONSECTETUR. ENIM DONEC.
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="font-inter text-[20px] text-[#222222] -tracking-[0.02em]"
          >
            Lorem ipsum dolor sit amet consectetur. Vel pellentesque odio enim
            amet non.
          </motion.p>

          <motion.ul
            variants={container}
            className="mt-2 grid grid-cols-2 gap-x-6 gap-y-2 font-inter text-[17px] text-[#222222] -tracking-[0.02em]"
          >
            {points.map((p, i) => (
              <motion.li
                key={i}
                variants={listItem}
                className="flex items-center gap-2 before:content-['•'] before:text-[#1959AC]"
              >
                {p}
              </motion.li>
            ))}
          </motion.ul>

          <motion.div
            variants={fadeUp}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button className="mt-6 bg-[#1959AC] hover:bg-[#0546D2] text-white w-max">
              LoerumIpsum→
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* separator line */}
      <motion.div
        variants={fadeUp}
        className="w-full h-3 mt-10"
        style={{
          background:
            "linear-gradient(90deg, #043898 0%, #079902 45.96%, #170041 91.18%)",
        }}
      />
    </motion.section>
  );
}
