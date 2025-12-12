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
  hidden: { opacity: 0, x: 60 },
  show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" } },
};
const cardFloat: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};
const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
};

export default function ArtistInvestorStrip() {
  const ref = useRef(null);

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
        {/* LEFT */}
        <motion.div variants={container} className="flex flex-col gap-6">
          <motion.h2
            variants={fadeUp}
            className="font-roboto-condensed text-[42px] font-bold text-[#222222] -tracking-[0.02em] leading-tight"
          >
            LOREM IPSUM DOLOR SIT AMET
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="font-inter text-[20px] text-[#222222] -tracking-[0.02em]"
          >
            Aliquet sed nulla tincidunt pulvinar sed fames sit facilisis
            dictumst. Ornare faucibus quis velit fringilla aliquam ultricies,
            Malesuada ut aliquam at ac est nisi, interdum etiam dignissim. Sed
            ut vestibulum eget purus ornare, Risus elit et fringilla habitant ut
            facilisi.
          </motion.p>

          {/* floating pin card */}
          <motion.div
            variants={cardFloat}
            whileHover={{ y: -6, scale: 1.02 }}
            className="relative mt-4 w-full md:w-[380px] bg-white/90 backdrop-blur-sm rounded-xl shadow-lg border border-white/30 p-5"
          >
            <div className="absolute -left-3 top-6 w-4 h-4 rounded-full bg-[#1959AC]" />
            <h3 className="font-inter text-[18px] font-semibold text-[#222222] mb-1">
              Artist & Investor
            </h3>
            <p className="font-inter text-[15px] text-[#222222]/80">
              Enim sagittis, sit porttitor morbi lobortis amet, libero
              adipiscing auctor. Malesuada tristique libero, id netus tincidunt.
              Egestas ac arcu amet nisl quis est...
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button className="mt-4 bg-[#1959AC] hover:bg-[#0546D2] text-white w-max">
              Read Full Story
            </Button>
          </motion.div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          variants={imageSlide}
          whileHover={{ scale: 1.03 }}
          className="relative w-full h-[480px] rounded-2xl overflow-hidden"
        >
          <Image
            src="/bikers.jpeg"
            alt="Artist & Investor"
            fill
            className="object-cover"
          />
        </motion.div>
      </div>
    </motion.section>
  );
}
