import Image from "next/image";

export default function HeroStrip() {
  return (
    <section className="relative w-full h-[500px] md:h-[600px]">
      <Image
        src="/hero-strip-bg.jpeg" 
        alt="Hero bg"
        fill
        className="object-cover -z-10"
      />

      {/* dark overlay so text pops */}
      <div className="absolute inset-0 bg-black/40" />

      {/* content */}
      <div className="relative h-full flex items-center px-6">
        {/* top-left dummy logo */}
        <span className="absolute top-6 left-6 text-white font-bold text-2xl">
          LOGO
        </span>

        {/* centred text block */}
        <div className="w-full text-center">
          <h2 className="font-roboto-condensed text-[42px] md:text-[52px] font-bold text-white -tracking-[0.02em] leading-tight">
            DOLOR SIT AMET CONSECTETUR. QUIS
            <br />
            ADIPISCING PURUS EGESTAS ALIQUAM VIVERRA
            <br />
            MI. DOLOR SIT AMET CONSECTETUR. QUIS
            <br />
            ADIPISCING
          </h2>
        </div>
      </div>
    </section>
  );
}
