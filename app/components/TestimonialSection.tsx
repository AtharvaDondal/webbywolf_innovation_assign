import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export default function TestimonialSection() {
  const cards = [
    {
      text: 'Purus maecenas quis elit eu, aliquet.',
      name: 'Jane Cooper',
    },
    {
      text: 'Vehicula sit sit pharetra bibendum ut',
      name: 'Ralph Edwards',
    },
    {
      text: 'Viverra lacus suspendisse elit, Hendrerit augue ut n',
      name: 'Courtney Henry',
    },
    {
      text: 'Tellus porttitor ut sollicitudin sit non risus accumsan.',
      name: 'Cameron',
    },
  ];

  return (
    <section className="relative w-full py-20 px-6 bg-[#155ada]">
      <Image
        src="/testimonial-bg.jpeg"
        alt="testimonial bg"
        fill
        className="object-cover -z-10"
      />
      <div className="absolute inset-0 bg-black/30" />

      <div className="relative max-w-7xl mx-auto">
        <div className="text-left mb-12">
          <p className="font-inter text-[20px] text-[#e7e7e7] mb-2">
            Join other Sunharvesters
          </p>
          <h2 className="font-roboto-condensed text-[42px] font-bold text-white -tracking-[0.02em] leading-tight">
            LOREMIPSUM DOLORSIT AMET
          </h2>
          <p className="mt-4 font-inter text-[20px] text-white/90 -tracking-[0.02em] max-w-4xl">
            Dui euismod iaculis libero, aliquet vitae et elementum porttitor. Eleifend mi
            tristique condimentum congue fusce nunc, donec magnis commodo.
          </p>
        </div>

        {/* 4 testimonial cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((c) => (
            <div
              key={c.name}
              className="relative rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 p-6 flex flex-col justify-between h-48"
            >
              {/* quote */}
              <p className="font-inter text-[17px] text-white -tracking-[0.02em]">
                “{c.text}”
              </p>

              {/* avatar + name */}
              <div className="mt-4 flex items-center gap-3">
                <Avatar>
                  <AvatarImage src={`/${c.name.toLowerCase().replace(' ', '-')}.jpg`} />
                  <AvatarFallback>{c.name.slice(0, 2).toUpperCase()}</AvatarFallback>
                </Avatar>
                <span className="font-semibold text-white">{c.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}