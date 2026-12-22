"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { CanvasRevealEffect } from "./ui/CanvasRevealEffect";

const Approach = () => {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="w-full py-20"
    >
      <p className="mb-4 text-center text-xs uppercase tracking-[0.25em] text-purple">
        Process
      </p>
      <h2 id="process-heading" className="heading">
        How we <span className="text-purple">work together</span>
      </h2>
      <p className="mx-auto mt-5 max-w-2xl text-center text-sm md:text-base text-white-200">
        A simple, transparent three-step process — so you always know what is
        happening and what comes next.
      </p>

      <div className="my-14 flex flex-col lg:flex-row items-stretch justify-center w-full gap-6">
        <Card
          title="Discover & Plan"
          phase="Phase 1"
          des="We start with a conversation about your goals, audience and must-have features, then map out the pages, structure and timeline before any code is written."
        >
          <CanvasRevealEffect
            animationSpeed={5.1}
            containerClassName="bg-emerald-900 rounded-3xl overflow-hidden"
          />
        </Card>
        <Card
          title="Design & Build"
          phase="Phase 2"
          des="I design and develop your website in focused milestones. You get regular progress updates and a preview link to review as the site comes to life."
        >
          <CanvasRevealEffect
            animationSpeed={3}
            containerClassName="bg-pink-900 rounded-3xl overflow-hidden"
            colors={[
              [255, 166, 158],
              [221, 255, 247],
            ]}
            dotSize={2}
          />
        </Card>
        <Card
          title="Launch & Support"
          phase="Phase 3"
          des="After final testing on desktop and mobile, I deploy your site, connect your domain and stay available for refinements and ongoing support."
        >
          <CanvasRevealEffect
            animationSpeed={3}
            containerClassName="bg-sky-600 rounded-3xl overflow-hidden"
            colors={[[125, 211, 252]]}
          />
        </Card>
      </div>
    </section>
  );
};

export default Approach;

const Card = ({
  title,
  phase,
  children,
  des,
}: {
  title: string;
  phase: string;
  children?: React.ReactNode;
  des: string;
}) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group/canvas-card relative flex min-h-[22rem] lg:min-h-[30rem] w-full max-w-sm mx-auto flex-col overflow-hidden rounded-3xl border border-white/[0.12] p-8"
      style={{
        background:
          "linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(circle_at_top,rgba(203,172,249,0.1),transparent_55%)]"
        aria-hidden="true"
      />

      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-0"
          >
            {children}
            <div className="absolute inset-0 bg-black/35" />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-20 flex flex-1 flex-col items-center justify-center text-center">
        <span className="mb-5 inline-flex items-center justify-center rounded-full border border-purple/30 bg-slate-950/80 px-5 py-2 text-sm font-bold uppercase tracking-widest text-purple backdrop-blur-sm">
          {phase}
        </span>
        <h3 className="text-2xl md:text-3xl font-bold text-white">{title}</h3>
        <p className="mt-4 text-sm md:text-[15px] leading-relaxed text-[#E4ECFF]">
          {des}
        </p>
      </div>
    </div>
  );
};
