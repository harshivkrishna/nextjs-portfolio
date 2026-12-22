"use client";

import Image from "next/image";
import { FaArrowUpRightFromSquare, FaGithub } from "react-icons/fa6";

import { projects } from "@/data";

const RecentProjects = () => {
  return (
    <section
      className="py-20"
      id="projects"
      aria-labelledby="projects-heading"
    >
      <div className="max-w-3xl mx-auto text-center">
        <p className="text-xs uppercase tracking-[0.25em] text-purple mb-4">
          Portfolio
        </p>
        <h2 id="projects-heading" className="heading">
          Selected <span className="text-purple">client work</span>
        </h2>
        <p className="mt-5 text-sm md:text-base text-white-200">
          A selection of websites, platforms and online stores I have designed
          and built for hospitality, interior design, e-commerce and creative
          brands.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
        {projects.map((item) => {
          const thumbnail = (
            <>
              <Image
                src={item.img}
                alt={`${item.title} — ${item.category} website designed and built by Harshivkrishna`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04071d] via-transparent to-transparent opacity-70" />
              <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/60 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-white backdrop-blur-md">
                {item.category}
              </span>
            </>
          );

          return (
            <article
              key={item.id}
              aria-labelledby={`project-${item.id}-title`}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#04071d] shadow-[0_20px_60px_-30px_rgba(203,172,249,0.25)] transition-all duration-300 hover:-translate-y-1 hover:border-purple/40"
            >
              {item.link ? (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative block aspect-[16/9] overflow-hidden bg-[#0b1026]"
                  aria-label={`Open ${item.title} live website`}
                >
                  {thumbnail}
                </a>
              ) : (
                <div className="relative block aspect-[16/9] overflow-hidden bg-[#0b1026]">
                  {thumbnail}
                </div>
              )}

              <div className="flex flex-1 flex-col p-5 md:p-6">
                <div className="flex items-start justify-between gap-4">
                  <h3
                    id={`project-${item.id}-title`}
                    className="text-xl md:text-2xl font-bold text-white"
                  >
                    {item.title}
                  </h3>
                  {item.github && (
                    <a
                      href={item.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${item.title} source code on GitHub`}
                      className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-white-200 transition hover:border-purple/50 hover:text-purple"
                    >
                      <FaGithub className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>

                <p className="mt-3 flex-1 text-sm md:text-[15px] leading-relaxed text-white-200">
                  {item.des}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {item.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-white-100"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4">
                  {item.link ? (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-purple transition-colors hover:text-white"
                    >
                      View live site
                      <FaArrowUpRightFromSquare
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    </a>
                  ) : item.github ? (
                    <a
                      href={item.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-purple transition-colors hover:text-white"
                    >
                      View source on GitHub
                      <FaGithub className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="text-sm font-semibold text-white-100">
                      Live demo available on request
                    </span>
                  )}
                  {item.featured && (
                    <span className="text-[11px] font-medium uppercase tracking-wider text-white-200/70">
                      Client project
                    </span>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-5">
        <p className="text-center sm:text-left text-sm md:text-base text-white-200">
          Have a similar project in mind? Let&apos;s build yours next.
        </p>
        <a
          href="#contact"
          className="inline-flex items-center justify-center rounded-lg bg-purple px-6 py-3 text-sm font-semibold text-black transition hover:bg-white"
        >
          Start a project
        </a>
      </div>
    </section>
  );
};

export default RecentProjects;
