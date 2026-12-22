import {
  FiCode,
  FiGlobe,
  FiLayout,
  FiShoppingCart,
  FiTool,
  FiTrendingUp,
} from "react-icons/fi";

import { services } from "@/data";

const icons = [FiGlobe, FiShoppingCart, FiCode, FiLayout, FiTrendingUp, FiTool];

const Services = () => {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="py-20 w-full"
    >
      <div className="max-w-3xl mx-auto text-center">
        <p className="text-xs uppercase tracking-[0.25em] text-purple mb-4">
          Services
        </p>
        <h2 id="services-heading" className="heading">
          How I can <span className="text-purple">help you</span>
        </h2>
        <p className="mt-5 text-sm md:text-base text-white-200">
          From a single landing page to a full-stack online store, I handle
          design, development and launch so you can focus on running your
          business.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
        {services.map((service, index) => {
          const Icon = icons[index % icons.length];
          return (
            <article
              key={service.title}
              className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-b from-[#0a0f2c] to-[#04071d] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-purple/40"
            >
              <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-purple/20 bg-purple/10 text-purple transition-colors group-hover:bg-purple group-hover:text-black">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-white">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white-200">
                {service.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-white-100"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-purple/20 bg-purple/[0.06] px-6 py-5">
        <p className="text-sm md:text-base text-white-200 text-center sm:text-left">
          Need something tailored? I&apos;m happy to scope a custom project with
          you.
        </p>
        <a
          href="#contact"
          className="inline-flex items-center justify-center rounded-lg bg-purple px-6 py-3 text-sm font-semibold text-black transition hover:bg-white"
        >
          Start a conversation
        </a>
      </div>
    </section>
  );
};

export default Services;
