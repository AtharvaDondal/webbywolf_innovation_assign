"use client";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function FAQ() {
  const items = [
    {
      q: "lorem ipsum dolor sit amet?",
      a: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci, rerum odio cupiditate illum nihil dolores voluptas corporis sit delectus voluptatem, debitis, blanditiis molestias asperiores repellat quam ex aspernatur rem accusantium? Reprehenderit numquam doloremque saepe debitis..",
    },
    {
      q: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Perspiciatis ducimus vero provident iure saepe.?",
      a: "You can reach our support team via the contact form on the website or email support@example.com. We typically respond within 24 hours.",
    },
    {
      q: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aut, fuga!?",
      a: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis ea quos dignissimos accusamus eveniet id mollitia provident, odit veritatis ipsum minus praesentium itaque voluptates et doloremque ipsa quo eaque quaerat enim totam sint facere. Officia laboriosam expedita exercitationem libero iure consequatur repellendus accusamus dignissimos, iste earum deleniti eligendi dolore? Necessitatibus!.",
    },
    {
      q: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Non, susc!?",
      a: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, id doloremque. Debitis quos iure dicta quibusdam adipisci consequuntur voluptates omnis fugit eius dolore magnam rem illum, a asperiores. Voluptate, dolores. Soluta, assumenda? Est obcaecati dolores dolorum, minus at quisquam culpa!.",
    },
    {
      q: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Eaque, sequi?",
      a: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, id doloremque. Debitis quos iure dicta quibusdam adipisci consequuntur voluptates omnis fugit eius dolore magnam rem illum, a asperiores. Voluptate, dolores. Soluta, assumenda? Est obcaecati dolores dolorum, minus at quisquam culpa!.",
    },
  ];

  return (
    <section className="w-full bg-white px-6 py-20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <p className="font-inter text-[20px] text-[#1959AC] mb-2">FAQ</p>
          <h2 className="font-roboto-condensed text-[42px] font-bold text-[#222222] -tracking-[0.02em] leading-tight">
           FREQUENTLY ASKED QUESTIONS (FAQs)
          </h2>
          <p className="mt-4 font-inter text-[20px] text-[#222222] -tracking-[0.02em] max-w-3xl">
           Lorem ipsum dolor sit amet consectetur adipisicing elit. Repudiandae exercitationem veritatis animi at beatae modi doloremque perferendis dolore natus.
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {items.map((it, idx) => (
            <AccordionItem key={idx} value={`item-${idx}`}>
              <AccordionTrigger className="px-4 py-3 text-left font-medium">
                {it.q}
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4 text-[17px] text-[#444444]">
                {it.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
