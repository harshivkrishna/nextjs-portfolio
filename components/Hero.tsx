import { FaLocationArrow } from "react-icons/fa6";

import MagicButton from "./MagicButton";
import { Spotlight } from "./ui/Spotlight";
import { TextGenerateEffect } from "./ui/TextGenerateEffect";

const Hero = () => {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="pb-20 pt-36"
    >
      <div aria-hidden="true">
        <Spotlight
          className="-top-40 -left-10 md:-left-32 md:-top-20 h-screen"
          fill="white"
        />
        <Spotlight
          className="h-[80vh] w-[50vw] top-10 left-full"
          fill="purple"
        />
        <Spotlight className="left-80 top-28 h-[80vh] w-[50vw]" fill="blue" />
      </div>

      <div
        aria-hidden="true"
        className="absolute left-0 top-0 flex h-screen w-full items-center justify-center bg-grid-black-100/[0.2] dark:bg-black-100 dark:bg-grid-white/[0.03]"
      >
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] dark:bg-black-100" />
      </div>

      <div className="flex justify-center relative my-20 z-10">
        <div className="max-w-[89vw] md:max-w-3xl lg:max-w-[64vw] flex flex-col items-center justify-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 text-[11px] font-medium uppercase tracking-widest text-emerald-300 mb-6">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Available for freelance projects
          </span>

          <p className="whitespace-nowrap text-center text-[10px] sm:text-xs uppercase tracking-[0.18em] sm:tracking-[0.25em] text-blue-100">
            Freelance Web Developer · Chennai, India
          </p>

          <TextGenerateEffect
            id="hero-heading"
            words="I turn ideas into fast, conversion-ready websites"
            className="text-center text-[40px] md:text-5xl lg:text-6xl"
          />

          <p className="text-center md:tracking-wider mb-4 text-sm md:text-lg lg:text-xl max-w-2xl text-white-200">
            Hi, I&apos;m{" "}
            <span className="font-semibold text-white">Harshivkrishna</span> — a
            freelance web developer building modern websites, online stores and
            web apps with Next.js, React and Node.js.
          </p>

          <div className="mt-5 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <MagicButton
              title="View my work"
              icon={<FaLocationArrow />}
              position="right"
              href="#projects"
            />
            <a
              href="#contact"
              className="inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-8 text-sm font-medium text-white transition-colors duration-300 hover:border-purple/60 hover:text-purple"
            >
              Let&apos;s talk
            </a>
          </div>

          <p className="mt-7 text-xs text-center text-white-200/80">
            Helping hospitality, interior design, fashion, F&amp;B and creative
            brands stand out online.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
