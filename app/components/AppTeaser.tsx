import Image from 'next/image';
import { Button } from '@/components/ui/button';

export default function AppTeaser() {
  return (
    <section className="w-full bg-[#f3f3f3] px-6 py-20">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        {/* ---------- LEFT ---------- */}
        <div className="flex flex-col gap-4">
          <p className="font-inter text-[20px] text-[#1959AC]">LoremIpsum</p>

          <h2 className="font-roboto-condensed text-[42px] font-bold text-[#222222] -tracking-[0.02em] leading-tight">
            Lorem Ipsum Dolor<br />Sit Amet
          </h2>

          <p className="font-inter text-[20px] text-[#222222] -tracking-[0.02em] max-w-xl">
            Lorem ipsum dolor sit amet consectetur. Vulputate amet aliquet morbi
            suspendisse convallis. Urna a urna lectus donec felis risus duis
            pellentesque. Pellentesque ultricies ipsum.
          </p>

          <div className="mt-4 flex items-center gap-4">
            <Button variant="outline" className="flex items-center gap-2 px-2 py-1">
              <Image
                src="/app-store.png"
                alt="Download on the App Store"
                width={140}
                height={44}
                className="object-contain"
              />
            </Button>

            <Button variant="outline" className="flex items-center gap-2 px-2 py-1">
              <Image
                src="/play-store.png"
                alt="Get it on Google Play"
                width={140}
                height={44}
                className="object-contain"
              />
            </Button>
          </div>
        </div>

        {/* ---------- RIGHT ---------- */}
        <div className="relative w-full h-[480px] rounded-2xl overflow-hidden">
          <Image
            src="/hand-image.png" 
            alt="App teaser"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}