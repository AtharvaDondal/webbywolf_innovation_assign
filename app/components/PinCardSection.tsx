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

export default function PinCardSection() {
  const ref = useRef(null);
  const pins = [
    {
      title: "Lorem ipsum dolor sit",
      text: "Lorem ipsum dolor sit amet consectetur. Habitant vestibulum vitae amet habitasse semper.",
    },
    {
      title: "Lorem ipsum dolor sit",
      text: "Lorem ipsum dolor sit amet consectetur. Egestas congue mattis ut placerat vitae amet suspendisse fermentum velit. Nibh dolor nunc id tristique sit.",
    },
    {
      title: "Lorem ipsum dolor sit",
      text: "Lorem ipsum dolor sit amet consectetur. Hac netus consectetur amet quisque scelerisque facilisi. Ultrices lectus viverra pharetra commodo.",
    },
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
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-start">
        {/* LEFT */}
        <motion.div variants={container} className="flex flex-col gap-6">
          <motion.h2
            variants={fadeUp}
            className="font-roboto-condensed text-[42px] font-bold text-[#1959AC] -tracking-[0.02em] leading-tight"
          >
            LOREMIPSUM DOLOR SIT
            <br />
            AMET CONSECTETUR.
            <br />
            DIGNISSIM TELLUS
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="font-inter text-[20px] text-[#222222] -tracking-[0.02em]"
          >
            Lorem ipsum dolor sit amet consectetur, In malesuada morbi mi
            blandit laoreet urna sapien quam pulvinar. Dolor aliquet est tortor
            tincidunt ultricies feugiat mauris. Aliquam platea turpis porta nisl
            felis, Massa in facilisis semper libero eget eu quisque bibendum
            platea. Tortor fames.
          </motion.p>

          {/* floating pin cards */}
          <div className="relative mt-6 h-80 w-full">
            {pins.map((p, i) => (
              <motion.div
                key={i}
                variants={cardFloat}
                custom={i}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                whileHover={{ y: -6, scale: 1.02 }}
                className={`absolute w-[90%] md:w-[340px] bg-white/90 backdrop-blur-sm rounded-xl shadow-lg border border-white/30 p-4
                  ${i === 0 ? "top-0 left-0" : ""}
                  ${i === 1 ? "top-24 left-8" : ""}
                  ${i === 2 ? "top-48 left-16" : ""}
                `}
              >
                {/* pin dot */}
                <div className="absolute -left-3 top-6 w-4 h-4 rounded-full bg-[#1959AC]" />
                <h3 className="font-inter text-[17px] font-semibold text-[#222222] mb-1">
                  {p.title}
                </h3>
                <p className="font-inter text-[15px] text-[#222222]/80">
                  {p.text}
                </p>
              </motion.div>
            ))}
          </div>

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

        {/* RIGHT IMAGE */}
        <motion.div
          variants={imageSlide}
          whileHover={{ scale: 1.03 }}
          className="relative w-full h-[480px] rounded-2xl overflow-hidden"
        >
          <Image
            src="/scooty.jpeg"
            alt="side image"
            fill
            className="object-cover"
          />
        </motion.div>
      </div>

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
