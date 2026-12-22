import React from "react";
import Image from "next/image";

import { workExperience } from "@/data";
import { Button } from "./ui/MovingBorders";

const Experience = () => {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-20 w-full"
    >
      <p className="mb-4 text-center text-xs uppercase tracking-[0.25em] text-purple">
        Experience
      </p>
      <h2 id="experience-heading" className="heading">
        My <span className="text-purple">work experience</span>
      </h2>
      <p className="mx-auto mt-5 max-w-2xl text-center text-sm md:text-base text-white-200">
        Agency internships and freelance client work — from first concept to
        launch and beyond.
      </p>

      <div className="w-full mt-12 grid lg:grid-cols-3 grid-cols-1 gap-6">
        {workExperience.map((card) => (
          <Button
            key={card.id}
            duration={12000 + card.id * 2000}
            borderRadius="1.75rem"
            containerClassName="h-full w-full"
            style={{
              background:
                "linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
              borderRadius: "calc(1.75rem * 0.96)",
            }}
            className="flex-1 text-black dark:text-white border-neutral-200 dark:border-slate-800"
          >
            <div className="flex h-full flex-col p-6 md:p-7 gap-4">
              <Image
                src={card.thumbnail}
                alt=""
                width={64}
                height={64}
                unoptimized
                loading="lazy"
                className="w-16 h-16 object-contain"
              />
              <div>
                <h3 className="text-start text-lg md:text-xl font-bold">
                  {card.title}
                </h3>
                <p className="text-start text-white-200 mt-3 text-sm leading-relaxed">
                  {card.desc}
                </p>
              </div>
            </div>
          </Button>
        ))}
      </div>
    </section>
  );
};

export default Experience;
