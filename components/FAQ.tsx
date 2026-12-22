import { faqs } from "@/data";

const FAQ = () => {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="w-full py-20">
      <div className="max-w-3xl mx-auto text-center">
        <p className="text-xs uppercase tracking-[0.25em] text-purple mb-4">
          FAQ
        </p>
        <h2 id="faq-heading" className="heading">
          Frequently asked <span className="text-purple">questions</span>
        </h2>
        <p className="mt-5 text-sm md:text-base text-white-200">
          Everything you need to know before starting a project together.
        </p>
      </div>

      <div className="mt-12 max-w-3xl mx-auto space-y-4">
        {faqs.map((faq) => (
          <details
            key={faq.question}
            className="group rounded-2xl border border-white/[0.08] bg-gradient-to-b from-[#0a0f2c] to-[#04071d] px-5 py-4 transition-colors open:border-purple/30 md:px-6 md:py-5"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-semibold text-white marker:hidden md:text-lg [&::-webkit-details-marker]:hidden">
              <span>{faq.question}</span>
              <span
                aria-hidden="true"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-lg font-normal leading-none text-purple transition-transform duration-200 group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-white-200 md:text-[15px]">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
};

export default FAQ;
