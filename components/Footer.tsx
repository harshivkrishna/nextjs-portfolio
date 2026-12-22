import Image from "next/image";
import { FaLocationArrow } from "react-icons/fa6";

import { email, socialMedia } from "@/data";
import MagicButton from "./MagicButton";

const Footer = () => {
  return (
    <footer
      className="relative w-full pt-20 pb-10"
      id="contact"
      aria-labelledby="contact-heading"
    >
      {/* background grid */}
      <div
        className="absolute left-0 -bottom-72 w-full min-h-96 pointer-events-none"
        aria-hidden="true"
      >
        <Image
          src="/footer-grid.svg"
          alt=""
          fill
          unoptimized
          loading="lazy"
          className="object-cover opacity-50"
        />
      </div>

      <div className="relative z-10 flex flex-col items-center">
        <p className="mb-4 text-xs uppercase tracking-[0.25em] text-purple">
          Contact
        </p>
        <h2 id="contact-heading" className="heading lg:max-w-[45vw]">
          Ready to take <span className="text-purple">your</span> digital
          presence to the next level?
        </h2>
        <p className="text-white-200 md:mt-8 my-5 max-w-xl text-center text-sm md:text-base">
          Tell me about your project and I&apos;ll get back to you with next
          steps, a clear timeline and a quote.
        </p>
        <MagicButton
          title="Let's get in touch"
          icon={<FaLocationArrow />}
          position="right"
          href={`mailto:${email}`}
        />
        <a
          href={`mailto:${email}`}
          className="mt-4 text-sm text-white-200 underline-offset-4 transition-colors hover:text-purple hover:underline"
        >
          {email}
        </a>
        <p className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-xs text-white-200/80">
          <span className="inline-flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Available for freelance projects
          </span>
          <span aria-hidden="true" className="hidden sm:inline">
            ·
          </span>
          <span>Chennai, India (IST)</span>
          <span aria-hidden="true" className="hidden sm:inline">
            ·
          </span>
          <span>Working worldwide</span>
        </p>
      </div>

      <div className="relative z-10 flex mt-16 md:flex-row flex-col justify-between items-center gap-6">
        <p className="md:text-base text-sm md:font-normal font-light text-white-200">
          © {new Date().getFullYear()} Harshivkrishna. All rights reserved.
        </p>

        <div className="flex items-center md:gap-3 gap-6">
          {socialMedia.map((info) => (
            <a
              key={info.id}
              href={info.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={info.label}
              className="w-10 h-10 flex justify-center items-center backdrop-filter backdrop-blur-lg saturate-180 bg-opacity-75 bg-black-200 rounded-lg border border-black-300 transition-colors hover:border-purple/50"
            >
              <Image
                src={info.img}
                alt=""
                width={20}
                height={20}
                unoptimized
                loading="lazy"
              />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
