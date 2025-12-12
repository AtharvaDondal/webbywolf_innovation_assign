import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function BeatSection() {
  return (
    <section className="relative w-full h-[640px] md:h-[720px]">
      {/* background image */}
      <Image
        src="/beat.jpeg" 
        alt="Beat background"
        fill
        className="object-cover -z-10"
      />

      {/* dark overlay so text pops */}
      <div className="absolute inset-0 bg-black/50" />

      {/* content */}
      <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
        {/* small top label */}
        <p className="font-inter text-[20px] text-white/80 mb-2">Beat it</p>

        {/* logo placeholder (text) */}
        <span className="text-white font-bold text-3xl mb-2">LOGO</span>

        {/* main heading */}
        <h2 className="font-roboto-condensed text-[42px] md:text-[52px] font-bold text-white -tracking-[0.02em] leading-tight mb-6 max-w-4xl">
          LOREM IPSUM DOLOR SIT AMET CONSECTETUR. QUIS ADIPISCING PURUS EGESTAS
          ALIQUAM VIVERRA MI CTIE
        </h2>

        {/* paragraphs */}
        <div className="max-w-3xl space-y-4 font-inter text-[20px] text-white/90 -tracking-[0.02em]">
          <p>
            Lorem ipsum dolor sit amet consectetur. Mattis justo euismod
            volutpat vestibulum nisi at ac risus amet. Mi accumsan sagittis
            justo pellentesque id sed. Id tellus id luctus id. At quis gunc
            libero urna arcu vulputate sed ut. Nisl porta massa&apos;diam condimentum
            nulla quam.
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur. Volutpat indictum nec
            condimentum ultrices non. Ornare semper in tincidunt pellentesque
            cras mauris in vitae. At viverra quis eu malesuada yel et porttitor.
            Nulla luctus quam lacus lacus non at. Tincidunt morbi feugiat/a
            pulvinar euismod natoque nulla ligula. Tincidunt cursus vitae leo.
          </p>
        </div>

        {/* CTA */}
        <Button className="mt-10 bg-white text-[#1959AC] hover:bg-gray-100">
          LoerumIpsum→
        </Button>
      </div>
    </section>
  );
}
