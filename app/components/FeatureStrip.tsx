"use client";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { motion, useInView, easeOut } from "framer-motion";
import { useRef } from "react";

export default function FeatureStrip() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut } },
  };

  const staggerContainer = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const cardPop = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    show: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.5, ease: easeOut },
    },
  };

  const imageSlide = {
    hidden: { opacity: 0, x: 60 },
    show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: easeOut } },
  };

  const numberCount = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { duration: 0.8, ease: easeOut, delay: 0.4 },
    },
  };

  return (
    <motion.section
      ref={ref}
      initial="hidden"
      animate={isInView ? "show" : "hidden"}
      variants={staggerContainer}
      className="w-full bg-white px-6 py-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-start">
        {/* LEFT COLUMN */}
        <motion.div variants={fadeUp} className="flex flex-col gap-10">
          {/* heading + para */}
          <div className="flex flex-col gap-4">
            <motion.h3
              variants={fadeUp}
              className="font-roboto-condensed text-[42px] font-bold text-[#222222] -tracking-[0.02em] leading-tight"
            >
              LOREM IPSUM
              <br />
              DOLOR SIT AMET
            </motion.h3>
            <motion.p
              variants={fadeUp}
              className="font-inter text-[20px] text-[#222222] -tracking-[0.02em]"
            >
              Lorem ipsum dolor sit amet consectetur. Amet sodales socis
              facilisis donec dui. Mi porttitor ut aliquam mattis maecenas eget
              integer in nam. Non nisl iaculis at felis aliquet. Hendrerit
              tellus at purus lectus.
            </motion.p>
          </div>

          {/* cards */}
          <motion.div
            variants={staggerContainer}
            className="flex flex-col gap-6"
          >
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                variants={cardPop}
                whileHover={{ y: -4, scale: 1.02 }}
                className="flex items-start gap-4 rounded-lg p-2 hover:shadow-md transition"
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Image
                    src={`/feature-${i}.jpeg`}
                    alt={`Feature ${i}`}
                    width={84}
                    height={84}
                    className="shrink-0 w-24 h-24 rounded-lg object-cover"
                  />
                </motion.div>
                <p className="font-inter text-[17px] text-[#222222] -tracking-[0.02em]">
                  Lorem ipsum dolor sit amet consectetur. Vestibulum ornare
                  fermentum feugiat.
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* button + number */}
          <motion.div
            variants={numberCount}
            className="flex items-center gap-4"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button className="bg-[#1959AC] hover:bg-[#0546D2] text-white">
                LoerumIpsum
              </Button>
            </motion.div>
            <motion.span
              variants={numberCount}
              className="font-roboto-condensed text-[42px] font-bold text-[#222222] -tracking-[0.02em]"
            >
              123456789
            </motion.span>
          </motion.div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          variants={imageSlide}
          className="w-full h-[600px] rounded-2xl overflow-hidden"
        >
          <motion.div
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="w-full h-full"
          >
            <Image
              src="/bikes.jpeg"
              alt="Feature large"
              width={1200}
              height={1200}
              className="w-full h-full object-cover"
            />
          </motion.div>
        </motion.div>
      </div>

      {/* separator line */}
      <motion.div
        variants={fadeUp}
        className="w-full h-3 mt-16"
        style={{
          background:
            "linear-gradient(90deg, #043898 0%, #079902 45.96%, #170041 91.18%)",
        }}
      />
    </motion.section>
  );
}
